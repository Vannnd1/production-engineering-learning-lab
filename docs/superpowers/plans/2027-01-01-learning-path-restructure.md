# Learning Path Restructure Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the 26-lesson/4-module site into a 6-level, 55-lesson learning path with a 10-section lesson template, understanding-based progress (4 statuses), 3-tier assessment, and a 6-item navigation — without losing any visual, lab, or simulation.

**Architecture:** New data layers (`learningPath.ts`, `lessons.ts`, per-lesson content files under `src/content/lessons/` lazy-loaded via `import.meta.glob`, assessment bank under `src/data/assessment/`, `practiceCatalog.ts`) feed a pure progress engine (`utils/learningProgress.ts`) and a step builder (`utils/lessonSteps.ts`). UI is rebuilt around new pages (Learning Path, Level, Lesson, Practice Lab, Assessment, Resources, Dashboard) that reuse the existing visual, lab, and simulation components untouched.

**Tech Stack:** React 19, TypeScript strict, Vite 6, Tailwind CSS v4, React Router 7, Lucide, Recharts, Vitest 5. No new npm dependencies.

**Spec:** `docs/superpowers/specs/2027-01-01-learning-path-restructure-design.md` (audit: `phase1-audit-mapping.md` in the conversation artifact folder).

## Global Constraints

- **NO git commit, NO git push.** Local development only. Replace every "commit" step with running the verification command. Never run `git add/commit/push/stash/reset/checkout` on tracked files.
- Shell is Windows PowerShell: use `npm.cmd test`, `npm.cmd run build`; no `&&`.
- No new npm dependencies; keep stack versions.
- UI copy in Bahasa Indonesia; keep English technical terms (Takt Time, Urethane Foaming, OEE…).
- Never invent PT Panasonic Manufacturing Indonesia internal SOPs, brands, or parameters; keep PMI / Panasonic Global / General theory separation. Unsourced material → backlog list in `docs/LEARNING_BACKLOG.md`, not filler.
- Every knowledge-check question must be answerable from its own lesson's content; every option has feedback.
- Pass threshold = 70% (`PASS_THRESHOLD = 0.7`) for lesson checks, level assessments, final assessment.
- Opening a lesson never marks it completed. No manual "Tandai Selesai" button.
- Existing lab/simulation routes (`/interactive-lab/*`, `/work-simulation/*`, `/improvement-simulator`) keep their paths and behavior.
- All 49 existing diagram keys remain used by at least one lesson.
- Honor `prefers-reduced-motion`; no `transition: all`; no horizontal overflow at 390px.
- Old progress keys (`pe-lab:progress:v1`) are not migrated.

## Review Focus

- **Lesson with no content file yet** (e.g. backlog lesson): lesson page must render metadata + "Konten sedang disusun" state, never crash or spin forever. → test in Task 1 (`loadLessonContent` returns `undefined`) + Task 4 render guard.
- **Retake after completion scoring < 70%** must flip Completed → Needs Review, and a later pass flips back. → test in Task 2.
- **Legacy deep link** `/modules/refrigerator-manufacturing-process/m01-l04` (26-lesson ID) must redirect to the right new lesson (`l1-06`), and unknown IDs to `/learn`. → test in Task 1 (`resolveLegacyLessonRoute`) + route in Task 5.
- **Corrupted / foreign localStorage JSON** for the v4 key must fall back to empty progress without throwing. → test in Task 2.
- **Switching lessons mid-quiz** must reset step index, practice answers, and quiz state for the new lesson (no stale answers). → enforced by keying the player on `lesson.id` in Task 4; checked in Task 11 browser QA.

---

## File Structure

| File | Responsibility |
|---|---|
| `src/types/learning.ts` (modify) | `LevelId`, `LessonType`, `LearningLevel`, `Lesson` v2, `LessonContent` extensions, `PracticeStep`, `KnowledgeQuestion`, progress v4 types |
| `src/data/learningPath.ts` (create) | 6 `LearningLevel` records |
| `src/data/lessons.ts` (rewrite) | 55 lesson metadata + helpers + legacy redirect map |
| `src/content/lessons/<id>.ts` (create ×55) | `export default` one `LessonContent` each |
| `src/content/loadLessonContent.ts` (create) | glob-based lazy loader + cache (replaces `lessonContentLoader.ts`, `moduleXX/` dirs) |
| `src/data/assessment/types.ts`, `bank/level0..5.ts`, `index.ts` (create) | Question bank per lesson, selectors for lesson/level/final |
| `src/data/practiceCatalog.ts` (create) | Practice Lab entries + related lessons + prerequisite lessons |
| `src/utils/learningProgress.ts` (create) | Storage v4, pure status derivation, level status, recommendation, activity log |
| `src/hooks/useProgress.tsx` (rewrite) | React context over `learningProgress.ts` |
| `src/utils/lessonSteps.ts` (create, replaces `lessonSlides.ts`) | Build 10-section step list per lesson type |
| `src/components/learning/player/*` (create) | `LessonPlayer`, `GuidedPractice`, `QuizRunner`, section renderers |
| `src/components/learning/LessonStatusBadge.tsx` (create) | Single status badge |
| `src/pages/LearningPathPage.tsx`, `LevelPage.tsx`, `LessonPage.tsx`, `PracticeLabPage.tsx`, `AssessmentPage.tsx`, `LevelAssessmentPage.tsx`, `FinalAssessmentPage.tsx`, `ResourcesPage.tsx` (create) | New pages |
| `src/pages/DashboardPage.tsx`, `components/layout/AppSidebar.tsx`, `AppHeader.tsx`, `App.tsx`, `utils/globalSearchIndex.ts`, `utils/backupRestore.ts`, `pages/WrongAnswerReviewPage.tsx`, `pages/FlashcardsPage.tsx`, `pages/ReferenceLibraryPage.tsx`, `pages/PocketGuidePage.tsx` (modify) | Rewire to new data |
| Delete after rewiring | `LearningModulesPage`, `ModuleDetailPage`, `InteractiveLabPage`, `WorkSimulationHubPage`, `KnowledgeCheckPage`, `LearningProgressPage`, `AchievementSummaryPage`, `AssessmentDashboardPage`, `data/modules.ts`, `data/roadmap.ts`, `data/quizBank.ts`, `data/lessonContentLoader.ts`, `data/module0X/`, `utils/progress.ts`, `utils/storage.ts` progress parts, `utils/lessonSlides.ts`, `LessonContentView`, `LessonList`, `ModuleGrid`, `ModuleCard`, `ModuleDetailHeader`, obsolete tests |

Content source lookup for authors: current 26-lesson content `src/data/module0X/part*.ts` (read **before** Task 5 deletes them — content tasks 6–10 run before deletion; see Task order) and original 48-lesson content via `git show main:src/data/module0X/partY.ts` (read-only git command, allowed).

**Task order:** 1 → 2 → 3 → 4 → 6–10 (parallelizable, content) → 5 (pages + deletions) → 11 (QA). Task 5 must not delete `src/data/module0X/` until tasks 6–10 are done.

---

### Task 1: Learning path data model, lesson registry & content loader

**Files:**
- Modify: `src/types/learning.ts`
- Create: `src/data/learningPath.ts`, `src/content/loadLessonContent.ts`
- Rewrite: `src/data/lessons.ts`
- Test: `src/utils/__tests__/learningPath.test.ts`

**Interfaces (Produces):**
```ts
export type LevelId = 'level-0'|'level-1'|'level-2'|'level-3'|'level-4'|'level-5';
export type LessonType = 'conceptual'|'technical'|'calculation'|'process'|'workplace';
export interface LearningLevel { id: LevelId; number: 0|1|2|3|4|5; slug: string; title: string; shortTitle: string;
  description: string; outcomes: string[]; prerequisiteLevelIds: LevelId[]; hasLevelAssessment: boolean; }
export interface Lesson { id: string; levelId: LevelId; order: number; code: string; /* '1.3' */ title: string;
  summary: string; lessonType: LessonType; estimatedMinutes: number; prerequisiteIds: string[];
  keyConcepts: string[]; practiceIds?: string[]; }
export interface PracticeStepChoice { kind: 'choice'; id: string; prompt: string; options: {id:string;label:string;feedback:string}[]; correctOptionId: string; }
export interface PracticeStepNumeric { kind: 'numeric'; id: string; prompt: string; answer: number; tolerance: number; unit: string; solution: string[]; }
export interface PracticeStepConfirm { kind: 'confirm'; id: string; prompt: string; practiceRoute: string; reflection: string; }
export type PracticeStep = PracticeStepChoice | PracticeStepNumeric | PracticeStepConfirm;
export interface GuidedPractice { title: string; context: string; steps: PracticeStep[]; }
export interface FormulaItem { name: string; expression: string; variables: string[]; }
export interface WorkedExample { title: string; given: string[]; steps: string[]; result: string; }
// LessonContent: keep all existing fields; make `workflow`, `machines`, `defects`, `glossary`, `technicalExplanation`, `knowledgePreview` optional-safe (arrays may be empty);
// add: lessonType: LessonType; industrialApplication?: string[]; formulas?: FormulaItem[]; workedExample?: WorkedExample; guidedPractice: GuidedPractice;
```
- `learningPath.ts`: `LEARNING_LEVELS: LearningLevel[]`, `getLevelBySlug(slug)`, `getLevelById(id)`. Slugs/titles exactly as spec §3; `hasLevelAssessment` true only for levels 1–4.
- `lessons.ts`: `LESSONS: Lesson[]` (55 entries, IDs `l0-01…l5-06`, titles/order from spec §3 & audit mapping, prerequisites from spec §3), `getLessonById`, `getLessonsByLevel(levelId)`, `getLessonRoute(id): string` → `/learn/${level.slug}/${id}`, `getNextLessonInPath(id)`, `getPreviousLessonInPath(id)`, `LEGACY_LESSON_REDIRECTS: Record<string,string>` (26-lesson IDs → new IDs: m01-l01→l1-01, m01-l02→l1-04, m01-l03→l1-03, m01-l04→l1-06, m01-l05→l1-08, m01-l06→l1-09, m01-l07→l1-10, m02-l01→l2-01, m02-l02→l2-02, m02-l03→l2-04, m02-l04→l2-06, m02-l05→l2-07, m02-l06→l2-08, m02-l07→l2-10, m03-l01→l3-01, m03-l02→l3-02, m03-l03→l3-03, m03-l04→l3-06, m03-l05→l3-08, m03-l06→l3-10, m04-l01→l4-01, m04-l02→l4-02, m04-l03→l4-06, m04-l04→l4-09, m04-l05→l4-10, m04-l06→l4-12), `resolveLegacyLessonRoute(oldId): string` (unknown → `/learn`). Level 5 lessons set `practiceIds`.
- `loadLessonContent.ts`: `loadLessonContent(id): Promise<LessonContent|undefined>`, `getCachedLessonContent(id)`, `hasLessonContentFile(id): boolean`, using `import.meta.glob('./lessons/*.ts')`.

- [ ] **Step 1: Write failing tests** in `learningPath.test.ts`:
  - `LEARNING_LEVELS` has 6 levels numbered 0–5; lesson counts per level `[4,11,11,11,12,6]`; `LESSONS.length === 55`; IDs unique; `order` contiguous from 1 per level; codes `${level}.${order}`.
  - Every `prerequisiteIds` entry exists and appears earlier in global path order (no forward/cyclic refs).
  - `getLessonRoute('l1-03') === '/learn/refrigerator-manufacturing/l1-03'`.
  - `resolveLegacyLessonRoute('m01-l04') === '/learn/refrigerator-manufacturing/l1-06'`; `resolveLegacyLessonRoute('nope') === '/learn'`.
  - `getNextLessonInPath('l0-04')?.id === 'l1-01'`; `getNextLessonInPath('l5-06') === undefined`.
  - `await loadLessonContent('does-not-exist')` is `undefined`.
- [ ] **Step 2:** `npm.cmd test -- learningPath` → FAIL.
- [ ] **Step 3:** Implement types, `learningPath.ts`, `lessons.ts`, loader. Keep old `data/lessons.ts` exports that other files still import by re-exporting nothing — instead, leave old consumers compiling by keeping `data/modules.ts` etc. until Task 5 (they import `LESSONS` only for counts; adjust compile errors minimally).
- [ ] **Step 4:** `npm.cmd test -- learningPath` → PASS. `npx.cmd tsc -b --noEmit` may fail only in files scheduled for deletion in Task 5; list them in the task report.

### Task 2: Progress engine v4

**Files:**
- Create: `src/utils/learningProgress.ts`
- Rewrite: `src/hooks/useProgress.tsx`
- Modify: `src/utils/backupRestore.ts` (progress category → key `pe-lab:learning-progress:v4`)
- Test: `src/utils/__tests__/learningProgress.test.ts`

**Interfaces (Produces):**
```ts
export const LEARNING_PROGRESS_KEY = 'pe-lab:learning-progress:v4';
export const PASS_THRESHOLD = 0.7;
export type LessonStatus = 'not_started'|'in_progress'|'completed'|'needs_review';
export interface LessonProgressRecord { openedAt: string; practiceCompletedAt: string|null; practiceAnswers: Record<string,string>;
  checkAttempts: number; lastCheckScore: number|null; bestCheckScore: number|null; completedAt: string|null; updatedAt: string; }
export interface AssessmentRecord { attempts: number; lastScore: number; bestScore: number; passedAt: string|null; updatedAt: string; wrongQuestionIds: string[]; }
export type ActivityType = 'opened'|'practice_completed'|'check_attempted'|'lesson_completed'|'assessment_attempted';
export interface ActivityEvent { type: ActivityType; refId: string; at: string; score?: number; }
export interface LearningProgressState { version: 4; lessons: Record<string, LessonProgressRecord>;
  levelAssessments: Partial<Record<LevelId, AssessmentRecord>>; finalAssessment: AssessmentRecord|null;
  lastLessonId: string|null; activity: ActivityEvent[]; }
export function readLearningProgress(): LearningProgressState;
export function writeLearningProgress(s: LearningProgressState): void;
export function recordLessonOpened(s, lessonId, now?): LearningProgressState;
export function recordPracticeAnswer(s, lessonId, stepId, answer, totalSteps, now?): LearningProgressState; // sets practiceCompletedAt when all steps answered
export function recordCheckAttempt(s, lessonId, scoreRatio, wrongIds, now?): LearningProgressState;
export function recordAssessmentAttempt(s, target: LevelId|'final', scoreRatio, wrongIds, now?): LearningProgressState;
export function getLessonStatus(s, lessonId): LessonStatus;
export type LevelStatus = LessonStatus;
export function getLevelProgress(s, levelId): { status: LevelStatus; counts: Record<LessonStatus,number>; total: number; percentCompleted: number; averageLastScore: number|null; assessmentPassed: boolean|null; };
export function getRecommendedLesson(s): Lesson|undefined; // rule in spec §3
export function getContinueLesson(s): Lesson|undefined; // lastLessonId if not completed, else recommended
export function getUnmetPrerequisites(s, lessonId): Lesson[];
```
- Context value: `{ state, status(lessonId), levelProgress(levelId), openLesson, answerPractice, submitCheck, submitAssessment, recommended, continueLesson, unmetPrerequisites, resetProgress }`.
- Activity log capped at 20 newest-first.

- [ ] **Step 1: Write failing tests** (pure functions, fixed `now`):
  - fresh state → `getLessonStatus(s,'l1-01') === 'not_started'`; after `recordLessonOpened` → `'in_progress'`.
  - practice done + check 0.67 → `'needs_review'`; practice done + check 0.7 → `'completed'`; check 1.0 without practice → `'in_progress'`.
  - completed then retake 0.33 → `'needs_review'`; then 1.0 → `'completed'`; `bestCheckScore === 1`.
  - Level 1 with all 11 lessons completed but no level assessment → level status `'in_progress'`, `assessmentPassed === null`; after assessment 0.8 → `'completed'`; level-0 with all 4 completed → `'completed'` (no assessment).
  - `getRecommendedLesson` on fresh state → `l0-01`; with `l1-02` needs_review and others fresh → `l1-02`.
  - `readLearningProgress()` with `localStorage` value `'{"version":3,"x":1}'` and with `'not json'` → returns empty v4 state without throwing (stub `window.localStorage` with an in-memory object in the test).
  - activity length never exceeds 20.
- [ ] **Step 2:** run → FAIL.
- [ ] **Step 3:** implement; update `BACKUP_CATEGORIES` progress entry to the new key; keep other categories.
- [ ] **Step 4:** `npm.cmd test -- learningProgress backupRestore` → PASS (update `backupRestore.test.ts` key expectations if they reference the old key).

### Task 3: Assessment bank & selectors

**Files:**
- Create: `src/data/assessment/types.ts`, `src/data/assessment/bank/level0.ts` … `level5.ts`, `src/data/assessment/index.ts`
- Test: `src/utils/__tests__/assessmentBank.test.ts`

**Interfaces (Produces):**
```ts
export type QuestionKind = 'Pemahaman Konsep'|'Diagnosis Masalah'|'Analisis Sebab–Akibat'|'Interpretasi Data'|'Skenario PE'|'Perhitungan';
export interface KnowledgeQuestion { id: string; lessonId: string; kind: QuestionKind; prompt: string; termNote?: string;
  options: { id: 'a'|'b'|'c'|'d'; label: string; feedback: string }[]; correctOptionId: 'a'|'b'|'c'|'d'; explanation: string; }
export const QUESTION_BANK: KnowledgeQuestion[];
export function getLessonQuestions(lessonId: string): KnowledgeQuestion[];
export function buildLevelAssessment(levelId: LevelId, seed: number, size = 10): KnowledgeQuestion[]; // spread across lessons, deterministic for seed
export function buildFinalAssessment(seed: number, size = 20): KnowledgeQuestion[]; // levels 1–4, ≥30% kinds Skenario PE / Interpretasi Data when available
export function scoreAnswers(questions: KnowledgeQuestion[], answers: Record<string,string>): { ratio: number; correct: number; total: number; wrongIds: string[] };
export function getQuestionById(id: string): KnowledgeQuestion|undefined;
```
- [ ] **Step 1:** Remap the 49 questions from `src/data/quizBank.ts` into `bank/level1..4.ts` with new `lessonId`s (use the legacy map + topic of the question to pick the split lesson), add per-option `feedback` (why this option is right/wrong, derived from the existing `explanation`). Keep original IDs (`q-m01-01`…) so review history stays readable.
- [ ] **Step 2: Write failing tests:** every question's `lessonId` exists in `LESSONS`; IDs unique; exactly one correct option present among options; every option has non-empty feedback; `buildLevelAssessment('level-1', 42)` returns ≤10 unique questions all from level-1 and is identical for same seed; `scoreAnswers` on 3 questions with 2 correct → `ratio ≈ 0.667`, `wrongIds.length === 1`. Add `it.todo`-free coverage test `every lesson has ≥3 questions` **guarded by** `describe.skipIf(process.env.CONTENT_COMPLETE !== '1')` — Task 11 removes the guard.
- [ ] **Step 3:** run → FAIL, implement selectors (seeded PRNG: mulberry32), run → PASS.

### Task 4: 10-section lesson player

**Files:**
- Create: `src/utils/lessonSteps.ts`, `src/components/learning/player/LessonPlayer.tsx`, `GuidedPracticeSection.tsx`, `QuizRunner.tsx`, `sections/*.tsx` (Objectives, VisualIntro, Concept, HowItWorks, IndustrialApplication, PePerspective, Summary, NextStep), `src/components/learning/LessonStatusBadge.tsx`
- Reuse: `PresentationSlideBody` internals (move reusable render bits into `sections/`), `LessonDiagram`, `LessonVisualStage`, `InteractiveGlossaryStrip`, `SourceBadge`, `utils/presentationKeyboard.ts`
- Test: `src/utils/__tests__/lessonSteps.test.ts` (replaces `lessonSlides.test.ts`)

**Interfaces (Produces):**
```ts
export type LessonSectionId = 'objectives'|'visual'|'concept'|'how'|'application'|'pe'|'practice'|'check'|'summary'|'next';
export interface LessonStep { id: string; section: LessonSectionId; navLabel: string; title: string; conceptIndex?: number; }
export function buildLessonSteps(lesson: Lesson, content: LessonContent, questionCount: number): LessonStep[];
export const SECTION_LABELS: Record<LessonSectionId, string>; // 'Tujuan Belajar','Pengenalan Visual','Pahami Konsep','Cara Kerja','Penerapan di Industri','Perspektif PE','Latihan Terbimbing','Cek Pemahaman','Ringkasan','Langkah Berikutnya'
// <LessonPlayer lesson content /> (keyed by lesson.id by caller) uses useProgress(): openLesson on mount, answerPractice, submitCheck.
// <QuizRunner questions onSubmit(result) mode: 'lesson'|'assessment' /> — one question at a time, immediate per-option feedback after answering (lesson mode) or at end (assessment mode), result screen with retry.
```
- Step rules: `concept` yields one step per `technicalExplanation` block (min 1); `how` included when (technical/process) `workflow.length||machines.length`, (calculation) `formulas?.length||workedExample`, (workplace) always; `application` included when `industrialApplication?.length||defects.length||panasonicContext`; `check` included when `questionCount>0`; all others always.
- Practice and Check steps show "Wajib untuk menyelesaikan lesson" hint; Summary shows current status + last score; Next shows `getNextLessonInPath`, related practice (`relatedLab`/`practiceIds`), and "Ulangi Cek Pemahaman" when needs_review.
- Prerequisite banner at top of player when `unmetPrerequisites(lesson.id).length>0`.
- Missing content (`loadLessonContent` → undefined): render header + objectives from metadata + "Konten sedang disusun" card + link back to level (used by `LessonPage` in Task 5).

- [ ] **Step 1: Write failing tests** for `buildLessonSteps` using in-test fixture contents: calculation lesson with formulas → contains `how`; conceptual lesson with empty workflow/machines → no `how`; `questionCount=0` → no `check`; first step `objectives`, last `next`; 3 technicalExplanation blocks → 3 `concept` steps with `conceptIndex` 0..2; order of sections matches the 10-section order.
- [ ] **Step 2:** run → FAIL; implement `lessonSteps.ts`; run → PASS.
- [ ] **Step 3:** Build player components; `npm.cmd run build` compiles the new components (pages wired in Task 5).

### Tasks 6–10: Lesson content & questions per level (parallelizable)

Shared rules for each content task:
- One file per lesson: `src/content/lessons/<id>.ts` → `const content: LessonContent = {...}; export default content;`
- Source text: split from the current 26-lesson content (`src/data/module0X/part*.ts`) using the legacy map in Task 1 and the audit mapping table; enrich from the 48-lesson originals (`git show main:src/data/module0X/partY.ts`). Rewrite in the light mentor tone of the 26-lesson version. No copy of the same paragraph into two lessons — each lesson owns its topic; cross-reference instead.
- Every lesson: `lessonType` (from `LESSONS`), 3–4 objectives, `visualGallery` with its mapped diagram keys (audit table), `tldr` (3), `analogy`, ≥1 `technicalExplanation` block (short paragraphs, ≤3 per block), `industrialApplication` (2–4 bullets, source-separated), `productionEngineering` (summary, scenario), `guidedPractice` (2–4 steps; calculation lessons use ≥1 `numeric` step with exact arithmetic), `takeaways` (3–5), `sourceIds` referencing existing `references.ts` IDs, `panasonicContext` carried over.
- Questions: add to `src/data/assessment/bank/levelN.ts` until every lesson of the level has ≥3 questions (existing remapped ones count). Each question answerable from that lesson's content; per-option feedback.
- Anything that would require unsourced facts → add a line to `docs/LEARNING_BACKLOG.md` (create if missing) with lesson ID and what is missing, and leave it out of the content.
- Verification per task: `npm.cmd test -- contentIntegrity` (test created in Task 6, shared) passes for that level's lessons and `npm.cmd run build` passes.

### Task 6: Level 1 content (11 lessons) + shared content integrity test

**Files:** `src/content/lessons/l1-01.ts`…`l1-11.ts`, `src/data/assessment/bank/level1.ts`, Test: `src/utils/__tests__/contentIntegrity.test.ts`
- [ ] **Step 1: Write the test** `contentIntegrity.test.ts`: for each lesson in `LESSONS` whose content file exists (`hasLessonContentFile`): content loads; `content.lessonId === lesson.id`; `lessonType` matches; `objectives.length>=3`; `tldr.length===3`; `guidedPractice.steps.length>=2`; every numeric step has `tolerance>=0`; every choice step's `correctOptionId` is among options; every `visualGallery` key is a valid `DiagramKey` handled by `LessonDiagram`; `getLessonQuestions(id).length>=3`. Separate test (guarded by `CONTENT_COMPLETE`) : all 55 have content files, and the union of visual keys covers all 49 diagram keys.
- [ ] **Step 2:** Write the 11 lessons + questions. 1.2 Raw Materials: only materials already named in existing lessons/references (pre-painted/galvanized steel sheet, HIPS/ABS sheet, polyol + isocyanate (MDI) for PU, copper/aluminium tubing, refrigerant as named in existing content); unsourced specifics → backlog. Preserve all sheet-metal (01.03) and door (01.05) visual keys/assets.
- [ ] **Step 3:** `npm.cmd test -- contentIntegrity` → PASS for level 1.

### Task 7: Level 2 content (11 lessons)
**Files:** `l2-01`…`l2-11`, `bank/level2.ts`. 2.11 Troubleshooting takes `troubleshooting-compare` and links `/interactive-lab/troubleshooting`. 2.6/2.7 link `/interactive-lab/conveyor-plc`.
- [ ] Write lessons + questions → `npm.cmd test -- contentIntegrity` PASS.

### Task 8: Level 3 content (11 lessons)
**Files:** `l3-01`…`l3-11`, `bank/level3.ts`. Calculation lessons (3.2, 3.3, 3.4, 3.5, 3.7, 3.8, 3.9) include `formulas` + `workedExample` consistent with `pocketGuide.ts` numbers (Target 500 / Aktual 420 / Defect 18 / Downtime 65 mnt / Planned 450 mnt / ideal CT 50 dtk → A 85.6%, P 90.9%, Q 95.7%, OEE 74.4%). 3.7 links `/interactive-lab/line-balancing`, 3.8 links `/interactive-lab/oee-calculator`, 3.10/3.11 link `/improvement-simulator`.
- [ ] Write lessons + questions → PASS.

### Task 9: Level 4 content (12 lessons)
**Files:** `l4-01`…`l4-12`, `bank/level4.ts`. 4.10 numbers: MTBF 192/4 = 48 jam, MTTR 8/4 = 2 jam, PM compliance 17/20 = 85%. 4.5 Reporting from original m04-l05 + `data/workSimulation/reportingTemplates.ts`. 4.12 cites existing LOTO references only.
- [ ] Write lessons + questions → PASS.

### Task 10: Level 0 & Level 5 content (10 lessons)
**Files:** `l0-01`…`l0-04`, `l5-01`…`l5-06`, `bank/level0.ts`, `bank/level5.ts`.
- 0.1 from original m03-l01 + `pe-sqcd`; 0.2 from original m01-l01 + `pmi-flow` + `/panasonic` content; 0.3 describes this platform factually (lesson template, statuses, Practice Lab, Assessment, Pocket Guide); 0.4 describes the 6 levels from `LEARNING_LEVELS` (visual: reuse `pmi-flow`? no — use a roadmap section rendered from data; set `visualGallery` to `[]`-safe: add DiagramKey `'learning-roadmap'` rendered by a new small component `LearningRoadmapDiagram` reading `LEARNING_LEVELS`).
- Level 5 (`lessonType: 'workplace'`): briefing from each simulation's data file, `guidedPractice` = 1 `confirm` step (route of the simulation) + 1–2 `choice` debrief steps; questions test interpretation of that simulation's scenario data (e.g. 500 vs 420).
- [ ] Write lessons + questions → PASS.

### Task 5: Pages, navigation, redirects & cleanup

**Files:**
- Create: `LearningPathPage.tsx`, `LevelPage.tsx`, `LessonPage.tsx`, `PracticeLabPage.tsx`, `AssessmentPage.tsx`, `LevelAssessmentPage.tsx`, `FinalAssessmentPage.tsx`, `ResourcesPage.tsx`, `src/data/practiceCatalog.ts`
- Modify: `App.tsx`, `AppSidebar.tsx`, `AppHeader.tsx` (breadcrumbs from level/lesson), `DashboardPage.tsx` (+ `WelcomeSection`), `globalSearchIndex.ts`, `WrongAnswerReviewPage.tsx` (reads wrong IDs from `levelAssessments`/`finalAssessment` + lesson attempts), `FlashcardsPage.tsx` (filter by level), `ReferenceLibraryPage.tsx` (lesson links via `getLessonRoute`), `PocketGuidePage.tsx` (formula → source lesson link), `improvementScenarios.ts` & `references.ts` (remap lesson IDs), `CapstoneMissionPage.tsx`/sim pages only where they link to `/modules/...` or hubs.
- Delete: files listed in File Structure "Delete" row, and obsolete tests (`v1Release`, `visualCoverage`, `curriculumMigration`, `lessonSlides`) — port any still-valid assertions (flashcard count 60, pocket guide math) into `learningPath.test.ts`/existing tests.
- Test: `src/utils/__tests__/navigation.test.ts`

**Interfaces:**
- `practiceCatalog.ts`: `PracticeItem { id; title; description; route; group: 'simulation'|'workplace'|'tool'; relatedLessonIds: string[]; recommendedAfterLessonIds: string[] }`, `PRACTICE_ITEMS` (6 requested + Factory Observation, Daily Work, Reporting, Refrigerator Process Lab, OEE Calculator, Line Balancing, Capstone), `getUpcomingPractice(state): PracticeItem[]` (items whose `recommendedAfterLessonIds` are all completed and whose related Level-5 lesson isn't completed; max 3).
- `NAV_ITEMS` exported from `AppSidebar.tsx`: exactly `['/', '/learn', '/practice', '/assessment', '/pocket-guide', '/resources']` with labels `Dashboard, Learning Path, Practice Lab, Assessment, Pocket Guide, Resources`. Settings reachable from Resources and header.
- `APP_ROUTE_PATHS` exported from `App.tsx`-adjacent `src/routes.ts` (list of static paths) for testing.

- [ ] **Step 1: Write failing tests** `navigation.test.ts`: `NAV_ITEMS` paths equal the 6 above; every `PRACTICE_ITEMS[].route` and every `relatedLab.to`/`practiceRoute` in lesson content (load all) is in `APP_ROUTE_PATHS`; every `relatedLessonIds`/`recommendedAfterLessonIds` exists; every `references.ts` `relatedLessonIds` and `improvementScenarios` lesson link resolves to a `LESSONS` id; search index lesson routes equal `getLessonRoute(id)`.
- [ ] **Step 2:** run → FAIL.
- [ ] **Step 3:** Routes in `App.tsx`: `/`, `/learn`, `/learn/:levelSlug`, `/learn/:levelSlug/:lessonId`, `/practice`, `/assessment`, `/assessment/level/:levelSlug`, `/assessment/final`, `/pocket-guide`, `/resources`, existing lab/sim routes, `/flashcards`, `/knowledge-check/review`, `/references`, `/panasonic`, `/settings`; redirects `/modules`→`/learn`, `/modules/:slug`→level by old module slug (mod-01→level-1 … mod-04→level-4), `/modules/:slug/:lessonId`→`resolveLegacyLessonRoute`, `/lab`, `/work-simulation`→`/practice`, `/knowledge-check`→`/assessment`, `/progress`, `/achievement-summary`→`/`.
- [ ] **Step 4:** Pages per spec §7:
  - Learning Path: vertical roadmap of 6 level cards (number, title, outcomes, estimate = sum of lesson minutes, status badge, counts per status, percent, assessment state, "Lanjutkan"/"Mulai" CTA), current level highlighted, prerequisite note per level.
  - Level page: header (outcomes, estimate, prerequisites), ordered lesson list with status badge, type, minutes, unmet-prereq hint; "Perlu diulang" group; Level Assessment card (levels 1–4); next level link.
  - Lesson page: resolves level+lesson (wrong level slug → redirect to canonical), loads content, renders `LessonPlayer` keyed by lesson id, sidebar/drawer of level lessons with statuses.
  - Dashboard: Continue Learning hero (`continueLesson`), roadmap strip (6 levels, current highlighted), progress overview (counts per status + average score; percent secondary), Recommended Next Lesson, Upcoming Practice (`getUpcomingPractice`), Recent Activity (last 5 events, human-readable).
  - Practice Lab: grouped cards (Simulasi Utama: 6 requested; Simulasi Kerja Lainnya; Alat & Kalkulator; Capstone), each with related lessons + "disarankan setelah" list.
  - Assessment: 3 sections (Lesson Checks: table per level with status/last score + link; Module Assessments: 4 cards with best/last score + start; Final: card + Capstone link) + tools (Flashcards, Review Jawaban Salah).
  - Level/Final assessment pages use `QuizRunner` mode `assessment`, record via `submitAssessment`, show per-question review with feedback after submit.
  - Resources: cards to References, Panasonic context, Glossary (flattened `glossary` of loaded lessons is heavy → link to Pocket Guide glossary), Settings/Backup.
- [ ] **Step 5:** Delete obsolete files; fix compile errors; `npm.cmd test` and `npm.cmd run build` → PASS.

### Task 11: QA & final verification

**Files:** remove `CONTENT_COMPLETE` guards in `assessmentBank.test.ts` / `contentIntegrity.test.ts`; update `docs/LEARNING_BACKLOG.md`; browser script in conversation scratch folder (not in repo).
- [ ] **Step 1:** Remove guards → `npm.cmd test` PASS (all 55 lessons have content, ≥3 questions each, 49 diagram keys covered).
- [ ] **Step 2:** `npm.cmd run build` PASS.
- [ ] **Step 3:** Start `npm.cmd run dev`; browser check at 1280×800 and 390×844, light & dark: every route in `APP_ROUTE_PATHS` + 1 lesson per level; complete a lesson end-to-end (practice + check ≥70%) and see status → Completed on Level page and Dashboard; fail a retake → Needs Review; legacy redirect `/modules/refrigerator-manufacturing-process/m01-l04` → `/learn/refrigerator-manufacturing/l1-06`; switch lesson mid-quiz (state resets); zero console errors; no horizontal overflow; every button/link on Dashboard, Learning Path, Practice Lab, Assessment navigates somewhere valid.
- [ ] **Step 4:** Fix defects, re-run Steps 1–3.

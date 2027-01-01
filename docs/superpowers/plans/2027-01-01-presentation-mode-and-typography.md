# Presentation-Style Lesson Deck & Typography Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform all 26 lessons into an interactive Visual-First Slide Deck with a cohesive, high-contrast typography upgrade across lesson slides, visual explanation panels, and module navigation.

**Architecture:** Introduce a pure, unit-tested slide builder (`src/utils/lessonSlides.ts`) that deterministically turns any `Lesson` + `LessonContent` into 4–7 focused visual-first slides (`overview`, `concept`, optional `process`, `cases`, `check`) without modifying the underlying curriculum content files. Render slides through a dedicated `PresentationSlideBody` component inside a keyboard-navigable Slide Deck shell (`LessonContentView`), pair it with a widescreen-by-default lesson stage (`ModuleDetailPage`), and raise the typography floor across `src/index.css`, visual explanation panels, and overview pages.

**Tech Stack:** React 19, TypeScript 5.8, Tailwind CSS v4, Lucide React, React Router 7, Vitest 5.

**Spec:** `docs/superpowers/specs/2027-01-01-presentation-mode-and-typography-design.md`

## Global Constraints

- Preserve all 26 core lessons and all 48 unique interactive diagrams (`visualCoverage.test.ts` and all existing Vitest suites must continue to pass).
- Typography floor from spec: Slide Hero Title `24px–30px` (`text-2xl sm:text-[30px]`), Slide Section Heading `20px–24px` (`text-xl sm:text-2xl`), Primary Explanation / Takeaway Copy `16px–18px` (`text-base sm:text-[18px] leading-[1.75]`), Component Info / Cards / Tables / Process Steps `15px–16px` (`text-[15px] sm:text-base`), Captions / Examples / Supporting Notes `14px–15px` (`text-sm sm:text-[15px]`), Metadata / Hotspot labels / Legends minimum `12px` (`text-xs`).
- Deepen body contrast in `src/index.css`: light mode `--text-body: #24303c`, dark mode `--text-body: #d5dee8`.
- Do not change existing route paths (`/modules/:slug/:lessonId`) or localStorage progress schemas.
- Commit only task-owned files by path (`git add -- <files>`) so unrelated pre-existing workspace modifications are never swept into commits.

## Review Focus

- **Lesson switch mid-deck:** Navigating from Slide 5 of a 6-slide lesson to a 4-slide lesson must reset to Slide 1 (`index = 0`) and clamp safely (`Math.min(slideIndex, slides.length - 1)`), never crashing or showing blank UI.
- **Keyboard shortcut isolation:** `ArrowLeft` / `ArrowRight` slide navigation must be ignored whenever focus is inside an `INPUT`, `TEXTAREA`, `SELECT`, or `contentEditable` element, or while any `[role="dialog"]` (fullscreen visual viewer, mobile drawer, global search modal) is open.
- **Multi-visual preservation (`visuals.length > technicalExplanation.length`):** Lessons like `m04-l03` (4 gallery visuals, 1 explanation block) must surface every visual in `visualGallery` on its own slide with its label and caption underneath—zero diagrams silently dropped.
- **Missing optional fields fallback:** Lessons with `visualGallery` omitted/empty must fall back to `diagramKey` (plus `secondaryDiagramKey` if present), and lessons with empty `workflow` and `machines` must omit the `process` slide rather than rendering an empty slide.
- **Dark mode & narrow-viewport readability:** Upgraded `15px–18px` typography, hotspot labels (`text-xs`), wide comparison tables (`overflow-x-auto`), and bottom slide buttons must stay readable without horizontal overflow on mobile or washed-out contrast in dark mode.

---

### Task 1: Deterministic Slide Deck Builder & Full-Curriculum Tests

**Files:**
- Create: `src/utils/lessonSlides.ts`
- Test: `src/utils/__tests__/lessonSlides.test.ts`

**Interfaces:**
- Consumes: `Lesson`, `LessonContent`, `VisualGalleryItem`, `LessonAnalogy`, `GlossaryTerm`, `ExplanationBlock`, `WorkflowStep`, `MachineDetail`, `DefectItem`, `CauseEffectItem`, `RelatedLabLink` from `../types/learning`; `LESSONS` from `../data/lessons`; `MODULE_01_CONTENT`, `MODULE_02_CONTENT`, `MODULE_03_CONTENT`, `MODULE_04_CONTENT` from `../data/module01`..`module04`.
- Produces:
  - `export type LessonSlideKind = 'overview' | 'concept' | 'process' | 'cases' | 'check'`
  - `export interface OverviewSlide { id: string; kind: 'overview'; navLabel: string; title: string; subtitle: string; visual: VisualGalleryItem; quickPoints: string[] }`
  - `export interface ConceptSlide { id: string; kind: 'concept'; navLabel: string; title: string; visual?: VisualGalleryItem; introduction?: string[]; analogy?: LessonAnalogy; glossary?: GlossaryTerm[]; block?: ExplanationBlock }`
  - `export interface ProcessSlide { id: string; kind: 'process'; navLabel: string; title: string; workflow: WorkflowStep[]; machines: MachineDetail[] }`
  - `export interface CasesSlide { id: string; kind: 'cases'; navLabel: string; title: string; defects: DefectItem[]; causeEffectAnalysis: CauseEffectItem[]; scenario: LessonContent['productionEngineering']['scenario']; peSummary: string }`
  - `export interface CheckSlide { id: string; kind: 'check'; navLabel: string; title: string; takeaways: string[]; knowledgePreview: LessonContent['knowledgePreview']; relatedLab?: RelatedLabLink }`
  - `export type LessonSlide = OverviewSlide | ConceptSlide | ProcessSlide | CasesSlide | CheckSlide`
  - `export function resolveLessonVisuals(content: LessonContent): VisualGalleryItem[]`
  - `export function buildLessonSlides(lesson: Lesson, content: LessonContent): LessonSlide[]`
  - `export function clampSlideIndex(index: number, totalSlides: number): number`

- [ ] **Step 1: Write the failing unit tests in `src/utils/__tests__/lessonSlides.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { LESSONS } from '../../data/lessons';
import { MODULE_01_CONTENT } from '../../data/module01';
import { MODULE_02_CONTENT } from '../../data/module02';
import { MODULE_03_CONTENT } from '../../data/module03';
import { MODULE_04_CONTENT } from '../../data/module04';
import type { LessonContent } from '../../types/learning';
import {
  buildLessonSlides,
  clampSlideIndex,
  resolveLessonVisuals,
} from '../lessonSlides';

const ALL_CONTENT: Record<string, LessonContent> = {
  ...MODULE_01_CONTENT,
  ...MODULE_02_CONTENT,
  ...MODULE_03_CONTENT,
  ...MODULE_04_CONTENT,
};

describe('lessonSlides presentation builder', () => {
  it('builds 4 to 7 non-empty slides for every single lesson across all 4 modules', () => {
    expect(LESSONS).toHaveLength(26);
    for (const lesson of LESSONS) {
      const content = ALL_CONTENT[lesson.id];
      expect(content).toBeDefined();
      const slides = buildLessonSlides(lesson, content);
      expect(slides.length).toBeGreaterThanOrEqual(4);
      expect(slides.length).toBeLessThanOrEqual(7);
      expect(slides[0].kind).toBe('overview');
      expect(slides[slides.length - 1].kind).toBe('check');

      const ids = new Set(slides.map((s) => s.id));
      expect(ids.size).toBe(slides.length);
      for (const slide of slides) {
        expect(slide.title.trim().length).toBeGreaterThan(0);
        expect(slide.navLabel.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('preserves every visualGallery item across slides, including lessons with 4 visuals (m04-l03)', () => {
    for (const lesson of LESSONS) {
      const content = ALL_CONTENT[lesson.id];
      const expectedKeys = resolveLessonVisuals(content).map((v) => v.key);
      const slides = buildLessonSlides(lesson, content);
      const renderedKeys = slides
        .flatMap((s) =>
          s.kind === 'overview'
            ? [s.visual.key]
            : s.kind === 'concept' && s.visual
              ? [s.visual.key]
              : [],
        );
      expect(renderedKeys).toEqual(expectedKeys);
    }

    const m04l03 = LESSONS.find((l) => l.id === 'm04-l03')!;
    const slides = buildLessonSlides(m04l03, ALL_CONTENT['m04-l03']);
    const conceptSlidesWithVisuals = slides.filter(
      (s) => s.kind === 'concept' && Boolean(s.visual),
    );
    expect(conceptSlidesWithVisuals).toHaveLength(3);
  });

  it('falls back to diagramKey and secondaryDiagramKey when visualGallery is omitted', () => {
    const lesson = LESSONS[0];
    const base = ALL_CONTENT[lesson.id];
    const noGallery: LessonContent = {
      ...base,
      visualGallery: undefined,
      secondaryDiagramKey: 'pmi-flow',
      secondaryDiagramCaption: 'Fallback caption',
    };
    const visuals = resolveLessonVisuals(noGallery);
    expect(visuals).toHaveLength(2);
    expect(visuals[0].key).toBe(base.diagramKey);
    expect(visuals[1].key).toBe('pmi-flow');
  });

  it('omits the process slide when both workflow and machines are empty', () => {
    const m03l01 = LESSONS.find((l) => l.id === 'm03-l01')!;
    const slides = buildLessonSlides(m03l01, ALL_CONTENT['m03-l01']);
    expect(slides.some((s) => s.kind === 'process')).toBe(false);

    const m01l01 = LESSONS.find((l) => l.id === 'm01-l01')!;
    const slidesWithProcess = buildLessonSlides(m01l01, ALL_CONTENT['m01-l01']);
    expect(slidesWithProcess.some((s) => s.kind === 'process')).toBe(true);
  });

  it('clamps slide index safely on lesson change or invalid bounds', () => {
    expect(clampSlideIndex(-2, 5)).toBe(0);
    expect(clampSlideIndex(9, 4)).toBe(3);
    expect(clampSlideIndex(2, 5)).toBe(2);
    expect(clampSlideIndex(0, 0)).toBe(0);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/utils/__tests__/lessonSlides.test.ts`  
Expected: FAIL because `../lessonSlides` does not exist yet.

- [ ] **Step 3: Implement `src/utils/lessonSlides.ts`**

Implement `resolveLessonVisuals`, `clampSlideIndex`, and `buildLessonSlides` using the exact interfaces above:
- `resolveLessonVisuals(content)`: returns `content.visualGallery` when non-empty; otherwise constructs `[{ key: content.diagramKey, label: 'Visual Utama', caption: content.diagramCaption }]` plus `content.secondaryDiagramKey` if set.
- `buildLessonSlides(lesson, content)`:
  1. `overview` slide: `visual = visuals[0]`, `title = lesson.title`, `subtitle = lesson.summary`, `quickPoints = content.tldr?.length ? content.tldr : content.takeaways.slice(0, 3)`, `navLabel = 'Gambaran Besar'`.
  2. `concept` slides: let `extraVisuals = visuals.slice(1)` and `blocks = content.technicalExplanation`; `count = Math.max(1, extraVisuals.length, blocks.length)`. For each `i < count`:
     - `visual = extraVisuals[i]`
     - `block = blocks[i]`
     - `title = block?.heading ?? visual?.label ?? 'Pahami Konsep Inti'`
     - `navLabel = visual?.label ?? (i === 0 ? 'Konsep Inti' : `Konsep ${i + 1}`)`
     - When `i === 0`, attach `introduction: content.introduction`, `analogy: content.analogy`, and `glossary: content.glossary`.
  3. `process` slide (only if `content.workflow.length > 0 || content.machines.length > 0`): `navLabel = 'Proses & Mesin'`, `title = content.workflow.length > 0 && content.machines.length > 0 ? 'Urutan Proses & Mesin Utama' : content.workflow.length > 0 ? 'Urutan Langkah Kerja' : 'Mesin & Peralatan Utama'`.
  4. `cases` slide: `navLabel = 'Masalah & Kasus'`, `title = 'Masalah Lapangan & Pola Pikir PE'`, with `defects`, `causeEffectAnalysis ?? []`, `scenario`, `peSummary`.
  5. `check` slide: `navLabel = 'Cek Paham'`, `title = 'Ringkasan & Cek Pemahaman'`, with `takeaways`, `knowledgePreview`, `relatedLab`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/utils/__tests__/lessonSlides.test.ts`  
Expected: PASS (5 tests passing across all 26 lessons).

- [ ] **Step 5: Commit Task 1**

```bash
git add -- src/utils/lessonSlides.ts src/utils/__tests__/lessonSlides.test.ts
git commit -m "feat: add deterministic presentation slide builder for lessons" -- src/utils/lessonSlides.ts src/utils/__tests__/lessonSlides.test.ts
```

---

### Task 2: Global Typography & Contrast Foundation + Visual Panel Readability Overhaul

**Files:**
- Modify: `src/index.css`
- Modify: `src/components/visuals/ComponentInfoPanel.tsx`
- Modify: `src/components/visuals/VisualFrame.tsx`
- Modify: `src/components/diagrams/LessonDiagram.tsx`
- Modify: `src/components/visuals/VisualLegend.tsx`
- Modify: `src/components/visuals/RealisticHotspotViewer.tsx`
- Modify: `src/components/visuals/InteractiveVisualViewport.tsx`
- Modify: `src/components/visuals/ProcessFlowDiagram.tsx`
- Modify: `src/components/learning/InteractiveGlossaryStrip.tsx`
- Test: `src/utils/__tests__/typographyFloor.test.ts`

**Interfaces:**
- Produces CSS tokens & presentation utility classes in `src/index.css`:
  - `--text-body: #24303c` (light), `--text-body: #d5dee8` (dark), `--text-muted: #4b5966` (light), `--text-muted: #9aa7b8` (dark)
  - `.slide-enter` animation class (respecting `prefers-reduced-motion`)
  - `.presentation-body` (`font-size: 1.0625rem; line-height: 1.75;` scaling to `1.125rem` on `sm:` via Tailwind classes)

- [ ] **Step 1: Write a failing typography-floor guard test in `src/utils/__tests__/typographyFloor.test.ts`**

Assert that the 8 upgraded visual/explanation component files contain zero sub-12px arbitrary font sizes (`text-[8`, `text-[9`, `text-[10`, `text-[11`) and that `ComponentInfoPanel.tsx` no longer wraps its entire body in `text-xs`, and `src/index.css` defines the deepened body ink variables (`#24303c` and `#d5dee8`) plus `.slide-enter`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/utils/__tests__/typographyFloor.test.ts`  
Expected: FAIL on existing `text-[9.5px]`, `text-[10px]`, `text-[11px]`, `text-xs` in `ComponentInfoPanel.tsx`, `VisualFrame.tsx`, `RealisticHotspotViewer.tsx`, `VisualLegend.tsx`, `InteractiveVisualViewport.tsx`, `ProcessFlowDiagram.tsx`, and missing `.slide-enter` in `src/index.css`.

- [ ] **Step 3: Upgrade `src/index.css` and all 8 visual/explanation components to the spec's typography floor**

Apply exact spec typography values:
- `src/index.css`: update `--text-body` (`#24303c` / `#d5dee8`) and `--text-muted` (`#4b5966` / `#9aa7b8`), add `@keyframes slideEnter` + `.slide-enter` (paused under `prefers-reduced-motion`), relax `.reading-prose` to `max-width: 72ch; line-height: 1.76;`.
- `ComponentInfoPanel.tsx`: root panel `text-[15px] sm:text-base` (replacing `text-xs`), title `text-base sm:text-lg font-bold`, section `<dt>` `text-sm sm:text-[15px] font-bold`, badges `text-xs`, reference captions/links `text-sm`, official reference label `text-xs`.
- `VisualFrame.tsx`: title `text-lg sm:text-xl font-bold`, subtitle `text-sm sm:text-[15px] leading-relaxed`, badges `text-xs`, `relationshipNote` `text-sm sm:text-[15px] leading-relaxed`.
- `LessonDiagram.tsx`: `figcaption` `text-sm sm:text-[15px] leading-relaxed text-body`, loading state `text-sm`.
- `VisualLegend.tsx`: `text-xs sm:text-[13px]` (replacing `text-[10px]`/`text-[11px]`).
- `RealisticHotspotViewer.tsx`: hotspot pin `h-7 w-7 text-xs`, hotspot label pill `text-xs font-semibold px-2 py-0.5`, `assetBadge` `text-xs`, fallback copy `text-sm`.
- `InteractiveVisualViewport.tsx`: toolbar & controls `text-xs` (replacing `text-[9.5px]`/`text-[10.5px]`/`text-[11px]`).
- `ProcessFlowDiagram.tsx`: step code `text-xs`, title `text-sm sm:text-[15px] font-bold`, `shortDesc` `text-sm`, loop label `text-xs font-medium`, detail panel `text-[15px] sm:text-base`, `ioNote` `text-sm`.
- `InteractiveGlossaryStrip.tsx`: header `text-sm font-semibold`, term pills `text-sm font-semibold px-3.5 py-1.5`, active definition panel `text-base`, example `text-sm sm:text-[15px]`.

- [ ] **Step 4: Run tests and TypeScript build check**

Run: `npx vitest run src/utils/__tests__/typographyFloor.test.ts && npx tsc -b`  
Expected: PASS with zero TypeScript errors.

- [ ] **Step 5: Commit Task 2**

```bash
git add -- src/index.css src/components/visuals/ComponentInfoPanel.tsx src/components/visuals/VisualFrame.tsx src/components/diagrams/LessonDiagram.tsx src/components/visuals/VisualLegend.tsx src/components/visuals/RealisticHotspotViewer.tsx src/components/visuals/InteractiveVisualViewport.tsx src/components/visuals/ProcessFlowDiagram.tsx src/components/learning/InteractiveGlossaryStrip.tsx src/utils/__tests__/typographyFloor.test.ts
git commit -m "feat: overhaul typography contrast and visual panel readability" -- src/index.css src/components/visuals/ComponentInfoPanel.tsx src/components/visuals/VisualFrame.tsx src/components/diagrams/LessonDiagram.tsx src/components/visuals/VisualLegend.tsx src/components/visuals/RealisticHotspotViewer.tsx src/components/visuals/InteractiveVisualViewport.tsx src/components/visuals/ProcessFlowDiagram.tsx src/components/learning/InteractiveGlossaryStrip.tsx src/utils/__tests__/typographyFloor.test.ts
```

---

### Task 3: Presentation Slide Renderer & Interactive Slide Deck Shell

**Files:**
- Create: `src/components/learning/PresentationSlideBody.tsx`
- Modify: `src/components/learning/LessonContentView.tsx`
- Create: `src/utils/presentationKeyboard.ts`
- Test: `src/utils/__tests__/presentationKeyboard.test.ts`

**Interfaces:**
- Consumes: `LessonSlide`, `buildLessonSlides`, `clampSlideIndex` from `../../utils/lessonSlides`; `LessonDiagram` from `../diagrams/LessonDiagram`; `InteractiveGlossaryStrip` from `./InteractiveGlossaryStrip`; `SourceBadge` from `../common/SourceBadge`; `getReferencesByIds` from `../../data/references`.
- Produces:
  - `export function shouldHandleSlideArrowKey(target: EventTarget | null, hasOpenDialog: boolean): boolean` in `src/utils/presentationKeyboard.ts`
  - `export function PresentationSlideBody(props: { lessonId: string; slide: LessonSlide; slideNumber: number; totalSlides: number; sources: ReferenceSource[]; content: LessonContent; isCompleted: boolean; onToggleComplete: () => void }): JSX.Element`
  - Refactored `LessonContentView` with identical exported prop signature (`LessonContentViewProps`) so `ModuleDetailPage` integrates seamlessly.

- [ ] **Step 1: Write failing unit tests for keyboard guard in `src/utils/__tests__/presentationKeyboard.test.ts`**

Test `shouldHandleSlideArrowKey`:
- returns `true` for normal body/button/div target when `hasOpenDialog === false`
- returns `false` when `hasOpenDialog === true`
- returns `false` when target tagName is `INPUT`, `TEXTAREA`, `SELECT`, or `isContentEditable === true`

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/utils/__tests__/presentationKeyboard.test.ts`  
Expected: FAIL because `../presentationKeyboard` does not exist.

- [ ] **Step 3: Implement `src/utils/presentationKeyboard.ts` and verify test passes**

Run: `npx vitest run src/utils/__tests__/presentationKeyboard.test.ts`  
Expected: PASS.

- [ ] **Step 4: Create `src/components/learning/PresentationSlideBody.tsx`**

Render each `LessonSlide` variant with **Visual-First on Top → Large Presentation Explanation Underneath**:
- **`overview`:**
  - Top hero stage: `<LessonDiagram diagramKey={slide.visual.key} caption={slide.visual.caption} />` inside an elevated presentation canvas.
  - Bottom explanation: Hero title (`text-2xl sm:text-[30px] font-extrabold leading-tight text-heading`), summary (`text-base sm:text-[18px] leading-[1.7] text-body`), and **Inti Utama** card with 3 spacious bullet items (`text-base sm:text-[18px] font-medium leading-[1.65] text-heading`).
- **`concept`:**
  - Top visual stage: `<LessonDiagram>` when `slide.visual` is present; if `slide.visual` is absent (1-visual lessons) and `slide.analogy` exists, lead with a prominent visual **Bayangkan Seperti Ini** spotlight hero card at the top.
  - Bottom explanation: Section heading (`text-xl sm:text-2xl font-bold text-heading`), `introduction` & `block.paragraphs` (`text-base sm:text-[18px] leading-[1.75] text-body`), `block.bullets` (`text-base sm:text-[18px]`), spacious comparison table (`text-[15px] sm:text-base` inside `overflow-x-auto`), `analogy` spotlight card (if visual occupied the top), and `<InteractiveGlossaryStrip />`.
- **`process`:**
  - Top visual stage: Numbered horizontal/responsive flow cards for `slide.workflow` (prominent step badge, bold `text-base sm:text-lg` title, `text-[15px] sm:text-base` process description, `text-sm sm:text-[15px]` Masuk/Keluar pills).
  - Bottom explanation: `slide.machines` expandable cards (first expanded by default, `text-base sm:text-lg font-bold` summary, `text-[15px] sm:text-base` Fungsi / Cara Kerja / Poin Penting, `text-sm` component chips).
- **`cases`:**
  - Top visual stage: Defect cards (`text-base sm:text-lg font-bold` title, `text-[15px] sm:text-base` Gejala / Penyebab / Pencegahan) + Cause-Effect table (`text-[15px] sm:text-base`).
  - Bottom explanation: **Simulasi Pikiran PE Intern** scenario card (`text-lg sm:text-xl font-bold`, situation `text-base sm:text-[17px]`, numbered steps `text-base sm:text-[17px]`).
- **`check`:**
  - Top stage: **Poin Wajib Diingat** (`text-base sm:text-[18px] font-medium text-heading`) + Interactive **Tes Cepat** click-to-reveal cards (`text-base font-semibold` question, `text-[15px] sm:text-base` hint).
  - Bottom action area: **Langsung Praktik** lab card (if `slide.relatedLab`), prominent Mark Complete callout card, and collapsible **Sumber & Batasan Informasi** footer (`text-sm` readable body).

- [ ] **Step 5: Refactor `src/components/learning/LessonContentView.tsx` into the Presentation Slide Deck Shell**

Implement:
- Compute `slides = useMemo(() => buildLessonSlides(lesson, content), [lesson, content])`.
- Track `slideIndex` state (reset to `0` on `lesson.id` change) and `outlineOpen` state (reset to `false` on `lesson.id` or `slideIndex` change).
- Derive `safeIndex = clampSlideIndex(slideIndex, slides.length)` and `currentSlide = slides[safeIndex]`.
- Top presentation bar: Lesson code badge (`text-xs sm:text-sm`), duration (`text-sm`), slide counter (`Slide {safeIndex + 1} / {slides.length}`), clickable progress segments (`aria-label` per slide), **Daftar Slide** popover listing all slides with number + label (closes on Escape or selection), and `Tandai Selesai` toggle button.
- Stage container (`ref={stageRef}`) rendering `<PresentationSlideBody key={`${lesson.id}-${currentSlide.id}`} ... />` with `.slide-enter`.
- Bottom presentation bar:
  - Left: `← Slide Sebelumnya` (steps back when `safeIndex > 0`, or links to `previousLesson` / module summary on Slide 1).
  - Center: Current slide label (`{safeIndex + 1}/{slides.length} · {currentSlide.navLabel}`) + subtle keyboard hint (`← →`).
  - Right: `Lanjut →` button when `safeIndex < slides.length - 1`; on the final slide, `Materi Berikutnya →` link to `nextLesson` (or `Lanjut ke Modul Lainnya` if last lesson in module).
- Global `keydown` listener for `ArrowLeft` / `ArrowRight` guarded by `shouldHandleSlideArrowKey(e.target, Boolean(document.querySelector('[role="dialog"]')))`, scrolling smoothly to top of presentation deck when changing slides.

- [ ] **Step 6: Run full test suite and TypeScript build**

Run: `npm run verify`  
Expected: All Vitest suites PASS and `tsc -b && vite build` succeeds cleanly.

- [ ] **Step 7: Commit Task 3**

```bash
git add -- src/utils/presentationKeyboard.ts src/utils/__tests__/presentationKeyboard.test.ts src/components/learning/PresentationSlideBody.tsx src/components/learning/LessonContentView.tsx
git commit -m "feat: rebuild lesson viewer as interactive visual-first presentation deck" -- src/utils/presentationKeyboard.ts src/utils/__tests__/presentationKeyboard.test.ts src/components/learning/PresentationSlideBody.tsx src/components/learning/LessonContentView.tsx
```

---

### Task 4: Widescreen Presentation Stage & Module/Dashboard Typography Polish

**Files:**
- Modify: `src/pages/ModuleDetailPage.tsx`
- Modify: `src/components/learning/ModuleDetailHeader.tsx`
- Modify: `src/components/dashboard/WelcomeSection.tsx`
- Modify: `src/components/dashboard/ModuleCard.tsx`
- Modify: `src/pages/DashboardPage.tsx`

**Interfaces:**
- Consumes: `LessonContentView` from `../components/learning/LessonContentView`.
- Produces: Default-collapsed desktop lesson rail (`useState(true)`) on lesson reading view for full widescreen presentation canvas, plus cohesive `14px–18px` readable typography across lesson rail, module overview cards, module header, and dashboard.

- [ ] **Step 1: Update `src/pages/ModuleDetailPage.tsx`**

- Default `railCollapsed` to `true` (`const [railCollapsed, setRailCollapsed] = useState(true);`) so opening any lesson immediately gives full widescreen presentation width, with the top utility strip showing `Daftar Materi (N)` and `Ringkasan Modul` in clean `text-sm` buttons.
- Upgrade lesson rail items from `text-xs` / `text-[10px]` to `text-sm` / `text-xs`.
- Upgrade Module Overview lesson cards: title `text-base font-bold`, summary `text-sm leading-relaxed` (replacing `text-xs`), lesson code `text-xs`, action link `text-sm font-semibold`.
- Upgrade Objectives list (`text-[15px] leading-relaxed`), Scope notes (`text-sm leading-relaxed`, heading label `text-xs`), and Sticky TOC (`text-sm`).

- [ ] **Step 2: Harmonize typography in `ModuleDetailHeader.tsx`, `WelcomeSection.tsx`, `ModuleCard.tsx`, and `DashboardPage.tsx`**

- `ModuleDetailHeader.tsx`: overview `text-base leading-relaxed`, progress labels `text-sm`, statusNote `text-sm`.
- `WelcomeSection.tsx`: body copy `text-base sm:text-[17px] leading-relaxed`, continue card labels `text-sm`, lesson title `text-lg font-bold`.
- `ModuleCard.tsx`: title `text-base sm:text-lg font-bold`, description `text-sm sm:text-[15px] leading-relaxed`, metadata `text-xs sm:text-sm`, progress caption `text-xs`.
- `DashboardPage.tsx`: practice card titles `text-base font-semibold`, descriptions `text-sm leading-relaxed`.

- [ ] **Step 3: Run full verification (`npm run verify`)**

Run: `npm run verify`  
Expected: All unit tests PASS, TypeScript compiles with 0 errors, Vite production bundle builds cleanly.

- [ ] **Step 4: Commit Task 4**

```bash
git add -- src/pages/ModuleDetailPage.tsx src/components/learning/ModuleDetailHeader.tsx src/components/dashboard/WelcomeSection.tsx src/components/dashboard/ModuleCard.tsx src/pages/DashboardPage.tsx
git commit -m "feat: default widescreen lesson stage and harmonize app-wide typography" -- src/pages/ModuleDetailPage.tsx src/components/learning/ModuleDetailHeader.tsx src/components/dashboard/WelcomeSection.tsx src/components/dashboard/ModuleCard.tsx src/pages/DashboardPage.tsx
```

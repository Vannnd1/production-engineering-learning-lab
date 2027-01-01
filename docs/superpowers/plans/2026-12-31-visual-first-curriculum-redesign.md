# Visual-First Redesign & 26-Lesson Curriculum Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the UI to a fresh "Modern Technical Studio" aesthetic, rebuild the lesson reading experience around a visual-first 4-tab flow, and consolidate all 48 overlapping lessons into 26 concise, jargon-free core lessons while preserving all 48 interactive diagrams and user progress.

**Architecture:** We extend `LessonContent` with backward-compatible fields (`visualGallery`, `tldr`, `analogy`, `relatedLab`), introduce `LEGACY_LESSON_ID_MAP` to migrate saved progress and redirect legacy URLs safely, refresh the global theme tokens and shell layout in `src/index.css` and `src/components/layout/`, rebuild `LessonContentView` with a top Visual Stage and progressive-disclosure tabs, and rewrite the 4 module datasets into 26 crisp lessons.

**Tech Stack:** React 19, TypeScript (strict), Vite 6, Tailwind CSS v4, React Router 7, Lucide React, Recharts 2, Vitest 5, Playwright.

**Spec:** [2026-12-31-visual-first-curriculum-redesign.md](file:///c:/Users/panpe/Documents/project%20saya/production-engineering-learning-lab/docs/superpowers/specs/2026-12-31-visual-first-curriculum-redesign.md)

## Global Constraints

- Keep existing stack: React 19, TypeScript strict, Vite 6, Tailwind CSS v4, React Router 7, Recharts 2, Vitest 5 — no unnecessary new npm dependencies.
- Preserve all existing features: 7 interactive labs, Improvement Simulator, 5 PE Work Simulation modules, 49 quiz questions, 60 flashcards, Pocket Guide, Global Search (`Ctrl+K`), and JSON backup/restore.
- Preserve all 48 interactive visual/diagram components across the 26 lessons via `visualGallery` (zero diagrams dropped).
- Never invent internal PT Panasonic Manufacturing Indonesia SOPs, machine brands, or proprietary parameters; keep source separation accessible in a collapsible footer.
- Honor `prefers-reduced-motion` and never use `transition: all` or animate layout properties (`width`, `height`, `top`, `left`).
- Run `npm.cmd run verify` (Vitest + TypeScript + Vite build) and Playwright visual/console verification before declaring completion.

## Review Focus

- **Legacy localStorage & Backup Restore:** A returning user with old completed IDs (e.g., `m01-l08`, `m02-l12`, `m04-l12`) or a restored JSON backup must see deduplicated, valid progress mapped to the new 26 IDs without crashes or >100% completion.
- **Legacy Deep Links & Bookmarks:** Navigating directly to an old lesson URL like `/modules/refrigerator-manufacturing-process/m01-l08` or `/modules/industrial-machines-and-automation/m02-l12` must redirect cleanly to the mapped module and lesson ID (including cross-module `m02-l12` → `m04-l03`).
- **Tab Reset on Lesson Navigation:** Switching from one lesson to the next in `LessonContentView` must reset the active visual tab to index `0`, active study tab to `'concept'`, and clear any expanded glossary chip.
- **Empty Optional Sections:** Lessons without machines or physical workflows (e.g., KPI/SQCD conceptual lessons) must hide the `Proses & Mesin` tab gracefully instead of rendering empty shells or forced fake machine cards.
- **Mobile & Dark Mode Readability:** At 390px mobile width and in dark mode, the Visual Stage pill switcher, 4-tab bar, and 68ch reading column must have zero horizontal overflow and ≥4.5:1 text contrast.

---

### Task 1: Design System Tokens, Typography & App Shell Refresh

**Files:**
- Modify: `index.html`
- Modify: `src/index.css`
- Modify: `src/hooks/usePreferences.ts`
- Modify: `src/components/layout/AppSidebar.tsx`
- Modify: `src/components/layout/AppHeader.tsx`
- Modify: `src/components/layout/AppLayout.tsx`
- Modify: `src/components/dashboard/WelcomeSection.tsx`
- Modify: `src/pages/DashboardPage.tsx`
- Modify: `src/components/learning/ModuleCard.tsx`

**Interfaces:**
- Produces: Semantic CSS custom properties (`--surface-app`, `--surface-card`, `--surface-muted`, `--color-brand` = `#0f766e` light / `#2dd4bf` dark, `--font-display`, `--font-sans`, `--font-mono`), `.tab-panel-enter` motion utility, and `data-theme-switching` flash guard in `usePreferences.ts`.

- [ ] **Step 1: Add `Plus Jakarta Sans` font and clean theme tokens**
  Update `index.html` to load `Plus Jakarta Sans:wght@500;600;700` alongside `Inter` and `JetBrains Mono`. Update `src/index.css` with the Modern Technical Studio palette (warm alabaster `#F6F7F5` light, deep graphite `#0E1217` dark, Precision Teal brand accent `#0F766E` / dark `#2DD4BF`, Signal Amber `#D97706`), explicit reading rhythm helper (`.reading-prose` with `max-w-[68ch]`), `.tab-panel-enter` animation using `cubic-bezier(0.22, 1, 0.36, 1)` on `opacity`/`transform`, and `[data-theme-switching] * { transition: none !important; }`. Fix the `prefers-reduced-motion` block so it disables spatial transforms and loops without stripping color/opacity feedback.

- [ ] **Step 2: Prevent theme-switch transition flash**
  Update `src/hooks/usePreferences.ts` so toggling theme sets `document.documentElement.dataset.themeSwitching = 'true'`, forces a reflow, applies the `.dark` class, and removes the attribute on `requestAnimationFrame`.

- [ ] **Step 3: Declutter Sidebar, Header, Dashboard & ModuleCard**
  - In `AppSidebar.tsx`: group `NAV_ITEMS` into 3 clean sections (`Belajar`, `Praktik & Lab`, `Evaluasi & Alat`), remove noisy `Aktif`/`Baru` badges, update subtitle to dynamic `${LESSONS.length} Materi Inti`, and adopt semantic brand tokens (`bg-brand`, `text-brand`) instead of hardcoded `#2563EB`/`#0F172A`.
  - In `AppHeader.tsx` & `AppLayout.tsx`: refine subtle surface elevation, remove repetitive footer jargon, ensure crisp keyboard focus styles.
  - In `WelcomeSection.tsx`, `DashboardPage.tsx`, and `ModuleCard.tsx`: streamline hero copy to reflect the 26 concise visual-first lessons (~2,5–3 jam), remove redundant disclaimer/info cards cluttering the home page, and replace hardcoded `#2563EB` accents with brand tokens.

- [ ] **Step 4: Verify TypeScript and build**
  Run: `npm.cmd run build`
  Expected: Exit code 0 with zero TypeScript errors.

---

### Task 2: Curriculum Schema, Legacy ID Migration & Cross-Reference Sync

**Files:**
- Modify: `src/types/learning.ts`
- Modify: `src/data/lessons.ts`
- Modify: `src/data/modules.ts`
- Modify: `src/utils/storage.ts`
- Modify: `src/data/quizBank.ts`
- Modify: `src/data/references.ts`
- Modify: `src/data/improvementScenarios.ts`
- Modify: `src/data/visuals/coverageAudit.ts`
- Modify: `src/pages/LineBalancingPage.tsx`
- Modify: `src/pages/OeeCalculatorPage.tsx`
- Modify: `src/pages/PanasonicManufacturingPage.tsx`
- Modify: `src/pages/AchievementSummaryPage.tsx`
- Modify: `src/pages/ModuleDetailPage.tsx`
- Test: `src/utils/__tests__/visualCoverage.test.ts`
- Test: `src/utils/__tests__/v1Release.test.ts`
- Create: `src/utils/__tests__/curriculumMigration.test.ts`

**Interfaces:**
- Produces in `src/types/learning.ts`:
  - `VisualGalleryItem = { key: DiagramKey; label: string; caption: string }`
  - Optional fields on `LessonContent`: `visualGallery?: VisualGalleryItem[]`, `tldr?: string[]`, `analogy?: { title: string; text: string }`, `relatedLab?: { label: string; to: string; description: string }`.
- Produces in `src/data/lessons.ts`:
  - `LESSONS` (26 items: 7 + 7 + 6 + 6)
  - `LEGACY_LESSON_ID_MAP: Record<string, string>` (maps all 48 legacy IDs to the 26 canonical IDs)
  - `resolveLessonId(id: string): string | undefined`
  - `getLessonRouteById(id: string): string | undefined`
- Produces in `src/utils/storage.ts`:
  - `normalizeProgress(progress: ProgressStorageSchema): ProgressStorageSchema` (used by `readProgress()` and backup restore consumers).

- [ ] **Step 1: Write failing tests for 26-lesson curriculum, legacy ID migration, and 48-visual coverage**
  Create `src/utils/__tests__/curriculumMigration.test.ts` verifying:
  - `LESSONS` has exactly 26 entries (`mod-01`: 7, `mod-02`: 7, `mod-03`: 6, `mod-04`: 6).
  - `resolveLessonId('m01-l08') === 'm01-l04'`, `resolveLessonId('m02-l12') === 'm04-l03'`, `resolveLessonId('m04-l12') === 'm04-l06'`, and unknown IDs return `undefined`.
  - `normalizeProgress` maps `['m01-l01', 'm01-l02', 'm02-l12', 'invalid-id']` into deduplicated `['m01-l01', 'm04-l03']` and maps `lastAccessedLessonId: 'm02-l12'` to `'m04-l03'` with `lastAccessedModuleSlug: 'production-control-and-maintenance'`.
  - Every `quizBank` question, `reference` relatedLessonId, and `improvementScenario` lesson link resolves to a valid ID in the 26 `LESSONS`.
  Update `src/utils/__tests__/visualCoverage.test.ts` to assert:
  - Every lesson in `LESSONS` (26) is audited and implemented.
  - All 48 unique `diagramKey` visuals remain assigned across the 26 lessons (via `diagramKey` + `additionalDiagramKeys`).
  Update `src/utils/__tests__/v1Release.test.ts` lesson count assertion from `48` to `26`.

- [ ] **Step 2: Run tests to verify they fail**
  Run: `npm.cmd test`
  Expected: FAIL on `curriculumMigration.test.ts`, `visualCoverage.test.ts`, and `v1Release.test.ts`.

- [ ] **Step 3: Implement schema, 26-lesson registry, migration helper, and redirect**
  - Extend `LessonContent` in `src/types/learning.ts`.
  - Update `src/data/lessons.ts` with the 26 canonical lessons, `LEGACY_LESSON_ID_MAP`, `resolveLessonId`, and `getLessonRouteById`.
  - Update `src/data/modules.ts` metadata (`topicCount`, `estimatedMinutes`, `topics`, descriptions) to match the 26 lessons (~170–185 min total).
  - Add `normalizeProgress()` in `src/utils/storage.ts` and invoke it in `readProgress()`.
  - Update `ModuleDetailPage.tsx` so an incoming legacy `lessonId` param automatically redirects via `<Navigate replace />` to the canonical route (including cross-module `m02-l12` → `/modules/production-control-and-maintenance/m04-l03`).
  - Remap lesson IDs in `quizBank.ts`, `references.ts`, `improvementScenarios.ts`, `coverageAudit.ts`, `LineBalancingPage.tsx`, `OeeCalculatorPage.tsx`, `PanasonicManufacturingPage.tsx`, and `AchievementSummaryPage.tsx`.

- [ ] **Step 4: Run tests to verify Task 2 passes**
  Run: `npm.cmd test`
  Expected: PASS across all test files.

---

### Task 3: Visual-First, Anti-Burnout `LessonContentView` Redesign

**Files:**
- Modify: `src/components/learning/LessonContentView.tsx`
- Modify: `src/pages/ModuleDetailPage.tsx`
- Create: `src/components/learning/LessonVisualStage.tsx`
- Create: `src/components/learning/InteractiveGlossaryStrip.tsx`

**Interfaces:**
- Consumes: `LessonContent` (including `visualGallery`, `tldr`, `analogy`, `relatedLab`), `LessonDiagram`.
- Produces:
  - `LessonVisualStage({ primaryKey, primaryCaption, secondaryKey, secondaryCaption, gallery })` — top visual showcase with crisp pill tabs when >1 visual exists.
  - `InteractiveGlossaryStrip({ items: GlossaryTerm[] })` — compact clickable term chips that reveal plain-language meaning + example inline without bulky boxes.
  - Rebuilt `LessonContentView` with Header → Hero Visual Stage → Inti 30 Detik + Analogi → 4 Focused Study Tabs (`Pahami Konsep`, `Proses & Mesin` [conditional], `Masalah & Kasus PE`, `Cek Paham`) → Collapsible Source Footer → Sticky/Bottom Navigation.

- [ ] **Step 1: Build `LessonVisualStage.tsx` and `InteractiveGlossaryStrip.tsx`**
  - `LessonVisualStage` builds the normalized visual list from `gallery ?? [primary, optional secondary]`, resets selected index on `lessonKey` change, renders clean pill buttons (`min-h-[36px]`, horizontal scroll safe on mobile) when >1 visual, and wraps `LessonDiagram` cleanly.
  - `InteractiveGlossaryStrip` displays clickable term pills; clicking a chip reveals a single concise definition card below the strip with `.tab-panel-enter` animation.

- [ ] **Step 2: Rebuild `LessonContentView.tsx` with 4-Tab Progressive Disclosure**
  - Reset active tab (`'concept'`) and visual index whenever `lesson.id` changes.
  - Render Header (code pill, duration, title, 1-line summary, tactile `Tandai Selesai` button).
  - Render `LessonVisualStage` immediately below header, followed by a clean 2-part **Inti 30 Detik** (3 short bullet takeaways from `tldr ?? takeaways.slice(0, 3)`) + **Analogi Sederhana** (when `analogy` is present).
  - Render 4 focus tabs (keyboard-accessible `role="tablist"`, `aria-selected`, smooth `.tab-panel-enter` swap):
    1. `Pahami Konsep`: readable `reading-prose` (`max-w-[68ch]`), `InteractiveGlossaryStrip`, clean comparison tables when present.
    2. `Proses & Mesin` *(only shown when `workflow.length > 0 || machines.length > 0`)*: compact numbered flow + collapsible machine cards.
    3. `Masalah & Kasus PE`: concise defect cards + compact cause-effect table (if present) + 1 focused PE field scenario (removing repetitive `coreQuestions` and `pillars` walls).
    4. `Cek Paham`: concise takeaways + interactive reveal quiz cards + optional `relatedLab` CTA button.
  - Move `panasonicContext` and `sources` into a single collapsed `<details>` bar (`Sumber & Batasan Informasi`) at the bottom so credibility is preserved without visual clutter.
  - Polish `ModuleDetailPage.tsx` sidebar/drawer rail and module overview cards to match the new Modern Technical Studio aesthetic.

- [ ] **Step 3: Verify TypeScript and build**
  Run: `npm.cmd run build`
  Expected: Exit code 0.

---

### Task 4: Rewrite Module 01 & Module 02 into 14 Concise, Visual-First Lessons

**Files:**
- Modify: `src/data/module01/index.ts`, `src/data/module01/part1.ts`, `src/data/module01/part2.ts` (and clean unused `part3.ts`/`part4.ts` or keep lazy-split cleanly into 2 chunks)
- Modify: `src/data/module02/index.ts`, `src/data/module02/part1.ts`, `src/data/module02/part2.ts`

**Interfaces:**
- Consumes: `LessonContent` schema and `LESSONS` IDs (`m01-l01`..`m01-l07`, `m02-l01`..`m02-l07`).
- Produces: Complete, deduplicated, plain-Indonesian `LessonContent` entries for all 14 lessons in Modules 01 and 02, each with `visualGallery` covering all 24 Module 01–02 diagrams, `tldr` (3 crisp bullets), `analogy` (relatable real-world analogy), concise `technicalExplanation` (2–3 short paragraphs max per heading), and `relatedLab` links where applicable.

- [ ] **Step 1: Rewrite Module 01 (`m01-l01`..`m01-l07`)**
  Consolidate the 12 old lessons into 7 crisp, conversational, visual-first lessons with `visualGallery` retaining all 13 Module 01 diagrams (`fridge-components`, `pmi-flow`, `refrigeration-cycle`, `vacuum-forming`, `inner-liner-thermoforming`, `liner-assembly`, `sheet-metal`, `pu-foaming`, `cabinet-cross-section`, `door-assembly`, `final-assembly`, `quality-testing`, `packing-flow`). Link `m01-l01` and `m01-l06` to `/interactive-lab/refrigerator-process`. Update `src/data/module01/index.ts` loader map to match `m01-l01`..`m01-l07`.

- [ ] **Step 2: Rewrite Module 02 (`m02-l01`..`m02-l07`)**
  Consolidate 11 lessons (`02.01`–`02.11`) into 7 crisp lessons (`m02-l01`..`m02-l07`), with `visualGallery` retaining all 11 Module 02 diagrams (`troubleshooting-compare` moves cleanly to `m04-l03`). Use everyday analogies (e.g., Pneumatik = pompa ban cepat & ringan, Hidrolik = dongkrak mobil kuat & pelan; PLC Scan Cycle = loop `while(true)` di pemrograman untuk mahasiswa Informatika). Link `m02-l04` & `m02-l05` to `/interactive-lab/conveyor-plc`. Update `src/data/module02/index.ts`.

- [ ] **Step 3: Verify build and loader resolution**
  Run: `npm.cmd run build`
  Expected: Exit code 0.

---

### Task 5: Rewrite Module 03 & Module 04 into 12 Concise, Visual-First Lessons

**Files:**
- Modify: `src/data/module03/index.ts`, `src/data/module03/part1.ts`, `src/data/module03/part2.ts`
- Modify: `src/data/module04/index.ts`, `src/data/module04/part1.ts`, `src/data/module04/part2.ts`
- Test: Add content-integrity test in `src/utils/__tests__/curriculumMigration.test.ts` that loads all 26 lessons asynchronously via `loadAnyLessonContent` and verifies every lesson has `tldr`, `analogy`, non-empty `visualGallery`, and covers all 48 unique diagram keys across the entire curriculum.

**Interfaces:**
- Consumes: `LessonContent` schema and `LESSONS` IDs (`m03-l01`..`m03-l06`, `m04-l01`..`m04-l06`).
- Produces: Complete, deduplicated, plain-Indonesian `LessonContent` entries for all 12 lessons in Modules 03 and 04, covering all remaining 24 diagrams (`pe-sqcd` through `loto-concept` plus `troubleshooting-compare`), omitting forced `machines` arrays on purely analytical/KPI lessons so the UI stays uncluttered.

- [ ] **Step 1: Rewrite Module 03 (`m03-l01`..`m03-l06`)**
  Consolidate 12 lessons into 6 crisp lessons with concrete numerical examples, everyday analogies (e.g., antrean kasir untuk WIP/Little's Law, tol menyempit untuk Bottleneck), direct `relatedLab` CTAs (`/interactive-lab/line-balancing` on `m03-l04`, `/interactive-lab/oee-calculator` on `m03-l05`, `/improvement-simulator` on `m03-l06`), and zero fake machine cards on pure concept lessons. Update `src/data/module03/index.ts`.

- [ ] **Step 2: Rewrite Module 04 (`m04-l01`..`m04-l06`)**
  Consolidate 12 lessons (+ `troubleshooting-compare` from old `m02-l12`) into 6 crisp lessons, preserving verified calculations (Target 500 / Aktual 420 / Defect 18 / Downtime 65 mnt; MTBF 48 jam / MTTR 2 jam) and linking to `/work-simulation/dashboard`, `/work-simulation/maintenance`, and `/interactive-lab/troubleshooting`. Update `src/data/module04/index.ts`.

- [ ] **Step 3: Add async full-curriculum integrity test**
  Extend `src/utils/__tests__/curriculumMigration.test.ts` to dynamically load all 26 lessons via `loadAnyLessonContent`, assert every lesson resolves, has `tldr.length >= 2`, `analogy`, and that the union of all `visualGallery`/`diagramKey` entries includes all 48 unique diagrams.

- [ ] **Step 4: Run full unit tests & production build**
  Run: `npm.cmd run verify`
  Expected: All test suites PASS and `vite build` succeeds with exit code 0.

---

### Task 6: Live Browser Verification (Playwright Desktop + Mobile, Light + Dark)

**Files:**
- Scratch verification script in artifact scratch directory (not committed to repo)

- [ ] **Step 1: Run dev server and Playwright end-to-end verification**
  Test against live `http://localhost:5173`:
  - Desktop (1280×800) & Mobile (390×844), Light & Dark mode.
  - Routes: `/`, `/modules`, `/modules/refrigerator-manufacturing-process/m01-l01`, `/modules/industrial-machines-and-automation/m02-l03`, `/modules/production-engineering-fundamentals/m03-l05`, `/modules/production-control-and-maintenance/m04-l03`, and legacy redirect `/modules/industrial-machines-and-automation/m02-l12` → `/modules/production-control-and-maintenance/m04-l03`.
  - Interact with Visual Stage switcher pills, 4 focus study tabs, interactive glossary chips, and `Tandai Selesai` button.
  - Assert zero console errors, zero page errors, zero horizontal overflow (`scrollWidth <= innerWidth + 1`).
  - Capture screenshots of Home and Lesson view (desktop & mobile) and inspect them visually with `read_file`.

- [ ] **Step 2: Fix any visual or interaction defect discovered and re-verify**
  Run `npm.cmd run verify` after any final polish.

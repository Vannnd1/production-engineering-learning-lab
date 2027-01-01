# Presentation-Style Lesson Deck & Typography Overhaul — Design Spec

**Date:** 2027-01-01  
**Status:** Approved by user  
**Scope:** Lesson presentation experience across all 26 core lessons (4 modules) + app-wide reading & visual-panel typography hierarchy.

---

## 1. Intent & Why

Learners reported two core blockers when studying in Production Engineering Learning Lab:
1. **Poor typographic readability:** Critical instructional copy (component explanations, diagram captions, relationship notes, tables, glossary examples, workflow inputs/outputs, and lesson descriptions) renders too small (`9px–12px` in visual panels/diagrams and `14px–15px` for main reading text), making important concepts hard to scan and visually fatiguing.
2. **Low material retention:** Lessons currently present a single top visual followed by a long vertical tabbed document. Once the learner scrolls down to read explanations, the visual disappears off-screen and dense multi-block content competes for attention at once.

**Success looks like:** Opening any lesson feels like stepping through a crisp, visual-first keynote presentation—every slide showcases a large visual or structured visual stage on top, followed immediately by concise, high-contrast, comfortably large explanation text underneath, navigated slide-by-slide.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- Transform every lesson (all 26 lessons across Modules 01–04) into an interactive **step-by-step Slide Deck** (4–7 focused slides per lesson) derived directly from existing structured lesson data (`LessonContent`).
- Prioritize **Visual on Top → Clear Explanation Underneath** on every slide, preserving all 48 unique interactive diagrams and 3D visual assets.
- Overhaul typography across lesson slides, visual explanation panels (`ComponentInfoPanel`, `VisualFrame`, `LessonDiagram`, `ProcessFlowDiagram`, `RealisticHotspotViewer`, `VisualLegend`, `InteractiveGlossaryStrip`), module overview, lesson rail, and dashboard cards so no important reading text falls below `15px–16px` (`16px–18px` for primary explanations, `24px–30px` for slide titles).
- Collapse the left lesson rail by default on desktop lesson view so the presentation stage gets full widescreen width (with one-click toggle to reopen).
- Support smooth keyboard (`ArrowLeft` / `ArrowRight`) and button/dot navigation across slides, resetting to Slide 1 on lesson change.

### Non-Goals
- Rewriting the educational copy of all 26 lesson data files (the structured data already contains `visualGallery`, `tldr`, `analogy`, `glossary`, `technicalExplanation`, `workflow`, `machines`, `defects`, `causeEffectAnalysis`, `scenario`, `takeaways`, `knowledgePreview`, and `relatedLab`).
- Changing routing URLs, progress storage schema, or removing any existing diagrams/labs.

### Anti-Goals
- Dropping any of the 48 diagrams or hiding lesson content without access.
- Keeping `10px–12px` font sizes for instructional explanations, tables, or hotspot labels.
- Letting keyboard shortcuts (`ArrowLeft`/`ArrowRight`) hijack arrow keys when the user is typing in an input, textarea, select, or pressing inside a modal/fullscreen viewer.

---

## 3. Approaches Considered

1. **Interactive Slide Deck per Lesson (Chosen)**
   - Automatically decomposes each lesson's structured `LessonContent` into 4–7 focused slides (`Overview`, `Concept & Visuals`, optional `Process & Machines`, `Problems & PE Case`, `Check & Practice`).
   - *Trade-off:* Requires a deterministic slide-builder layer and slide navigation controls, but eliminates scrolling walls of text and keeps each visual directly paired with its explanation.
2. **Vertical Scroll Presentation Sections (Rejected)**
   - Splits the scrollable page into large vertical visual-then-text bands without slide controls.
   - *Trade-off:* Simpler navigation, but still presents the entire lesson vertically at once and does not create the focused "one idea per screen" presentation rhythm the learner asked for.

---

## 4. Approved Design & Constraints

### Global Typography & Contrast Floor
- **Primary body/contrast:** Deepen light-mode body ink (`--text-body: #24303c`) and brighten dark-mode body ink (`--text-body: #d5dee8`) in `src/index.css` for crisp reading contrast.
- **Presentation Type Scale:**
  - Slide Hero Title: `24px–30px` (`text-2xl sm:text-[30px] font-extrabold leading-tight`)
  - Slide Section Heading: `20px–24px` (`text-xl sm:text-2xl font-bold leading-snug`)
  - Primary Explanation / Takeaway Copy: `16px–18px` (`text-base sm:text-[18px] leading-[1.75]`)
  - Component Info / Cards / Tables / Process Steps: `15px–16px` (`text-[15px] sm:text-base leading-relaxed`)
  - Captions / Examples / Supporting Notes: `14px–15px` (`text-sm sm:text-[15px] leading-relaxed`)
  - Metadata chips / Hotspot labels / Legend items: minimum `12px` (`text-xs`) — remove sub-12px (`8.5px–11px`) text on readable labels.

### Slide Deck Structure (`buildLessonSlides`)
Every lesson produces an ordered array of `LessonSlide` items:
1. **`overview` ("Gambaran Besar"):** Primary visual (`gallery[0]`) on top → Lesson title, summary, and 3 large `Inti Cepat` points underneath.
2. **`concept` ("Konsep & Visual"):** Pairs remaining `visualGallery` items (`gallery.slice(1)`) with `technicalExplanation` blocks. First concept slide also includes `analogy` callout (visual anchor when a lesson has only 1 gallery visual), `introduction`, and `InteractiveGlossaryStrip`. Any additional gallery visuals beyond the explanation count render as dedicated visual-spotlight slides so every diagram in `visualGallery` is showcased.
3. **`process` ("Alur Proses & Mesin")** *(included when `workflow.length > 0 || machines.length > 0`)*: Visual numbered flow pipeline on top → machine breakdown cards underneath.
4. **`cases` ("Masalah & Kasus PE"):** Defect & cause-effect structured visual cards on top → PE intern field scenario steps underneath.
5. **`check` ("Cek Paham & Praktik"):** Key takeaways + interactive click-to-reveal quick check questions on top → Related Lab CTA, collapsible verified sources footer, and Mark Complete / Next Lesson navigation underneath.

### Presentation Controls & Layout
- **Top Slide Bar:** Lesson code badge, slide counter (`Slide X / N`), clickable progress dots/segments, slide outline popover ("Daftar Slide") to jump directly to any slide, and `Tandai Selesai` button.
- **Bottom Slide Footer:** Large `← Slide Sebelumnya` button, current slide title indicator, and `Lanjut →` button (on the final slide, offers `Materi Berikutnya →` if available).
- **Keyboard Navigation:** `ArrowLeft` / `ArrowRight` step through slides when no form input/editable element is focused and no modal dialog (`[role="dialog"]`) is open.
- **Widescreen Stage:** `ModuleDetailPage` starts with `railCollapsed = true` on lesson view so the presentation canvas spans full width by default, with a clear `Daftar Materi` button to open the rail anytime.

### Left to the Builder
- Exact spacing, responsive breakpoints, subtle slide-enter animation, and icon choices consistent with the existing teal/slate studio design system (`--accent-brand`, `lucide-react`).

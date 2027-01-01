import type {
  CauseEffectItem,
  DefectItem,
  ExplanationBlock,
  GlossaryTerm,
  Lesson,
  LessonAnalogy,
  LessonContent,
  MachineDetail,
  RelatedLabLink,
  VisualGalleryItem,
  WorkflowStep,
} from '../types/learning';

export type LessonSlideKind = 'overview' | 'concept' | 'process' | 'cases' | 'check';

export interface OverviewSlide {
  id: string;
  kind: 'overview';
  navLabel: string;
  title: string;
  subtitle: string;
  visual: VisualGalleryItem;
  quickPoints: string[];
}

export interface ConceptSlide {
  id: string;
  kind: 'concept';
  navLabel: string;
  title: string;
  visual?: VisualGalleryItem;
  introduction?: string[];
  analogy?: LessonAnalogy;
  glossary?: GlossaryTerm[];
  block?: ExplanationBlock;
}

export interface ProcessSlide {
  id: string;
  kind: 'process';
  navLabel: string;
  title: string;
  workflow: WorkflowStep[];
  machines: MachineDetail[];
}

export interface CasesSlide {
  id: string;
  kind: 'cases';
  navLabel: string;
  title: string;
  defects: DefectItem[];
  causeEffectAnalysis: CauseEffectItem[];
  scenario: LessonContent['productionEngineering']['scenario'];
  peSummary: string;
}

export interface CheckSlide {
  id: string;
  kind: 'check';
  navLabel: string;
  title: string;
  takeaways: string[];
  knowledgePreview: LessonContent['knowledgePreview'];
  relatedLab?: RelatedLabLink;
}

export type LessonSlide =
  | OverviewSlide
  | ConceptSlide
  | ProcessSlide
  | CasesSlide
  | CheckSlide;

/**
 * Resolves the ordered visual items for a lesson, falling back to primary
 * and optional secondary diagram fields when `visualGallery` is absent or empty.
 */
export function resolveLessonVisuals(content: LessonContent): VisualGalleryItem[] {
  if (content.visualGallery && content.visualGallery.length > 0) {
    return content.visualGallery;
  }

  const visuals: VisualGalleryItem[] = [
    {
      key: content.diagramKey,
      label: 'Visual Utama',
      caption: content.diagramCaption,
    },
  ];

  if (content.secondaryDiagramKey) {
    visuals.push({
      key: content.secondaryDiagramKey,
      label: 'Visual Pendukung',
      caption: content.secondaryDiagramCaption ?? content.diagramCaption,
    });
  }

  return visuals;
}

/**
 * Deterministically builds an ordered slide deck from a lesson and its content.
 */
export function buildLessonSlides(lesson: Lesson, content: LessonContent): LessonSlide[] {
  const visuals = resolveLessonVisuals(content);
  const quickPoints =
    content.tldr && content.tldr.length > 0
      ? content.tldr
      : content.takeaways.slice(0, 3);

  const slides: LessonSlide[] = [
    {
      id: 'overview',
      kind: 'overview',
      navLabel: 'Gambaran Besar',
      title: lesson.title,
      subtitle: lesson.summary,
      visual: visuals[0],
      quickPoints,
    },
  ];

  const extraVisuals = visuals.slice(1);
  const blocks = content.technicalExplanation;
  const conceptCount = Math.max(1, extraVisuals.length, blocks.length);

  for (let i = 0; i < conceptCount; i += 1) {
    const visual = extraVisuals[i];
    const block = blocks[i];
    const title = block?.heading ?? visual?.label ?? 'Pahami Konsep Inti';
    const navLabel =
      visual?.label ?? (i === 0 ? 'Konsep Inti' : `Konsep ${i + 1}`);

    const conceptSlide: ConceptSlide = {
      id: `concept-${i + 1}`,
      kind: 'concept',
      navLabel,
      title,
      visual,
      block,
    };

    if (i === 0) {
      conceptSlide.introduction = content.introduction;
      conceptSlide.analogy = content.analogy;
      conceptSlide.glossary = content.glossary;
    }

    slides.push(conceptSlide);
  }

  const hasWorkflow = content.workflow.length > 0;
  const hasMachines = content.machines.length > 0;

  if (hasWorkflow || hasMachines) {
    const processTitle =
      hasWorkflow && hasMachines
        ? 'Urutan Proses & Mesin Utama'
        : hasWorkflow
          ? 'Urutan Langkah Kerja'
          : 'Mesin & Peralatan Utama';

    slides.push({
      id: 'process',
      kind: 'process',
      navLabel: 'Proses & Mesin',
      title: processTitle,
      workflow: content.workflow,
      machines: content.machines,
    });
  }

  slides.push({
    id: 'cases',
    kind: 'cases',
    navLabel: 'Masalah & Kasus',
    title: 'Masalah Lapangan & Pola Pikir PE',
    defects: content.defects,
    causeEffectAnalysis: content.causeEffectAnalysis ?? [],
    scenario: content.productionEngineering.scenario,
    peSummary: content.productionEngineering.summary,
  });

  slides.push({
    id: 'check',
    kind: 'check',
    navLabel: 'Cek Paham',
    title: 'Ringkasan & Cek Pemahaman',
    takeaways: content.takeaways,
    knowledgePreview: content.knowledgePreview,
    relatedLab: content.relatedLab,
  });

  return slides;
}

/**
 * Clamps a slide index within `[0, totalSlides - 1]`, returning `0` for empty decks
 * or non-finite values.
 */
export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0 || !Number.isFinite(index)) {
    return 0;
  }
  return Math.max(0, Math.min(totalSlides - 1, Math.trunc(index)));
}

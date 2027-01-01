import type { Lesson, LessonContent } from '../types/learning';

export type LessonSectionId =
  | 'objectives'
  | 'visual'
  | 'concept'
  | 'how'
  | 'application'
  | 'pe'
  | 'practice'
  | 'check'
  | 'summary'
  | 'next';

export interface LessonStep {
  id: string;
  section: LessonSectionId;
  sectionNumber: number;
  navLabel: string;
  title: string;
  conceptIndex?: number;
}

export const SECTION_LABELS: Record<LessonSectionId, string> = {
  objectives: 'Tujuan Belajar',
  visual: 'Pengenalan Visual',
  concept: 'Pahami Konsep',
  how: 'Cara Kerja',
  application: 'Aplikasi Industri',
  pe: 'Perspektif PE',
  practice: 'Latihan Terbimbing',
  check: 'Cek Pemahaman',
  summary: 'Ringkasan',
  next: 'Langkah Berikutnya',
};

export const SECTION_NUMBERS: Record<LessonSectionId, number> = {
  objectives: 1,
  visual: 2,
  concept: 3,
  how: 4,
  application: 5,
  pe: 6,
  practice: 7,
  check: 8,
  summary: 9,
  next: 10,
};

function shouldIncludeHowItWorks(lesson: Lesson, content: LessonContent): boolean {
  if (lesson.lessonType === 'workplace') return true;
  if (lesson.lessonType === 'calculation') {
    return Boolean(
      (content.formulas && content.formulas.length > 0) ||
        content.workedExample ||
        content.inlineCalculator ||
        content.workflow.length > 0,
    );
  }
  return Boolean(
    content.workflow.length > 0 ||
      content.machines.length > 0 ||
      (content.qualityCheckpoints && content.qualityCheckpoints.length > 0),
  );
}

function shouldIncludeApplication(content: LessonContent): boolean {
  return Boolean(
    (content.industrialApplication && content.industrialApplication.length > 0) ||
      content.defects.length > 0 ||
      content.panasonicContext?.generalNote,
  );
}

export function buildLessonSteps(
  lesson: Lesson,
  content: LessonContent,
  questionCount: number,
): LessonStep[] {
  const steps: LessonStep[] = [
    {
      id: 'objectives',
      section: 'objectives',
      sectionNumber: 1,
      navLabel: SECTION_LABELS.objectives,
      title: 'Tujuan Pembelajaran',
    },
    {
      id: 'visual',
      section: 'visual',
      sectionNumber: 2,
      navLabel: SECTION_LABELS.visual,
      title: 'Pengenalan Visual',
    },
  ];

  const blocks = content.technicalExplanation ?? [];
  const conceptCount = Math.max(1, blocks.length);
  for (let i = 0; i < conceptCount; i += 1) {
    steps.push({
      id: conceptCount > 1 ? `concept-${i + 1}` : 'concept',
      section: 'concept',
      sectionNumber: 3,
      navLabel:
        conceptCount > 1 ? `Konsep ${i + 1}` : SECTION_LABELS.concept,
      title: blocks[i]?.heading ?? 'Pahami Konsep Inti',
      conceptIndex: i,
    });
  }

  if (shouldIncludeHowItWorks(lesson, content)) {
    const howTitle =
      lesson.lessonType === 'calculation'
        ? 'Rumus, Contoh Hitungan & Kalkulator'
        : lesson.lessonType === 'workplace'
          ? 'Panduan Menjalankan Simulasi'
          : lesson.lessonType === 'process'
            ? 'Alur Proses & Titik Kontrol Kualitas'
            : 'Cara Kerja & Komponen Utama';
    steps.push({
      id: 'how',
      section: 'how',
      sectionNumber: 4,
      navLabel: SECTION_LABELS.how,
      title: howTitle,
    });
  }

  if (shouldIncludeApplication(content)) {
    steps.push({
      id: 'application',
      section: 'application',
      sectionNumber: 5,
      navLabel: SECTION_LABELS.application,
      title: 'Aplikasi di Industri & Konteks Pabrik',
    });
  }

  steps.push({
    id: 'pe',
    section: 'pe',
    sectionNumber: 6,
    navLabel: SECTION_LABELS.pe,
    title: 'Perspektif Production Engineering',
  });

  steps.push({
    id: 'practice',
    section: 'practice',
    sectionNumber: 7,
    navLabel: SECTION_LABELS.practice,
    title: content.guidedPractice.title || 'Latihan Terbimbing',
  });

  if (questionCount > 0) {
    steps.push({
      id: 'check',
      section: 'check',
      sectionNumber: 8,
      navLabel: SECTION_LABELS.check,
      title: 'Cek Pemahaman',
    });
  }

  steps.push({
    id: 'summary',
    section: 'summary',
    sectionNumber: 9,
    navLabel: SECTION_LABELS.summary,
    title: 'Ringkasan Materi',
  });

  steps.push({
    id: 'next',
    section: 'next',
    sectionNumber: 10,
    navLabel: SECTION_LABELS.next,
    title: 'Langkah Belajar Berikutnya',
  });

  return steps;
}

export function clampStepIndex(index: number, total: number): number {
  if (total <= 0 || !Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(total - 1, Math.trunc(index)));
}

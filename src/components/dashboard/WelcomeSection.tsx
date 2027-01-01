import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Layers } from 'lucide-react';
import type { LearningModule } from '../../types/learning';
import { formatDuration } from '../../utils/progress';
import { ProgressBar } from '../common/ProgressBar';

interface WelcomeSectionProps {
  continueTarget: LearningModule;
  continueHref: string;
  continueLessonTitle: string;
  completedStage2Lessons: number;
  totalStage2Lessons: number;
  completedModules: number;
  totalModules: number;
  introducedTopics: number;
  totalTopics: number;
  inProgressModules: number;
  notStartedModules: number;
  totalEstimatedMinutes: number;
}

export function WelcomeSection({
  continueTarget,
  continueHref,
  continueLessonTitle,
  completedStage2Lessons,
  totalStage2Lessons,
  totalEstimatedMinutes,
}: WelcomeSectionProps) {
  const percent =
    totalStage2Lessons > 0
      ? Math.round((completedStage2Lessons / totalStage2Lessons) * 100)
      : 0;

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface">
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.35fr_0.95fr] lg:items-center">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-muted/80 px-3 py-1 text-xs font-medium text-body sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            <span>Kurikulum Ringkas · Visual-First · {totalStage2Lessons} Materi Inti</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl lg:text-[34px] lg:leading-[1.15]">
            Belajar Production Engineering lewat visual, bukan dinding teks.
          </h2>

          <p className="reading-prose text-base leading-relaxed text-body sm:text-[17px]">
            Dirancang supaya Anda cepat kebayang cara kerja pabrik kulkas, otomasi mesin,
            metrik OEE, dan perawatan mesin — cukup 5–7 menit per materi, lalu langsung praktik di lab.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to={continueHref}
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover active:scale-[0.99] dark:text-slate-950"
            >
              <span>{completedStage2Lessons > 0 ? 'Lanjutkan Belajar' : 'Mulai Belajar Sekarang'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/modules"
              className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
            >
              <BookOpen className="h-4 w-4 text-muted" />
              <span>Lihat 4 Modul</span>
            </Link>
          </div>
        </div>

        {/* Focused Continue Card */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-border-subtle bg-surface-muted/55 p-5">
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-muted">
              Langkah Berikutnya · Modul {continueTarget.number}
            </p>
            <p className="text-lg font-bold leading-snug text-heading">
              {continueLessonTitle}
            </p>
            <p className="text-sm text-muted">{continueTarget.title}</p>
          </div>

          <div className="space-y-2 border-t border-border-subtle pt-3.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-heading">Progres Kurikulum</span>
              <span className="font-mono font-semibold text-brand tabular-nums">
                {completedStage2Lessons}/{totalStage2Lessons} ({percent}%)
              </span>
            </div>
            <ProgressBar
              value={completedStage2Lessons}
              max={totalStage2Lessons}
              tone={percent === 100 ? 'success' : 'brand'}
              size="md"
              label="Progres keseluruhan kurikulum"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Layers className="h-3.5 w-3.5" />
                {totalStage2Lessons} materi · 48 visual interaktif
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5" />
                ~{formatDuration(totalEstimatedMinutes)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

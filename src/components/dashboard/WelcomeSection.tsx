import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import type { LearningModule } from '../../types/learning';
import { formatDuration } from '../../utils/progress';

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
  completedModules,
  totalModules,
  inProgressModules,
  notStartedModules,
  totalEstimatedMinutes,
}: WelcomeSectionProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-muted px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted sm:px-3 sm:text-[11px]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" aria-hidden="true" />
            <span className="whitespace-nowrap">Tahap 6 · Modul 01–04 Lengkap</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            Selamat Datang di Engineering Learning Lab
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
            Pahami sistem manufaktur, jelajahi otomasi industri, dan bangun dasar
            pengetahuan praktis Production Engineering secara terstruktur.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={continueHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#1D4ED8]"
            >
              <span>Lanjutkan Belajar</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/modules"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
            >
              <BookOpen className="h-4 w-4 text-muted" />
              <span>Lihat Semua Modul</span>
            </Link>
          </div>
        </div>

        {/* Next-up reference block */}
        <div className="w-full rounded-xl border border-border-subtle bg-surface-muted/60 p-4 lg:w-72">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted">
            Langkah Berikutnya
          </p>
          <p className="mt-2 font-mono text-xs font-semibold text-[#2563EB] dark:text-blue-400">
            Modul {continueTarget.number}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-heading">
            {continueLessonTitle}
          </p>
          <p className="mt-2 text-xs text-muted tabular-nums">
            {continueTarget.title}
          </p>
          <div className="mt-3 border-t border-border-subtle pt-3 text-[11px] text-muted">
            Modul 01–04 memuat 48 materi lengkap berbahasa Indonesia, 3 laboratorium
            interaktif, dan Uji Pengetahuan terpadu.
          </div>
        </div>
      </div>

      {/* Compact metric strip */}
      <dl className="grid grid-cols-2 divide-x divide-y divide-border-subtle border-t border-border-subtle bg-surface-muted/35 sm:grid-cols-4 sm:divide-y-0">
        <div className="px-5 py-4">
          <dt className="text-xs text-muted">Materi Lengkap Selesai</dt>
          <dd className="mt-1 flex items-baseline gap-1.5 font-mono text-lg font-semibold text-heading tabular-nums">
            {completedStage2Lessons}
            <span className="text-xs font-normal text-muted">/ {totalStage2Lessons}</span>
          </dd>
        </div>
        <div className="px-5 py-4">
          <dt className="text-xs text-muted">Modul Selesai</dt>
          <dd className="mt-1 flex items-baseline gap-1.5 font-mono text-lg font-semibold text-heading tabular-nums">
            {completedModules}
            <span className="text-xs font-normal text-muted">/ {totalModules}</span>
          </dd>
        </div>
        <div className="px-5 py-4">
          <dt className="text-xs text-muted">Berjalan / Belum Mulai</dt>
          <dd className="mt-1 font-mono text-lg font-semibold text-heading tabular-nums">
            {inProgressModules} / {notStartedModules}
          </dd>
        </div>
        <div className="px-5 py-4">
          <dt className="text-xs text-muted">Est. Total Kurikulum</dt>
          <dd className="mt-1 font-mono text-lg font-semibold text-heading tabular-nums">
            {formatDuration(totalEstimatedMinutes)}
          </dd>
        </div>
      </dl>
    </section>
  );
}

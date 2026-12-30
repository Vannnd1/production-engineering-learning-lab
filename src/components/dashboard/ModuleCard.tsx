import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Layers } from 'lucide-react';
import { useProgress } from '../../hooks/useProgress';
import type { LearningModule, ModulesViewMode } from '../../types/learning';
import { formatDuration } from '../../utils/progress';
import { ProgressBar } from '../common/ProgressBar';
import { ModuleStatusBadge } from '../common/StatusBadge';
import { ModuleSchematic } from '../learning/ModuleSchematic';

interface ModuleCardProps {
  module: LearningModule;
  viewMode?: ModulesViewMode;
}

export function ModuleCard({ module, viewMode = 'grid' }: ModuleCardProps) {
  const { getModuleSummary } = useProgress();
  const summary = getModuleSummary(module.id);
  if (!summary) return null;

  const effectiveStatus = summary.status;
  const progressValue = summary.hasFullContent
    ? summary.completedCount
    : summary.introducedCount;
  const progressTone =
    effectiveStatus === 'completed'
      ? 'success'
      : effectiveStatus === 'in_progress'
        ? 'brand'
        : 'neutral';

  const progressCaption = summary.hasFullContent
    ? `${summary.completedCount}/${summary.totalTopics} materi selesai (${summary.exposurePercent}%)`
    : module.isInitiallyStudied
      ? `${summary.introducedCount}/${summary.totalTopics} topik diperkenalkan · tinjauan terbuka`
      : `${summary.introducedCount}/${summary.totalTopics} topik dimulai`;

  const actionLabel = summary.hasFullContent
    ? summary.completedCount > 0
      ? 'Lanjutkan Modul'
      : 'Mulai Modul'
    : module.isInitiallyStudied
      ? 'Tinjau Modul'
      : 'Buka Modul';

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition-colors hover:border-border-strong sm:flex-row">
        <Link
          to={`/modules/${module.slug}`}
          className="block shrink-0 sm:w-56"
          aria-label={`Buka Modul ${module.number}: ${module.title}`}
        >
          <ModuleSchematic
            variant={module.schematic}
            className="h-32 sm:h-full sm:border-r sm:border-b-0"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                  MODUL {module.number}
                </span>
                <span className="text-muted">·</span>
                <span className="text-xs text-muted">{module.category}</span>
                {summary.hasFullContent && (
                  <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                    Materi Lengkap
                  </span>
                )}
              </div>
              <ModuleStatusBadge
                status={effectiveStatus}
                isInitiallyStudied={summary.isInitiallyStudied}
              />
            </div>

            <Link to={`/modules/${module.slug}`} className="mt-2 block">
              <h3 className="text-base font-semibold text-heading transition-colors group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
                {module.title}
              </h3>
            </Link>
            <p className="mt-1.5 text-sm leading-relaxed text-body">
              {module.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border-subtle pt-3.5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1 space-y-2 sm:max-w-sm">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  {module.topicCount} {summary.hasFullContent ? 'materi' : 'topik'}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(module.estimatedMinutes)}
                </span>
              </div>
              <div className="space-y-1">
                <ProgressBar
                  value={progressValue}
                  max={summary.totalTopics}
                  tone={progressTone}
                  label={`Progres ${module.title}`}
                />
                <p className="text-[11px] text-muted tabular-nums">{progressCaption}</p>
              </div>
            </div>

            <Link
              to={`/modules/${module.slug}`}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white dark:hover:border-blue-500"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition-colors hover:border-border-strong">
      <Link
        to={`/modules/${module.slug}`}
        aria-label={`Buka Modul ${module.number}: ${module.title}`}
        className="block"
      >
        <ModuleSchematic variant={module.schematic} />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-blue-400">
              MODUL {module.number}
            </span>
            {summary.hasFullContent && (
              <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-300">
                Materi Lengkap
              </span>
            )}
          </div>
          <ModuleStatusBadge
            status={effectiveStatus}
            isInitiallyStudied={summary.isInitiallyStudied}
          />
        </div>

        <Link to={`/modules/${module.slug}`} className="mt-2.5 block">
          <h3 className="text-base font-semibold leading-snug text-heading transition-colors group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
            {module.title}
          </h3>
        </Link>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
          {module.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            {module.topicCount} {summary.hasFullContent ? 'materi' : 'topik'}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            Est. {formatDuration(module.estimatedMinutes)}
          </span>
        </div>

        <div className="mt-3.5 space-y-1.5">
          <ProgressBar
            value={progressValue}
            max={summary.totalTopics}
            tone={progressTone}
            label={`Progres ${module.title}`}
          />
          <p className="text-[11px] text-muted tabular-nums">{progressCaption}</p>
        </div>

        <div className="mt-4 border-t border-border-subtle pt-4">
          <Link
            to={`/modules/${module.slug}`}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-heading transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white dark:hover:border-blue-500"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

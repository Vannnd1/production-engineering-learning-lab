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

  const progressCaption = `${summary.completedCount}/${summary.totalTopics} selesai (${summary.exposurePercent}%)`;
  const actionLabel = summary.completedCount > 0 ? 'Lanjutkan' : 'Mulai Modul';

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition-colors hover:border-brand/50 sm:flex-row">
        <Link
          to={`/modules/${module.slug}`}
          className="block shrink-0 sm:w-52"
          aria-label={`Buka Modul ${module.number}: ${module.title}`}
        >
          <ModuleSchematic
            variant={module.schematic}
            className="h-32 sm:h-full sm:border-r sm:border-b-0"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-brand sm:text-sm">
                  Modul {module.number}
                </span>
                <span className="text-xs text-muted sm:text-sm">{module.category}</span>
              </div>
              <ModuleStatusBadge
                status={effectiveStatus}
                isInitiallyStudied={summary.isInitiallyStudied}
              />
            </div>

            <Link to={`/modules/${module.slug}`} className="mt-1.5 block">
              <h3 className="text-base font-bold text-heading transition-colors group-hover:text-brand sm:text-lg">
                {module.title}
              </h3>
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-body sm:text-[15px]">
              {module.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border-subtle pt-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1 space-y-1.5 sm:max-w-md">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted sm:text-sm">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Layers className="h-3.5 w-3.5" />
                  {summary.totalTopics} materi
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Clock className="h-3.5 w-3.5" />
                  ~{formatDuration(module.estimatedMinutes)}
                </span>
              </div>
              <div className="space-y-1">
                <ProgressBar
                  value={progressValue}
                  max={summary.totalTopics}
                  tone={progressTone}
                  label={`Progres ${module.title}`}
                />
                <p className="text-xs text-muted tabular-nums">{progressCaption}</p>
              </div>
            </div>

            <Link
              to={`/modules/${module.slug}`}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-heading transition-colors hover:border-brand hover:bg-brand hover:text-white dark:hover:text-slate-950"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition-colors hover:border-brand/50">
      <Link
        to={`/modules/${module.slug}`}
        aria-label={`Buka Modul ${module.number}: ${module.title}`}
        className="block"
      >
        <ModuleSchematic variant={module.schematic} />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-brand sm:text-sm">
            Modul {module.number}
          </span>
          <ModuleStatusBadge
            status={effectiveStatus}
            isInitiallyStudied={summary.isInitiallyStudied}
          />
        </div>

        <Link to={`/modules/${module.slug}`} className="mt-2 block">
          <h3 className="text-base font-bold leading-snug text-heading transition-colors group-hover:text-brand sm:text-lg">
            {module.title}
          </h3>
        </Link>

        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-body sm:text-[15px]">
          {module.description}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted sm:text-sm">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Layers className="h-3.5 w-3.5" />
            {summary.totalTopics} materi
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            ~{formatDuration(module.estimatedMinutes)}
          </span>
        </div>

        <div className="mt-3 space-y-1">
          <ProgressBar
            value={progressValue}
            max={summary.totalTopics}
            tone={progressTone}
            label={`Progres ${module.title}`}
          />
          <p className="text-xs text-muted tabular-nums">{progressCaption}</p>
        </div>

        <div className="mt-4 border-t border-border-subtle pt-3.5">
          <Link
            to={`/modules/${module.slug}`}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-heading transition-colors hover:border-brand hover:bg-brand hover:text-white dark:hover:text-slate-950"
          >
            <span>{actionLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

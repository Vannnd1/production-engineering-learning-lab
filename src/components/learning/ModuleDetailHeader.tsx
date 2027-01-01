import { Clock, Info, Layers } from 'lucide-react';
import type { LearningModule, ModuleProgressSummary } from '../../types/learning';
import { formatDuration } from '../../utils/progress';
import { ProgressBar } from '../common/ProgressBar';
import { ModuleStatusBadge } from '../common/StatusBadge';
import { ModuleSchematic } from './ModuleSchematic';

interface ModuleDetailHeaderProps {
  module: LearningModule;
  summary: ModuleProgressSummary;
}

export function ModuleDetailHeader({ module, summary }: ModuleDetailHeaderProps) {
  const progressValue = summary.hasFullContent
    ? summary.completedCount
    : summary.introducedCount;
  const progressTone =
    summary.status === 'completed'
      ? 'success'
      : summary.status === 'in_progress'
        ? 'brand'
        : 'neutral';

  return (
    <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
      <div className="grid lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_320px]">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-brand px-2.5 py-0.5 font-mono text-xs font-semibold text-white sm:text-sm dark:text-slate-950">
              Modul {module.number}
            </span>
            <span className="text-xs font-medium text-muted sm:text-sm">{module.category}</span>
            <ModuleStatusBadge
              status={summary.status}
              isInitiallyStudied={summary.isInitiallyStudied}
            />
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {module.title}
          </h2>

          <p className="reading-prose mt-2.5 text-base leading-relaxed text-body">
            {module.overview}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-4 w-4" />
              {module.topicCount} {summary.hasFullContent ? 'materi lengkap' : 'topik rencana'}
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="h-4 w-4" />
              Est. {formatDuration(module.estimatedMinutes)}
            </span>
          </div>

          <div className="mt-4 max-w-lg space-y-1.5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-heading">
                {summary.hasFullContent
                  ? 'Progres Penyelesaian Materi'
                  : module.isInitiallyStudied
                    ? 'Progres Pengenalan Awal'
                    : 'Progres Topik'}
              </span>
              <span className="font-mono text-muted tabular-nums">
                {progressValue}/{summary.totalTopics}{' '}
                {summary.hasFullContent ? 'materi selesai' : 'topik'}
              </span>
            </div>
            <ProgressBar
              value={progressValue}
              max={summary.totalTopics}
              tone={progressTone}
              size="md"
              label={`Progres ${module.title}`}
            />
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2.5 text-sm leading-relaxed text-body">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
            <span>{module.statusNote}</span>
          </div>
        </div>

        <div className="border-t border-border-subtle lg:border-t-0 lg:border-l">
          <ModuleSchematic
            variant={module.schematic}
            className="h-44 border-b-0 lg:h-full"
          />
        </div>
      </div>
    </section>
  );
}

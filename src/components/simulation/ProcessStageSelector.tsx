import { CheckCircle2 } from 'lucide-react';
import type { SimulationStage } from '../../types/simulation';

interface ProcessStageSelectorProps {
  stages: SimulationStage[];
  selectedStageId: string;
  visitedStageIds: string[];
  onSelectStage: (stageId: string) => void;
}

export function ProcessStageSelector({
  stages,
  selectedStageId,
  visitedStageIds,
  onSelectStage,
}: ProcessStageSelectorProps) {
  const visitedSet = new Set(visitedStageIds);

  return (
    <nav
      aria-label="Pemilih cepat 10 tahap proses"
      className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible"
    >
      {stages.map((stage) => {
        const active = stage.id === selectedStageId;
        const visited = visitedSet.has(stage.id);
        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => onSelectStage(stage.id)}
            aria-pressed={active}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              active
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover hover:text-heading'
            }`}
          >
            <span className="font-mono text-[10px] opacity-80">
              {String(stage.order).padStart(2, '0')}
            </span>
            <span className="whitespace-nowrap">{stage.shortTitle}</span>
            {visited && !active && (
              <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" />
            )}
          </button>
        );
      })}
    </nav>
  );
}

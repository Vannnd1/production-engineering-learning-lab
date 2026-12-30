import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ProgressBar } from '../common/ProgressBar';

interface SimulationControlsProps {
  currentOrder: number;
  totalStages: number;
  visitedCount: number;
  isPlaying: boolean;
  transitionNote: string;
  onStartOrTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
}

export function SimulationControls({
  currentOrder,
  totalStages,
  visitedCount,
  isPlaying,
  transitionNote,
  onStartOrTogglePlay,
  onPrev,
  onNext,
  onReset,
}: SimulationControlsProps) {
  const isFirst = currentOrder <= 1;
  const isLast = currentOrder >= totalStages;

  return (
    <section
      aria-label="Kontrol simulasi proses"
      className="space-y-4 rounded-xl border border-border-subtle bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Playback buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onStartOrTogglePlay}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] sm:text-sm"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                <span>{currentOrder === 1 && visitedCount <= 1 ? 'Mulai Simulasi' : 'Lanjutkan'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Tahap Sebelumnya</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
          >
            <span>Tahap Berikutnya</span>
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-body transition-colors hover:bg-surface-hover hover:text-heading sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Status & progress */}
        <div className="min-w-0 space-y-1.5 lg:w-72">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono font-semibold text-heading tabular-nums">
              Tahap {String(currentOrder).padStart(2, '0')} / {totalStages}
            </span>
            <span className="text-muted tabular-nums">
              {visitedCount} dari {totalStages} dijelajahi
            </span>
          </div>
          <ProgressBar
            value={currentOrder}
            max={totalStages}
            tone={isLast ? 'success' : 'brand'}
            size="sm"
            label="Progres simulasi tahap manufaktur"
          />
        </div>
      </div>

      {/* Transition explanation */}
      <div className="rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2.5 text-xs leading-relaxed text-body">
        <span className="font-mono font-semibold text-[#2563EB] dark:text-blue-400">
          {isPlaying ? 'AUTO · ' : 'TRANSISI · '}
        </span>
        {transitionNote}
      </div>
    </section>
  );
}

import { ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { SimulationStage } from '../../types/simulation';
import { ProgressBar } from '../common/ProgressBar';

interface ProcessStepViewerProps {
  stage: SimulationStage;
  stepIndex: number;
  onChangeStep: (nextIndex: number) => void;
}

export function ProcessStepViewer({
  stage,
  stepIndex,
  onChangeStep,
}: ProcessStepViewerProps) {
  const total = stage.steps.length;
  const safeIndex = Math.max(0, Math.min(stepIndex, total - 1));
  const step = stage.steps[safeIndex];

  return (
    <div className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5">
      {/* Material Transformation Visual */}
      <div className="rounded-lg border border-border-subtle bg-surface-muted/50 p-4">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
          Transformasi Material
        </p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
          <div className="rounded-md border border-border-subtle bg-surface px-3 py-2 text-xs text-body">
            <span className="block font-mono text-[9.5px] uppercase text-muted">
              Sebelum
            </span>
            <span className="font-medium text-heading">
              {stage.transformation.before}
            </span>
          </div>
          <ArrowRight className="mx-auto hidden h-4 w-4 text-[#2563EB] sm:block" />
          <div className="rounded-md border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs text-blue-900 dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-200">
            <span className="block font-mono text-[9.5px] uppercase opacity-75">
              Proses Utama
            </span>
            <span className="font-medium">{stage.transformation.process}</span>
          </div>
          <ArrowRight className="mx-auto hidden h-4 w-4 text-emerald-600 sm:block" />
          <div className="rounded-md border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-900 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200">
            <span className="block font-mono text-[9.5px] uppercase opacity-75">
              Sesudah
            </span>
            <span className="font-medium">{stage.transformation.after}</span>
          </div>
        </div>
      </div>

      {/* Step-by-step header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-heading">
            Penjelasan Langkah demi Langkah
          </h4>
          <p className="text-xs text-muted">
            Ikuti perubahan fisik yang terjadi di dalam tahap ini secara berurutan.
          </p>
        </div>
        <span className="rounded-md bg-surface-muted px-2.5 py-1 font-mono text-xs font-semibold text-heading tabular-nums">
          Langkah {step.stepNumber} / {total}
        </span>
      </div>

      <ProgressBar
        value={safeIndex + 1}
        max={total}
        tone="cyan"
        size="sm"
        label="Progres langkah fisik dalam tahap"
      />

      {/* Active step panel */}
      <div className="lesson-enter rounded-lg border border-border-subtle bg-surface-muted/40 p-4">
        <h5 className="text-sm font-semibold text-heading">
          <span className="mr-2 font-mono text-[#2563EB] dark:text-blue-400">
            0{step.stepNumber}.
          </span>
          {step.title}
        </h5>
        <p className="mt-1.5 text-sm leading-relaxed text-body">
          {step.physicalAction}
        </p>

        <dl className="mt-3 grid gap-2.5 border-t border-border-subtle pt-3 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-heading">Kondisi Material</dt>
            <dd className="mt-0.5 text-body">{step.materialState}</dd>
          </div>
          <div>
            <dt className="font-semibold text-heading">Titik Periksa Utama</dt>
            <dd className="mt-0.5 text-body">{step.keyCheck}</dd>
          </div>
        </dl>
      </div>

      {/* Step navigation controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeStep(Math.max(0, safeIndex - 1))}
            disabled={safeIndex === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-heading transition-colors hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Langkah Sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeStep(Math.min(total - 1, safeIndex + 1))}
            disabled={safeIndex >= total - 1}
            className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>Langkah Berikutnya</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onChangeStep(0)}
          disabled={safeIndex === 0}
          className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-surface-hover hover:text-heading disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset Langkah</span>
        </button>
      </div>
    </div>
  );
}

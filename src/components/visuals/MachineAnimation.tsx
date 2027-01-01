import { useEffect, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

export interface AnimationStep {
  label: string;
  description: string;
}

interface MachineAnimationProps {
  steps: AnimationStep[];
  intervalMs?: number;
  initialStep?: number;
  renderStage: (stepIndex: number, isPlaying: boolean) => ReactNode;
}

export function MachineAnimation({
  steps,
  intervalMs = 2200,
  initialStep = 0,
  renderStage,
}: MachineAnimationProps) {
  const [step, setStep] = useState(initialStep);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setPlaying(false);
      return;
    }
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [playing, steps.length, intervalMs]);

  const current = steps[step] ?? steps[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStep(idx);
              }}
              aria-pressed={idx === step}
              className={`rounded-md border px-2 py-1 font-mono text-[10.5px] font-medium transition-colors ${
                idx === step
                  ? 'border-brand-solid bg-brand-solid text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => (s - 1 + steps.length) % steps.length);
            }}
            aria-label="Tahap sebelumnya"
            className="rounded-md border border-border-subtle bg-surface p-1.5 text-body hover:bg-surface-hover"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium ${
              playing
                ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-border-subtle bg-surface text-heading hover:bg-surface-hover'
            }`}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Jeda' : 'Putar'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep((s) => (s + 1) % steps.length);
            }}
            aria-label="Tahap berikutnya"
            className="rounded-md border border-border-subtle bg-surface p-1.5 text-body hover:bg-surface-hover"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            aria-label="Reset tahapan"
            className="rounded-md border border-border-subtle bg-surface p-1.5 text-body hover:bg-surface-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
        {renderStage(step, playing)}
      </div>

      <div className="space-y-1.5">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-300"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
        <p className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2 text-xs leading-relaxed text-body">
          <span className="font-mono font-semibold text-heading">
            [{step + 1}/{steps.length}] {current.label}:
          </span>{' '}
          {current.description}
        </p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface FlowStepNode {
  id: string;
  code: string;
  title: string;
  shortDesc: string;
  detail: string;
  ioNote?: string;
  tone?: 'blue' | 'gray' | 'green' | 'amber' | 'red';
}

const NODE_TONE: Record<NonNullable<FlowStepNode['tone']>, string> = {
  blue: 'border-blue-500/70 bg-blue-50/50 dark:bg-blue-950/30',
  gray: 'border-slate-300 bg-surface-muted/60 dark:border-slate-600 dark:bg-slate-800/50',
  green: 'border-emerald-500/70 bg-emerald-50/50 dark:bg-emerald-950/30',
  amber: 'border-amber-500/70 bg-amber-50/50 dark:bg-amber-950/30',
  red: 'border-red-500/70 bg-red-50/50 dark:bg-red-950/30',
};

const CODE_TONE: Record<NonNullable<FlowStepNode['tone']>, string> = {
  blue: 'bg-blue-600 text-white',
  gray: 'bg-slate-600 text-white',
  green: 'bg-emerald-600 text-white',
  amber: 'bg-amber-500 text-slate-950',
  red: 'bg-red-600 text-white',
};

interface ProcessFlowDiagramProps {
  steps: FlowStepNode[];
  initialStepId?: string;
  loopLabel?: string;
}

export function ProcessFlowDiagram({
  steps,
  initialStepId,
  loopLabel,
}: ProcessFlowDiagramProps) {
  const [activeId, setActiveId] = useState(initialStepId ?? steps[0]?.id ?? '');
  const current = steps.find((s) => s.id === activeId) ?? steps[0];

  return (
    <div className="space-y-3">
      <div className={`grid gap-2.5 sm:grid-cols-2 ${steps.length >= 5 ? 'lg:grid-cols-5' : steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {steps.map((s, idx) => {
          const tone = s.tone ?? 'blue';
          const active = s.id === current?.id;
          return (
            <div key={s.id} className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveId(s.id)}
                aria-pressed={active}
                className={`flex h-full w-full flex-col rounded-lg border p-3 text-left transition-all ${
                  NODE_TONE[tone]
                } ${active ? 'ring-2 ring-blue-500/60' : 'hover:border-border-strong'}`}
              >
                <span
                  className={`inline-flex w-fit rounded px-1.5 py-0.5 font-mono text-xs font-bold ${CODE_TONE[tone]}`}
                >
                  {s.code}
                </span>
                <span className="mt-1.5 text-sm sm:text-[15px] font-bold leading-snug text-heading">
                  {s.title}
                </span>
                <span className="mt-0.5 text-sm leading-snug text-body dark:text-slate-300">
                  {s.shortDesc}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 lg:block dark:text-slate-500" />
              )}
            </div>
          );
        })}
      </div>

      {loopLabel && (
        <p className="text-center font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
          ↺ {loopLabel}
        </p>
      )}

      {current && (
        <div className="rounded-lg border border-border-subtle bg-surface-muted/50 px-4 py-3.5 text-[15px] sm:text-base leading-relaxed text-body">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono font-bold text-heading">{current.code}</span>
            <strong className="text-heading">{current.title}</strong>
          </div>
          <p className="mt-1">{current.detail}</p>
          {current.ioNote && (
            <p className="mt-1 font-mono text-sm text-muted">{current.ioNote}</p>
          )}
        </div>
      )}
    </div>
  );
}

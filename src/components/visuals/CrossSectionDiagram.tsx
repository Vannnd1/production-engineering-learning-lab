import { useState, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface CrossSectionDiagramProps {
  normalLabel?: string;
  abnormalLabel?: string;
  renderSection: (mode: 'normal' | 'abnormal') => ReactNode;
  normalNote: string;
  abnormalNote: string;
  defaultMode?: 'normal' | 'abnormal';
}

export function CrossSectionDiagram({
  normalLabel = 'Kondisi Normal',
  abnormalLabel = 'Kondisi Abnormal / Cacat',
  renderSection,
  normalNote,
  abnormalNote,
  defaultMode = 'normal',
}: CrossSectionDiagramProps) {
  const [mode, setMode] = useState<'normal' | 'abnormal'>(defaultMode);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setMode('normal')}
          aria-pressed={mode === 'normal'}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[11px] font-medium transition-colors ${
            mode === 'normal'
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
          }`}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {normalLabel}
        </button>
        <button
          type="button"
          onClick={() => setMode('abnormal')}
          aria-pressed={mode === 'abnormal'}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[11px] font-medium transition-colors ${
            mode === 'abnormal'
              ? 'border-red-600 bg-red-600 text-white'
              : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
          }`}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          {abnormalLabel}
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
        {renderSection(mode)}
      </div>

      <p
        className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
          mode === 'normal'
            ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
            : 'border-red-200 bg-red-50/60 text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200'
        }`}
      >
        <strong>{mode === 'normal' ? normalLabel : abnormalLabel}:</strong>{' '}
        {mode === 'normal' ? normalNote : abnormalNote}
      </p>
    </div>
  );
}

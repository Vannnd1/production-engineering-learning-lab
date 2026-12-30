import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface BeforeAfterComparisonProps {
  beforeTitle?: string;
  afterTitle?: string;
  beforeContent: ReactNode;
  afterContent: ReactNode;
  tradeOffNote?: string;
}

export function BeforeAfterComparison({
  beforeTitle = 'Sebelum Improvement (Before)',
  afterTitle = 'Sesudah Improvement (After)',
  beforeContent,
  afterContent,
  tradeOffNote,
}: BeforeAfterComparisonProps) {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-amber-300/80 bg-amber-50/35 p-3.5 dark:border-amber-900/70 dark:bg-amber-950/20">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-900 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>{beforeTitle}</span>
          </div>
          <div className="min-w-0 overflow-x-auto">{beforeContent}</div>
        </div>

        <div className="min-w-0 rounded-xl border border-emerald-300/80 bg-emerald-50/35 p-3.5 dark:border-emerald-900/70 dark:bg-emerald-950/20">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-900 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{afterTitle}</span>
          </div>
          <div className="min-w-0 overflow-x-auto">{afterContent}</div>
        </div>
      </div>

      {tradeOffNote && (
        <p className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2 text-xs leading-relaxed text-body">
          <strong className="text-heading">Catatan Trade-off &amp; Risiko:</strong> {tradeOffNote}
        </p>
      )}
    </div>
  );
}

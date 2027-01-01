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
      <div className="grid gap-3.5 md:grid-cols-2">
        <div className="flex min-w-0 flex-col rounded-xl border border-amber-300/80 bg-amber-50/35 p-4 dark:border-amber-900/70 dark:bg-amber-950/20">
          <div className="mb-2.5 flex min-h-[2.5rem] items-center gap-2 text-sm font-bold leading-snug text-amber-900 dark:text-amber-300">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{beforeTitle}</span>
          </div>
          <div className="min-w-0 flex-1 overflow-x-auto">{beforeContent}</div>
        </div>

        <div className="flex min-w-0 flex-col rounded-xl border border-emerald-300/80 bg-emerald-50/35 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/20">
          <div className="mb-2.5 flex min-h-[2.5rem] items-center gap-2 text-sm font-bold leading-snug text-emerald-900 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{afterTitle}</span>
          </div>
          <div className="min-w-0 flex-1 overflow-x-auto">{afterContent}</div>
        </div>
      </div>

      {tradeOffNote && (
        <p className="rounded-lg border border-border-subtle bg-surface-muted/50 px-4 py-3 text-sm leading-relaxed text-body">
          <strong className="text-heading">Catatan Trade-off &amp; Risiko:</strong> {tradeOffNote}
        </p>
      )}
    </div>
  );
}

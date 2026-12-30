import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import { VisualLegend, type LegendItem } from './VisualLegend';

interface VisualFrameProps {
  title: string;
  subtitle?: string;
  conceptualBadge?: string;
  visualType?: string;
  legend?: LegendItem[];
  hideLegend?: boolean;
  relationshipNote?: string;
  controls?: ReactNode;
  children: ReactNode;
}

export function VisualFrame({
  title,
  subtitle,
  conceptualBadge = 'Ilustrasi Konseptual',
  visualType,
  legend,
  hideLegend = false,
  relationshipNote,
  controls,
  children,
}: VisualFrameProps) {
  return (
    <div className="space-y-3.5">
      <div className="flex flex-col gap-2.5 border-b border-border-subtle pb-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div className="min-w-0 sm:flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {conceptualBadge && (
              <span className="inline-flex items-center rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300">
                {conceptualBadge}
              </span>
            )}
            {visualType && (
              <span className="inline-flex items-center rounded border border-border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted">
                {visualType}
              </span>
            )}
          </div>
          <h4 className="mt-1.5 text-sm font-semibold text-heading sm:text-[15px]">
            {title}
          </h4>
          {subtitle && (
            <p className="mt-0.5 text-xs leading-relaxed text-muted">{subtitle}</p>
          )}
        </div>
        {controls && <div className="flex flex-wrap items-center gap-1.5">{controls}</div>}
      </div>

      <div className="min-w-0">{children}</div>

      {!hideLegend && (
        <div className="border-t border-border-subtle pt-2.5">
          <VisualLegend items={legend} compact />
        </div>
      )}

      {relationshipNote && (
        <div className="flex items-start gap-2 rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2 text-xs leading-relaxed text-body">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
          <span>
            <strong className="font-semibold text-heading">Hubungan Antarbagian:</strong>{' '}
            {relationshipNote}
          </span>
        </div>
      )}
    </div>
  );
}

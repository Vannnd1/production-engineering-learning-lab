import { useState, type ReactNode } from 'react';
import { Layers } from 'lucide-react';

export interface ViewOption {
  id: string;
  label: string;
}

interface ExplodedViewProps {
  views: ViewOption[];
  initialViewId?: string;
  showExplodeControl?: boolean;
  defaultExploded?: boolean;
  renderView: (viewId: string, exploded: boolean) => ReactNode;
}

export function ExplodedView({
  views,
  initialViewId,
  showExplodeControl = false,
  defaultExploded = true,
  renderView,
}: ExplodedViewProps) {
  const [viewId, setViewId] = useState(initialViewId ?? views[0]?.id ?? '');
  const [exploded, setExploded] = useState(defaultExploded);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih sudut pandang">
          {views.map((v) => {
            const active = v.id === viewId;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setViewId(v.id)}
                className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-brand-solid bg-brand-solid text-white'
                    : 'border-border-subtle bg-surface text-body hover:bg-surface-hover hover:text-heading'
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>

        {showExplodeControl && (
          <button
            type="button"
            onClick={() => setExploded((prev) => !prev)}
            aria-pressed={exploded}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
              exploded
                ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300'
                : 'border-border-subtle bg-surface text-muted hover:text-heading'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>{exploded ? 'Mode Terurai (Exploded)' : 'Mode Terpasang'}</span>
          </button>
        )}
      </div>

      <div>{renderView(viewId, exploded)}</div>
    </div>
  );
}

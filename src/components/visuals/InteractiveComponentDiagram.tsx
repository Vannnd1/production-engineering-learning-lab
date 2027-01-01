import { useState, type ReactNode } from 'react';
import { ComponentInfoPanel, type ComponentSpec } from './ComponentInfoPanel';

export interface InteractiveComponentDiagramProps {
  components: ComponentSpec[];
  initialSelectedId?: string;
  renderGraphic: (selectedId: string, onSelect: (id: string) => void) => ReactNode;
  hint?: string;
}

export function InteractiveComponentDiagram({
  components,
  initialSelectedId,
  renderGraphic,
  hint = 'Klik label atau komponen pada gambar maupun tombol di bawah untuk melihat detail teknis.',
}: InteractiveComponentDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedId ?? components[0]?.id ?? '',
  );
  const selected = components.find((c) => c.id === selectedId) ?? components[0];

  if (!selected) return null;

  return (
    <div className="space-y-3">
      <p className="text-[11px] text-muted">{hint}</p>

      <div className="flex flex-wrap gap-1.5">
        {components.map((comp) => {
          const active = comp.id === selected.id;
          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => setSelectedId(comp.id)}
              aria-pressed={active}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'border-brand-solid bg-brand-solid text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover hover:text-heading'
              }`}
            >
              {comp.shortLabel ?? comp.name}
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
        {renderGraphic(selected.id, setSelectedId)}
      </div>

      <ComponentInfoPanel component={selected} />
    </div>
  );
}

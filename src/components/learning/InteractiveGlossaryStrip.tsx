import { useEffect, useState } from 'react';
import { BookA } from 'lucide-react';
import type { GlossaryTerm } from '../../types/learning';

interface InteractiveGlossaryStripProps {
  lessonId: string;
  items: GlossaryTerm[];
}

export function InteractiveGlossaryStrip({
  lessonId,
  items,
}: InteractiveGlossaryStripProps) {
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);

  useEffect(() => {
    setSelectedTerm(null);
  }, [lessonId]);

  if (items.length === 0) return null;

  const active = items.find((item) => item.term === selectedTerm) ?? null;

  return (
    <div className="rounded-xl border border-border-subtle bg-surface-muted/45 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-heading">
          <BookA className="h-3.5 w-3.5 text-brand" />
          <span>Istilah Kunci (klik untuk arti cepat)</span>
        </div>
        {active && (
          <button
            type="button"
            onClick={() => setSelectedTerm(null)}
            className="text-sm font-semibold text-muted hover:text-heading"
          >
            Tutup
          </button>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap gap-2">
        {items.map((item) => {
          const isOpen = item.term === selectedTerm;
          return (
            <button
              key={item.term}
              type="button"
              aria-expanded={isOpen}
              onClick={() => setSelectedTerm(isOpen ? null : item.term)}
              className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors active:scale-[0.98] ${
                isOpen
                  ? 'border-brand bg-brand text-white dark:text-slate-950'
                  : 'border-border-subtle bg-surface text-heading hover:border-brand/50 hover:text-brand'
              }`}
            >
              {item.term}
            </button>
          );
        })}
      </div>

      {active && (
        <div
          key={active.term}
          className="tab-panel-enter mt-3 rounded-lg border border-border-subtle bg-surface p-4 text-base leading-relaxed"
        >
          <p className="font-semibold text-heading">{active.term}</p>
          <p className="mt-1 text-body">{active.idMeaning}</p>
          {active.example && (
            <p className="mt-1.5 text-sm sm:text-[15px] text-muted">
              <strong className="font-medium text-heading">Contoh nyata:</strong> {active.example}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CornerDownLeft, Search, X } from 'lucide-react';
import {
  buildBaseSearchIndex,
  buildExtendedSearchItems,
  filterSearchItems,
  type GlobalSearchItem,
} from '../../utils/globalSearchIndex';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const lower = text.toLowerCase();
  const qLower = q.toLowerCase();
  const idx = lower.indexOf(qLower);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-amber-200/80 px-0.5 text-slate-900 dark:bg-amber-500/40 dark:text-amber-100">
        {text.slice(idx, idx + q.length)}
      </mark>
      {text.slice(idx + q.length)}
    </>
  );
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [extendedItems, setExtendedItems] = useState<GlobalSearchItem[]>([]);

  const baseItems = useMemo(() => buildBaseSearchIndex(), []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 20);

    // Lazy-load flashcards & pocket guide formulas only when opened
    if (extendedItems.length === 0) {
      Promise.all([
        import('../../data/flashcards'),
        import('../../data/pocketGuide'),
      ]).then(([fcMod, pgMod]) => {
        setExtendedItems(
          buildExtendedSearchItems(
            fcMod.FLASHCARDS,
            pgMod.POCKET_PRODUCTION_KPIS,
            pgMod.POCKET_MAINTENANCE_KPIS,
          ),
        );
      });
    }
  }, [open, extendedItems.length]);

  const allItems = useMemo(
    () => [...baseItems, ...extendedItems],
    [baseItems, extendedItems],
  );

  const results = useMemo(
    () => filterSearchItems(allItems, query, 24),
    [allItems, query],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const openItem = (item: GlobalSearchItem) => {
    onClose();
    if (item.route.includes('#')) {
      const [path, hash] = item.route.split('#');
      navigate(path);
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      navigate(item.route);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length === 0 ? 0 : (prev - 1 + results.length) % results.length,
      );
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      openItem(results[activeIndex]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-4 pt-16 backdrop-blur-[1px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian global"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3">
          <Search className="h-4.5 w-4.5 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari 48 materi, 60 flashcards, rumus KPI, lab, simulasi, atau referensi…"
            className="flex-1 bg-transparent text-sm text-heading placeholder:text-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Bersihkan pencarian"
              className="rounded p-1 text-muted hover:bg-surface-hover hover:text-heading"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-muted hover:text-heading"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted">
              Tidak ditemukan hasil untuk <strong className="text-heading">“{query}”</strong>.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => openItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                          : 'hover:bg-surface-muted/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase text-muted">
                            {item.category}
                          </span>
                          <p className="truncate text-sm font-medium text-heading">
                            <HighlightText text={item.title} query={query} />
                          </p>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          <HighlightText text={item.subtitle} query={query} />
                        </p>
                      </div>
                      {active && (
                        <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-blue-400" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle bg-surface-muted/40 px-4 py-2 text-[10px] text-muted">
          <span>Gunakan ↑ ↓ untuk navigasi · Enter untuk membuka</span>
          <span className="font-mono">{allItems.length} item terindeks</span>
        </div>
      </div>
    </div>
  );
}

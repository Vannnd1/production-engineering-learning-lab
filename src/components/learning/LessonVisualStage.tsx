import { useEffect, useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import type { DiagramKey, VisualGalleryItem } from '../../types/learning';
import { LessonDiagram } from '../diagrams/LessonDiagram';

interface LessonVisualStageProps {
  lessonId: string;
  primaryKey: DiagramKey;
  primaryCaption: string;
  secondaryKey?: DiagramKey;
  secondaryCaption?: string;
  gallery?: VisualGalleryItem[];
}

export function LessonVisualStage({
  lessonId,
  primaryKey,
  primaryCaption,
  secondaryKey,
  secondaryCaption,
  gallery,
}: LessonVisualStageProps) {
  const items = useMemo<VisualGalleryItem[]>(() => {
    if (gallery && gallery.length > 0) return gallery;
    const base: VisualGalleryItem[] = [
      { key: primaryKey, label: 'Visual Utama', caption: primaryCaption },
    ];
    if (secondaryKey) {
      base.push({
        key: secondaryKey,
        label: 'Visual Pendukung',
        caption: secondaryCaption ?? primaryCaption,
      });
    }
    return base;
  }, [gallery, primaryKey, primaryCaption, secondaryKey, secondaryCaption]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [lessonId]);

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const current = items[safeIndex];

  return (
    <section
      aria-label="Visual interaktif materi"
      className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-3.5 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-heading">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-soft text-brand">
            <Eye className="h-3.5 w-3.5" />
          </span>
          <span>Lihat Visualnya Dulu</span>
        </div>

        {items.length > 1 && (
          <div
            role="tablist"
            aria-label="Pilih tampilan visual"
            className="flex max-w-full flex-wrap items-center gap-1.5"
          >
            {items.map((item, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={`${item.key}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] ${
                    selected
                      ? 'bg-brand text-white dark:text-slate-950'
                      : 'border border-border-subtle bg-surface-muted/70 text-body hover:bg-surface-hover hover:text-heading'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div key={`${lessonId}-${current.key}`} className="tab-panel-enter">
        <LessonDiagram diagramKey={current.key} caption={current.caption} />
      </div>
    </section>
  );
}

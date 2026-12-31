import { useState, type ReactNode } from 'react';
import { ImageOff } from 'lucide-react';
import { InteractiveVisualViewport } from './InteractiveVisualViewport';

export interface HotspotPin {
  id: string;
  label: string;
  shortCode?: string;
  xPct: number; // 0..100 horizontal position on image
  yPct: number; // 0..100 vertical position on image
  tone?: 'blue' | 'amber' | 'green' | 'red' | 'slate';
  labelAlign?: 'left' | 'right' | 'top' | 'bottom';
}

interface RealisticHotspotViewerProps {
  src: string;
  alt: string;
  title?: string;
  assetBadge?: string;
  aspectRatio?: string; // CSS aspect-ratio e.g. '16 / 9' or '4 / 3' or '1 / 1'
  objectFit?: 'contain' | 'cover';
  hotspots?: HotspotPin[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  showLabelsDefault?: boolean;
  enable3dTilt?: boolean;
  extraControls?: ReactNode;
  svgOverlay?: ReactNode; // optional aligned animated SVG overlay (viewBox 0 0 1000 562 or matching container)
  fallbackDescription?: string;
  imageClassName?: string;
}

const PIN_TONE: Record<NonNullable<HotspotPin['tone']>, { dot: string; active: string }> = {
  blue: {
    dot: 'bg-blue-600 ring-blue-200 dark:ring-blue-900/80',
    active: 'bg-blue-600 ring-4 ring-blue-400/70 scale-110',
  },
  amber: {
    dot: 'bg-amber-500 ring-amber-200 dark:ring-amber-900/80',
    active: 'bg-amber-500 ring-4 ring-amber-300/80 scale-110',
  },
  green: {
    dot: 'bg-emerald-600 ring-emerald-200 dark:ring-emerald-900/80',
    active: 'bg-emerald-600 ring-4 ring-emerald-400/70 scale-110',
  },
  red: {
    dot: 'bg-red-600 ring-red-200 dark:ring-red-900/80',
    active: 'bg-red-600 ring-4 ring-red-400/70 scale-110',
  },
  slate: {
    dot: 'bg-slate-700 ring-slate-300 dark:ring-slate-600',
    active: 'bg-blue-600 ring-4 ring-blue-400/70 scale-110',
  },
};

export function RealisticHotspotViewer({
  src,
  alt,
  title,
  assetBadge,
  aspectRatio = '16 / 10',
  objectFit = 'contain',
  hotspots = [],
  selectedId,
  onSelect,
  showLabelsDefault = true,
  enable3dTilt = true,
  extraControls,
  svgOverlay,
  fallbackDescription,
  imageClassName = '',
}: RealisticHotspotViewerProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <InteractiveVisualViewport
      title={title ?? alt}
      showLabelsDefault={showLabelsDefault}
      hasLabelToggle={hotspots.length > 0}
      enable3dTilt={enable3dTilt}
      extraControls={extraControls}
      minHeightClassName="min-h-[220px]"
      surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900/95"
    >
      {({ showLabels }) => (
        <div
          className="relative mx-auto w-full overflow-hidden bg-[#f4f6f9] dark:bg-[#111827]"
          style={{ aspectRatio }}
        >
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={() => setImgError(true)}
              className={`h-full w-full ${
                objectFit === 'contain' ? 'object-contain' : 'object-cover'
              } transition-opacity duration-300 dark:brightness-[0.94] dark:contrast-[1.03] ${imageClassName}`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-muted">
              <ImageOff className="h-8 w-8 opacity-60" />
              <p className="text-xs font-semibold text-heading">{alt}</p>
              <p className="max-w-md text-[11px] leading-relaxed">
                {fallbackDescription ??
                  'Aset visual belum dapat dimuat. Gunakan panel informasi di bawah atau coba muat ulang halaman.'}
              </p>
            </div>
          )}

          {/* Optional mechanically aligned animation overlay */}
          {svgOverlay && !imgError && (
            <div className="pointer-events-none absolute inset-0">{svgOverlay}</div>
          )}

          {/* Subtle asset badge */}
          {assetBadge && !imgError && (
            <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-md border border-slate-300/80 bg-white/90 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wide text-slate-700 shadow-xs backdrop-blur-xs dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
              {assetBadge}
            </span>
          )}

          {/* Interactive Hotspot Pins */}
          {showLabels &&
            !imgError &&
            hotspots.map((pin, idx) => {
              const active = selectedId === pin.id;
              const tone = PIN_TONE[pin.tone ?? 'blue'];
              const alignClass =
                pin.labelAlign === 'left'
                  ? 'right-full mr-1.5 top-1/2 -translate-y-1/2'
                  : pin.labelAlign === 'right'
                    ? 'left-full ml-1.5 top-1/2 -translate-y-1/2'
                    : pin.labelAlign === 'top'
                      ? 'bottom-full mb-1.5 left-1/2 -translate-x-1/2'
                      : 'top-full mt-1.5 left-1/2 -translate-x-1/2';

              return (
                <button
                  key={`${pin.id}-${idx}-${pin.xPct}-${pin.yPct}`}
                  type="button"
                  onClick={() => onSelect?.(pin.id)}
                  aria-pressed={active}
                  aria-label={`Pilih komponen ${pin.label}`}
                  className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                >
                  <span
                    className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white font-mono text-[9.5px] font-bold text-white shadow-md ring-2 transition-all duration-150 sm:h-6.5 sm:w-6.5 ${
                      active ? tone.active : `${tone.dot} group-hover:scale-110`
                    }`}
                  >
                    {active && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-blue-400/50" />
                    )}
                    <span className="relative">{pin.shortCode ?? idx + 1}</span>
                  </span>
                  <span
                    className={`pointer-events-none absolute whitespace-nowrap rounded-md border px-1.5 py-0.5 font-mono text-[8.5px] font-semibold shadow-sm transition-all sm:text-[9px] ${alignClass} ${
                      active
                        ? 'z-30 block border-blue-400 bg-blue-600 text-white'
                        : 'hidden border-slate-300/90 bg-white/95 text-slate-900 group-hover:border-blue-400 sm:block dark:border-slate-600 dark:bg-slate-900/95 dark:text-slate-100'
                    }`}
                  >
                    {pin.label}
                  </span>
                </button>
              );
            })}
        </div>
      )}
    </InteractiveVisualViewport>
  );
}

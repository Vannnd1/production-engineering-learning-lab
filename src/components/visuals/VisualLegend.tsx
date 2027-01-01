export type LegendTone = 'blue' | 'gray' | 'green' | 'amber' | 'red' | 'white';

export interface LegendItem {
  tone: LegendTone;
  label: string;
}

const TONE_CLASS: Record<LegendTone, string> = {
  blue: 'bg-blue-600 border-blue-700',
  gray: 'bg-slate-400 border-slate-500 dark:bg-slate-500 dark:border-slate-400',
  green: 'bg-emerald-600 border-emerald-700',
  amber: 'bg-amber-400 border-amber-500',
  red: 'bg-red-600 border-red-700',
  white: 'bg-white border-slate-400 dark:bg-slate-800 dark:border-slate-500',
};

const DEFAULT_LEGEND: LegendItem[] = [
  { tone: 'blue', label: 'Sistem & Informasi' },
  { tone: 'gray', label: 'Struktur Mesin' },
  { tone: 'green', label: 'Kondisi Normal' },
  { tone: 'amber', label: 'Perhatian' },
  { tone: 'red', label: 'Abnormal / Bahaya' },
  { tone: 'white', label: 'Area Penjelasan' },
];

interface VisualLegendProps {
  items?: LegendItem[];
  compact?: boolean;
}

export function VisualLegend({ items = DEFAULT_LEGEND, compact = false }: VisualLegendProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-3.5 gap-y-1.5 ${
        compact ? 'text-xs' : 'text-xs sm:text-[13px]'
      } text-muted`}
      aria-label="Legenda warna visual"
    >
      {items.map((item) => (
        <span key={`${item.tone}-${item.label}`} className="inline-flex items-center gap-1.5">
          <span
            className={`inline-block h-2.5 w-2.5 shrink-0 rounded-[3px] border ${TONE_CLASS[item.tone]}`}
            aria-hidden="true"
          />
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  );
}

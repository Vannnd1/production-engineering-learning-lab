import { BookMarked, Building2, Globe2, GraduationCap, FileCode2 } from 'lucide-react';
import type { SourceCategory } from '../../types/learning';

export const SOURCE_CATEGORY_LABELS: Record<SourceCategory, string> = {
  'PMI Documentation': 'Dokumentasi PMI',
  'Panasonic Global': 'Panasonic Global',
  'General Manufacturing Theory': 'Teori Manufaktur Umum',
  'Academic Research': 'Riset Akademik',
  'Technical Documentation': 'Dokumentasi Teknis',
};

const STYLE_MAP: Record<
  SourceCategory,
  { className: string; icon: typeof Building2; short: string }
> = {
  'PMI Documentation': {
    className:
      'border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300',
    icon: Building2,
    short: 'Dokumentasi PMI',
  },
  'Panasonic Global': {
    className:
      'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300',
    icon: Globe2,
    short: 'Panasonic Global',
  },
  'General Manufacturing Theory': {
    className:
      'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
    icon: BookMarked,
    short: 'Teori Umum',
  },
  'Academic Research': {
    className:
      'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-900/70 dark:bg-indigo-950/50 dark:text-indigo-300',
    icon: GraduationCap,
    short: 'Riset Akademik',
  },
  'Technical Documentation': {
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300',
    icon: FileCode2,
    short: 'Dok. Teknis',
  },
};

export function SourceBadge({
  category,
  compact = false,
}: {
  category: SourceCategory;
  compact?: boolean;
}) {
  const cfg = STYLE_MAP[category];
  const Icon = cfg.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${cfg.className}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      <span>{compact ? cfg.short : SOURCE_CATEGORY_LABELS[category]}</span>
    </span>
  );
}

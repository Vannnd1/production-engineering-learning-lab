import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  Circle,
  Clock,
  Cog,
  GitBranch,
  Briefcase,
} from 'lucide-react';
import type { LessonProgressStatus, LessonType } from '../../types/learning';

export const LESSON_STATUS_META: Record<
  LessonProgressStatus,
  {
    label: string;
    shortLabel: string;
    className: string;
    dotClass: string;
  }
> = {
  not_started: {
    label: 'Belum Dimulai',
    shortLabel: 'Not Started',
    className:
      'border-border-subtle bg-surface-muted/70 text-muted',
    dotClass: 'bg-slate-400',
  },
  in_progress: {
    label: 'Sedang Dipelajari',
    shortLabel: 'In Progress',
    className:
      'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900/70 dark:bg-sky-950/50 dark:text-sky-300',
    dotClass: 'bg-sky-500',
  },
  completed: {
    label: 'Selesai',
    shortLabel: 'Completed',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300',
    dotClass: 'bg-emerald-500',
  },
  needs_review: {
    label: 'Perlu Diulang',
    shortLabel: 'Needs Review',
    className:
      'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300',
    dotClass: 'bg-amber-500',
  },
};

export function LessonStatusBadge({
  status,
  compact = false,
}: {
  status: LessonProgressStatus;
  compact?: boolean;
}) {
  const meta = LESSON_STATUS_META[status];
  const Icon =
    status === 'completed'
      ? CheckCircle2
      : status === 'needs_review'
        ? AlertTriangle
        : status === 'in_progress'
          ? Clock
          : Circle;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-medium ${
        compact ? 'text-[11px]' : 'text-xs'
      } ${meta.className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{meta.label}</span>
    </span>
  );
}

export const LESSON_TYPE_META: Record<
  LessonType,
  { label: string; icon: typeof BookOpen; className: string }
> = {
  conceptual: {
    label: 'Konsep',
    icon: BookOpen,
    className:
      'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200',
  },
  technical: {
    label: 'Teknis',
    icon: Cog,
    className:
      'border-teal-200 bg-teal-50 text-teal-800 dark:border-teal-900/70 dark:bg-teal-950/50 dark:text-teal-300',
  },
  calculation: {
    label: 'Perhitungan',
    icon: Calculator,
    className:
      'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-900/70 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  process: {
    label: 'Proses',
    icon: GitBranch,
    className:
      'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300',
  },
  workplace: {
    label: 'Simulasi Kerja',
    icon: Briefcase,
    className:
      'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300',
  },
};

export function LessonTypeBadge({ lessonType }: { lessonType: LessonType }) {
  const meta = LESSON_TYPE_META[lessonType];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium ${meta.className}`}
    >
      <Icon className="h-3 w-3 shrink-0" />
      <span>{meta.label}</span>
    </span>
  );
}

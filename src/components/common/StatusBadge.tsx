import { CheckCircle2, Circle, Clock3, BookOpenCheck, CalendarClock } from 'lucide-react';
import type { LessonStatus, ModuleStatus } from '../../types/learning';

interface ModuleStatusBadgeProps {
  status: ModuleStatus;
  isInitiallyStudied?: boolean;
  compact?: boolean;
}

export function ModuleStatusBadge({
  status,
  isInitiallyStudied = false,
  compact = false,
}: ModuleStatusBadgeProps) {
  if (status === 'completed') {
    const label = isInitiallyStudied ? 'Dipelajari Awal' : 'Selesai';
    return (
      <span
        title={
          isInitiallyStudied
            ? 'Materi pengenalan awal sudah pernah dibaca; tetap terbuka untuk tinjauan ulang dan belum dianggap dikuasai penuh.'
            : 'Seluruh lesson dalam modul ini telah ditandai selesai.'
        }
        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300"
      >
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
        <span>{compact ? 'Awal' : label}</span>
      </span>
    );
  }

  if (status === 'in_progress') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300">
        <Clock3 className="h-3.5 w-3.5 shrink-0" />
        <span>Sedang Berjalan</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
      <Circle className="h-3.5 w-3.5 shrink-0" />
      <span>Belum Dimulai</span>
    </span>
  );
}

export function LessonStatusBadge({ status }: { status: LessonStatus }) {
  if (status === 'completed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3 shrink-0" />
        <span>Selesai</span>
      </span>
    );
  }

  if (status === 'introduced') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[11px] font-medium text-cyan-800 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300">
        <BookOpenCheck className="h-3 w-3 shrink-0" />
        <span>Diperkenalkan</span>
      </span>
    );
  }

  if (status === 'in_progress') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300">
        <Clock3 className="h-3 w-3 shrink-0" />
        <span>Sedang Berjalan</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
      <CalendarClock className="h-3 w-3 shrink-0" />
      <span>Direncanakan</span>
    </span>
  );
}

import { Clock, FileText } from 'lucide-react';
import type { Lesson } from '../../types/learning';
import { LessonStatusBadge } from '../common/StatusBadge';

interface LessonListProps {
  lessons: Lesson[];
}

function getStageTagLabel(tag: Lesson['stageTag']): string {
  switch (tag) {
    case 'Stage 1 · Initial Pass':
      return 'Tahap 1 · Pengenalan';
    case 'Stage 2 · Full Lesson':
      return 'Tahap 2 · Materi Lengkap';
    case 'Stage 2 · Planned Lesson':
      return 'Tahap Berikutnya · Rencana';
  }
}

export function LessonList({ lessons }: LessonListProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
      <div className="flex items-center justify-between border-b border-border-subtle bg-surface-muted/50 px-5 py-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
          Daftar Topik
        </span>
        <span className="text-xs text-muted tabular-nums">
          {lessons.length} entri · kerangka awal
        </span>
      </div>

      <ol className="divide-y divide-border-subtle">
        {lessons.map((lesson) => (
          <li
            key={lesson.id}
            id={`lesson-${lesson.id}`}
            className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-surface-muted/40 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-3.5">
              <span className="mt-0.5 flex h-7 w-11 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface-muted font-mono text-xs font-semibold text-heading tabular-nums">
                {lesson.code}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-semibold text-heading">
                    {lesson.title}
                  </h4>
                  <LessonStatusBadge status={lesson.status} />
                </div>

                <p className="mt-1 text-sm leading-relaxed text-body">
                  {lesson.summary}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {lesson.keyConcepts.map((concept) => (
                    <span
                      key={concept}
                      className="rounded border border-border-subtle bg-surface-muted/70 px-2 py-0.5 text-[11px] text-muted"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3 pl-14 text-xs text-muted sm:flex-col sm:items-end sm:gap-1.5 sm:pl-0">
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Clock className="h-3.5 w-3.5" />
                {lesson.estimatedMinutes} mnt
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <FileText className="h-3 w-3" />
                {getStageTagLabel(lesson.stageTag)}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

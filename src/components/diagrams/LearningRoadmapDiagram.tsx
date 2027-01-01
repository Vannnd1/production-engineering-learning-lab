import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEARNING_LEVELS } from '../../data/learningPath';
import { getLessonEstimatedTotalMinutes, getLessonsByLevel } from '../../data/lessons';

export function LearningRoadmapDiagram() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-heading">
          <Layers className="h-4 w-4 text-brand" />
          <span>Peta Jalan Belajar 6 Level (55 Materi Terstruktur)</span>
        </div>
        <span className="font-mono text-xs text-muted">
          Level 0 → Fondasi → Aplikasi Kerja
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LEARNING_LEVELS.map((level) => {
          const lessons = getLessonsByLevel(level.id);
          const totalMin = getLessonEstimatedTotalMinutes(level.id);
          return (
            <Link
              key={level.id}
              to={`/learn/${level.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-surface-muted/40 p-3.5 transition-colors hover:border-brand/50 hover:bg-surface"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-brand px-2 py-0.5 font-mono text-xs font-bold text-white dark:text-slate-950">
                    Level {level.number}
                  </span>
                  <span className="font-mono text-xs text-muted tabular-nums">
                    {lessons.length} lesson · ~{totalMin} mnt
                  </span>
                </div>
                <h4 className="mt-2.5 text-sm font-bold text-heading group-hover:text-brand">
                  {level.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {level.subtitle}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border-subtle/80 pt-2 text-xs">
                <span className="inline-flex items-center gap-1 text-muted">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand/80" />
                  {level.hasLevelAssessment ? 'Ada Module Assessment' : 'Fokus Konsep / Praktik'}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

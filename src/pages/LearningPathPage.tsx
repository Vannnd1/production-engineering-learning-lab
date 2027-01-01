import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Layers,
  LockOpen,
  Play,
  RotateCcw,
} from 'lucide-react';
import { ProgressBar } from '../components/common/ProgressBar';
import { LessonStatusBadge } from '../components/learning/LessonStatusBadge';
import { getLevelById, LEARNING_LEVELS } from '../data/learningPath';
import {
  getLessonEstimatedTotalMinutes,
  getLessonRoute,
  getLessonsByLevel,
} from '../data/lessons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import { formatDuration } from '../utils/learningProgress';

export function LearningPathPage() {
  useDocumentTitle('Learning Path · 6 Level Production Engineering');
  const { levelProgress, overview, recommended, status } = useProgress();

  return (
    <div className="space-y-6 pb-8">
      <header className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-brand">
              <Layers className="h-3.5 w-3.5" />
              Roadmap 6 Level · {overview.totalLessons} Lesson
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-heading sm:text-3xl">
              Production Engineering Learning Path
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-body">
              Ikuti urutan bertahap dari pengenalan pabrik hingga 6 simulasi kerja nyata. Setiap lesson memakai template 10 langkah dan selesai ketika Latihan Terbimbing + Cek Pemahaman (≥70%) terpenuhi.
            </p>
          </div>
          {recommended && (
            <Link
              to={getLessonRoute(recommended.id)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
            >
              <Play className="h-4 w-4" />
              <span>
                {status(recommended.id) === 'needs_review'
                  ? `Ulang ${recommended.code}`
                  : `Lanjut ${recommended.code}`}
              </span>
            </Link>
          )}
        </div>

        {/* Status summary strip (never percentage alone!) */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Selesai</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums dark:text-emerald-300">
              {overview.counts.completed}
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Sedang Dipelajari</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums dark:text-sky-300">
              {overview.counts.in_progress}
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Perlu Diulang</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-amber-700 tabular-nums dark:text-amber-300">
              {overview.counts.needs_review}
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Belum Dimulai</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-heading tabular-nums">
              {overview.counts.not_started}
            </p>
          </div>
          <div className="col-span-2 rounded-xl border border-border-subtle bg-surface-muted/40 p-3 sm:col-span-1">
            <p className="text-[11px] font-medium text-muted">Rata-rata Kuis</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-heading tabular-nums">
              {overview.averageLastScore !== null
                ? `${Math.round(overview.averageLastScore * 100)}%`
                : '—'}
            </p>
          </div>
        </div>
      </header>

      {/* Vertical 6-level roadmap */}
      <ol className="relative space-y-4">
        {LEARNING_LEVELS.map((level, idx) => {
          const prog = levelProgress(level.id);
          const lessons = getLessonsByLevel(level.id);
          const totalMin = getLessonEstimatedTotalMinutes(level.id);
          const isCurrent = recommended?.levelId === level.id;
          const prereqLevels = level.prerequisiteLevelIds
            .map((pid) => getLevelById(pid))
            .filter(Boolean);

          return (
            <li key={level.id} className="relative flex gap-3 sm:gap-5">
              {/* Vertical node rail */}
              <div className="hidden flex-col items-center sm:flex">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                    prog.status === 'completed'
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                        ? 'bg-brand text-white ring-4 ring-brand-soft dark:text-slate-950'
                        : 'border border-border-strong bg-surface text-heading'
                  }`}
                >
                  {level.number}
                </span>
                {idx < LEARNING_LEVELS.length - 1 && (
                  <span className="mt-2 h-full w-0.5 bg-border-subtle" aria-hidden="true" />
                )}
              </div>

              {/* Level Card */}
              <div
                className={`min-w-0 flex-1 rounded-2xl border bg-surface p-5 transition-colors ${
                  isCurrent
                    ? 'border-brand ring-1 ring-brand/25'
                    : 'border-border-subtle hover:border-border-strong'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs font-bold text-brand sm:hidden">
                        Level {level.number}
                      </span>
                      {isCurrent && (
                        <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold text-white dark:text-slate-950">
                          Posisi Saat Ini
                        </span>
                      )}
                      <LessonStatusBadge status={prog.status} compact />
                      <span className="inline-flex items-center gap-1 text-xs text-muted tabular-nums">
                        <Clock className="h-3.5 w-3.5" />
                        {lessons.length} lesson · ~{formatDuration(totalMin)}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-heading sm:text-xl">
                      Level {level.number}: {level.title}
                    </h2>
                    <p className="text-sm text-body">{level.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/learn/${level.slug}`}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                        isCurrent
                          ? 'bg-brand text-white hover:bg-brand-hover dark:text-slate-950'
                          : 'border border-border-subtle bg-surface-muted/50 text-heading hover:bg-surface-hover'
                      }`}
                    >
                      {prog.status === 'completed' ? (
                        <RotateCcw className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4" />
                      )}
                      <span>
                        {prog.status === 'not_started'
                          ? 'Mulai Level'
                          : prog.status === 'completed'
                            ? 'Tinjau Ulang'
                            : 'Lanjutkan'}
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Outcomes preview */}
                <ul className="mt-4 grid gap-1.5 text-xs text-body sm:grid-cols-2">
                  {level.outcomes.map((out, oi) => (
                    <li key={oi} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>

                {/* Progress bar + meta row */}
                <div className="mt-4 space-y-2 border-t border-border-subtle pt-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-3 text-muted">
                      <span className="tabular-nums">
                        <strong className="text-heading">{prog.counts.completed}</strong>/{prog.total} selesai
                      </span>
                      {prog.counts.needs_review > 0 && (
                        <span className="font-semibold text-amber-700 dark:text-amber-300">
                          {prog.counts.needs_review} perlu diulang
                        </span>
                      )}
                      {prog.averageLastScore !== null && (
                        <span className="font-mono tabular-nums">
                          Rata-rata: {Math.round(prog.averageLastScore * 100)}%
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {prereqLevels.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                          <LockOpen className="h-3 w-3" />
                          Prasyarat:{' '}
                          {prereqLevels.map((pl) => `Level ${pl!.number}`).join(', ')}
                        </span>
                      )}
                      {level.hasLevelAssessment && (
                        <Link
                          to={`/assessment/level/${level.slug}`}
                          className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface-muted/50 px-2 py-0.5 text-[11px] font-semibold text-heading hover:border-brand hover:text-brand"
                        >
                          <ClipboardCheck className="h-3 w-3" />
                          <span>
                            Module Assessment:{' '}
                            {prog.assessmentPassed === true
                              ? 'Lulus'
                              : prog.assessmentPassed === false
                                ? 'Ulangi'
                                : 'Belum'}
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                  <ProgressBar
                    value={prog.counts.completed}
                    max={prog.total}
                    tone={prog.status === 'completed' ? 'success' : 'brand'}
                    label={`Progres Level ${level.number}`}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

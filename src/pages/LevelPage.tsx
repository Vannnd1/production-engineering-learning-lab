import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  LockOpen,
} from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  LessonStatusBadge,
  LessonTypeBadge,
} from '../components/learning/LessonStatusBadge';
import {
  getAdjacentLevels,
  getLevelById,
  getLevelBySlug,
} from '../data/learningPath';
import {
  getLessonEstimatedTotalMinutes,
  getLessonRoute,
  getLessonsByLevel,
} from '../data/lessons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import type { LessonProgressStatus } from '../types/learning';
import { formatDuration } from '../utils/learningProgress';

type FilterStatus = 'all' | LessonProgressStatus;

const FILTERS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'needs_review', label: 'Perlu Diulang' },
  { value: 'in_progress', label: 'Sedang Dipelajari' },
  { value: 'not_started', label: 'Belum Dimulai' },
  { value: 'completed', label: 'Selesai' },
];

export function LevelPage() {
  const { levelSlug = '' } = useParams<{ levelSlug: string }>();
  const level = getLevelBySlug(levelSlug);
  const { state, status, levelProgress, unmetPrerequisites } = useProgress();
  const [filter, setFilter] = useState<FilterStatus>('all');

  useDocumentTitle(level ? `Level ${level.number}: ${level.title}` : 'Level Tidak Ditemukan');

  if (!level) {
    return (
      <div className="py-8">
        <EmptyState
          icon={AlertCircle}
          title="Level tidak ditemukan"
          description="Level belajar yang diminta tidak tersedia dalam roadmap 6 level."
          action={
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white dark:text-slate-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Learning Path
            </Link>
          }
        />
      </div>
    );
  }

  const lessons = getLessonsByLevel(level.id);
  const prog = levelProgress(level.id);
  const totalMin = getLessonEstimatedTotalMinutes(level.id);
  const { previous, next } = getAdjacentLevels(level.slug);
  const prereqLevels = level.prerequisiteLevelIds
    .map((pid) => getLevelById(pid))
    .filter(Boolean);

  const visibleLessons =
    filter === 'all' ? lessons : lessons.filter((l) => status(l.id) === filter);

  return (
    <div className="space-y-6 pb-8">
      <Link
        to="/learn"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-heading"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Learning Path
      </Link>

      {/* Level Header */}
      <header className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-brand px-2.5 py-1 font-mono text-xs font-bold text-white dark:text-slate-950">
            Level {level.number}
          </span>
          <LessonStatusBadge status={prog.status} />
          <span className="inline-flex items-center gap-1 text-xs font-medium text-muted tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            {lessons.length} lesson · ~{formatDuration(totalMin)}
          </span>
          {prereqLevels.length > 0 && (
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <LockOpen className="h-3.5 w-3.5" />
              Prasyarat: {prereqLevels.map((pl) => `Level ${pl!.number}`).join(', ')}
            </span>
          )}
        </div>

        <div>
          <h1 className="font-display text-2xl font-bold text-heading sm:text-3xl">
            {level.title}
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-body">
            {level.description}
          </p>
        </div>

        <ul className="grid gap-2 text-xs text-body sm:grid-cols-2">
          {level.outcomes.map((o, i) => (
            <li
              key={i}
              className="flex items-start gap-2 rounded-lg border border-border-subtle bg-surface-muted/35 p-2.5"
            >
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
              <span>{o}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-2 border-t border-border-subtle pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
            <span>
              <strong className="text-heading">{prog.counts.completed}</strong> selesai ·{' '}
              <strong className="text-heading">{prog.counts.in_progress}</strong> sedang ·{' '}
              <strong className="text-heading">{prog.counts.needs_review}</strong> perlu diulang ·{' '}
              <strong className="text-heading">{prog.counts.not_started}</strong> belum
            </span>
            {prog.averageLastScore !== null && (
              <span className="font-mono font-semibold text-heading">
                Rata-rata skor: {Math.round(prog.averageLastScore * 100)}%
              </span>
            )}
          </div>
          <ProgressBar
            value={prog.counts.completed}
            max={prog.total}
            tone={prog.status === 'completed' ? 'success' : 'brand'}
            label={`Progres Level ${level.number}`}
          />
        </div>
      </header>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => {
          const active = filter === f.value;
          const count =
            f.value === 'all' ? lessons.length : prog.counts[f.value];
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-brand bg-brand text-white dark:text-slate-950'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:text-heading'
              }`}
            >
              <span>{f.label}</span>
              <span className="font-mono tabular-nums opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Lesson List */}
      <div className="space-y-3">
        {visibleLessons.length === 0 ? (
          <div className="rounded-xl border border-border-subtle bg-surface p-6 text-center text-sm text-muted">
            Tidak ada lesson dengan status ini.
          </div>
        ) : (
          visibleLessons.map((lesson) => {
            const st = status(lesson.id);
            const rec = state.lessons[lesson.id];
            const unmet = unmetPrerequisites(lesson.id);

            return (
              <Link
                key={lesson.id}
                to={getLessonRoute(lesson.id)}
                className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface p-4 transition-colors hover:border-brand/60 sm:p-5"
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs font-bold text-brand">
                      {lesson.code}
                    </span>
                    <LessonTypeBadge lessonType={lesson.lessonType} />
                    <LessonStatusBadge status={st} compact />
                    <span className="inline-flex items-center gap-1 text-xs text-muted tabular-nums">
                      <Clock className="h-3 w-3" />~{lesson.estimatedMinutes} mnt
                    </span>
                    {rec?.lastCheckScore !== null && rec?.lastCheckScore !== undefined && (
                      <span className="font-mono text-xs font-semibold text-heading tabular-nums">
                        Skor: {Math.round(rec.lastCheckScore * 100)}%
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-base font-bold text-heading group-hover:text-brand sm:text-lg">
                    {lesson.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-body sm:text-sm">
                    {lesson.summary}
                  </p>
                  {unmet.length > 0 && st === 'not_started' && (
                    <p className="text-[11px] text-amber-700 dark:text-amber-300">
                      Disarankan pelajari dulu: {unmet.map((u) => u.code).join(', ')}
                    </p>
                  )}
                </div>
                <ArrowRight className="h-4.5 w-4.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            );
          })
        )}
      </div>

      {/* Level Assessment Card */}
      {level.hasLevelAssessment && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand/30 bg-brand-soft/35 p-5">
          <div className="min-w-0 flex-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand">
              <ClipboardCheck className="h-4 w-4" />
              Module Assessment · Kriteria Lulus Level {level.number}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-heading">
              Ujian Level {level.number}: {level.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-body sm:text-sm">
              10 soal acak dari seluruh lesson Level {level.number}. Ambang lulus 70%. Level dinyatakan Selesai setelah semua lesson Selesai dan assessment ini lulus.
            </p>
            {prog.assessmentRecord && (
              <p className="mt-2 font-mono text-xs font-semibold text-heading">
                Skor terakhir: {Math.round(prog.assessmentRecord.lastScore * 100)}% · Terbaik:{' '}
                {Math.round(prog.assessmentRecord.bestScore * 100)}% ({prog.assessmentRecord.attempts}× percobaan)
              </p>
            )}
          </div>
          <Link
            to={`/assessment/level/${level.slug}`}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
          >
            <span>{prog.assessmentRecord ? 'Ulangi Assessment' : 'Mulai Assessment'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Adjacent Level Links */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
        {previous ? (
          <Link
            to={`/learn/${previous.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-heading hover:border-brand/50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Level {previous.number}: {previous.shortTitle}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            to={`/learn/${next.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-4 py-2.5 text-sm font-semibold text-heading hover:border-brand/50"
          >
            <span>Level {next.number}: {next.shortTitle}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

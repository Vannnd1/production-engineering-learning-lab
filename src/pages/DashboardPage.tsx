import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Clock,
  FlaskConical,
  Play,
  Sparkles,
} from 'lucide-react';
import { ProgressBar } from '../components/common/ProgressBar';
import {
  LessonStatusBadge,
  LessonTypeBadge,
  LESSON_STATUS_META,
} from '../components/learning/LessonStatusBadge';
import { getLevelById, LEARNING_LEVELS } from '../data/learningPath';
import { getLessonById, getLessonRoute } from '../data/lessons';
import { getUpcomingPractice } from '../data/practiceCatalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import type { ActivityEvent } from '../utils/learningProgress';

function formatActivityLabel(ev: ActivityEvent): { text: string; to: string } {
  if (ev.type === 'assessment_attempted') {
    if (ev.refId === 'final') {
      return {
        text: `Mengikuti Final Assessment (${ev.score !== undefined ? `${Math.round(ev.score * 100)}%` : '—'})`,
        to: '/assessment/final',
      };
    }
    const lvl = getLevelById(ev.refId);
    return {
      text: `Mengikuti Module Assessment ${lvl ? `Level ${lvl.number}` : ''} (${ev.score !== undefined ? `${Math.round(ev.score * 100)}%` : '—'})`,
      to: lvl ? `/assessment/level/${lvl.slug}` : '/assessment',
    };
  }
  const lesson = getLessonById(ev.refId);
  const label = lesson ? `${lesson.code} ${lesson.title}` : ev.refId;
  const to = lesson ? getLessonRoute(lesson.id) : '/learn';
  if (ev.type === 'lesson_completed') {
    return { text: `Menyelesaikan lesson ${label}`, to };
  }
  if (ev.type === 'practice_completed') {
    return { text: `Menyelesaikan Latihan Terbimbing ${label}`, to };
  }
  if (ev.type === 'check_attempted') {
    return {
      text: `Cek Pemahaman ${label} (${ev.score !== undefined ? `${Math.round(ev.score * 100)}%` : '—'})`,
      to,
    };
  }
  return { text: `Membuka ${label}`, to };
}

function formatShortTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export function DashboardPage() {
  useDocumentTitle('Dashboard · Production Engineering Learning Lab');
  const { state, status, levelProgress, overview, recommended, continueLesson } =
    useProgress();

  const heroLesson = continueLesson ?? recommended;
  const heroLevel = heroLesson ? getLevelById(heroLesson.levelId) : undefined;
  const heroRecord = heroLesson ? state.lessons[heroLesson.id] : undefined;
  const heroSavedStep =
    heroRecord &&
    typeof heroRecord.lastStepIndex === 'number' &&
    heroRecord.lastStepIndex > 0 &&
    typeof heroRecord.totalSteps === 'number' &&
    heroRecord.totalSteps > 0
      ? { current: heroRecord.lastStepIndex + 1, total: heroRecord.totalSteps }
      : null;
  const upcomingPractice = getUpcomingPractice(state, 3);
  const recentActivity = state.activity.slice(0, 5);
  const recommendedLevel = recommended ? getLevelById(recommended.levelId) : undefined;

  return (
    <div className="space-y-6 pb-8">
      {/* 1. Continue Learning Hero */}
      {heroLesson && (
        <section className="rounded-2xl border border-brand/30 bg-surface p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 max-w-2xl flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-brand px-2 py-0.5 font-mono text-xs font-bold text-white dark:text-slate-950">
                  Continue Learning
                </span>
                {heroLevel && (
                  <span className="text-xs font-semibold text-muted">
                    Level {heroLevel.number}: {heroLevel.shortTitle}
                  </span>
                )}
                <LessonStatusBadge status={status(heroLesson.id)} compact />
              </div>
              <h1 className="font-display text-xl font-bold leading-snug text-heading sm:text-2xl">
                {heroLesson.code} · {heroLesson.title}
              </h1>
              <p className="text-sm leading-relaxed text-body">
                {heroLesson.summary}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-muted">
                <LessonTypeBadge lessonType={heroLesson.lessonType} />
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="h-3.5 w-3.5" />~{heroLesson.estimatedMinutes} mnt
                </span>
                {heroSavedStep && (
                  <span className="rounded-md border border-brand/30 bg-brand-soft/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-brand tabular-nums">
                    Bagian {heroSavedStep.current}/{heroSavedStep.total}
                  </span>
                )}
              </div>
            </div>

            <Link
              to={getLessonRoute(heroLesson.id)}
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
            >
              <Play className="h-4 w-4" />
              <span>
                {status(heroLesson.id) === 'not_started'
                  ? 'Mulai Belajar'
                  : status(heroLesson.id) === 'needs_review'
                    ? 'Ulangi Lesson'
                    : 'Lanjutkan Lesson'}
              </span>
            </Link>
          </div>
        </section>
      )}

      {/* 2. Current Learning Path (6-level position strip) */}
      <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-heading sm:text-lg">
              Posisi Kamu di Learning Path
            </h2>
            <p className="text-xs text-muted">
              Level {heroLevel?.number ?? 0} dari 6 level · {overview.levelsCompleted} level sudah lulus
            </p>
          </div>
          <Link
            to="/learn"
            className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
          >
            <span>Lihat Roadmap Lengkap</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {LEARNING_LEVELS.map((lvl) => {
            const prog = levelProgress(lvl.id);
            const isActive = heroLevel?.id === lvl.id;
            return (
              <Link
                key={lvl.id}
                to={`/learn/${lvl.slug}`}
                className={`rounded-xl border p-3 transition-colors ${
                  isActive
                    ? 'border-brand bg-brand-soft/45'
                    : 'border-border-subtle bg-surface-muted/35 hover:border-brand/40'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs font-bold text-heading">
                    L{lvl.number}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${LESSON_STATUS_META[prog.status].dotClass}`}
                    title={LESSON_STATUS_META[prog.status].label}
                  />
                </div>
                <p className="mt-1 truncate text-xs font-semibold text-heading">
                  {lvl.shortTitle}
                </p>
                <div className="mt-2">
                  <ProgressBar
                    value={prog.counts.completed}
                    max={prog.total}
                    tone={prog.status === 'completed' ? 'success' : 'brand'}
                    label={`Progres Level ${lvl.number}`}
                  />
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted tabular-nums">
                  {prog.counts.completed}/{prog.total}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Progress Overview + 4. Recommended Next Lesson */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-heading">
              Ringkasan Penguasaan
            </h2>
            <span className="font-mono text-xs font-semibold text-muted tabular-nums">
              {overview.percentCompleted}% selesai
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-border-subtle bg-surface-muted/35 p-3">
              <p className="text-[11px] text-muted">Selesai</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-emerald-700 tabular-nums dark:text-emerald-300">
                {overview.counts.completed}
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface-muted/35 p-3">
              <p className="text-[11px] text-muted">Sedang</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-sky-700 tabular-nums dark:text-sky-300">
                {overview.counts.in_progress}
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface-muted/35 p-3">
              <p className="text-[11px] text-muted">Perlu Ulang</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-amber-700 tabular-nums dark:text-amber-300">
                {overview.counts.needs_review}
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface-muted/35 p-3">
              <p className="text-[11px] text-muted">Rata Kuis</p>
              <p className="mt-0.5 font-mono text-lg font-bold text-heading tabular-nums">
                {overview.averageLastScore !== null
                  ? `${Math.round(overview.averageLastScore * 100)}%`
                  : '—'}
              </p>
            </div>
          </div>

          {overview.needsReviewLessons.length > 0 && (
            <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3 dark:border-amber-800 dark:bg-amber-950/30">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="h-3.5 w-3.5" />
                Materi yang perlu diulang:
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {overview.needsReviewLessons.slice(0, 4).map((l) => (
                  <Link
                    key={l.id}
                    to={getLessonRoute(l.id)}
                    className="rounded-md border border-amber-400/70 bg-surface px-2 py-0.5 text-xs font-medium text-heading hover:border-brand"
                  >
                    {l.code} {l.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="flex flex-col justify-between space-y-3 rounded-2xl border border-border-subtle bg-surface p-5">
          {recommended ? (
            <>
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand">
                  <Sparkles className="h-3.5 w-3.5" />
                  Rekomendasi Berikutnya
                </p>
                <h2 className="font-display text-lg font-bold text-heading">
                  {recommended.code} · {recommended.title}
                </h2>
                <p className="text-xs leading-relaxed text-body sm:text-sm">
                  {status(recommended.id) === 'needs_review'
                    ? 'Diprioritaskan karena skor Cek Pemahaman terakhir di bawah 70%.'
                    : status(recommended.id) === 'in_progress'
                      ? 'Selesaikan Latihan Terbimbing & Cek Pemahaman agar lesson ini tuntas.'
                      : 'Prasyarat sudah siap — langkah berikutnya yang paling runtut di roadmap.'}
                </p>
                {recommendedLevel && (
                  <p className="text-xs text-muted">
                    Level {recommendedLevel.number}: {recommendedLevel.title} · ~{recommended.estimatedMinutes} mnt
                  </p>
                )}
              </div>
              <Link
                to={getLessonRoute(recommended.id)}
                className="inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-xl border border-brand/40 bg-brand-soft/60 px-4 py-2 text-sm font-bold text-brand hover:bg-brand-soft"
              >
                <span>Buka Lesson</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          ) : (
            <p className="text-sm text-muted">Semua lesson sudah selesai!</p>
          )}
        </section>
      </div>

      {/* 5. Upcoming Practice + 6. Recent Activity */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-heading">
              <FlaskConical className="h-4.5 w-4.5 text-brand" />
              Praktik Berikutnya
            </h2>
            <Link
              to="/practice"
              className="text-xs font-bold text-brand hover:underline"
            >
              Semua Lab
            </Link>
          </div>

          <div className="space-y-2.5">
            {upcomingPractice.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-muted/30 p-3 transition-colors hover:border-brand/50"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-heading">{item.title}</p>
                  <p className="truncate text-xs text-muted">{item.description}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-5">
          <h2 className="inline-flex items-center gap-2 font-display text-base font-bold text-heading">
            <Activity className="h-4.5 w-4.5 text-brand" />
            Aktivitas Belajar Terakhir
          </h2>

          {recentActivity.length === 0 ? (
            <p className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4 text-xs text-muted">
              Belum ada aktivitas tercatat. Mulai dari Level 0 untuk membangun alur belajarmu.
            </p>
          ) : (
            <ul className="divide-y divide-border-subtle/70">
              {recentActivity.map((ev, i) => {
                const info = formatActivityLabel(ev);
                return (
                  <li key={`${ev.refId}-${ev.at}-${i}`} className="py-2.5">
                    <Link
                      to={info.to}
                      className="flex items-center justify-between gap-2 text-xs transition-colors hover:text-brand sm:text-sm"
                    >
                      <span className="min-w-0 flex-1 truncate font-medium text-heading">
                        {info.text}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-muted">
                        {formatShortTime(ev.at)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Target,
  X,
} from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ProgressBar } from '../components/common/ProgressBar';
import { LessonStatusBadge, LESSON_STATUS_META } from '../components/learning/LessonStatusBadge';
import { LessonPlayer } from '../components/learning/player/LessonPlayer';
import {
  getCachedLessonContent,
  loadLessonContent,
} from '../content/loadLessonContent';
import { getLevelById, getLevelBySlug } from '../data/learningPath';
import {
  getLessonById,
  getLessonRoute,
  getLessonsByLevel,
  resolveLegacyLessonRoute,
} from '../data/lessons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import type { LessonContent } from '../types/learning';

export function LessonPage() {
  const { levelSlug = '', lessonId = '' } = useParams<{
    levelSlug: string;
    lessonId: string;
  }>();
  const lesson = getLessonById(lessonId);
  const level = lesson ? getLevelById(lesson.levelId) : getLevelBySlug(levelSlug);
  const { status, levelProgress } = useProgress();
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [content, setContent] = useState<LessonContent | undefined>(() =>
    lesson ? getCachedLessonContent(lesson.id) : undefined,
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setDrawerOpen(false);
    if (!lesson) {
      setContent(undefined);
      setLoading(false);
      return;
    }
    const cached = getCachedLessonContent(lesson.id);
    if (cached) {
      setContent(cached);
      setLoading(false);
      return;
    }
    setLoading(true);
    loadLessonContent(lesson.id).then((loaded) => {
      if (!cancelled) {
        setContent(loaded);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [lesson]);

  useDocumentTitle(
    lesson && level
      ? `${lesson.code} ${lesson.title} · Level ${level.number}`
      : 'Lesson Tidak Ditemukan',
  );

  // Redirect legacy or mismatched level slugs cleanly
  if (!lesson && lessonId) {
    const legacyTarget = resolveLegacyLessonRoute(lessonId);
    if (legacyTarget !== '/learn') {
      return <Navigate to={legacyTarget} replace />;
    }
  }
  if (lesson && level && level.slug !== levelSlug) {
    return <Navigate to={getLessonRoute(lesson.id)} replace />;
  }

  if (!lesson || !level) {
    return (
      <div className="py-8">
        <EmptyState
          icon={AlertCircle}
          title="Lesson tidak ditemukan"
          description="Materi yang diminta tidak tersedia atau alamatnya sudah diperbarui."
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

  const levelLessons = getLessonsByLevel(level.id);
  const prog = levelProgress(level.id);

  const rail = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
        <Link
          to={`/learn/${level.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Level {level.number}
        </Link>
        <button
          type="button"
          onClick={() => setRailCollapsed(true)}
          aria-label="Sembunyikan daftar lesson"
          className="hidden rounded-md p-1 text-muted hover:bg-surface-hover hover:text-heading lg:inline-flex"
        >
          <PanelLeftClose className="h-4 w-4" />
        </button>
      </div>

      <div className="border-b border-border-subtle py-3">
        <p className="text-sm font-bold text-heading">{level.shortTitle}</p>
        <div className="mt-2 space-y-1">
          <ProgressBar
            value={prog.counts.completed}
            max={prog.total}
            tone={prog.status === 'completed' ? 'success' : 'brand'}
            label={`Progres Level ${level.number}`}
          />
          <p className="font-mono text-[11px] text-muted tabular-nums">
            {prog.counts.completed}/{prog.total} selesai
          </p>
        </div>
      </div>

      <ul className="mt-2 flex-1 space-y-0.5 overflow-y-auto pr-1">
        {levelLessons.map((item) => {
          const active = item.id === lesson.id;
          const st = status(item.id);
          return (
            <li key={item.id}>
              <Link
                to={getLessonRoute(item.id)}
                className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                  active
                    ? 'bg-brand-soft font-bold text-brand'
                    : 'text-body hover:bg-surface-hover hover:text-heading'
                }`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${LESSON_STATUS_META[st].dotClass}`}
                  title={LESSON_STATUS_META[st].label}
                />
                <span className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] opacity-80">{item.code}</span>{' '}
                  <span className="leading-snug">{item.title}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
      {/* Mobile rail toggle */}
      <div className="flex items-center justify-between lg:hidden">
        <Link
          to={`/learn/${level.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Level {level.number}: {level.shortTitle}
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-semibold text-heading"
        >
          <Menu className="h-3.5 w-3.5" />
          Daftar Lesson
        </button>
      </div>

      {/* Desktop Rail */}
      {!railCollapsed ? (
        <aside className="sticky top-20 hidden max-h-[calc(100vh-6rem)] w-64 shrink-0 overflow-hidden rounded-2xl border border-border-subtle bg-surface p-4 lg:flex lg:flex-col">
          {rail}
        </aside>
      ) : (
        <button
          type="button"
          onClick={() => setRailCollapsed(false)}
          title="Tampilkan daftar lesson"
          className="sticky top-20 hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-surface text-muted hover:border-brand hover:text-brand lg:inline-flex"
        >
          <PanelLeftOpen className="h-4 w-4" />
        </button>
      )}

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="fixed inset-0 bg-slate-950/40"
            aria-label="Tutup daftar lesson"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-surface p-4 shadow-xl">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="mb-2 self-end rounded-lg p-1 text-muted hover:bg-surface-hover"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="min-h-0 flex-1 overflow-hidden">{rail}</div>
          </aside>
        </div>
      )}

      {/* Main Player Area */}
      <div className="min-w-0 flex-1">
        {loading ? (
          <div className="flex min-h-[260px] items-center justify-center gap-2 rounded-2xl border border-border-subtle bg-surface text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin text-brand" />
            <span>Memuat materi {lesson.code}…</span>
          </div>
        ) : content ? (
          <LessonPlayer key={lesson.id} lesson={lesson} content={content} />
        ) : (
          <div className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-brand px-2.5 py-1 font-mono text-xs font-bold text-white dark:text-slate-950">
                {lesson.code}
              </span>
              <LessonStatusBadge status={status(lesson.id)} />
            </div>
            <h1 className="font-display text-2xl font-bold text-heading">{lesson.title}</h1>
            <p className="text-sm text-body">{lesson.summary}</p>
            <div className="rounded-xl border border-amber-300/70 bg-amber-50/70 p-4 text-sm text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-200">
              <p className="inline-flex items-center gap-1.5 font-bold">
                <Target className="h-4 w-4" />
                Konten sedang disusun
              </p>
              <p className="mt-1 text-xs leading-relaxed">
                Lesson ini sudah terdaftar dalam kurikulum, namun berkas konten lengkapnya masuk backlog pengembangan.
              </p>
            </div>
            <Link
              to={`/learn/${level.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted/60 px-4 py-2 text-sm font-semibold text-heading hover:border-brand/50"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Level {level.number}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

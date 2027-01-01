import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  ListOrdered,
  Loader2,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  PlayCircle,
  Scale,
  Target,
  X,
} from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ProgressBar } from '../components/common/ProgressBar';
import { SourceBadge } from '../components/common/SourceBadge';
import { LessonDiagram } from '../components/diagrams/LessonDiagram';
import { LessonContentView } from '../components/learning/LessonContentView';
import { LessonList } from '../components/learning/LessonList';
import { ModuleDetailHeader } from '../components/learning/ModuleDetailHeader';
import {
  getLessonById,
  getLessonRouteById,
  getLessonsByModuleId,
  resolveLessonId,
} from '../data/lessons';
import { getModuleBySlug, getModuleNeighbors } from '../data/modules';
import {
  getCachedAnyLessonContent,
  loadAnyLessonContent,
} from '../data/lessonContentLoader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import type { LessonContent } from '../types/learning';
import { formatDuration } from '../utils/progress';

export function ModuleDetailPage() {
  const { slug = '', lessonId } = useParams<{ slug: string; lessonId?: string }>();
  const module = getModuleBySlug(slug);
  const { isLessonCompleted, toggleLessonComplete, recordLessonAccess, getModuleSummary } =
    useProgress();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [railCollapsed, setRailCollapsed] = useState(true);

  const activeLesson = lessonId ? getLessonById(lessonId) : undefined;
  const shouldLoadContent = Boolean(
    activeLesson && module?.hasFullContent && activeLesson.moduleId === module.id,
  );
  const [activeContent, setActiveContent] = useState<LessonContent | undefined>(() =>
    shouldLoadContent && activeLesson
      ? getCachedAnyLessonContent(activeLesson.id)
      : undefined,
  );
  const [isLoadingContent, setIsLoadingContent] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!shouldLoadContent || !activeLesson) {
      setActiveContent(undefined);
      setIsLoadingContent(false);
      return;
    }

    const cached = getCachedAnyLessonContent(activeLesson.id);
    if (cached) {
      setActiveContent(cached);
      setIsLoadingContent(false);
      return;
    }

    setIsLoadingContent(true);
    loadAnyLessonContent(activeLesson.id).then((loaded) => {
      if (!cancelled) {
        setActiveContent(loaded);
        setIsLoadingContent(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [shouldLoadContent, activeLesson]);

  useDocumentTitle(
    activeLesson && module
      ? `${activeLesson.code} ${activeLesson.title} · Modul ${module.number}`
      : module
        ? `Modul ${module.number}: ${module.title}`
        : 'Modul Tidak Ditemukan',
  );

  // Hanya catat materi terakhir dibuka — JANGAN otomatis menandai selesai!
  useEffect(() => {
    if (module && activeLesson && activeLesson.moduleId === module.id) {
      recordLessonAccess(module.slug, activeLesson.id);
    }
    setDrawerOpen(false);
  }, [module, activeLesson, recordLessonAccess]);

  if (!module) {
    return (
      <div className="py-8">
        <EmptyState
          icon={AlertCircle}
          title="Modul tidak ditemukan"
          description="Modul belajar yang diminta tidak tersedia atau telah dipindahkan."
          action={
            <Link
              to="/modules"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-solid px-4 py-2 text-sm font-medium text-white hover:bg-brand-solid-hover"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Modul Belajar
            </Link>
          }
        />
      </div>
    );
  }

  const lessons = getLessonsByModuleId(module.id);
  const summary = getModuleSummary(module.id);
  const { previous, next } = getModuleNeighbors(module.slug);

  if (!summary) return null;

  // Tampilan Baca Materi (Tahap 2)
  if (lessonId) {
    const canonicalId = resolveLessonId(lessonId);
    if (canonicalId && (canonicalId !== lessonId || !activeLesson || activeLesson.moduleId !== module.id)) {
      const targetRoute = getLessonRouteById(canonicalId);
      if (targetRoute) {
        return <Navigate to={targetRoute} replace />;
      }
    }

    if (!activeLesson || activeLesson.moduleId !== module.id || !module.hasFullContent) {
      return (
        <div className="py-8">
          <EmptyState
            icon={AlertCircle}
            title="Materi tidak ditemukan"
            description="Materi yang diminta belum tersedia atau tidak termasuk dalam modul ini."
            action={
              <Link
                to={`/modules/${module.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-solid px-4 py-2 text-sm font-medium text-white hover:bg-brand-solid-hover"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Modul {module.number}
              </Link>
            }
          />
        </div>
      );
    }

    const idx = lessons.findIndex((l) => l.id === activeLesson.id);
    const previousLesson = idx > 0 ? lessons[idx - 1] : null;
    const nextLesson = idx < lessons.length - 1 ? lessons[idx + 1] : null;

    const lessonRail = (
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <Link
            to={`/modules/${module.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-muted hover:text-heading"
          >
            <ArrowLeft className="h-4 w-4" />
            Ringkasan Modul {module.number}
          </Link>
          <button
            type="button"
            onClick={() => setRailCollapsed(true)}
            aria-label="Sembunyikan daftar materi"
            title="Sembunyikan daftar materi untuk membaca lebih luas"
            className="hidden min-h-[38px] min-w-[38px] items-center justify-center rounded-md p-1.5 text-muted transition-colors hover:bg-surface-hover hover:text-heading lg:inline-flex"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        </div>
        <div className="border-b border-border-subtle pb-3 pt-2">
          <p className="text-sm font-semibold text-heading">{module.title}</p>
          <div className="mt-2 space-y-1">
            <ProgressBar
              value={summary.completedCount}
              max={summary.totalTopics}
              tone={summary.status === 'completed' ? 'success' : 'brand'}
              label="Progres penyelesaian modul"
            />
            <p className="font-mono text-xs text-muted tabular-nums">
              {summary.completedCount}/{summary.totalTopics} selesai ({summary.exposurePercent}%)
            </p>
          </div>
        </div>

        <nav
          aria-label="Daftar materi modul"
          className="mt-3 flex-1 space-y-1 overflow-y-auto pr-1"
        >
          {lessons.map((item) => {
            const done = isLessonCompleted(item.id);
            const active = item.id === activeLesson.id;
            return (
              <Link
                key={item.id}
                to={`/modules/${module.slug}/${item.id}`}
                onClick={() => setDrawerOpen(false)}
                className={`flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? 'bg-brand-soft font-semibold text-brand'
                    : 'text-body hover:bg-surface-hover hover:text-heading'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Circle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      active ? 'text-brand' : 'text-slate-400'
                    }`}
                  />
                )}
                <span className="min-w-0 flex-1 leading-snug">
                  <span className="mr-1.5 font-mono text-xs opacity-75">
                    {item.code}
                  </span>
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    );

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between lg:hidden">
          <Link
            to={`/modules/${module.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-muted hover:text-heading"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Modul {module.number}</span>
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-heading"
          >
            <Menu className="h-4 w-4" />
            <span>Daftar Materi ({lessons.length})</span>
          </button>
        </div>

        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
            <button
              type="button"
              className="fixed inset-0 bg-slate-950/40"
              aria-label="Tutup daftar materi"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-surface p-4 shadow-xl">
              <div className="mb-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Tutup"
                  className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-muted hover:text-heading"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
              {lessonRail}
            </div>
          </div>
        )}

        {railCollapsed && (
          <div className="hidden flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface px-4 py-2 lg:flex">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRailCollapsed(false)}
                aria-label="Tampilkan daftar materi"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
              >
                <PanelLeftOpen className="h-4 w-4" />
                <span>Daftar Materi ({lessons.length})</span>
              </button>
              <Link
                to={`/modules/${module.slug}`}
                className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-medium text-muted hover:text-heading"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Ringkasan Modul {module.number}</span>
              </Link>
            </div>
            <span className="font-mono text-xs text-muted tabular-nums">
              {summary.completedCount}/{summary.totalTopics} selesai ({summary.exposurePercent}%)
            </span>
          </div>
        )}

        <div
          className={
            railCollapsed
              ? 'min-w-0'
              : 'grid gap-5 lg:grid-cols-[248px_1fr] lg:items-start'
          }
        >
          {!railCollapsed && (
            <aside className="hidden rounded-xl border border-border-subtle bg-surface p-3.5 lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-6.25rem)] lg:overflow-hidden">
              {lessonRail}
            </aside>
          )}

          <div className="min-w-0">
            {isLoadingContent || !activeContent ? (
              <div
                className="flex min-h-[280px] items-center justify-center gap-2.5 rounded-xl border border-border-subtle bg-surface text-sm text-muted"
                role="status"
                aria-live="polite"
              >
                <Loader2 className="h-4.5 w-4.5 animate-spin text-brand" />
                <span>Memuat materi {activeLesson.code}…</span>
              </div>
            ) : (
              <LessonContentView
                key={activeLesson.id}
                module={module}
                lesson={activeLesson}
                content={activeContent}
                isCompleted={isLessonCompleted(activeLesson.id)}
                onToggleComplete={() => toggleLessonComplete(activeLesson.id)}
                previousLesson={previousLesson}
                nextLesson={nextLesson}
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // Ringkasan Modul
  const firstIncompleteLesson =
    lessons.find((l) => !isLessonCompleted(l.id)) ?? lessons[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/modules"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-heading"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Semua Modul Belajar</span>
        </Link>

        {module.hasFullContent && firstIncompleteLesson && (
          <Link
            to={`/modules/${module.slug}/${firstIncompleteLesson.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
          >
            <PlayCircle className="h-4 w-4" />
            <span>
              {summary.completedCount > 0 ? 'Lanjutkan Materi' : 'Mulai Materi 01'}
            </span>
          </Link>
        )}
      </div>

      <ModuleDetailHeader module={module} summary={summary} />

      {module.id === 'mod-01' && (
        <section className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-heading">
              Alur Lima Tahap Besar Produksi Kulkas (Historis PMI)
            </h3>
            <SourceBadge category="PMI Documentation" compact />
          </div>
          <LessonDiagram
            diagramKey="pmi-flow"
            caption="Sumber historis: Hedi Nata (2018 / publikasi repositori 2019), Universitas Gunadarma. Jalur plastik dan logam berjalan paralel sebelum bertemu di perakitan kabinet dan Final Assembly."
          />
        </section>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_252px] lg:items-start">
        <div className="@container min-w-0 space-y-5">
          <section
            id="objectives"
            className="scroll-mt-24 rounded-xl border border-border-subtle bg-surface p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-brand">
                <Target className="h-4 w-4" />
              </div>
              <h3 className="text-lg font-bold text-heading">
                Tujuan Pembelajaran
              </h3>
            </div>
            <ul className="mt-3.5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {module.learningObjectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-body sm:text-base"
                >
                  <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="lessons" className="scroll-mt-24 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-brand">
                <ListOrdered className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-heading">
                  {module.hasFullContent
                    ? `Daftar Materi (${lessons.length} Materi Lengkap)`
                    : 'Daftar Topik Modul'}
                </h3>
                <p className="text-sm text-muted">
                  {module.hasFullContent
                    ? 'Klik materi mana pun untuk membaca penjelasan lengkap, diagram teknis, dan menandai progres.'
                    : 'Materi lengkap berbahasa Indonesia untuk modul ini dijadwalkan pada tahap pengembangan berikutnya.'}
                </p>
              </div>
            </div>

            {module.hasFullContent ? (
              <ol className="grid gap-3 @[720px]:grid-cols-2 @[1240px]:grid-cols-3">
                {lessons.map((lesson) => {
                  const done = isLessonCompleted(lesson.id);
                  return (
                    <li key={lesson.id} id={`lesson-${lesson.id}`} className="flex">
                      <Link
                        to={`/modules/${module.slug}/${lesson.id}`}
                        className="group flex w-full flex-col justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition-colors hover:border-brand/50 hover:bg-surface-muted/40"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex h-6 shrink-0 items-center justify-center rounded-md border px-2 font-mono text-xs font-semibold tabular-nums ${
                                done
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                                  : 'border-border-subtle bg-surface-muted text-heading'
                              }`}
                            >
                              {lesson.code}
                            </span>
                            {done ? (
                              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Selesai
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-mono text-xs text-muted tabular-nums">
                                <Clock className="h-3.5 w-3.5" />
                                {lesson.estimatedMinutes} mnt
                              </span>
                            )}
                          </div>

                          <h4 className="mt-2.5 text-base font-bold leading-snug text-heading group-hover:text-brand">
                            {lesson.title}
                          </h4>

                          <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-body">
                            {lesson.summary}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5">
                          <div className="flex min-w-0 flex-wrap gap-1">
                            {lesson.sourceLabels?.map((lbl) => (
                              <SourceBadge key={lbl} category={lbl} compact />
                            ))}
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand">
                            Buka <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <LessonList lessons={lessons} />
            )}
          </section>

          <section
            id="scope"
            className="scroll-mt-24 rounded-xl border border-border-subtle bg-surface p-5"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-cyan-accent">
                <Scale className="h-4 w-4" />
              </div>
              <h3 className="text-lg font-bold text-heading">
                Catatan Ruang Lingkup &amp; Akurasi
              </h3>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-border-subtle bg-surface-muted/40 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Pengetahuan Manufaktur Umum
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-body sm:text-[15px]">
                  {module.scopeNote.general}
                </p>
              </div>
              <div className="rounded-lg border border-border-subtle bg-surface-muted/40 p-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Detail Khusus Perusahaan
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-body sm:text-[15px]">
                  {module.scopeNote.companySpecific}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Daftar Isi */}
        <aside className="space-y-3 lg:sticky lg:top-20">
          <div className="rounded-xl border border-border-subtle bg-surface p-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Daftar Isi
            </h3>
            <nav aria-label="Daftar isi modul" className="mt-3 space-y-1 text-sm">
              <a
                href="#objectives"
                className="block rounded-md px-2 py-1.5 text-body transition-colors hover:bg-surface-hover hover:text-heading"
              >
                Tujuan Pembelajaran
              </a>
              <a
                href="#lessons"
                className="block rounded-md px-2 py-1.5 font-medium text-body transition-colors hover:bg-surface-hover hover:text-heading"
              >
                Daftar Materi ({lessons.length})
              </a>
              <ul className="ml-3 space-y-0.5 border-l border-border-subtle pl-3">
                {lessons.map((lesson) => (
                  <li key={lesson.id}>
                    {module.hasFullContent ? (
                      <Link
                        to={`/modules/${module.slug}/${lesson.id}`}
                        className="block truncate rounded px-1.5 py-1 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-heading"
                      >
                        <span className="mr-1.5 font-mono text-xs">{lesson.code}</span>
                        {lesson.title}
                      </Link>
                    ) : (
                      <a
                        href={`#lesson-${lesson.id}`}
                        className="block truncate rounded px-1.5 py-1 text-sm text-muted transition-colors hover:bg-surface-hover hover:text-heading"
                      >
                        <span className="mr-1.5 font-mono text-xs">{lesson.code}</span>
                        {lesson.title}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              <a
                href="#scope"
                className="block rounded-md px-2 py-1.5 text-body transition-colors hover:bg-surface-hover hover:text-heading"
              >
                Ruang Lingkup &amp; Akurasi
              </a>
            </nav>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface p-4 text-sm">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Ringkasan Modul
            </h3>
            <dl className="mt-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Kode Modul</dt>
                <dd className="font-mono font-medium text-heading">MOD-{module.number}</dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Est. Durasi</dt>
                <dd className="font-mono font-medium text-heading tabular-nums">
                  {formatDuration(module.estimatedMinutes)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">
                  {module.hasFullContent ? 'Selesai' : 'Diperkenalkan'}
                </dt>
                <dd className="font-mono font-medium text-heading tabular-nums">
                  {module.hasFullContent
                    ? `${summary.completedCount} / ${summary.totalTopics}`
                    : `${summary.introducedCount} / ${summary.totalTopics}`}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted">Tahap Konten</dt>
                <dd className="font-medium text-heading">
                  {module.hasFullContent ? 'Materi Lengkap Aktif' : 'Kerangka Awal'}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      {/* Navigasi Modul Sebelumnya / Berikutnya */}
      <nav
        aria-label="Navigasi urutan modul"
        className="grid gap-4 border-t border-border-subtle pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            to={`/modules/${previous.slug}`}
            className="group flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition-colors hover:border-border-strong"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-x-0.5 group-hover:text-heading" />
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Sebelumnya · Modul {previous.number}
              </p>
              <p className="truncate text-base font-semibold text-heading">{previous.title}</p>
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {next ? (
          <Link
            to={`/modules/${next.slug}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-right transition-colors hover:border-border-strong"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Berikutnya · Modul {next.number}
              </p>
              <p className="truncate text-base font-semibold text-heading">{next.title}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-heading" />
          </Link>
        ) : (
          <Link
            to="/progress"
            className="group flex items-center justify-end gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-right transition-colors hover:border-border-strong"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Akhir Kurikulum
              </p>
              <p className="truncate text-base font-semibold text-heading">
                Lihat Progres Belajar
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-heading" />
          </Link>
        )}
      </nav>
    </div>
  );
}

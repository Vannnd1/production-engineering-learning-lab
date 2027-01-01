import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
} from 'lucide-react';
import { getReferencesByIds } from '../../data/references';
import type { Lesson, LessonContent, LearningModule } from '../../types/learning';
import { buildLessonSlides, clampSlideIndex } from '../../utils/lessonSlides';
import { shouldHandleSlideArrowKey } from '../../utils/presentationKeyboard';
import { PresentationSlideBody } from './PresentationSlideBody';

export interface LessonContentViewProps {
  module: LearningModule;
  lesson: Lesson;
  content: LessonContent;
  isCompleted: boolean;
  onToggleComplete: () => void;
  previousLesson: Lesson | null;
  nextLesson: Lesson | null;
}

export function LessonContentView({
  module,
  lesson,
  content,
  isCompleted,
  onToggleComplete,
  previousLesson,
  nextLesson,
}: LessonContentViewProps) {
  const sources = useMemo(
    () => getReferencesByIds(content.sourceIds),
    [content.sourceIds],
  );
  const slides = useMemo(
    () => buildLessonSlides(lesson, content),
    [lesson, content],
  );

  const [deckState, setDeckState] = useState(() => ({
    lessonId: lesson.id,
    index: 0,
    outlineOpen: false,
  }));
  const deckTopRef = useRef<HTMLElement | null>(null);
  const outlineRef = useRef<HTMLDivElement | null>(null);
  const outlineButtonRef = useRef<HTMLButtonElement | null>(null);
  const outlinePanelId = useId();

  const rawIndex = deckState.lessonId === lesson.id ? deckState.index : 0;
  const outlineOpen =
    deckState.lessonId === lesson.id ? deckState.outlineOpen : false;
  const safeIndex = clampSlideIndex(rawIndex, slides.length);
  const currentSlide = slides[safeIndex];

  const setOutlineOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setDeckState((prev) => {
        const prevOpen = prev.lessonId === lesson.id ? prev.outlineOpen : false;
        const prevIndex = prev.lessonId === lesson.id ? prev.index : 0;
        const resolvedOpen = typeof next === 'function' ? next(prevOpen) : next;
        return {
          lessonId: lesson.id,
          index: prevIndex,
          outlineOpen: resolvedOpen,
        };
      });
    },
    [lesson.id],
  );

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = clampSlideIndex(nextIdx, slides.length);
      setDeckState({
        lessonId: lesson.id,
        index: clamped,
        outlineOpen: false,
      });

      const deckEl = deckTopRef.current;
      if (deckEl) {
        const rect = deckEl.getBoundingClientRect();
        if (rect.top < 72) {
          deckEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [lesson.id, slides.length],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) {
        return;
      }

      if (e.key === 'Escape' && outlineOpen) {
        setOutlineOpen(false);
        outlineButtonRef.current?.focus();
        return;
      }

      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') {
        return;
      }

      if (e.altKey || e.ctrlKey || e.metaKey) {
        return;
      }

      const hasOpenDialog = Boolean(document.querySelector('[role="dialog"]'));
      if (!shouldHandleSlideArrowKey(e.target, hasOpenDialog)) {
        return;
      }

      if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        goToSlide(safeIndex - 1);
      } else if (e.key === 'ArrowRight' && safeIndex < slides.length - 1) {
        e.preventDefault();
        goToSlide(safeIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToSlide, outlineOpen, safeIndex, setOutlineOpen, slides.length]);

  useEffect(() => {
    if (!outlineOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        outlineRef.current &&
        e.target instanceof Node &&
        !outlineRef.current.contains(e.target)
      ) {
        setOutlineOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [outlineOpen, setOutlineOpen]);

  if (!currentSlide) {
    return null;
  }

  return (
    <article
      ref={deckTopRef}
      className="@container lesson-enter scroll-mt-20 w-full space-y-5 pb-8"
    >
      {/* Top Presentation Control Bar */}
      <header className="space-y-3.5 rounded-2xl border border-border-subtle bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Lesson code, duration, slide counter */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-brand px-2.5 py-1 font-mono text-xs font-bold text-white sm:text-sm dark:text-slate-950">
              {lesson.code}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted tabular-nums">
              <Clock className="h-4 w-4 shrink-0" />
              <span>~{lesson.estimatedMinutes} menit</span>
            </span>
            <span className="rounded-lg border border-border-subtle bg-surface-muted/70 px-3 py-1 font-mono text-sm font-bold text-heading tabular-nums">
              Slide {safeIndex + 1} / {slides.length}
            </span>
          </div>

          {/* Right: Slide Outline popover + Complete button */}
          <div className="flex flex-wrap items-center gap-2">
            <div ref={outlineRef} className="relative">
              <button
                ref={outlineButtonRef}
                type="button"
                aria-expanded={outlineOpen}
                aria-controls={outlinePanelId}
                onClick={() => setOutlineOpen((open) => !open)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors active:scale-[0.98] ${
                  outlineOpen
                    ? 'border-brand bg-brand-soft text-brand'
                    : 'border-border-subtle bg-surface-muted/60 text-heading hover:bg-surface-hover'
                }`}
              >
                <Layers className="h-4 w-4 shrink-0" />
                <span>Daftar Slide</span>
              </button>

              {outlineOpen && (
                <nav
                  id={outlinePanelId}
                  aria-label="Daftar slide materi"
                  className="absolute left-0 top-full z-30 mt-2 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-border-subtle bg-surface p-2 shadow-lg sm:left-auto sm:right-0 sm:w-80"
                >
                  <p className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                    Pilih Slide ({slides.length})
                  </p>
                  <ol className="mt-1 space-y-1">
                    {slides.map((s, idx) => {
                      const active = idx === safeIndex;
                      return (
                        <li key={s.id}>
                          <button
                            type="button"
                            aria-current={active ? 'step' : undefined}
                            onClick={() => goToSlide(idx)}
                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                              active
                                ? 'bg-brand-soft font-bold text-brand'
                                : 'font-medium text-heading hover:bg-surface-hover'
                            }`}
                          >
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold tabular-nums ${
                                active
                                  ? 'bg-brand text-white dark:text-slate-950'
                                  : 'bg-surface-muted text-muted'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="min-w-0 flex-1 truncate">
                              {s.navLabel}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors active:scale-[0.98] ${
                isCompleted
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-brand text-white hover:bg-brand-hover dark:text-slate-950'
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{isCompleted ? 'Sudah Dipelajari' : 'Tandai Selesai'}</span>
            </button>
          </div>
        </div>

        {/* Clickable Slide Progress Segments */}
        <nav
          aria-label="Progres slide presentasi"
          className="flex items-center gap-1.5"
        >
          {slides.map((s, idx) => {
            const isActive = idx === safeIndex;
            const isVisited = idx < safeIndex;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${idx + 1}: ${s.navLabel}`}
                aria-current={isActive ? 'step' : undefined}
                title={`Slide ${idx + 1}: ${s.navLabel}`}
                onClick={() => goToSlide(idx)}
                className="group flex flex-1 items-center py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span
                  className={`block h-2 w-full rounded-full transition-colors ${
                    isActive
                      ? 'bg-brand'
                      : isVisited
                        ? 'bg-brand/45 group-hover:bg-brand/70'
                        : 'bg-border-strong/50 group-hover:bg-border-strong'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active Slide Stage */}
      <div key={`${lesson.id}-${currentSlide.id}`} className="slide-enter">
        <PresentationSlideBody
          slide={currentSlide}
          lessonId={lesson.id}
          lessonCode={lesson.code}
          isCompleted={isCompleted}
          onToggleComplete={onToggleComplete}
          sources={sources}
          sourceLabels={content.sourceLabels}
          panasonicContext={content.panasonicContext}
        />
      </div>

      {/* Bottom Presentation Footer Bar */}
      <footer className="grid gap-3 rounded-2xl border border-border-subtle bg-surface p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:p-5">
        {/* Left Navigation Button */}
        <div className="flex justify-start">
          {safeIndex > 0 ? (
            <button
              type="button"
              onClick={() => goToSlide(safeIndex - 1)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand/50 hover:bg-surface-hover active:scale-[0.98] sm:w-auto sm:text-base"
            >
              <ArrowLeft className="h-4.5 w-4.5 shrink-0" />
              <span>Slide Sebelumnya</span>
            </button>
          ) : previousLesson ? (
            <Link
              to={`/modules/${module.slug}/${previousLesson.id}`}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand/50 hover:bg-surface-hover sm:w-auto sm:text-base"
            >
              <ArrowLeft className="h-4.5 w-4.5 shrink-0" />
              <span>Materi Sebelumnya</span>
            </Link>
          ) : (
            <Link
              to={`/modules/${module.slug}`}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2.5 text-sm font-semibold text-heading transition-colors hover:border-brand/50 hover:bg-surface-hover sm:w-auto sm:text-base"
            >
              <ArrowLeft className="h-4.5 w-4.5 shrink-0" />
              <span>Ringkasan Modul</span>
            </Link>
          )}
        </div>

        {/* Center Slide Label & Keyboard Tip */}
        <div className="text-center">
          <p className="text-sm font-semibold text-heading sm:text-[15px]">
            {currentSlide.navLabel}
          </p>
          <p className="mt-0.5 hidden text-xs text-muted sm:block">
            Pakai panah ← →
          </p>
        </div>

        {/* Right Navigation Button */}
        <div className="flex justify-end">
          {safeIndex < slides.length - 1 ? (
            <button
              type="button"
              onClick={() => goToSlide(safeIndex + 1)}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover active:scale-[0.98] sm:w-auto sm:text-base dark:text-slate-950"
            >
              <span>Slide Berikutnya</span>
              <ArrowRight className="h-4.5 w-4.5 shrink-0" />
            </button>
          ) : nextLesson ? (
            <Link
              to={`/modules/${module.slug}/${nextLesson.id}`}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:w-auto sm:text-base dark:text-slate-950"
            >
              <span>Materi Berikutnya</span>
              <ArrowRight className="h-4.5 w-4.5 shrink-0" />
            </Link>
          ) : (
            <Link
              to="/modules"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:w-auto sm:text-base dark:text-slate-950"
            >
              <span>Lanjut ke Modul Lainnya</span>
              <ArrowRight className="h-4.5 w-4.5 shrink-0" />
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}

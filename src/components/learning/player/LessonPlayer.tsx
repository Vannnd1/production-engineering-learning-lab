import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Factory,
  FlaskConical,
  Layers,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { getLessonQuestions } from '../../../data/assessment';
import { getLevelById } from '../../../data/learningPath';
import { getLessonRoute, getNextLessonInPath, getPreviousLessonInPath } from '../../../data/lessons';
import { getReferencesByIds } from '../../../data/references';
import { useProgress } from '../../../hooks/useProgress';
import type { Lesson, LessonContent } from '../../../types/learning';
import { PASS_THRESHOLD, resolveInitialStepIndex } from '../../../utils/learningProgress';
import { buildLessonSteps, clampStepIndex } from '../../../utils/lessonSteps';
import { shouldHandleSlideArrowKey } from '../../../utils/presentationKeyboard';
import { SourceBadge } from '../../common/SourceBadge';
import { LessonDiagram } from '../../diagrams/LessonDiagram';
import { InteractiveGlossaryStrip } from '../InteractiveGlossaryStrip';
import { LessonStatusBadge, LessonTypeBadge } from '../LessonStatusBadge';
import { LessonVisualStage } from '../LessonVisualStage';
import { GuidedPracticeSection } from './GuidedPracticeSection';
import { InlineCalculationWidget } from './InlineCalculationWidget';
import { QuizRunner } from './QuizRunner';

interface LessonPlayerProps {
  lesson: Lesson;
  content: LessonContent;
}

export function LessonPlayer({ lesson, content }: LessonPlayerProps) {
  const {
    state,
    status,
    unmetPrerequisites,
    openLesson,
    setLessonStep,
    answerPractice,
    submitCheck,
    levelProgress,
  } = useProgress();
  const [searchParams, setSearchParams] = useSearchParams();

  const questions = useMemo(() => getLessonQuestions(lesson.id), [lesson.id]);
  const steps = useMemo(
    () => buildLessonSteps(lesson, content, questions.length),
    [lesson, content, questions.length],
  );
  const sources = useMemo(
    () => getReferencesByIds(content.sourceIds),
    [content.sourceIds],
  );
  const level = useMemo(() => getLevelById(lesson.levelId), [lesson.levelId]);
  const prereqsUnmet = unmetPrerequisites(lesson.id);
  const lessonStatus = status(lesson.id);
  const record = state.lessons[lesson.id];

  const [initialPos] = useState(() =>
    resolveInitialStepIndex(steps, record, lessonStatus, searchParams.get('step')),
  );
  const [stepIndex, setStepIndex] = useState(initialPos.index);
  const [showResumeBanner, setShowResumeBanner] = useState(initialPos.resumedFromSaved);
  const [outlineOpen, setOutlineOpen] = useState(false);
  const topRef = useRef<HTMLElement | null>(null);
  const outlineRef = useRef<HTMLDivElement | null>(null);
  const outlineId = useId();

  useEffect(() => {
    openLesson(lesson.id);
  }, [lesson.id, openLesson]);

  const safeIndex = clampStepIndex(stepIndex, steps.length);
  const currentStep = steps[safeIndex];
  const currentStepId = currentStep?.id;

  useEffect(() => {
    if (!currentStepId) return;
    setLessonStep(lesson.id, currentStepId, safeIndex, steps.length);
  }, [lesson.id, currentStepId, safeIndex, steps.length, setLessonStep]);

  useEffect(() => {
    const desired = String(safeIndex + 1);
    if (searchParams.get('step') !== desired) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('step', desired);
      setSearchParams(nextParams, { replace: true });
    }
  }, [safeIndex, searchParams, setSearchParams]);

  const goTo = useCallback(
    (next: number) => {
      setStepIndex(clampStepIndex(next, steps.length));
      setShowResumeBanner(false);
      setOutlineOpen(false);
      if (topRef.current && topRef.current.getBoundingClientRect().top < 72) {
        topRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [steps.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.key === 'Escape' && outlineOpen) {
        setOutlineOpen(false);
        return;
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const hasDialog = Boolean(document.querySelector('[role="dialog"]'));
      if (!shouldHandleSlideArrowKey(e.target, hasDialog)) return;
      if (e.key === 'ArrowLeft' && safeIndex > 0) {
        e.preventDefault();
        goTo(safeIndex - 1);
      } else if (e.key === 'ArrowRight' && safeIndex < steps.length - 1) {
        e.preventDefault();
        goTo(safeIndex + 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, outlineOpen, safeIndex, steps.length]);

  useEffect(() => {
    if (!outlineOpen) return;
    const onDown = (e: MouseEvent) => {
      if (outlineRef.current && e.target instanceof Node && !outlineRef.current.contains(e.target)) {
        setOutlineOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [outlineOpen]);

  const visuals = useMemo(() => {
    if (content.visualGallery && content.visualGallery.length > 0) {
      return content.visualGallery;
    }
    const list = [
      { key: content.diagramKey, label: 'Visual Utama', caption: content.diagramCaption },
    ];
    if (content.secondaryDiagramKey) {
      list.push({
        key: content.secondaryDiagramKey,
        label: 'Visual Pendukung',
        caption: content.secondaryDiagramCaption ?? content.diagramCaption,
      });
    }
    return list;
  }, [content]);

  const prevLesson = getPreviousLessonInPath(lesson.id);
  const nextLesson = getNextLessonInPath(lesson.id);
  const practiceStepIndex = steps.findIndex((s) => s.section === 'practice');
  const checkStepIndex = steps.findIndex((s) => s.section === 'check');

  const isLastInLevel = nextLesson?.levelId !== lesson.levelId;
  const lvlProg = levelProgress(lesson.levelId);

  return (
    <article
      ref={topRef}
      className="lesson-enter scroll-mt-20 w-full space-y-4 pb-8"
    >
      {/* Top Lesson Header & Progress */}
      <header className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-brand px-2.5 py-1 font-mono text-xs font-bold text-white dark:text-slate-950">
              {lesson.code}
            </span>
            <LessonTypeBadge lessonType={lesson.lessonType} />
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted tabular-nums">
              <Clock className="h-3.5 w-3.5" />~{lesson.estimatedMinutes} mnt
            </span>
            <LessonStatusBadge status={lessonStatus} />
          </div>

          <div ref={outlineRef} className="relative flex items-center gap-2">
            <span className="rounded-lg border border-border-subtle bg-surface-muted/60 px-2.5 py-1 font-mono text-xs font-bold text-heading tabular-nums">
              {safeIndex + 1} / {steps.length}
            </span>
            <button
              type="button"
              aria-expanded={outlineOpen}
              aria-controls={outlineId}
              onClick={() => setOutlineOpen((v) => !v)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted/50 px-3 py-1.5 text-xs font-semibold text-heading transition-colors hover:bg-surface-hover"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Daftar Bagian</span>
            </button>

            {outlineOpen && (
              <nav
                id={outlineId}
                aria-label="Daftar bagian lesson"
                className="absolute right-0 top-full z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border-subtle bg-surface p-2 shadow-lg"
              >
                <ol className="space-y-0.5">
                  {steps.map((s, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => goTo(idx)}
                          className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                            active
                              ? 'bg-brand-soft font-bold text-brand'
                              : 'font-medium text-heading hover:bg-surface-hover'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-bold ${
                              active ? 'bg-brand text-white dark:text-slate-950' : 'bg-surface-muted text-muted'
                            }`}
                          >
                            {s.sectionNumber}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{s.navLabel}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            )}
          </div>
        </div>

        <div>
          <h1 className="font-display text-xl font-bold leading-snug text-heading sm:text-2xl">
            {lesson.title}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-body">{lesson.summary}</p>
        </div>

        {/* Clickable step segments */}
        <nav aria-label="Progres bagian lesson" className="flex items-center gap-1">
          {steps.map((s, idx) => {
            const active = idx === safeIndex;
            const visited = idx < safeIndex;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`${s.sectionNumber}. ${s.navLabel}`}
                title={`${s.sectionNumber}. ${s.navLabel}`}
                onClick={() => goTo(idx)}
                className="group flex flex-1 items-center py-1.5"
              >
                <span
                  className={`block h-1.5 w-full rounded-full transition-colors ${
                    active
                      ? 'bg-brand'
                      : visited
                        ? 'bg-brand/45 group-hover:bg-brand/70'
                        : 'bg-border-strong/50 group-hover:bg-border-strong'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      </header>

      {/* Resume Position Banner */}
      {showResumeBanner && safeIndex > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-brand/30 bg-brand-soft/45 px-4 py-2.5 text-xs text-heading">
          <p className="font-medium">
            Melanjutkan dari bagian{' '}
            <strong className="font-mono">
              {safeIndex + 1}/{steps.length}
            </strong>{' '}
            ({currentStep.navLabel})
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-brand/40 bg-surface px-2.5 py-1 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Mulai dari awal</span>
            </button>
            <button
              type="button"
              onClick={() => setShowResumeBanner(false)}
              aria-label="Tutup pemberitahuan lanjutkan"
              className="rounded-md p-1 text-muted hover:bg-surface-hover hover:text-heading"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Soft Prerequisite Banner */}
      {prereqsUnmet.length > 0 && (
        <div className="flex flex-wrap items-start gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50/75 px-4 py-3 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div className="space-y-1">
            <p className="font-semibold">
              Disarankan selesaikan prasyarat terlebih dahulu (tetap boleh dilanjutkan):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {prereqsUnmet.map((p) => (
                <Link
                  key={p.id}
                  to={getLessonRoute(p.id)}
                  className="rounded-md border border-amber-400/70 bg-surface px-2 py-0.5 font-medium text-heading hover:border-brand hover:text-brand"
                >
                  {p.code} {p.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Section Card */}
      <div
        key={`${lesson.id}-${currentStep.id}`}
        className="slide-enter rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft font-mono text-xs font-bold text-brand">
              {currentStep.sectionNumber}
            </span>
            <h2 className="font-display text-lg font-bold text-heading sm:text-xl">
              {currentStep.title}
            </h2>
          </div>
          {(currentStep.section === 'practice' || currentStep.section === 'check') && (
            <span className="rounded-full border border-brand/30 bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
              Wajib untuk selesai
            </span>
          )}
        </div>

        {/* 1. Learning Objectives */}
        {currentStep.section === 'objectives' && (
          <div className="space-y-4">
            <p className="text-sm text-body">
              Setelah menyelesaikan lesson ini, kamu diharapkan mampu:
            </p>
            <ul className="space-y-2.5">
              {content.objectives.map((obj, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-muted/35 p-3.5 text-sm leading-relaxed text-heading"
                >
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-3.5 text-xs text-body">
              <strong className="text-heading">Kriteria selesai:</strong> Selesaikan{' '}
              <strong>Latihan Terbimbing</strong> dan raih minimal{' '}
              <strong>70%</strong> pada <strong>Cek Pemahaman</strong>. Membuka lesson tidak otomatis menandainya selesai.
            </div>
          </div>
        )}

        {/* 2. Visual Introduction */}
        {currentStep.section === 'visual' && (
          <div className="space-y-4">
            <LessonVisualStage
              lessonId={lesson.id}
              primaryKey={content.diagramKey}
              primaryCaption={content.diagramCaption}
              secondaryKey={content.secondaryDiagramKey}
              secondaryCaption={content.secondaryDiagramCaption}
              gallery={visuals}
            />

            {content.tldr && content.tldr.length > 0 && (
              <div className="rounded-xl border border-brand/25 bg-brand-soft/35 p-4">
                <p className="inline-flex items-center gap-1.5 text-sm font-bold text-heading">
                  <Sparkles className="h-4 w-4 text-brand" />
                  Inti Cepat (30 Detik)
                </p>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-body">
                  {content.tldr.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {content.analogy && (
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/55 p-4 dark:border-amber-900/60 dark:bg-amber-950/25">
                <p className="inline-flex items-center gap-1.5 text-sm font-bold text-heading">
                  <Lightbulb className="h-4 w-4 text-amber-600" />
                  Analogi Sederhana: {content.analogy.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {content.analogy.text}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 3. Understand the Concept */}
        {currentStep.section === 'concept' && (() => {
          const ci = currentStep.conceptIndex ?? 0;
          const block = content.technicalExplanation[ci];
          const pairedVisual = visuals[ci + 1];

          return (
            <div className="space-y-4">
              {ci === 0 && content.introduction.length > 0 && (
                <div className="reading-prose space-y-2.5 text-sm leading-relaxed text-body sm:text-[15px]">
                  {content.introduction.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              )}

              {pairedVisual && (
                <LessonDiagram diagramKey={pairedVisual.key} caption={pairedVisual.caption} />
              )}

              {block && (
                <div className="space-y-3">
                  <div className="reading-prose space-y-2.5 text-sm leading-relaxed text-body sm:text-[15px]">
                    {block.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {block.bullets && block.bullets.length > 0 && (
                    <ul className="space-y-1.5 pl-1 text-sm text-body">
                      {block.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {block.comparisonTable && (
                    <details className="group rounded-xl border border-border-subtle bg-surface-muted/30 p-3.5" open={ci === 0}>
                      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-heading">
                        <span>Tabel Perbandingan & Detail Teknis</span>
                        <ChevronDown className="h-4 w-4 text-muted transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-border-subtle">
                              {block.comparisonTable.headers.map((h, hi) => (
                                <th key={hi} className="px-3 py-2 font-semibold text-heading">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border-subtle/70">
                            {block.comparisonTable.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci2) => (
                                  <td key={ci2} className="px-3 py-2 text-body align-top">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </details>
                  )}
                </div>
              )}

              {ci === 0 && content.glossary.length > 0 && (
                <InteractiveGlossaryStrip lessonId={lesson.id} items={content.glossary} />
              )}
            </div>
          );
        })()}

        {/* 4. How It Works (tailored per LessonType) */}
        {currentStep.section === 'how' && (
          <div className="space-y-5">
            {lesson.lessonType === 'workplace' && content.relatedLab && (
              <div className="rounded-xl border border-brand/30 bg-brand-soft/40 p-5">
                <p className="text-sm font-bold text-heading">{content.relatedLab.label}</p>
                <p className="mt-1 text-sm text-body">{content.relatedLab.description}</p>
                <Link
                  to={content.relatedLab.to}
                  className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
                >
                  <span>Buka Simulasi</span>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            )}

            {content.formulas && content.formulas.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {content.formulas.map((f, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4"
                  >
                    <p className="text-xs font-bold uppercase tracking-wide text-brand">
                      {f.name}
                    </p>
                    <p className="mt-1.5 rounded-lg bg-surface px-3 py-2 font-mono text-sm font-bold text-heading">
                      {f.expression}
                    </p>
                    {f.unitNote && (
                      <p className="mt-1.5 text-xs text-muted">{f.unitNote}</p>
                    )}
                    <ul className="mt-2 space-y-0.5 text-xs text-body">
                      {f.variables.map((v, vi) => (
                        <li key={vi}>• {v}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {content.workedExample && (
              <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4 sm:p-5 space-y-3">
                <p className="text-sm font-bold text-heading">
                  Contoh Perhitungan: {content.workedExample.title}
                </p>
                <div className="text-xs text-body">
                  <p className="font-semibold text-heading">Diketahui:</p>
                  <ul className="mt-1 space-y-0.5">
                    {content.workedExample.given.map((g, i) => (
                      <li key={i}>• {g}</li>
                    ))}
                  </ul>
                </div>
                <ol className="list-decimal space-y-1 pl-5 text-sm text-body">
                  {content.workedExample.steps.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ol>
                <p className="rounded-lg border border-emerald-300/70 bg-emerald-50/70 px-3 py-2 font-mono text-sm font-bold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                  Hasil: {content.workedExample.result}
                </p>
                {content.workedExample.calculatorLink && (
                  <Link
                    to={content.workedExample.calculatorLink.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <FlaskConical className="h-3.5 w-3.5" />
                    {content.workedExample.calculatorLink.label}
                  </Link>
                )}
              </div>
            )}

            {content.inlineCalculator && (
              <InlineCalculationWidget kind={content.inlineCalculator} />
            )}

            {content.workflow.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-heading">Tahapan Alur Kerja</h3>
                <div className="grid gap-2.5">
                  {content.workflow.map((w, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-border-subtle bg-surface-muted/30 p-3.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-brand-soft px-2 py-0.5 font-mono text-xs font-bold text-brand">
                          {w.step}
                        </span>
                        <span className="text-sm font-bold text-heading">{w.title}</span>
                      </div>
                      <div className="mt-2 grid gap-2 text-xs sm:grid-cols-3">
                        <p className="text-body">
                          <strong className="text-heading">Input:</strong> {w.input}
                        </p>
                        <p className="text-body">
                          <strong className="text-heading">Proses:</strong> {w.process}
                        </p>
                        <p className="text-body">
                          <strong className="text-heading">Output:</strong> {w.output}
                        </p>
                      </div>
                      {w.note && <p className="mt-1.5 text-xs text-muted">{w.note}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {content.qualityCheckpoints && content.qualityCheckpoints.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-border-subtle">
                <table className="w-full min-w-[420px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-surface-muted/60">
                    <tr>
                      <th className="px-3 py-2 font-semibold text-heading">Tahap</th>
                      <th className="px-3 py-2 font-semibold text-heading">Quality Checkpoint</th>
                      <th className="px-3 py-2 font-semibold text-heading">Kriteria Pemeriksaan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle/70">
                    {content.qualityCheckpoints.map((qc, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 font-medium text-heading">{qc.stage}</td>
                        <td className="px-3 py-2 text-body">{qc.check}</td>
                        <td className="px-3 py-2 text-muted">{qc.standard}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {content.machines.length > 0 && (
              <div className="space-y-2">
                <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-heading">
                  <Wrench className="h-4 w-4 text-brand" />
                  Mesin & Peralatan Utama
                </h3>
                <div className="space-y-2">
                  {content.machines.map((m, i) => (
                    <details
                      key={i}
                      open={i === 0}
                      className="group rounded-xl border border-border-subtle bg-surface-muted/30 p-3.5"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-heading">
                        <span>{m.name}</span>
                        <ChevronDown className="h-4 w-4 text-muted transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-body sm:text-sm">
                        <p><strong className="text-heading">Fungsi:</strong> {m.function}</p>
                        <p><strong className="text-heading">Prinsip:</strong> {m.principle}</p>
                        <p><strong className="text-heading">Komponen:</strong> {m.components.join(', ')}</p>
                        <p><strong className="text-heading">Input/Output:</strong> {m.inputOutput}</p>
                        <p><strong className="text-heading">Catatan PE:</strong> {m.considerations}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. Industrial Application */}
        {currentStep.section === 'application' && (
          <div className="space-y-4">
            {content.industrialApplication && content.industrialApplication.length > 0 && (
              <ul className="space-y-2.5">
                {content.industrialApplication.map((app, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-muted/35 p-3.5 text-sm leading-relaxed text-body"
                  >
                    <Factory className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            )}

            {content.defects.length > 0 && (
              <div className="space-y-2.5">
                <h3 className="inline-flex items-center gap-1.5 text-sm font-bold text-heading">
                  <ShieldAlert className="h-4 w-4 text-amber-600" />
                  Cacat / Risiko Umum yang Perlu Diwaspadai
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {content.defects.map((d, i) => (
                    <div
                      key={i}
                      className="space-y-1.5 rounded-xl border border-border-subtle bg-surface p-3.5 text-xs leading-relaxed"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <p className="text-sm font-bold text-heading">{d.name}</p>
                        <SourceBadge category={d.sourceLabel} />
                      </div>
                      <p className="text-body"><strong className="text-heading">Gejala:</strong> {d.appearance}</p>
                      <p className="text-body"><strong className="text-heading">Penyebab:</strong> {d.causes}</p>
                      <p className="text-body"><strong className="text-heading">Dampak:</strong> {d.impact}</p>
                      <p className="text-muted"><strong className="text-heading">Pencegahan:</strong> {d.prevention}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <details className="rounded-xl border border-border-subtle bg-surface-muted/30 p-3.5 text-xs leading-relaxed text-body">
              <summary className="cursor-pointer font-semibold text-heading">
                Sumber & Batasan Informasi (PMI / Panasonic Global / Teori Umum)
              </summary>
              <div className="mt-2.5 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {content.sourceLabels.map((lbl) => (
                    <SourceBadge key={lbl} category={lbl} />
                  ))}
                </div>
                {content.panasonicContext.pmiNote && (
                  <p><strong className="text-heading">Konteks Historis PMI:</strong> {content.panasonicContext.pmiNote}</p>
                )}
                {content.panasonicContext.globalNote && (
                  <p><strong className="text-heading">Panasonic Global:</strong> {content.panasonicContext.globalNote}</p>
                )}
                <p><strong className="text-heading">Teori Umum:</strong> {content.panasonicContext.generalNote}</p>
                {content.panasonicContext.limitationNote && (
                  <p className="text-muted"><em>Catatan batas:</em> {content.panasonicContext.limitationNote}</p>
                )}
                {sources.length > 0 && (
                  <ul className="mt-2 space-y-1 border-t border-border-subtle pt-2">
                    {sources.map((s) => (
                      <li key={s.id}>• {s.title} — {s.publisher}</li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          </div>
        )}

        {/* 6. Production Engineering Perspective */}
        {currentStep.section === 'pe' && (
          <div className="space-y-4">
            <p className="reading-prose text-sm leading-relaxed text-body sm:text-[15px]">
              {content.productionEngineering.summary}
            </p>

            {content.productionEngineering.pillars.length > 0 && (
              <div className="grid gap-3 sm:grid-cols-2">
                {content.productionEngineering.pillars.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border-subtle bg-surface-muted/35 p-3.5 text-sm"
                  >
                    <p className="font-bold text-heading">{p.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-body">{p.insight}</p>
                  </div>
                ))}
              </div>
            )}

            {content.causeEffectAnalysis && content.causeEffectAnalysis.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-border-subtle">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                  <thead className="bg-surface-muted/60">
                    <tr>
                      <th className="px-3 py-2 font-semibold text-heading">Kondisi</th>
                      <th className="px-3 py-2 font-semibold text-heading">Dampak</th>
                      <th className="px-3 py-2 font-semibold text-heading">Deteksi</th>
                      <th className="px-3 py-2 font-semibold text-heading">Analisis PE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle/70">
                    {content.causeEffectAnalysis.map((c, i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 font-medium text-heading">{c.condition}</td>
                        <td className="px-3 py-2 text-body">{c.effect}</td>
                        <td className="px-3 py-2 text-body">{c.detection}</td>
                        <td className="px-3 py-2 text-muted">{c.peAnalysis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="rounded-xl border border-brand/25 bg-brand-soft/30 p-4 space-y-2">
              <p className="text-sm font-bold text-heading">
                Skenario Lapangan: {content.productionEngineering.scenario.title}
              </p>
              <p className="text-sm text-body">
                {content.productionEngineering.scenario.situation}
              </p>
              <ol className="list-decimal space-y-1 pl-5 text-xs leading-relaxed text-body sm:text-sm">
                {content.productionEngineering.scenario.steps.map((st, i) => (
                  <li key={i}>{st}</li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* 7. Guided Practice */}
        {currentStep.section === 'practice' && (
          <GuidedPracticeSection
            practice={content.guidedPractice}
            savedAnswers={record?.practiceAnswers ?? {}}
            onAnswerStep={(stepId, answer, total) =>
              answerPractice(lesson.id, stepId, answer, total)
            }
          />
        )}

        {/* 8. Knowledge Check */}
        {currentStep.section === 'check' && (
          <QuizRunner
            key={`quiz-${lesson.id}`}
            questions={questions}
            mode="lesson"
            draftKey={`lesson:${lesson.id}`}
            title={`Cek Pemahaman ${lesson.code}`}
            onSubmit={(res) => submitCheck(lesson.id, res.ratio, res.wrongIds)}
          />
        )}

        {/* 9. Lesson Summary */}
        {currentStep.section === 'summary' && (
          <div className="space-y-4">
            <ul className="space-y-2">
              {content.takeaways.map((t, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-border-subtle bg-surface-muted/35 p-3 text-sm text-body"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-heading">Status Penguasaan Lesson Ini</p>
                <LessonStatusBadge status={lessonStatus} />
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-border-subtle bg-surface p-3">
                  <p className="text-muted">Latihan Terbimbing</p>
                  <p className="mt-0.5 font-semibold text-heading">
                    {record?.practiceCompletedAt ? 'Selesai dikerjakan' : 'Belum selesai'}
                  </p>
                </div>
                <div className="rounded-lg border border-border-subtle bg-surface p-3">
                  <p className="text-muted">Skor Cek Pemahaman Terakhir</p>
                  <p className="mt-0.5 font-mono font-bold text-heading tabular-nums">
                    {record?.lastCheckScore !== null && record?.lastCheckScore !== undefined
                      ? `${Math.round(record.lastCheckScore * 100)}% (min. ${Math.round(PASS_THRESHOLD * 100)}%)`
                      : 'Belum dicoba'}
                  </p>
                </div>
              </div>
              {lessonStatus !== 'completed' && (
                <div className="flex flex-wrap gap-2">
                  {!record?.practiceCompletedAt && practiceStepIndex >= 0 && (
                    <button
                      type="button"
                      onClick={() => goTo(practiceStepIndex)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-brand/40 bg-surface px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand-soft"
                    >
                      Kerjakan Latihan Terbimbing
                    </button>
                  )}
                  {checkStepIndex >= 0 && (
                    <button
                      type="button"
                      onClick={() => goTo(checkStepIndex)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-hover dark:text-slate-950"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {lessonStatus === 'needs_review' ? 'Ulangi Cek Pemahaman' : 'Kerjakan Cek Pemahaman'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 10. Next Learning Step */}
        {currentStep.section === 'next' && (
          <div className="space-y-4">
            {lessonStatus === 'needs_review' && checkStepIndex >= 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/40">
                <div>
                  <p className="text-sm font-bold text-heading">Disarankan Ulangi Cek Pemahaman</p>
                  <p className="mt-0.5 text-xs text-body">
                    Skor terakhir di bawah 70%. Ulangi kuis setelah meninjau bagian konsep agar status menjadi Selesai.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => goTo(checkStepIndex)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Ulangi Kuis
                </button>
              </div>
            )}

            {content.relatedLab && (
              <Link
                to={content.relatedLab.to}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand/30 bg-brand-soft/35 p-4 transition-colors hover:border-brand"
              >
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-brand">
                    <FlaskConical className="h-3.5 w-3.5" />
                    Praktik Terkait di Practice Lab
                  </p>
                  <p className="mt-1 text-sm font-bold text-heading">{content.relatedLab.label}</p>
                  <p className="mt-0.5 text-xs text-body">{content.relatedLab.description}</p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-brand" />
              </Link>
            )}

            {isLastInLevel && level?.hasLevelAssessment && (
              <Link
                to={`/assessment/level/${level.slug}`}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 transition-colors hover:border-emerald-500 dark:border-emerald-800 dark:bg-emerald-950/35"
              >
                <div>
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Akhir Level {level.number} · {lvlProg.counts.completed}/{lvlProg.total} Selesai
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-heading">
                    Ikuti Module Assessment: {level.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-emerald-700 dark:text-emerald-300" />
              </Link>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              {level && (
                <Link
                  to={`/learn/${level.slug}`}
                  className="rounded-xl border border-border-subtle bg-surface-muted/35 p-4 transition-colors hover:border-brand/50"
                >
                  <p className="text-xs font-medium text-muted">Kembali ke Level</p>
                  <p className="mt-1 text-sm font-bold text-heading">
                    Level {level.number}: {level.shortTitle}
                  </p>
                </Link>
              )}
              {nextLesson ? (
                <Link
                  to={getLessonRoute(nextLesson.id)}
                  className="flex items-center justify-between gap-2 rounded-xl bg-brand p-4 text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium opacity-90">Lesson Berikutnya</p>
                    <p className="mt-1 truncate text-sm font-bold">
                      {nextLesson.code} {nextLesson.title}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/assessment/final"
                  className="flex items-center justify-between gap-2 rounded-xl bg-brand p-4 text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
                >
                  <div>
                    <p className="text-xs font-medium opacity-90">Selesai Level 5!</p>
                    <p className="mt-1 text-sm font-bold">Buka Final Competency Assessment</p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Step Navigation */}
      <footer className="grid gap-3 rounded-2xl border border-border-subtle bg-surface p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div className="flex justify-start">
          {safeIndex > 0 ? (
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2 text-sm font-semibold text-heading transition-colors hover:bg-surface-hover sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>
          ) : prevLesson ? (
            <Link
              to={getLessonRoute(prevLesson.id)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2 text-sm font-semibold text-heading transition-colors hover:bg-surface-hover sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Lesson Sebelumnya</span>
            </Link>
          ) : (
            <Link
              to="/learn"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2 text-sm font-semibold text-heading transition-colors hover:bg-surface-hover sm:w-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Learning Path</span>
            </Link>
          )}
        </div>

        <p className="text-center text-xs font-semibold text-muted">
          {currentStep.sectionNumber}. {currentStep.navLabel}
        </p>

        <div className="flex justify-end">
          {safeIndex < steps.length - 1 ? (
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:w-auto dark:text-slate-950"
            >
              <span>Lanjut</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : nextLesson ? (
            <Link
              to={getLessonRoute(nextLesson.id)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:w-auto dark:text-slate-950"
            >
              <span>Lesson Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              to="/assessment"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-hover sm:w-auto dark:text-slate-950"
            >
              <span>Ke Assessment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}

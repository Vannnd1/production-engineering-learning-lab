import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Calendar, Printer } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import { readAdvancedLabState } from '../utils/advancedLabStorage';
import {
  computeFlashcardSummary,
  readFlashcardsState,
  readQuizHistoryReadOnly,
} from '../utils/stage9Storage';
import {
  computeAverageRubric,
  readWorkSimState,
} from '../utils/workSimulationStorage';

export function AchievementSummaryPage() {
  useDocumentTitle('Learning Achievement Summary');
  const { progress, snapshot } = useProgress();

  const quizHistory = useMemo(() => readQuizHistoryReadOnly(), []);
  const flashState = useMemo(() => readFlashcardsState(), []);
  const flashSummary = useMemo(
    () => computeFlashcardSummary(flashState, FLASHCARDS.length),
    [flashState],
  );
  const workSim = useMemo(() => readWorkSimState(), []);
  const advLab = useMemo(() => readAdvancedLabState(), []);
  const avgRubric = useMemo(() => computeAverageRubric(workSim), [workSim]);

  const quizAttempts = quizHistory.length;
  const avgQuiz =
    quizAttempts > 0
      ? Math.round(quizHistory.reduce((s, a) => s + a.scorePercent, 0) / quizAttempts)
      : null;
  const bestQuiz =
    quizAttempts > 0 ? Math.max(...quizHistory.map((a) => a.scorePercent)) : null;
  const latestQuiz = quizAttempts > 0 ? quizHistory[0].scorePercent : null;

  // Build strictly verifiable timeline events from actual saved timestamps
  const timeline = useMemo(() => {
    const events: { timestamp: string; label: string; detail: string }[] = [];
    if (progress.updatedAt && progress.completedLessonIds.length > 0) {
      events.push({
        timestamp: progress.updatedAt,
        label: 'Pembaruan Progres Materi',
        detail: `${progress.completedLessonIds.length} dari ${snapshot.totalStage2Lessons} materi ditandai selesai.`,
      });
    }
    for (const attempt of quizHistory.slice(0, 5)) {
      events.push({
        timestamp: attempt.completedAt,
        label: 'Sesi Uji Pengetahuan',
        detail: `${attempt.correctCount}/${attempt.totalQuestions} benar (${attempt.scorePercent}%).`,
      });
    }
    if (flashState.updatedAt && flashSummary.known + flashSummary.needReview + flashSummary.learning > 0) {
      events.push({
        timestamp: flashState.updatedAt,
        label: 'Ulasan Industrial Flashcards',
        detail: `${flashSummary.known} Known, ${flashSummary.needReview} Need Review, ${flashSummary.learning} Learning.`,
      });
    }
    if (workSim.updatedAt && workSim.completedModules.length > 0) {
      events.push({
        timestamp: workSim.updatedAt,
        label: 'PE Work Simulation (Stage 7)',
        detail: `${workSim.completedModules.length}/5 modul simulasi selesai.`,
      });
    }
    if (advLab.capstone.completedAt) {
      events.push({
        timestamp: advLab.capstone.completedAt,
        label: 'Capstone Mission LAB-08 Selesai',
        detail: 'Evaluasi akhir misi terpadu telah disimpan.',
      });
    }
    return events.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }, [progress, snapshot.totalStage2Lessons, quizHistory, flashState, flashSummary, workSim, advLab]);

  const hasAnyActivity =
    progress.completedLessonIds.length > 0 ||
    quizAttempts > 0 ||
    flashSummary.known + flashSummary.needReview + flashSummary.learning > 0 ||
    workSim.visitedModules.length > 0 ||
    advLab.visitedLabs.length > 0;

  const generatedDate = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link
          to="/assessment"
          className="text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
        >
          ← Kembali ke Assessment Dashboard
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
        >
          <Printer className="h-3.5 w-3.5" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      <article className="space-y-6 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-10 print:border-0 print:p-0">
        {/* Title Banner */}
        <header className="border-b border-border-subtle pb-5">
          <div className="flex items-center gap-2 text-[#2563EB] dark:text-blue-400">
            <Award className="h-5 w-5" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
              Production Engineering Learning Lab · Versi 1.0
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            Ringkasan Pencapaian Pembelajaran
          </h2>
          <p className="mt-1 text-sm text-body">
            Program Belajar Mandiri — Persiapan Production Engineering Internship
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            <Calendar className="h-3.5 w-3.5" />
            Tanggal laporan: {generatedDate}
          </p>
        </header>

        {!hasAnyActivity ? (
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-8 text-center">
            <p className="text-base font-semibold text-heading">
              Belum ada aktivitas belajar tersimpan
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-xs text-muted">
              Laporan ini hanya menampilkan data aktual dari browser Anda. Mulai belajar
              modul, mengerjakan kuis, mengulas flashcards, atau mencoba simulasi untuk
              mencatat pencapaian nyata.
            </p>
            <Link
              to="/modules"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white print:hidden"
            >
              <span>Mulai Modul Belajar</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <>
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                  A. Learning Modules
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
                  {snapshot.completedStage2Lessons} / {snapshot.totalStage2Lessons}
                </p>
                <p className="mt-1 text-xs text-muted">4 modul · 48 materi lengkap</p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                  B. Knowledge Check
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
                  {avgQuiz !== null ? `${avgQuiz}%` : '—'}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {quizAttempts} percobaan · Terbaik {bestQuiz !== null ? `${bestQuiz}%` : '—'} · Terbaru {latestQuiz !== null ? `${latestQuiz}%` : '—'}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                  C. Industrial Flashcards
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
                  {flashSummary.known} / {flashSummary.total}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Review: {flashSummary.needReview} · Learning: {flashSummary.learning} · New: {flashSummary.notReviewed}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
                <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                  D. Interactive Labs (Stage 8)
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
                  {advLab.completedLabs.length} / 4
                </p>
                <p className="mt-1 text-xs text-muted">
                  Dikunjungi: {advLab.visitedLabs.length} · Capstone tahap {advLab.capstone.unlockedStep}/7
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4 sm:col-span-2">
                <p className="font-mono text-[10px] font-semibold uppercase text-muted">
                  E. PE Work Simulation (Stage 7)
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
                  {workSim.completedModules.length} / 5 modul selesai
                </p>
                <p className="mt-1 text-xs text-muted">
                  Dikunjungi: {workSim.visitedModules.length}/5 · Skor rubrik batas kewenangan:{' '}
                  {avgRubric ? `${avgRubric.authorityBoundary}/100` : '—'}
                </p>
              </div>
            </section>

            {/* F. Verifiable Timeline */}
            <section className="space-y-2.5">
              <h3 className="text-sm font-semibold text-heading">
                F. Timeline Aktivitas Terverifikasi
              </h3>
              <div className="divide-y divide-border-subtle rounded-xl border border-border-subtle">
                {timeline.map((ev, i) => (
                  <div
                    key={`${ev.timestamp}-${i}`}
                    className="flex flex-col justify-between gap-1 px-4 py-3 text-xs sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-semibold text-heading">{ev.label}</p>
                      <p className="text-body">{ev.detail}</p>
                    </div>
                    <span className="font-mono text-[11px] text-muted whitespace-nowrap">
                      {ev.timestamp.slice(0, 16).replace('T', ' ')}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        <footer className="border-t border-border-subtle pt-4 text-[11px] leading-relaxed text-muted">
          <strong>Disclaimer:</strong> Dokumen ini adalah ringkasan pembelajaran pribadi
          berbasis data lokal browser — <strong>bukan sertifikat resmi</strong>, bukan
          evaluasi kompetensi industri tersertifikasi, dan bukan pernyataan bahwa
          pengguna sudah menjadi engineer profesional.
        </footer>
      </article>
    </div>
  );
}

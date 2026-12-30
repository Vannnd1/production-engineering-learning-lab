import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Lightbulb } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FLASHCARDS } from '../data/flashcards';
import { LEARNING_MODULES } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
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

export function AssessmentDashboardPage() {
  useDocumentTitle('Learning Assessment Dashboard');
  const { resolvedTheme } = usePreferences();
  const { snapshot } = useProgress();

  const quizHistory = useMemo(() => readQuizHistoryReadOnly(), []);
  const flashSummary = useMemo(
    () => computeFlashcardSummary(readFlashcardsState(), FLASHCARDS.length),
    [],
  );
  const workSim = useMemo(() => readWorkSimState(), []);
  const advLab = useMemo(() => readAdvancedLabState(), []);
  const avgRubric = useMemo(() => computeAverageRubric(workSim), [workSim]);

  // Quiz stats (strictly from real localStorage — never fake!)
  const quizAttempts = quizHistory.length;
  const avgQuizScore =
    quizAttempts > 0
      ? Math.round(quizHistory.reduce((s, a) => s + a.scorePercent, 0) / quizAttempts)
      : null;
  const bestQuizScore =
    quizAttempts > 0 ? Math.max(...quizHistory.map((a) => a.scorePercent)) : null;
  const latestQuizScore = quizAttempts > 0 ? quizHistory[0].scorePercent : null;
  const totalQuizWrong = quizHistory.reduce(
    (s, a) => s + (Array.isArray(a.wrongQuestionIds) ? a.wrongQuestionIds.length : 0),
    0,
  );

  // Module chart data
  const moduleChartData = snapshot.summaries.map((s) => ({
    name: `Mod ${s.moduleNumber}`,
    pct: s.totalTopics > 0 ? Math.round((s.completedCount / s.totalTopics) * 100) : 0,
  }));

  const flashChartData = [
    { name: 'Known', value: flashSummary.known, color: '#16A34A' },
    { name: 'Need Review', value: flashSummary.needReview, color: '#F59E0B' },
    { name: 'Learning', value: flashSummary.learning, color: '#2563EB' },
    { name: 'New', value: flashSummary.notReviewed, color: '#94A3B8' },
  ];

  // Lowest progress module recommendation
  const lowestMod = [...snapshot.summaries].sort(
    (a, b) => a.completedCount - b.completedCount,
  )[0];
  const lowestModMeta = LEARNING_MODULES.find((m) => m.id === lowestMod?.moduleId);

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  const capstoneScore =
    advLab.capstone.completedAt && Object.keys(advLab.capstone.decisions).length > 0
      ? Math.round(
          Object.values(advLab.capstone.decisions).reduce((a, d) => a + d.score, 0) /
            Math.max(1, Object.keys(advLab.capstone.decisions).length),
        )
      : null;

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex items-center gap-2 text-[#2563EB] dark:text-blue-400">
          <BarChart3 className="h-4.5 w-4.5" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
            Evaluasi Pembelajaran Aktual · Data Lokal
          </span>
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-heading">
          Learning Assessment Dashboard
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-body">
          Seluruh angka di halaman ini dibaca langsung dari <code>localStorage</code>{' '}
          browser Anda. Persentase materi selesai tidak pernah dicampur dengan skor kuis.
        </p>
      </section>

      {/* 5 Summary Sections */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* A. Learning Progress */}
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            A. Learning Progress
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {snapshot.completedStage2Lessons} / {snapshot.totalStage2Lessons}
          </p>
          <p className="mt-1 text-xs text-muted">
            Modul berjalan: {snapshot.inProgressModules} · Belum mulai:{' '}
            {snapshot.notStartedModules}
          </p>
          <p className="mt-2 text-[11px] text-body">
            Dihitung dari materi yang ditandai selesai manual.
          </p>
        </div>

        {/* B. Knowledge Check */}
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            B. Knowledge Check
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {avgQuizScore !== null ? `${avgQuizScore}%` : 'Belum ada data'}
          </p>
          <p className="mt-1 text-xs text-muted">
            Percobaan: {quizAttempts} · Terbaik:{' '}
            {bestQuizScore !== null ? `${bestQuizScore}%` : '—'} · Terbaru:{' '}
            {latestQuizScore !== null ? `${latestQuizScore}%` : '—'}
          </p>
          <p className="mt-2 text-[11px] text-body">
            Total jawaban salah tercatat: {totalQuizWrong}
          </p>
        </div>

        {/* C. Flashcards */}
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            C. Flashcard Performance
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {flashSummary.known} / {flashSummary.total}
          </p>
          <p className="mt-1 text-xs text-muted">
            Need Review: {flashSummary.needReview} · Learning: {flashSummary.learning} ·
            New: {flashSummary.notReviewed}
          </p>
          <p className="mt-2 text-[11px] text-body">
            Streak review nyata: {flashSummary.streakDays} hari
          </p>
        </div>

        {/* D. Interactive Lab */}
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            D. Advanced Interactive Lab
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {advLab.completedLabs.length} / 4 selesai
          </p>
          <p className="mt-1 text-xs text-muted">
            Dikunjungi: {advLab.visitedLabs.length} · Tahap Capstone:{' '}
            {advLab.capstone.unlockedStep} / 7
          </p>
          <p className="mt-2 text-[11px] text-body">
            Skor rata-rata keputusan Capstone:{' '}
            {capstoneScore !== null ? `${capstoneScore}/100` : 'Belum selesai'}
          </p>
        </div>

        {/* E. PE Work Simulation */}
        <div className="rounded-xl border border-border-subtle bg-surface p-5 md:col-span-2 lg:col-span-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            E. PE Work Simulation (Stage 7)
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {workSim.completedModules.length} / 5 modul selesai
          </p>
          <p className="mt-1 text-xs text-muted">
            Dikunjungi: {workSim.visitedModules.length} / 5 · Batas Kewenangan:{' '}
            {avgRubric ? `${avgRubric.authorityBoundary}/100` : '—'}
          </p>
        </div>
      </section>

      {/* Charts */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Progres Materi per Modul (%)
          </h3>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleChartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="pct" name="% Selesai" fill="#2563EB" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Distribusi Status Flashcards (60 Kartu)
          </h3>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={flashChartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} />
                <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" name="Kartu" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {flashChartData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
          <Lightbulb className="h-4.5 w-4.5" />
          <h3 className="text-sm font-semibold text-heading">Rekomendasi Belajar</h3>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {lowestModMeta && (
            <Link
              to={`/modules/${lowestModMeta.slug}`}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-muted/40 p-3 hover:border-[#2563EB]/50"
            >
              <span>Lanjutkan Modul {lowestModMeta.number}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          <Link
            to="/knowledge-check/review"
            className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-muted/40 p-3 hover:border-[#2563EB]/50"
          >
            <span>Review Soal Salah</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/flashcards"
            className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-muted/40 p-3 hover:border-[#2563EB]/50"
          >
            <span>Ulas Flashcards ({flashSummary.needReview} review)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/interactive-lab/capstone-mission"
            className="flex items-center justify-between rounded-lg border border-border-subtle bg-surface-muted/40 p-3 hover:border-[#2563EB]/50"
          >
            <span>Buka Capstone LAB-08</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

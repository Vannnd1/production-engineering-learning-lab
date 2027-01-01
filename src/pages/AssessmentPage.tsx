import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  RotateCcw,
  Target,
} from 'lucide-react';
import { LessonStatusBadge } from '../components/learning/LessonStatusBadge';
import { LEARNING_LEVELS } from '../data/learningPath';
import { getLessonRoute, getLessonsByLevel } from '../data/lessons';
import { CAPSTONE_PRACTICE_ROUTE } from '../data/practiceCatalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import { getAdvancedLabCompletion } from '../utils/simulationCompletion';
import { collectAllWrongQuestionIds } from '../utils/learningProgress';

export function AssessmentPage() {
  useDocumentTitle('Assessment · Evaluasi 3 Tingkat');
  const { state, status, levelProgress, overview } = useProgress();
  const capstone = getAdvancedLabCompletion('capstone');
  const wrongIds = collectAllWrongQuestionIds(state);
  const assessmentLevels = LEARNING_LEVELS.filter((l) => l.hasLevelAssessment);

  return (
    <div className="space-y-8 pb-8">
      <header className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-brand">
          <ClipboardCheck className="h-3.5 w-3.5" />
          Assessment Center · 3 Tingkat Evaluasi
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-heading sm:text-3xl">
          Uji Penguasaan Materi
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-body">
          Evaluasi dipisahkan menjadi tiga tingkat yang jelas: Cek Pemahaman di tiap lesson, Module Assessment per level (Level 1–4), dan Final Competency Assessment beserta misi Capstone.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Lesson Selesai</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-heading tabular-nums">
              {overview.counts.completed}/{overview.totalLessons}
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Perlu Diulang</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-amber-700 tabular-nums dark:text-amber-300">
              {overview.counts.needs_review}
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Level Lulus</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-heading tabular-nums">
              {overview.levelsCompleted}/{overview.totalLevels}
            </p>
          </div>
          <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3">
            <p className="text-[11px] font-medium text-muted">Rata-rata Skor Kuis</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-heading tabular-nums">
              {overview.averageLastScore !== null
                ? `${Math.round(overview.averageLastScore * 100)}%`
                : '—'}
            </p>
          </div>
        </div>
      </header>

      {/* Tier 3: Final Competency Assessment */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-brand" />
          <h2 className="font-display text-lg font-bold text-heading">
            3. Final Competency Assessment
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-brand/35 bg-brand-soft/35 p-5">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-bold uppercase tracking-wide text-brand">
                Ujian Komprehensif Level 1–4
              </p>
              <h3 className="font-display text-xl font-bold text-heading">
                Final Competency Exam (20 Soal)
              </h3>
              <p className="text-sm text-body">
                Campuran soal lintas level dengan bobot lebih besar pada Skenario PE, Interpretasi Data, Perhitungan, dan Diagnosis Masalah. Ambang lulus 70%.
              </p>
              {state.finalAssessment && (
                <p className="pt-1 font-mono text-xs font-semibold text-heading">
                  Skor terakhir: {Math.round(state.finalAssessment.lastScore * 100)}% · Terbaik:{' '}
                  {Math.round(state.finalAssessment.bestScore * 100)}% ({state.finalAssessment.attempts}× percobaan)
                </p>
              )}
            </div>
            <div className="mt-4">
              <Link
                to="/assessment/final"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-brand px-5 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
              >
                <span>{state.finalAssessment ? 'Ulangi Ujian Akhir' : 'Mulai Ujian Akhir'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-brand">
                <Target className="h-3.5 w-3.5" />
                Bagian Praktik Akhir
              </p>
              <h3 className="font-display text-lg font-bold text-heading">
                Capstone Mission (7 Langkah)
              </h3>
              <p className="text-xs leading-relaxed text-body sm:text-sm">
                Uji penerapan end-to-end mulai dari baca data, diagnosis, hingga menyusun laporan rekomendasi PE Intern.
              </p>
              <p className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-heading">
                <CheckCircle2
                  className={`h-4 w-4 ${capstone.completed ? 'text-emerald-600' : 'text-muted/60'}`}
                />
                Status: {capstone.detail}
              </p>
            </div>
            <div className="mt-4">
              <Link
                to={CAPSTONE_PRACTICE_ROUTE}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-2 text-sm font-semibold text-heading hover:border-brand/50"
              >
                <span>Buka Capstone</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tier 2: Module Assessments */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-brand" />
          <h2 className="font-display text-lg font-bold text-heading">
            2. Module Assessment (Level 1–4)
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {assessmentLevels.map((lvl) => {
            const prog = levelProgress(lvl.id);
            const rec = prog.assessmentRecord;
            return (
              <div
                key={lvl.id}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs font-bold text-brand">
                      Level {lvl.number}
                    </span>
                    <LessonStatusBadge status={prog.status} compact />
                  </div>
                  <h3 className="font-display text-base font-bold text-heading">
                    {lvl.title}
                  </h3>
                  <p className="text-xs text-muted">
                    10 soal acak · Ambang lulus 70% · Prasyarat lesson: {prog.counts.completed}/{prog.total} selesai
                  </p>
                  {rec && (
                    <p className="font-mono text-xs font-semibold text-heading">
                      Terakhir: {Math.round(rec.lastScore * 100)}% · Terbaik:{' '}
                      {Math.round(rec.bestScore * 100)}%
                    </p>
                  )}
                </div>
                <div className="mt-4">
                  <Link
                    to={`/assessment/level/${lvl.slug}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-hover dark:text-slate-950"
                  >
                    <span>{rec ? 'Ulangi Assessment' : 'Mulai Assessment'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tier 1: Lesson Knowledge Checks */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-brand" />
            <h2 className="font-display text-lg font-bold text-heading">
              1. Lesson Knowledge Check (Per Materi)
            </h2>
          </div>
        </div>
        <div className="space-y-2.5">
          {LEARNING_LEVELS.map((lvl) => {
            const lessons = getLessonsByLevel(lvl.id);
            const prog = levelProgress(lvl.id);
            return (
              <details
                key={lvl.id}
                open={prog.counts.needs_review > 0 || lvl.number === 0}
                className="group rounded-2xl border border-border-subtle bg-surface p-4"
              >
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-xs font-bold text-heading">
                      Level {lvl.number}
                    </span>
                    <span className="text-sm font-bold text-heading">{lvl.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <span className="tabular-nums">
                      {prog.counts.completed}/{prog.total} selesai
                    </span>
                    {prog.counts.needs_review > 0 && (
                      <span className="font-semibold text-amber-700 dark:text-amber-300">
                        · {prog.counts.needs_review} perlu diulang
                      </span>
                    )}
                  </div>
                </summary>
                <div className="mt-3 divide-y divide-border-subtle/70 border-t border-border-subtle pt-2">
                  {lessons.map((lesson) => {
                    const st = status(lesson.id);
                    const rec = state.lessons[lesson.id];
                    return (
                      <Link
                        key={lesson.id}
                        to={getLessonRoute(lesson.id)}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs transition-colors hover:text-brand sm:text-sm"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="font-mono font-semibold text-muted">
                            {lesson.code}
                          </span>{' '}
                          <span className="font-medium text-heading">{lesson.title}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {rec?.lastCheckScore !== null && rec?.lastCheckScore !== undefined && (
                            <span className="font-mono text-xs font-semibold text-heading tabular-nums">
                              {Math.round(rec.lastCheckScore * 100)}%
                            </span>
                          )}
                          <LessonStatusBadge status={st} compact />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* Preserved Study Tools */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          to="/flashcards"
          className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-brand/50"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-brand">
              Active Recall
            </p>
            <h3 className="mt-1 font-display text-base font-bold text-heading">
              Flashcards Teknis (60 Kartu)
            </h3>
            <p className="mt-0.5 text-xs text-body">
              Latih istilah, singkatan KPI, otomasi, dan maintenance secara cepat.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
        </Link>

        <Link
          to="/knowledge-check/review"
          className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-brand/50"
        >
          <div>
            <p className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
              <RotateCcw className="h-3.5 w-3.5" />
              Perbaikan Pemahaman
            </p>
            <h3 className="mt-1 font-display text-base font-bold text-heading">
              Review Jawaban Salah
            </h3>
            <p className="mt-0.5 text-xs text-body">
              {wrongIds.length > 0
                ? `${wrongIds.length} soal dari kuis terakhir siap ditinjau ulang.`
                : 'Belum ada soal salah tercatat dari sistem kuis baru.'}
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
        </Link>
      </section>
    </div>
  );
}

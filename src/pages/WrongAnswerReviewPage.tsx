import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { getQuestionById, type KnowledgeQuestion } from '../data/assessment';
import { getLessonById, getLessonRoute } from '../data/lessons';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import { collectAllWrongQuestionIds } from '../utils/learningProgress';

export function WrongAnswerReviewPage() {
  useDocumentTitle('Review Jawaban Salah');
  const { state } = useProgress();
  const [phase, setPhase] = useState<'list' | 'active' | 'result'>('list');
  const [sessionQuestions, setSessionQuestions] = useState<KnowledgeQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  const wrongQuestions = useMemo(() => {
    const ids = collectAllWrongQuestionIds(state);
    return ids
      .map((id) => getQuestionById(id))
      .filter((q): q is KnowledgeQuestion => Boolean(q));
  }, [state]);

  const startSession = () => {
    if (wrongQuestions.length === 0) return;
    setSessionQuestions(wrongQuestions);
    setIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setPhase('active');
  };

  const currentQ = sessionQuestions[idx];

  const handleNext = () => {
    if (idx + 1 < sessionQuestions.length) {
      setIdx((p) => p + 1);
      setSelected(null);
    } else {
      setPhase('result');
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <Link
        to="/assessment"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-heading"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Assessment Center
      </Link>

      <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Terhubung Hasil Cek Pemahaman & Assessment
          </span>
        </div>
        <h1 className="mt-3 font-display text-2xl font-bold text-heading">
          Review Jawaban Salah
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-body">
          Mengumpulkan soal yang belum tepat dari percobaan Cek Pemahaman, Module Assessment, dan Final Assessment terakhir agar kamu bisa mengulang konsep yang masih lemah.
        </p>
      </section>

      {phase === 'list' && (
        wrongQuestions.length === 0 ? (
          <section className="rounded-2xl border border-border-subtle bg-surface p-8 text-center">
            <p className="text-base font-bold text-heading">
              Belum ada soal yang perlu diulang
            </p>
            <p className="mx-auto mt-1.5 max-w-md text-xs text-muted sm:text-sm">
              Mulai belajar di Learning Path atau ikuti Module Assessment. Soal yang belum tepat akan otomatis muncul di sini.
            </p>
            <Link
              to="/assessment"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
            >
              <span>Buka Assessment Center</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        ) : (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-4">
              <p className="text-sm font-semibold text-heading">
                {wrongQuestions.length} soal siap ditinjau ulang
              </p>
              <button
                type="button"
                onClick={startSession}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
              >
                <Play className="h-4 w-4" />
                <span>Mulai Sesi Review</span>
              </button>
            </div>

            <div className="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-surface">
              {wrongQuestions.map((q) => {
                const lesson = getLessonById(q.lessonId);
                return (
                  <article key={q.id} className="space-y-1.5 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-brand">
                        {lesson ? `Lesson ${lesson.code}` : q.lessonId} · {q.kind}
                      </span>
                      {lesson && (
                        <Link
                          to={getLessonRoute(lesson.id)}
                          className="text-xs font-semibold text-muted hover:text-brand"
                        >
                          Buka Materi →
                        </Link>
                      )}
                    </div>
                    <p className="font-medium text-heading">{q.prompt}</p>
                  </article>
                );
              })}
            </div>
          </section>
        )
      )}

      {phase === 'active' && currentQ && (
        <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between text-xs">
            <span className="rounded bg-brand-soft px-2 py-0.5 font-mono font-bold text-brand">
              Soal {idx + 1} / {sessionQuestions.length}
            </span>
            <span className="text-muted">{currentQ.kind}</span>
          </div>
          <p className="text-base font-semibold leading-relaxed text-heading">
            {currentQ.prompt}
          </p>
          <div className="grid gap-2.5">
            {currentQ.options.map((opt) => {
              const isPicked = selected === opt.id;
              const isCorrect = opt.id === currentQ.correctOptionId;
              let style =
                'border-border-subtle bg-surface-muted/30 hover:border-brand/50';
              if (selected) {
                if (isPicked && isCorrect) {
                  style = 'border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/50';
                } else if (isPicked && !isCorrect) {
                  style = 'border-amber-400 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/50';
                } else if (isCorrect) {
                  style = 'border-emerald-300 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-950/25';
                }
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(selected)}
                  onClick={() => {
                    setSelected(opt.id);
                    if (opt.id === currentQ.correctOptionId) {
                      setCorrectCount((c) => c + 1);
                    }
                  }}
                  className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${style}`}
                >
                  <span className="mt-0.5 font-mono text-xs font-bold uppercase text-muted">
                    {opt.id}.
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-heading">{opt.label}</span>
                    {selected && (isPicked || isCorrect) && (
                      <span className="mt-1 flex items-start gap-1.5 text-xs text-body">
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                        )}
                        <span>{opt.feedback}</span>
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          {selected && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <p className="max-w-xl text-xs leading-relaxed text-body">
                <strong className="text-heading">Inti:</strong> {currentQ.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
              >
                <span>{idx + 1 < sessionQuestions.length ? 'Lanjut' : 'Lihat Hasil'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      )}

      {phase === 'result' && (
        <section className="rounded-2xl border border-emerald-300 bg-emerald-50/70 p-6 text-center dark:border-emerald-800 dark:bg-emerald-950/35">
          <h2 className="font-display text-2xl font-bold text-heading">
            Skor Review: {correctCount}/{sessionQuestions.length} (
            {Math.round((correctCount / Math.max(1, sessionQuestions.length)) * 100)}%)
          </h2>
          <p className="mt-1.5 text-sm text-body">
            Untuk memperbarui status lesson menjadi Selesai, ulangi juga Cek Pemahaman pada halaman lesson terkait.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setPhase('list')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-heading"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Kembali ke Daftar</span>
            </button>
            <Link
              to="/assessment"
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white dark:text-slate-950"
            >
              <span>Assessment Center</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

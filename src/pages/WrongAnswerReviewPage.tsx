import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  History,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LEARNING_MODULES } from '../data/modules';
import type { QuizQuestion } from '../data/quizBank';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { deduplicateWrongQuestionIds } from '../utils/calculations';
import {
  readQuizHistoryReadOnly,
  readWrongReviewState,
  writeWrongReviewState,
  type WrongReviewSessionRecord,
} from '../utils/stage9Storage';

export function WrongAnswerReviewPage() {
  useDocumentTitle('Review Jawaban Salah');
  const [quizBank, setQuizBank] = useState<QuizQuestion[] | null>(null);
  const [reviewState, setReviewState] = useState(() => readWrongReviewState());
  const quizHistory = useMemo(() => readQuizHistoryReadOnly(), []);

  const [moduleFilter, setModuleFilter] = useState<'all' | QuizQuestion['moduleId']>('all');
  const [phase, setPhase] = useState<'list' | 'active' | 'result'>('list');
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<'a' | 'b' | 'c' | 'd' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    import('../data/quizBank').then((m) => {
      if (mounted) setQuizBank(m.QUIZ_BANK);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const { wrongList, countsById } = useMemo(() => {
    if (!quizBank) return { wrongList: [] as QuizQuestion[], countsById: {} as Record<string, number> };
    const validIds = new Set(quizBank.map((q) => q.id));
    const { uniqueWrongIds, countsById } = deduplicateWrongQuestionIds(quizHistory, validIds);
    const list = uniqueWrongIds
      .map((id) => quizBank.find((q) => q.id === id))
      .filter((q): q is QuizQuestion => Boolean(q));
    return { wrongList: list, countsById };
  }, [quizBank, quizHistory]);

  const filteredWrong = useMemo(
    () =>
      wrongList.filter((q) => moduleFilter === 'all' || q.moduleId === moduleFilter),
    [wrongList, moduleFilter],
  );

  const startSession = () => {
    if (filteredWrong.length === 0) return;
    setSessionQuestions(filteredWrong);
    setIdx(0);
    setSelected(null);
    setCorrectCount(0);
    setPhase('active');
  };

  const currentQ = sessionQuestions[idx];

  const handleSelect = (optId: 'a' | 'b' | 'c' | 'd') => {
    if (!currentQ || selected) return;
    setSelected(optId);
    if (optId === currentQ.correctOptionId) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 < sessionQuestions.length) {
      setIdx((p) => p + 1);
      setSelected(null);
      return;
    }
    const finalCorrect = correctCount;
    const total = sessionQuestions.length;
    const record: WrongReviewSessionRecord = {
      id: `wr-${Date.now()}`,
      completedAt: new Date().toISOString(),
      totalQuestions: total,
      correctCount: finalCorrect,
      scorePercent: total > 0 ? Math.round((finalCorrect / total) * 100) : 0,
      questionIds: sessionQuestions.map((q) => q.id),
    };
    const nextState = {
      version: 1 as const,
      updatedAt: new Date().toISOString(),
      sessions: [record, ...reviewState.sessions].slice(0, 20),
    };
    writeWrongReviewState(nextState);
    setReviewState(nextState);
    setPhase('result');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Terhubung Riwayat Kuis Asli (Read-Only)
          </span>
          <Link
            to="/knowledge-check"
            className="text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
          >
            ← Kembali ke Uji Pengetahuan
          </Link>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading">
          Review Jawaban Salah
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-body">
          Mengumpulkan daftar unik soal yang pernah dijawab salah dari{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-xs text-heading">
            pe-lab:quiz-history:v1
          </code>{' '}
          tanpa mengubah skor maupun riwayat kuis historis Anda. Hasil pengulangan
          disimpan terpisah di{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-xs text-heading">
            pe-lab:wrong-review:v1
          </code>
          .
        </p>
      </section>

      {phase === 'list' && (
        <>
          {wrongList.length === 0 ? (
            <section className="rounded-xl border border-border-subtle bg-surface p-8 text-center">
              <p className="text-base font-semibold text-heading">
                Belum ada soal yang tercatat salah
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-xs text-muted">
                Halaman ini hanya menampilkan soal dari percobaan Uji Pengetahuan yang
                benar-benar dijawab salah. Soal yang belum pernah dikerjakan tidak
                dihitung salah.
              </p>
              <Link
                to="/knowledge-check"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
              >
                <span>Kerjakan Uji Pengetahuan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </section>
          ) : (
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    aria-label="Filter modul review jawaban salah"
                    value={moduleFilter}
                    onChange={(e) =>
                      setModuleFilter(e.target.value as 'all' | QuizQuestion['moduleId'])
                    }
                    className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-heading"
                  >
                    <option value="all">Semua Modul ({wrongList.length} soal unik)</option>
                    {LEARNING_MODULES.map((m) => (
                      <option key={m.id} value={m.id}>
                        Modul {m.number} — {m.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  disabled={filteredWrong.length === 0}
                  onClick={startSession}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Mulai Sesi Review ({filteredWrong.length})</span>
                </button>
              </div>

              <div className="divide-y divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-surface">
                {filteredWrong.map((q) => (
                  <article key={q.id} className="p-4 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-[#2563EB] dark:text-blue-400">
                          Materi {q.lessonCode}
                        </span>
                        <span className="text-muted">· {q.kind}</span>
                      </div>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        Salah {countsById[q.id] ?? 1}×
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-heading">{q.prompt}</p>
                    <p className="mt-1 text-body">
                      <strong>Pembahasan:</strong> {q.explanation}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {phase === 'active' && currentQ && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <p className="font-mono text-xs text-muted">
            Review {idx + 1} / {sessionQuestions.length} · Materi {currentQ.lessonCode}
          </p>
          <h3 className="mt-3 text-base font-semibold text-heading">{currentQ.prompt}</h3>
          <div className="mt-4 space-y-2">
            {currentQ.options.map((opt) => {
              const isSel = selected === opt.id;
              const isCor = opt.id === currentQ.correctOptionId;
              let cls = 'border-border-subtle bg-surface hover:bg-surface-hover';
              if (selected) {
                if (isCor) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                else if (isSel) cls = 'border-red-400 bg-red-50 dark:bg-red-950/40';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={Boolean(selected)}
                  onClick={() => handleSelect(opt.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left text-xs ${cls}`}
                >
                  <span className="font-mono font-bold uppercase">{opt.id}.</span>
                  <span className="flex-1 text-heading">{opt.label}</span>
                  {selected && isCor && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  {selected && isSel && !isCor && <XCircle className="h-4 w-4 text-red-600" />}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="mt-4 rounded-lg bg-surface-muted/60 p-4 text-xs">
              <p className="font-semibold text-heading">
                {selected === currentQ.correctOptionId ? 'Berhasil benar!' : 'Masih kurang tepat'}
              </p>
              <p className="mt-1 text-body">{currentQ.explanation}</p>
              <button
                type="button"
                onClick={handleNext}
                className="mt-3 rounded-lg bg-[#2563EB] px-4 py-2 font-medium text-white"
              >
                {idx + 1 < sessionQuestions.length ? 'Soal Berikutnya' : 'Selesai Review'}
              </button>
            </div>
          )}
        </section>
      )}

      {phase === 'result' && (
        <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6 dark:border-emerald-900/70 dark:bg-emerald-950/25">
          <h3 className="text-lg font-bold text-heading">
            Sesi Review Selesai: {correctCount} / {sessionQuestions.length} benar
          </h3>
          <p className="mt-1 text-xs text-body">
            Hasil disimpan terpisah tanpa mengubah skor kuis asli Anda.
          </p>
          <button
            type="button"
            onClick={() => setPhase('list')}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Kembali ke Daftar
          </button>
        </section>
      )}

      {/* Review Session History */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-[#06B6D4]" />
          <h3 className="text-sm font-semibold text-heading">Riwayat Sesi Pengulangan</h3>
        </div>
        {reviewState.sessions.length === 0 ? (
          <p className="mt-2 text-xs text-muted">Belum ada sesi review yang diselesaikan.</p>
        ) : (
          <div className="mt-3 divide-y divide-border-subtle text-xs">
            {reviewState.sessions.map((s) => (
              <div key={s.id} className="flex flex-wrap justify-between gap-2 py-2">
                <span className="font-mono text-muted">{s.completedAt.slice(0, 16).replace('T', ' ')}</span>
                <span className="font-mono text-heading">
                  {s.correctCount}/{s.totalQuestions} benar ({s.scorePercent}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { SimulationQuizQuestion } from '../../types/simulation';

interface SimulationKnowledgeCheckProps {
  questions: SimulationQuizQuestion[];
}

export function SimulationKnowledgeCheck({
  questions,
}: SimulationKnowledgeCheckProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(answers).length;
  const total = questions.length;
  const correctCount = questions.reduce(
    (sum, q) => (answers[q.id] === q.correctOptionId ? sum + 1 : sum),
    0,
  );
  const allAnswered = answeredCount === total;

  const handleSelect = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleRetry = () => {
    setAnswers({});
  };

  return (
    <section
      id="simulation-quiz"
      aria-labelledby="sim-quiz-heading"
      className="space-y-5 rounded-xl border border-border-subtle bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-border-subtle pb-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-5 w-5 text-[#2563EB] dark:text-blue-400" />
            <h3 id="sim-quiz-heading" className="text-lg font-semibold text-heading">
              Uji Pemahaman Simulasi (5 Soal Penalaran)
            </h3>
          </div>
          <p className="mt-1 text-xs text-muted">
            Latihan pilihan ganda berbasis sebab–akibat, input/output, cabang paralel,
            dan sikap aman seorang Production Engineering Intern. Skor tidak mengubah
            status penyelesaian Modul 01.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-md bg-surface-muted px-2.5 py-1 font-mono text-xs font-semibold text-heading tabular-nums">
            {answeredCount}/{total} dijawab
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-heading hover:bg-surface-hover"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ulangi</span>
            </button>
          )}
        </div>
      </div>

      {/* Question list */}
      <div className="space-y-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = Boolean(picked);
          const isCorrect = picked === q.correctOptionId;

          return (
            <div
              key={q.id}
              className="space-y-3 rounded-xl border border-border-subtle bg-surface-muted/30 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[#0F172A] px-2 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#2563EB]">
                  SOAL {idx + 1}
                </span>
                <span className="rounded border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                  {q.category}
                </span>
              </div>

              <p className="text-sm font-medium leading-relaxed text-heading">
                {q.question}
              </p>

              <p className="text-[11px] italic text-muted">
                Istilah: {q.termNote}
              </p>

              <div className="grid gap-2">
                {q.options.map((opt) => {
                  const chosen = picked === opt.id;
                  const rightOption = opt.id === q.correctOptionId;

                  let style =
                    'border-border-subtle bg-surface text-body hover:border-[#2563EB]/50 hover:bg-surface-hover';
                  if (isAnswered && rightOption) {
                    style =
                      'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200';
                  } else if (isAnswered && chosen && !rightOption) {
                    style =
                      'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelect(q.id, opt.id)}
                      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors sm:text-sm ${style}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-semibold uppercase">
                        {opt.id}.
                      </span>
                      <span className="flex-1">{opt.text}</span>
                      {isAnswered && rightOption && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {isAnswered && chosen && !rightOption && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200'
                  }`}
                >
                  <p className="font-semibold">
                    {isCorrect ? 'Tepat!' : `Belum tepat. Jawaban benar: ${q.correctOptionId.toUpperCase()}.`}
                  </p>
                  <p className="mt-1">{q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Final score summary */}
      {allAnswered && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/60 p-5 dark:border-blue-900/60 dark:bg-blue-950/30 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Hasil Akhir Uji Pemahaman
            </p>
            <p className="mt-1 text-xl font-bold text-heading tabular-nums">
              Skor: {correctCount} / {total} ({Math.round((correctCount / total) * 100)}%)
            </p>
            <p className="mt-1 text-xs text-body">
              {correctCount === total
                ? 'Luar biasa! Anda memahami alur paralel, transformasi material, dan peran observasi PE dengan sangat baik.'
                : correctCount >= 3
                  ? 'Pemahaman dasar sudah baik. Tinjau kembali penjelasan pada soal yang belum tepat di diagram simulasi.'
                  : 'Coba ulangi simulasi tahap demi tahap lalu kerjakan kembali latihan ini untuk memperkuat konsep sebab–akibat.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Coba Lagi</span>
          </button>
        </div>
      )}
    </section>
  );
}

import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { scoreAnswers, type KnowledgeQuestion, type ScoreResult } from '../../../data/assessment';
import { PASS_THRESHOLD } from '../../../utils/learningProgress';
import {
  clearQuizDraft,
  readQuizDraft,
  writeQuizDraft,
} from '../../../utils/quizDraftStorage';

interface QuizRunnerProps {
  questions: KnowledgeQuestion[];
  mode: 'lesson' | 'assessment';
  title?: string;
  draftKey?: string;
  onSubmit: (result: ScoreResult, answers: Record<string, string>) => void;
}

export function QuizRunner({
  questions,
  mode,
  title,
  draftKey,
  onSubmit,
}: QuizRunnerProps) {
  const [initialDraft] = useState(() => {
    if (!draftKey || questions.length === 0) {
      return { index: 0, answers: {} as Record<string, string>, restored: false };
    }
    const saved = readQuizDraft(draftKey);
    if (!saved) {
      return { index: 0, answers: {} as Record<string, string>, restored: false };
    }
    const validIds = new Set(questions.map((q) => q.id));
    const filtered: Record<string, string> = {};
    for (const [qid, opt] of Object.entries(saved.answers)) {
      if (validIds.has(qid) && typeof opt === 'string') {
        filtered[qid] = opt;
      }
    }
    const clampedIdx = Math.max(0, Math.min(questions.length - 1, saved.index));
    return {
      index: clampedIdx,
      answers: filtered,
      restored: Object.keys(filtered).length > 0,
    };
  });

  const [index, setIndex] = useState(initialDraft.index);
  const [answers, setAnswers] = useState<Record<string, string>>(initialDraft.answers);
  const [restoredDraft, setRestoredDraft] = useState(initialDraft.restored);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<ScoreResult | null>(null);

  useEffect(() => {
    if (!draftKey || submitted || questions.length === 0) return;
    if (Object.keys(answers).length === 0 && index === 0) return;
    writeQuizDraft(draftKey, { index, answers });
  }, [draftKey, submitted, questions.length, index, answers]);

  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-5 text-sm text-muted">
        Belum ada soal untuk bagian ini.
      </div>
    );
  }

  const current = questions[index];
  const selectedId = answers[current.id];
  const allAnswered = questions.every((q) => Boolean(answers[q.id]));

  const handleFinish = () => {
    const scored = scoreAnswers(questions, answers);
    setResult(scored);
    setSubmitted(true);
    setRestoredDraft(false);
    if (draftKey) clearQuizDraft(draftKey);
    onSubmit(scored, answers);
  };

  const handleRetry = () => {
    setAnswers({});
    setIndex(0);
    setRestoredDraft(false);
    setSubmitted(false);
    setResult(null);
    if (draftKey) clearQuizDraft(draftKey);
  };

  if (submitted && result) {
    const pct = Math.round(result.ratio * 100);
    const passed = result.ratio >= PASS_THRESHOLD;
    return (
      <div className="space-y-5">
        <div
          className={`rounded-2xl border p-5 sm:p-6 ${
            passed
              ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/40'
              : 'border-amber-300 bg-amber-50/70 dark:border-amber-800 dark:bg-amber-950/40'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {passed ? (
                <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600" />
              ) : (
                <AlertTriangle className="mt-0.5 h-7 w-7 shrink-0 text-amber-600" />
              )}
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wide text-muted">
                  Hasil {title ?? (mode === 'lesson' ? 'Cek Pemahaman' : 'Assessment')}
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-bold text-heading tabular-nums">
                  {pct}% ({result.correct}/{result.total} benar)
                </h3>
                <p className="mt-1 text-sm text-body">
                  {passed
                    ? 'Lulus ambang minimum 70%! Pemahamanmu pada bagian ini sudah memenuhi syarat.'
                    : 'Skor di bawah ambang 70% — status ditandai Perlu Diulang. Pelajari kembali pembahasan di bawah, lalu coba ulang.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 py-2 text-sm font-semibold text-heading transition-colors hover:bg-surface-hover"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Coba Ulang</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-bold text-heading">Pembahasan Setiap Soal</h4>
          {questions.map((q, qi) => {
            const picked = answers[q.id];
            const ok = picked === q.correctOptionId;
            const pickedOpt = q.options.find((o) => o.id === picked);
            const rightOpt = q.options.find((o) => o.id === q.correctOptionId);

            return (
              <div
                key={q.id}
                className="rounded-xl border border-border-subtle bg-surface p-4 text-sm"
              >
                <div className="flex items-start gap-2">
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  )}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="font-semibold text-heading">
                      {qi + 1}. {q.prompt}
                    </p>
                    <p className="text-xs text-muted">
                      Jawabanmu:{' '}
                      <strong className="text-heading">
                        {pickedOpt ? `${pickedOpt.id.toUpperCase()}. ${pickedOpt.label}` : '—'}
                      </strong>
                    </p>
                    {!ok && rightOpt && (
                      <p className="text-xs text-emerald-700 dark:text-emerald-300">
                        Jawaban tepat:{' '}
                        <strong>
                          {rightOpt.id.toUpperCase()}. {rightOpt.label}
                        </strong>
                      </p>
                    )}
                    {pickedOpt && (
                      <p className="rounded-lg bg-surface-muted/50 px-3 py-2 text-xs leading-relaxed text-body">
                        {pickedOpt.feedback}
                      </p>
                    )}
                    <p className="text-xs leading-relaxed text-muted">
                      <strong className="text-heading">Inti penjelasan:</strong> {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {restoredDraft && (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-sky-200 bg-sky-50/75 px-3 py-2 text-xs text-sky-900 dark:border-sky-900/70 dark:bg-sky-950/35 dark:text-sky-200">
          <span>Draf jawaban dipulihkan dari sesi terakhir.</span>
          <button
            type="button"
            onClick={handleRetry}
            className="font-semibold underline hover:text-brand"
          >
            Reset
          </button>
        </div>
      )}
      {/* Header & progress pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-brand-soft px-2.5 py-1 font-mono text-xs font-bold text-brand tabular-nums">
            Soal {index + 1} / {questions.length}
          </span>
          <span className="rounded-md border border-border-subtle bg-surface-muted/60 px-2 py-0.5 text-xs font-medium text-muted">
            {current.kind}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {questions.map((q, qi) => {
            const answered = Boolean(answers[q.id]);
            const active = qi === index;
            return (
              <button
                key={q.id}
                type="button"
                aria-label={`Buka soal ${qi + 1}`}
                onClick={() => setIndex(qi)}
                className={`h-7 w-7 rounded-md font-mono text-xs font-bold transition-colors ${
                  active
                    ? 'bg-brand text-white dark:text-slate-950'
                    : answered
                      ? 'bg-brand-soft text-brand'
                      : 'bg-surface-muted text-muted hover:text-heading'
                }`}
              >
                {qi + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
        <p className="text-base font-semibold leading-relaxed text-heading">
          {current.prompt}
        </p>
        {current.termNote && (
          <p className="mt-2 rounded-lg border border-border-subtle bg-surface-muted/45 px-3 py-2 text-xs text-body">
            {current.termNote}
          </p>
        )}

        <div className="mt-4 grid gap-2.5">
          {current.options.map((opt) => {
            const isSelected = selectedId === opt.id;
            const showInstant = mode === 'lesson' && Boolean(selectedId);
            const isCorrect = opt.id === current.correctOptionId;

            let style =
              'border-border-subtle bg-surface-muted/25 hover:border-brand/50 hover:bg-surface-hover';
            if (showInstant) {
              if (isSelected && isCorrect) {
                style =
                  'border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/50';
              } else if (isSelected && !isCorrect) {
                style =
                  'border-amber-400 bg-amber-50 dark:border-amber-700 dark:bg-amber-950/50';
              } else if (isCorrect) {
                style =
                  'border-emerald-300/80 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-950/25';
              }
            } else if (isSelected) {
              style = 'border-brand bg-brand-soft/60';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={mode === 'lesson' && Boolean(selectedId)}
                onClick={() =>
                  setAnswers((prev) => ({
                    ...prev,
                    [current.id]: opt.id,
                  }))
                }
                className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors ${style}`}
              >
                <span className="mt-0.5 font-mono text-xs font-bold uppercase text-muted">
                  {opt.id}.
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium text-heading">{opt.label}</span>
                  {showInstant && (isSelected || isCorrect) && (
                    <span className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-body">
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

        {mode === 'lesson' && selectedId && (
          <div className="mt-4 rounded-lg border border-border-subtle bg-surface-muted/45 p-3 text-xs leading-relaxed text-body">
            <strong className="text-heading">Penjelasan:</strong> {current.explanation}
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="inline-flex min-h-[40px] items-center rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-semibold text-heading transition-colors hover:bg-surface-hover disabled:opacity-40"
        >
          Sebelumnya
        </button>

        <div className="flex items-center gap-2">
          {index < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
            >
              <span>Soal Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleFinish}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-brand px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-950"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Lihat Nilai & Feedback</span>
            </button>
          )}
        </div>
      </div>
      {!allAnswered && index === questions.length - 1 && (
        <p className="text-right text-xs text-muted">
          Jawab seluruh {questions.length} soal terlebih dahulu untuk mengirim hasil.
        </p>
      )}
    </div>
  );
}

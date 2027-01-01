import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  PlayCircle,
  XCircle,
} from 'lucide-react';
import type { GuidedPractice, PracticeStep } from '../../../types/learning';
import { getSimulationRunStatus } from '../../../utils/simulationCompletion';

interface GuidedPracticeSectionProps {
  practice: GuidedPractice;
  savedAnswers: Record<string, string>;
  onAnswerStep: (stepId: string, answer: string, totalSteps: number) => void;
}

export function GuidedPracticeSection({
  practice,
  savedAnswers,
  onAnswerStep,
}: GuidedPracticeSectionProps) {
  const [numericDrafts, setNumericDrafts] = useState<Record<string, string>>({});
  const [confirmChecks, setConfirmChecks] = useState<Record<string, Record<number, boolean>>>({});
  const [reflectionDrafts, setReflectionDrafts] = useState<Record<string, string>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});

  const totalSteps = practice.steps.length;
  const doneCount = practice.steps.filter((s) => Boolean(savedAnswers[s.id])).length;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-brand/25 bg-brand-soft/35 p-4">
        <div>
          <p className="text-sm font-bold text-heading">{practice.title}</p>
          <p className="mt-1 text-sm text-body">{practice.instruction}</p>
        </div>
        <span className="rounded-full border border-brand/30 bg-surface px-3 py-1 font-mono text-xs font-bold text-brand tabular-nums">
          {doneCount}/{totalSteps} selesai
        </span>
      </div>

      <div className="space-y-4">
        {practice.steps.map((step: PracticeStep, idx: number) => {
          const saved = savedAnswers[step.id];
          const isAnswered = Boolean(saved);

          return (
            <div
              key={step.id}
              className="rounded-xl border border-border-subtle bg-surface p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                      isAnswered
                        ? 'bg-emerald-600 text-white'
                        : 'bg-surface-muted text-heading'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <p className="text-sm font-semibold leading-relaxed text-heading sm:text-[15px]">
                    {step.prompt}
                  </p>
                </div>
                {isAnswered && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Tercatat
                  </span>
                )}
              </div>

              {step.kind === 'choice' && (
                <div className="mt-3.5 space-y-2.5">
                  {step.hint && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      {openHints[step.id] ? 'Sembunyikan petunjuk' : 'Lihat petunjuk'}
                    </button>
                  )}
                  {step.hint && openHints[step.id] && (
                    <p className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2 text-xs text-body">
                      {step.hint}
                    </p>
                  )}

                  <div className="grid gap-2">
                    {step.options.map((opt) => {
                      const selected = saved === opt.id;
                      const isCorrect = opt.id === step.correctOptionId;
                      let style =
                        'border-border-subtle bg-surface-muted/30 hover:border-brand/50 hover:bg-surface-hover';
                      if (isAnswered) {
                        if (selected && isCorrect) {
                          style =
                            'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200';
                        } else if (selected && !isCorrect) {
                          style =
                            'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200';
                        } else if (isCorrect) {
                          style =
                            'border-emerald-300/70 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-950/25';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onAnswerStep(step.id, opt.id, totalSteps)}
                          className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${style}`}
                        >
                          <span className="mt-0.5 font-mono text-xs font-bold uppercase text-muted">
                            {opt.id}.
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-medium text-heading">
                              {opt.label}
                            </span>
                            {(selected || (isAnswered && isCorrect)) && (
                              <span className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-body">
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
                </div>
              )}

              {step.kind === 'numeric' && (() => {
                const draftVal = numericDrafts[step.id] ?? saved ?? '';
                const parsed = saved !== undefined ? Number(saved) : NaN;
                const isClose =
                  Number.isFinite(parsed) && Math.abs(parsed - step.answer) <= step.tolerance;

                return (
                  <div className="mt-3.5 space-y-3">
                    {step.hint && (
                      <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                        <span>{step.hint}</span>
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-muted/40 px-3 py-2 focus-within:border-brand">
                        <input
                          type="number"
                          step="any"
                          placeholder="Masukkan angka..."
                          value={draftVal}
                          onChange={(e) =>
                            setNumericDrafts((prev) => ({
                              ...prev,
                              [step.id]: e.target.value,
                            }))
                          }
                          className="w-36 bg-transparent font-mono text-sm font-semibold text-heading outline-none tabular-nums"
                        />
                        <span className="text-xs font-medium text-muted">{step.unit}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const raw = (numericDrafts[step.id] ?? saved ?? '').trim();
                          if (raw !== '' && Number.isFinite(Number(raw))) {
                            onAnswerStep(step.id, raw, totalSteps);
                          }
                        }}
                        className="inline-flex min-h-[40px] items-center rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
                      >
                        Cek Jawaban
                      </button>
                    </div>

                    {isAnswered && (
                      <div
                        className={`rounded-xl border p-3.5 text-sm ${
                          isClose
                            ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40'
                            : 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40'
                        }`}
                      >
                        <p className="font-bold text-heading">
                          {isClose
                            ? `Tepat! Jawaban acuan: ${step.answer} ${step.unit}`
                            : `Belum tepat (inputmu: ${saved} ${step.unit}). Jawaban acuan: ${step.answer} ${step.unit}`}
                        </p>
                        <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs leading-relaxed text-body">
                          {step.solution.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                );
              })()}

              {step.kind === 'confirm' && (() => {
                const simStatus = step.simulationKey
                  ? getSimulationRunStatus(step.simulationKey)
                  : null;
                const localChecks = confirmChecks[step.id] ?? {};
                const allChecked = step.checklist.every((_, i) => Boolean(localChecks[i]));
                const reflection = reflectionDrafts[step.id] ?? '';

                return (
                  <div className="mt-3.5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border-subtle bg-surface-muted/40 p-3">
                      <div className="flex items-center gap-2 text-xs text-body">
                        <PlayCircle className="h-4 w-4 text-brand" />
                        <span>
                          Status simulator:{' '}
                          <strong className="text-heading">
                            {simStatus?.detail ?? 'Buka dan jalankan simulasi'}
                          </strong>
                        </span>
                      </div>
                      <Link
                        to={step.simulationRoute}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-white hover:bg-brand-hover dark:text-slate-950"
                      >
                        <span>{step.simulationLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="space-y-1.5">
                      {step.checklist.map((item, i) => (
                        <label
                          key={i}
                          className="flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1.5 text-sm text-body hover:bg-surface-muted/40"
                        >
                          <input
                            type="checkbox"
                            checked={isAnswered || Boolean(localChecks[i])}
                            onChange={(e) =>
                              setConfirmChecks((prev) => ({
                                ...prev,
                                [step.id]: {
                                  ...(prev[step.id] ?? {}),
                                  [i]: e.target.checked,
                                },
                              }))
                            }
                            className="mt-1 accent-teal-700"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-heading">
                        {step.reflectionPrompt}
                      </p>
                      <textarea
                        rows={2}
                        placeholder="Tuliskan temuan singkat atau catatan belajarmu..."
                        value={reflection || (saved && saved !== 'confirmed' ? saved : '')}
                        onChange={(e) =>
                          setReflectionDrafts((prev) => ({
                            ...prev,
                            [step.id]: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-body outline-none focus:border-brand"
                      />
                    </div>

                    <button
                      type="button"
                      disabled={!isAnswered && !allChecked}
                      onClick={() =>
                        onAnswerStep(
                          step.id,
                          reflection.trim() || 'confirmed',
                          totalSteps,
                        )
                      }
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-950"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {isAnswered
                          ? 'Perbarui Catatan Praktik'
                          : 'Konfirmasi Praktik Selesai'}
                      </span>
                    </button>
                  </div>
                );
              })()}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted">
        Semua langkah latihan wajib dicoba untuk menyelesaikan lesson ini. Jawaban salah tetap menampilkan pembahasan supaya kamu bisa belajar dari prosesnya.
      </p>
    </section>
  );
}

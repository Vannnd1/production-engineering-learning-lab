import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import type { DecisionOption, RubricScores, SimulationQuestion } from '../../types/workSimulation';

interface ScenarioDecisionCardProps {
  question: SimulationQuestion;
  savedOptionId?: 'A' | 'B' | 'C' | 'D';
  onSelect: (option: DecisionOption) => void;
}

const RUBRIC_LABELS: { key: keyof RubricScores; label: string }[] = [
  { key: 'problemIdentification', label: 'Identifikasi Masalah' },
  { key: 'dataCollection', label: 'Pengumpulan Data' },
  { key: 'analysis', label: 'Analisis' },
  { key: 'followUp', label: 'Tindakan Follow-up' },
  { key: 'authorityBoundary', label: 'Batas Kewenangan' },
];

export function ScenarioDecisionCard({
  question,
  savedOptionId,
  onSelect,
}: ScenarioDecisionCardProps) {
  const chosenOption = question.options.find((opt) => opt.id === savedOptionId);

  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Latihan Pengambilan Keputusan
        </span>
        {chosenOption && (
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
              chosenOption.isBest
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300'
            }`}
          >
            {chosenOption.isBest ? 'Tindakan Terbaik' : 'Perlu Evaluasi'}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-base font-semibold leading-relaxed text-heading">
        {question.prompt}
      </h3>
      {question.contextHint && (
        <p className="mt-1 text-xs text-muted">{question.contextHint}</p>
      )}

      <div className="mt-4 space-y-2.5">
        {question.options.map((opt) => {
          const isSelected = savedOptionId === opt.id;
          let cls =
            'border-border-subtle bg-surface hover:border-[#2563EB]/60 hover:bg-surface-muted/40';
          if (chosenOption) {
            if (opt.isBest) {
              cls =
                'border-emerald-500 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40';
            } else if (isSelected && !opt.isBest) {
              cls =
                'border-red-400 bg-red-50/80 dark:border-red-800 dark:bg-red-950/40';
            } else {
              cls = 'border-border-subtle bg-surface opacity-75';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt)}
              className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${cls}`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface font-mono text-xs font-semibold text-heading">
                {opt.id}
              </span>
              <span className="flex-1 text-sm leading-relaxed text-heading">
                {opt.label}
              </span>
              {chosenOption && opt.isBest && (
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              )}
              {chosenOption && isSelected && !opt.isBest && (
                <XCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-red-600 dark:text-red-400" />
              )}
            </button>
          );
        })}
      </div>

      {chosenOption && (
        <div className="mt-5 space-y-4 rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
          <div>
            <p
              className={`text-sm font-semibold ${
                chosenOption.isBest
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-800 dark:text-amber-300'
              }`}
            >
              Pilihan Anda ({chosenOption.id}): {chosenOption.feedback}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-body">
              <strong className="text-heading">Pembahasan utama:</strong>{' '}
              {question.bestExplanation}
            </p>
          </div>

          <div className="border-t border-border-subtle pt-3">
            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              Skor Rubrik Keputusan (Anda dapat memilih opsi lain untuk membandingkan)
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {RUBRIC_LABELS.map(({ key, label }) => {
                const score = chosenOption.rubric[key];
                const barColor =
                  score >= 80
                    ? 'bg-emerald-500'
                    : score >= 50
                      ? 'bg-amber-500'
                      : 'bg-red-500';
                return (
                  <div key={key} className="rounded-lg border border-border-subtle bg-surface p-2.5">
                    <div className="flex items-center justify-between gap-1 text-[10px] text-muted">
                      <span className="truncate">{label}</span>
                      <span className="font-mono font-semibold text-heading tabular-nums">
                        {score}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                      <div
                        className={`h-full rounded-full transition-all ${barColor}`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

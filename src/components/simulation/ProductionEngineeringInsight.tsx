import { Lightbulb, ShieldAlert } from 'lucide-react';
import type { SimulationStage } from '../../types/simulation';

interface ProductionEngineeringInsightProps {
  insight: SimulationStage['peInsight'];
}

export function ProductionEngineeringInsight({
  insight,
}: ProductionEngineeringInsightProps) {
  return (
    <section
      aria-label="Sudut pandang Production Engineering"
      className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5"
    >
      <div className="flex items-center gap-2">
        <Lightbulb className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
        <h4 className="text-sm font-semibold text-heading">
          Perspektif Production Engineering
        </h4>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
            Apa yang Perlu Diamati?
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-body">
            {insight.whatToObserve.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Potensi Masalah Produksi
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-body">
            {insight.potentialProblems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
            Data untuk Mengevaluasi Proses
          </p>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-body">
            {insight.evaluationData.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3.5">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Indikator Relevan &amp; Pelajaran Intern
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {insight.relevantIndicators.map((ind) => (
              <span
                key={ind}
                className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                {ind}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-body">
            {insight.internTakeaway}
          </p>
        </div>
      </div>

      {/* Hypothetical Example with explicit safety reminder */}
      <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/25">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-200">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <span>{insight.hypotheticalExample.title} (Contoh Hipotetis)</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-body">
          {insight.hypotheticalExample.description}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-heading">
          <strong>Tindakan Aman Intern:</strong>{' '}
          {insight.hypotheticalExample.safeAction}
        </p>
      </div>
    </section>
  );
}

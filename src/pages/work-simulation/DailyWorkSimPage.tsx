import { useEffect, useState } from 'react';
import { CalendarClock, ShieldCheck } from 'lucide-react';
import { ScenarioDecisionCard } from '../../components/work-simulation/ScenarioDecisionCard';
import { WorkSimSubnav } from '../../components/work-simulation/WorkSimSubnav';
import {
  DAILY_SCENARIOS,
  DAILY_WORKFLOW_STEPS,
} from '../../data/workSimulation/dailyWorkData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { DecisionOption } from '../../types/workSimulation';
import { useWorkSimulationState } from '../../utils/workSimulationStorage';

export function DailyWorkSimPage() {
  useDocumentTitle('Daily Work Simulation · PE Work Simulation');
  const { state, markVisited, recordAnswer } = useWorkSimulationState();
  const [activeStep, setActiveStep] = useState<number>(1);
  const [scenarioId, setScenarioId] = useState<string>(DAILY_SCENARIOS[0].id);

  useEffect(() => {
    markVisited('dailyWork');
  }, [markVisited]);

  const selectedStep =
    DAILY_WORKFLOW_STEPS.find((s) => s.step === activeStep) ?? DAILY_WORKFLOW_STEPS[0];
  const scenario =
    DAILY_SCENARIOS.find((s) => s.id === scenarioId) ?? DAILY_SCENARIOS[0];

  const handleDecision = (opt: DecisionOption) => {
    recordAnswer(scenario.question.id, opt.id, opt.isBest, opt.rubric, 'dailyWork');
  };

  return (
    <div className="space-y-6">
      <WorkSimSubnav />

      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
          Modul D · Daily Work Simulation
        </span>
        <h2 className="mt-1 text-xl font-bold text-heading">
          Alur Aktivitas Harian PE Intern (Ilustratif)
        </h2>
        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-body">
          Jam dan alur di bawah ini adalah gambaran umum ritme kerja magang Production
          Engineering — jadwal aktual di lapangan mengikuti arahan pembimbing Anda.
        </p>

        {/* 8-step interactive timeline */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {DAILY_WORKFLOW_STEPS.map((st) => {
            const active = st.step === activeStep;
            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setActiveStep(st.step)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                    : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-muted">
                  <span>Langkah {st.step}</span>
                  <span>{st.timeRange}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-heading">{st.title}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg border border-border-subtle bg-surface-muted/45 p-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <CalendarClock className="h-4 w-4 text-[#06B6D4]" />
            <strong className="text-heading">
              {selectedStep.step}. {selectedStep.title}
            </strong>
            <span className="font-mono text-muted">({selectedStep.timeRange})</span>
          </div>
          <p className="mt-1.5 leading-relaxed text-body">{selectedStep.summary}</p>
          <p className="mt-1.5 inline-flex items-start gap-1.5 text-body">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              <strong className="text-heading">Batas kewenangan intern:</strong>{' '}
              {selectedStep.internBoundary}
            </span>
          </p>
        </div>
      </section>

      {/* Scenario Selector */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <h3 className="text-sm font-semibold text-heading">
          Pilih Skenario Pekerjaan Harian (3 Latihan)
        </h3>
        <div className="mt-3 grid gap-2.5 md:grid-cols-3">
          {DAILY_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`rounded-lg border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                    : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                    {sc.code}
                  </span>
                  <span className="font-mono text-[10px] text-muted">{sc.timeSlot}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-heading">{sc.title}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg border border-border-subtle bg-surface-muted/35 p-4 text-xs">
          <p className="leading-relaxed text-body">
            <strong className="text-heading">Situasi:</strong> {scenario.situation}
          </p>
          <p className="mt-3 font-semibold text-heading">Langkah Kerja yang Dianjurkan:</p>
          <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-body">
            {scenario.taskSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <ScenarioDecisionCard
        question={scenario.question}
        savedOptionId={state.answeredQuestions[scenario.question.id]?.optionId}
        onSelect={handleDecision}
      />
    </div>
  );
}

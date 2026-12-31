import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Lightbulb,
  Printer,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { IMPROVEMENT_SCENARIOS } from '../data/improvementScenarios';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import type {
  ImpScenarioData,
  ImpScenarioId,
  RcaMethod,
  SimMode,
} from '../types/improvementSim';
import {
  calculateWeightedImpScore,
  computeKpiDelta,
  runDeterministicSimulation,
} from '../utils/improvementSimEngine';
import {
  IMPROVEMENT_SIM_STORAGE_KEY,
  useImprovementSimState,
} from '../utils/improvementSimStorage';
import { ImprovementScenarioVisual } from '../components/visuals/ImprovementScenarioVisuals';

const STEP_LABELS = [
  '1. Observation',
  '2. Data',
  '3. RCA',
  '4. Proposal',
  '5. Simulation',
  '6. Before/After',
  '7. Report',
];

const RCA_METHODS: RcaMethod[] = [
  '5 Whys',
  'Fishbone Diagram',
  'Pareto Analysis',
  'Cycle Time Analysis',
];

const PARAM_LABELS: Record<string, string> = {
  availableMinutes: 'Available Time (mnt)',
  demand: 'Customer Demand (unit)',
  st1: 'Stasiun 1 CT (dtk)',
  st2: 'Stasiun 2 CT (dtk)',
  st3: 'Stasiun 3 CT (dtk)',
  st4: 'Stasiun 4 CT (dtk)',
  st5: 'Stasiun 5 CT (dtk)',
  plannedTimeHours: 'Planned Time (jam)',
  repairHours: 'Total Downtime / Repair (jam)',
  failures: 'Frekuensi Gagal (kali)',
  volume: 'Volume Produksi (unit)',
  defectCount: 'Jumlah Defect (unit)',
  wip: 'WIP (unit)',
  throughput: 'Throughput (unit/jam)',
  target: 'Target Produksi (unit)',
  actual: 'Actual Output (unit)',
  defect: 'Defect (unit)',
  downtimeMin: 'Downtime (mnt)',
  plannedTimeMin: 'Planned Time (mnt)',
  idealCycleTimeSec: 'Ideal CT (dtk)',
};

export function ImprovementSimulatorPage() {
  useDocumentTitle('PE Improvement Simulator');
  const { resolvedTheme } = usePreferences();
  const { state, saveStepProgress, saveScenarioResult, resetAllImprovementSim } =
    useImprovementSimState();

  const [mode, setMode] = useState<SimMode>('guided');
  const [activeId, setActiveId] = useState<ImpScenarioId | null>(null);
  const [step, setStep] = useState<number>(1);
  const [dataTab, setDataTab] = useState<'production' | 'machine' | 'quality' | 'process'>('production');
  const [viewedTabs, setViewedTabs] = useState<string[]>(['production']);

  const [problemId, setProblemId] = useState<string | null>(null);
  const [rcaMethod, setRcaMethod] = useState<RcaMethod | null>(null);
  const [rootCauseId, setRootCauseId] = useState<string | null>(null);
  const [proposalId, setProposalId] = useState<string | null>(null);
  const [params, setParams] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const scenario: ImpScenarioData | null = activeId
    ? IMPROVEMENT_SCENARIOS.find((s) => s.id === activeId) ?? null
    : null;

  const startScenario = (s: ImpScenarioData) => {
    setActiveId(s.id);
    setStep(1);
    setDataTab('production');
    setViewedTabs(['production']);
    setProblemId(null);
    setRcaMethod(null);
    setRootCauseId(null);
    setProposalId(null);
    setParams({ ...s.defaultParams });
    setSavedNotice(false);
  };

  const selectedProposal =
    scenario?.proposals.find((p) => p.id === proposalId) ?? scenario?.proposals[0];

  const simOutcome = useMemo(() => {
    if (!scenario) return null;
    return runDeterministicSimulation(
      scenario.id,
      params,
      selectedProposal?.effectTag ?? 'balanced',
    );
  }, [scenario, params, selectedProposal]);

  const scores = useMemo(() => {
    if (!scenario || !simOutcome) return null;
    const probOpt = scenario.problemOptions.find((o) => o.id === problemId);
    const rcOpt = scenario.rootCauseOptions.find((o) => o.id === rootCauseId);
    const prop = scenario.proposals.find((p) => p.id === proposalId);

    const dataPct = Math.round((viewedTabs.length / 4) * 100);
    const rcaScore =
      (rcOpt?.score ?? 0) * 0.7 + (rcaMethod === scenario.bestRcaMethod ? 30 : 10);
    const kpiEval = simOutcome.valid ? (simOutcome.targetMet ? 100 : 55) : 20;

    return calculateWeightedImpScore({
      problemIdentification: probOpt?.score ?? 0,
      dataAnalysis: dataPct,
      rootCauseAnalysis: rcaScore,
      improvementSelection: prop?.score ?? 0,
      kpiEvaluation: kpiEval,
      safetyAuthority: prop?.safetyAuthorityScore ?? 0,
    });
  }, [scenario, simOutcome, problemId, viewedTabs, rcaMethod, rootCauseId, proposalId]);

  const handleTabClick = (t: 'production' | 'machine' | 'quality' | 'process') => {
    setDataTab(t);
    setViewedTabs((prev) => (prev.includes(t) ? prev : [...prev, t]));
  };

  const goStep = (next: number) => {
    setStep(next);
    if (scenario) saveStepProgress(scenario.id, next);
    if (next === 7 && scenario && scores && simOutcome?.valid) {
      saveScenarioResult({
        scenarioId: scenario.id,
        mode,
        completedAt: new Date().toISOString(),
        lastStep: 7,
        totalScore: scores.total,
        scores,
        selectedProposalTitle: selectedProposal?.title ?? '-',
        beforeKpis: simOutcome.before,
        afterKpis: simOutcome.after,
      });
      setSavedNotice(true);
    }
  };

  const buildReportText = () => {
    if (!scenario || !simOutcome || !scores) return '';
    const lines = [
      `=== LAPORAN IMPROVEMENT: ${scenario.code} — ${scenario.title} ===`,
      `[Data Simulasi Sintetis — Bukan Kondisi Aktual PMI]`,
      `Mode: ${mode === 'guided' ? 'Guided' : 'Challenge'} | Skor Total: ${scores.total}/100`,
      '',
      `Problem Statement: ${scenario.problemOptions.find((o) => o.id === problemId)?.label ?? '-'}`,
      `Initial Condition: ${scenario.initialCondition}`,
      `Root Cause (${rcaMethod ?? '-'}): ${scenario.rootCauseOptions.find((o) => o.id === rootCauseId)?.label ?? '-'}`,
      `Improvement Action: ${selectedProposal?.title ?? '-'}`,
      `Expected Result: ${selectedProposal?.expectedBenefit ?? '-'}`,
      `Potential Risk: ${selectedProposal?.potentialRisk ?? '-'}`,
      `Trade-off Note: ${scenario.tradeOffLesson}`,
      '',
      'KPI Before vs After:',
      ...simOutcome.before.map((b, i) => {
        const a = simOutcome.after[i];
        return `- ${b.label}: ${b.value?.toFixed(1) ?? '—'} ${b.unit} -> ${a?.value?.toFixed(1) ?? '—'} ${a?.unit ?? ''}`;
      }),
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText());
    } catch {
      const ta = document.createElement('textarea');
      ta.value = buildReportText();
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  // --- HUB VIEW ---
  if (!scenario) {
    return (
      <div className="space-y-6">
        <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
              <TrendingUp className="h-3.5 w-3.5" />
              PE Improvement Simulator · 5 Skenario Deterministik
            </span>

            <div className="inline-flex rounded-lg border border-border-subtle bg-surface-muted/60 p-1 text-xs">
              {(['guided', 'challenge'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-md px-3 py-1 font-medium transition-colors ${
                    mode === m ? 'bg-surface text-heading shadow-xs' : 'text-muted hover:text-heading'
                  }`}
                >
                  {m === 'guided' ? 'Guided Mode' : 'Challenge Mode'}
                </button>
              ))}
            </div>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading">
            PE Improvement Simulator
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body">
            Latih siklus continuous improvement 7 langkah: observasi, pengumpulan data,
            analisis akar masalah, pemilihan proposal dengan trade-off nyata, simulasi
            deterministik, perbandingan Before vs After, hingga laporan akhir. Seluruh
            data bersifat <strong>sintetis/fiktif</strong> untuk pembelajaran — bukan
            kondisi aktual PT Panasonic Manufacturing Indonesia.
          </p>

          <p className="mt-3 text-xs text-muted">
            Mode aktif:{' '}
            <strong className="text-heading">
              {mode === 'guided'
                ? 'Guided Mode (dengan petunjuk di setiap langkah)'
                : 'Challenge Mode (analisis mandiri tanpa petunjuk langsung)'}
            </strong>
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {IMPROVEMENT_SCENARIOS.map((s) => {
            const done = state.completedScenarios.includes(s.id);
            const best = state.bestScores[s.id];
            return (
              <article
                key={s.id}
                className="flex flex-col rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-[#2563EB]/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                    {s.code}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                      done
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-border-subtle bg-surface-muted text-muted'
                    }`}
                  >
                    {done ? 'Selesai' : 'Siap Dimulai'}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-heading">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-body">
                  {s.shortDescription}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-muted font-mono">
                  <span>{s.difficulty}</span>
                  <span>· ~{s.estimatedMinutes} mnt</span>
                  <span>· Best: {best !== undefined ? `${best}/100` : '—'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => startScenario(s)}
                  className="mt-4 inline-flex items-center justify-between rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
                >
                  <span>{done ? 'Simulasikan Ulang' : 'Start Simulation'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </article>
            );
          })}
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-xs">
          <p className="text-muted">
            Progres tersimpan terpisah di{' '}
            <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-heading">
              {IMPROVEMENT_SIM_STORAGE_KEY}
            </code>{' '}
            ({state.completedScenarios.length}/5 selesai).
          </p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Simulator
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetAllImprovementSim();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-red-600 px-2.5 py-1.5 font-medium text-white"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-border-subtle px-2.5 py-1.5"
              >
                Batal
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  // --- ACTIVE 7-STEP SCENARIO ---
  // Normalize to relative % change vs baseline so mixed units (dtk, %, unit) never squash small bars
  const chartData =
    simOutcome?.valid
      ? simOutcome.before.map((b, i) => {
          const afterVal = simOutcome.after[i]?.value ?? null;
          const delta = computeKpiDelta(b.value, afterVal);
          return {
            name: b.label,
            changePct: delta.percent !== null ? Number(delta.percent.toFixed(1)) : 0,
            unit: b.unit,
            beforeText: `${b.value !== null ? b.value.toFixed(1) : '—'} ${b.unit}`,
            afterText: `${afterVal !== null ? afterVal.toFixed(1) : '—'} ${b.unit}`,
          };
        })
      : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <button
          type="button"
          onClick={() => setActiveId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Daftar Skenario
        </button>
        <span className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[10px] text-muted">
          {scenario.code} · {mode === 'guided' ? 'Guided Mode' : 'Challenge Mode'}
        </span>
      </div>

      {/* Stepper */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5 print:hidden">
        <h2 className="text-xl font-bold text-heading">
          {scenario.code} — {scenario.title}
        </h2>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {STEP_LABELS.map((lbl, i) => {
            const num = i + 1;
            const active = num === step;
            return (
              <button
                key={lbl}
                type="button"
                onClick={() => goStep(num)}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-border-subtle bg-surface-muted/40 text-body hover:bg-surface-hover'
                }`}
              >
                {lbl}
              </button>
            );
          })}
        </div>

        {mode === 'guided' && (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-cyan-200 bg-cyan-50/70 px-3 py-2 text-xs text-cyan-950 dark:border-cyan-900/70 dark:bg-cyan-950/35 dark:text-cyan-200">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
            <span>
              <strong>Petunjuk Guided Mode:</strong> {scenario.guidedHint}
            </span>
          </div>
        )}
      </section>

      {/* STEP 1 — OBSERVATION */}
      {step === 1 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
          <h3 className="text-base font-semibold text-heading">STEP 1 — Observation</h3>
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-lg border border-border-subtle bg-surface-muted/35 p-3">
              <p className="font-semibold text-heading">Proses</p>
              <p className="mt-1 text-body">{scenario.processDescription}</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-muted/35 p-3">
              <p className="font-semibold text-heading">Kondisi Awal</p>
              <p className="mt-1 text-body">{scenario.initialCondition}</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-muted/35 p-3">
              <p className="font-semibold text-heading">Masalah Teramati</p>
              <p className="mt-1 text-body">{scenario.observedIssue}</p>
            </div>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
            <ImprovementScenarioVisual
              scenarioId={scenario.id}
              params={params}
              outcome={simOutcome}
              phase="initial"
              tradeOffLesson={scenario.tradeOffLesson}
            />
          </div>

          <p className="text-xs font-semibold text-heading">Pilih pernyataan masalah utama:</p>
          <div className="space-y-2">
            {scenario.problemOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setProblemId(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${
                  problemId === opt.id
                    ? opt.isOptimal
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-amber-400 bg-amber-50 dark:bg-amber-950/40'
                    : 'border-border-subtle bg-surface hover:bg-surface-hover'
                }`}
              >
                <p className="font-medium text-heading">{opt.label}</p>
                {problemId === opt.id && mode === 'guided' && (
                  <p className="mt-1 text-body">{opt.feedback}</p>
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={!problemId}
              onClick={() => goStep(2)}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white disabled:opacity-50"
            >
              Lanjut: Data Collection →
            </button>
          </div>
        </section>
      )}

      {/* STEP 2 — DATA COLLECTION */}
      {step === 2 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-heading">STEP 2 — Data Collection</h3>
            <span className="font-mono text-xs text-muted">
              Tab diperiksa: {viewedTabs.length} / 4
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['production', 'Production Data'],
                ['machine', 'Machine Data'],
                ['quality', 'Quality Data'],
                ['process', 'Process Data'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => handleTabClick(k)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  dataTab === k
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
                }`}
              >
                {lbl} {viewedTabs.includes(k) ? '✓' : ''}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-lg border border-border-subtle">
            <table className="w-full min-w-[420px] text-left text-xs">
              <thead className="bg-surface-muted/60 text-muted">
                <tr>
                  {scenario.dataTabs[dataTab].headers.map((h) => (
                    <th key={h} className="px-4 py-2.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {scenario.dataTabs[dataTab].rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-2.5 text-heading">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => goStep(1)} className="text-xs text-muted hover:text-heading">
              ← Kembali
            </button>
            <button
              type="button"
              onClick={() => goStep(3)}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white"
            >
              Lanjut: Root Cause Analysis →
            </button>
          </div>
        </section>
      )}

      {/* STEP 3 — RCA */}
      {step === 3 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
          <h3 className="text-base font-semibold text-heading">STEP 3 — Root Cause Analysis</h3>
          <div>
            <p className="text-xs font-semibold text-heading">Pilih metode RCA paling relevan:</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {RCA_METHODS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setRcaMethod(m)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                    rcaMethod === m
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            {mode === 'guided' && (
              <p className="mt-1.5 text-xs text-muted">{scenario.rcaHint}</p>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-heading">Pilih dugaan akar penyebab paling kuat:</p>
            {scenario.rootCauseOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRootCauseId(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs ${
                  rootCauseId === opt.id
                    ? opt.isOptimal
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-amber-400 bg-amber-50 dark:bg-amber-950/40'
                    : 'border-border-subtle bg-surface hover:bg-surface-hover'
                }`}
              >
                <p className="font-medium text-heading">{opt.label}</p>
                {rootCauseId === opt.id && mode === 'guided' && (
                  <p className="mt-1 text-body">{opt.feedback}</p>
                )}
              </button>
            ))}
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => goStep(2)} className="text-xs text-muted hover:text-heading">← Kembali</button>
            <button
              type="button"
              disabled={!rcaMethod || !rootCauseId}
              onClick={() => goStep(4)}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white disabled:opacity-50"
            >
              Lanjut: Improvement Proposal →
            </button>
          </div>
        </section>
      )}

      {/* STEP 4 — PROPOSAL */}
      {step === 4 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
          <h3 className="text-base font-semibold text-heading">STEP 4 — Improvement Proposal</h3>
          <div className="grid gap-3 md:grid-cols-3">
            {scenario.proposals.map((prop) => {
              const active = proposalId === prop.id;
              return (
                <button
                  key={prop.id}
                  type="button"
                  onClick={() => setProposalId(prop.id)}
                  className={`flex flex-col rounded-xl border p-4 text-left text-xs transition-colors ${
                    active
                      ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                      : 'border-border-subtle bg-surface hover:bg-surface-hover'
                  }`}
                >
                  <p className="text-sm font-semibold text-heading">{prop.title}</p>
                  <p className="mt-2 text-body"><strong>Benefit:</strong> {prop.expectedBenefit}</p>
                  <p className="mt-1 text-body"><strong>Risk:</strong> {prop.potentialRisk}</p>
                  <p className="mt-1 text-body"><strong>Resource:</strong> {prop.resourceRequirement}</p>
                  <p className="mt-1 text-body"><strong>Complexity:</strong> {prop.complexity}</p>
                  <p className="mt-1 text-body"><strong>Safety:</strong> {prop.safetyConsideration}</p>
                </button>
              );
            })}
          </div>
          <div className="flex justify-between">
            <button type="button" onClick={() => goStep(3)} className="text-xs text-muted hover:text-heading">← Kembali</button>
            <button
              type="button"
              disabled={!proposalId}
              onClick={() => goStep(5)}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white disabled:opacity-50"
            >
              Lanjut: Simulasi Deterministik →
            </button>
          </div>
        </section>
      )}

      {/* STEP 5 — SIMULATION */}
      {step === 5 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
          <h3 className="text-base font-semibold text-heading">
            STEP 5 — Deterministic Simulation
          </h3>
          <p className="text-xs text-body">
            Sesuaikan parameter simulasi untuk menguji dampak proposal:{' '}
            <strong className="text-heading">{selectedProposal?.title}</strong>
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(params).map(([key, val]) => (
              <div key={key}>
                <label htmlFor={`imp-${key}`} className="block text-[11px] font-medium text-heading">
                  {PARAM_LABELS[key] ?? key}
                </label>
                <input
                  id={`imp-${key}`}
                  type="number"
                  value={val}
                  onChange={(e) =>
                    setParams((prev) => ({
                      ...prev,
                      [key]: e.target.value === '' ? 0 : Number(e.target.value),
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-border-subtle bg-surface px-3 py-1.5 font-mono text-xs text-heading"
                />
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
            <ImprovementScenarioVisual
              scenarioId={scenario.id}
              params={params}
              outcome={simOutcome}
              phase="compare"
              tradeOffLesson={scenario.tradeOffLesson}
            />
          </div>

          {simOutcome && !simOutcome.valid && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300">
              {simOutcome.error}
            </p>
          )}

          {simOutcome?.tradeOffWarnings.map((w) => (
            <div
              key={w}
              className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-300"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{w}</span>
            </div>
          ))}

          <div className="flex justify-between">
            <button type="button" onClick={() => goStep(4)} className="text-xs text-muted hover:text-heading">← Kembali</button>
            <button
              type="button"
              disabled={!simOutcome?.valid}
              onClick={() => goStep(6)}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white disabled:opacity-50"
            >
              Lanjut: Before &amp; After →
            </button>
          </div>
        </section>
      )}

      {/* STEP 6 — BEFORE & AFTER */}
      {step === 6 && simOutcome?.valid && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-heading">
              STEP 6 — Before &amp; After Analysis
            </h3>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                simOutcome.targetMet
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {simOutcome.targetMet ? 'Target Tercapai' : 'Belum Memenuhi Target / Ada Trade-off'}
            </span>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface-muted/30 p-4">
            <ImprovementScenarioVisual
              scenarioId={scenario.id}
              params={params}
              outcome={simOutcome}
              phase="compare"
              tradeOffLesson={scenario.tradeOffLesson}
            />
          </div>

          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase text-muted">
              Perubahan Relatif KPI (%) dari Baseline (angka asli tercantum pada tabel di bawah)
            </p>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 12, left: -8, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="name" interval={0} tick={{ fill: axisColor, fontSize: 9.5 }} />
                  <YAxis unit="%" tick={{ fill: axisColor, fontSize: 10.5 }} />
                  <ReferenceLine y={0} stroke={axisColor} strokeWidth={1.2} />
                  <Tooltip
                    formatter={(val: number, _name, item) => [
                      `${val > 0 ? '+' : ''}${val}% (${item.payload.beforeText} → ${item.payload.afterText})`,
                      'Perubahan',
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="changePct" name="Perubahan dari Baseline (%)" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={entry.changePct === 0 ? '#94A3B8' : entry.changePct > 0 ? '#2563EB' : '#06B6D4'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border-subtle">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead className="bg-surface-muted/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5">KPI</th>
                  <th className="px-4 py-2.5">Before</th>
                  <th className="px-4 py-2.5">After</th>
                  <th className="px-4 py-2.5">Abs. Change</th>
                  <th className="px-4 py-2.5">% Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle font-mono">
                {simOutcome.before.map((b, i) => {
                  const a = simOutcome.after[i];
                  const delta = computeKpiDelta(b.value, a.value);
                  return (
                    <tr key={b.key}>
                      <td className="px-4 py-2.5 font-sans font-medium text-heading">{b.label}</td>
                      <td className="px-4 py-2.5">{b.value !== null ? `${b.value.toFixed(1)} ${b.unit}` : '—'}</td>
                      <td className="px-4 py-2.5">{a.value !== null ? `${a.value.toFixed(1)} ${a.unit}` : '—'}</td>
                      <td className="px-4 py-2.5">{delta.absolute !== null ? `${delta.absolute > 0 ? '+' : ''}${delta.absolute.toFixed(1)}` : '—'}</td>
                      <td className="px-4 py-2.5">{delta.percent !== null ? `${delta.percent > 0 ? '+' : ''}${delta.percent.toFixed(1)}%` : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between">
            <button type="button" onClick={() => goStep(5)} className="text-xs text-muted hover:text-heading">← Kembali</button>
            <button
              type="button"
              onClick={() => goStep(7)}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white"
            >
              Selesaikan &amp; Buat Final Report →
            </button>
          </div>
        </section>
      )}

      {/* STEP 7 — FINAL REPORT */}
      {step === 7 && scores && simOutcome?.valid && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-5 print:border-0 print:p-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-heading">
                STEP 7 — Final Improvement Report
              </h3>
              <p className="text-xs text-muted">
                {scenario.code} — {scenario.title} · Data simulasi sintetis
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 print:hidden">
              <span className="rounded-full bg-[#2563EB] px-3.5 py-1 font-mono text-sm font-bold text-white">
                Skor: {scores.total}/100
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle px-3 py-1.5 text-xs font-medium text-heading hover:bg-surface-hover"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Tersalin!' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
            </div>
          </div>

          {savedNotice && (
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 print:hidden">
              Hasil simulasi tersimpan ke pe-lab:improvement-simulator:v1.
            </p>
          )}

          {/* Weighted Scoring Breakdown */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 text-xs">
            {[
              { label: 'Problem (15%)', val: scores.problemIdentification },
              { label: 'Data (20%)', val: scores.dataAnalysis },
              { label: 'RCA (20%)', val: scores.rootCauseAnalysis },
              { label: 'Selection (20%)', val: scores.improvementSelection },
              { label: 'KPI Eval (15%)', val: scores.kpiEvaluation },
              { label: 'Safety (10%)', val: scores.safetyAuthority },
            ].map((s) => (
              <div key={s.label} className="rounded-lg border border-border-subtle bg-surface-muted/40 p-2.5">
                <p className="text-[10px] text-muted">{s.label}</p>
                <p className="mt-0.5 font-mono text-base font-bold text-heading">{Math.round(s.val)}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-border-subtle bg-surface-muted/30 p-3">
              <p className="font-semibold text-heading">Problem Statement &amp; Initial Condition</p>
              <p className="mt-1 text-body">{scenario.problemOptions.find((o) => o.id === problemId)?.label}</p>
              <p className="mt-1 text-muted">{scenario.initialCondition}</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-muted/30 p-3">
              <p className="font-semibold text-heading">Root Cause &amp; Method ({rcaMethod})</p>
              <p className="mt-1 text-body">{scenario.rootCauseOptions.find((o) => o.id === rootCauseId)?.label}</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-muted/30 p-3">
              <p className="font-semibold text-heading">Improvement Action &amp; Expected Result</p>
              <p className="mt-1 text-body"><strong>{selectedProposal?.title}</strong> — {selectedProposal?.expectedBenefit}</p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-muted/30 p-3">
              <p className="font-semibold text-heading">Risks &amp; Trade-off Lesson</p>
              <p className="mt-1 text-body">{selectedProposal?.potentialRisk}. {scenario.tradeOffLesson}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border-subtle pt-4 text-xs print:hidden">
            {scenario.relatedLinks.map((lnk) => (
              <Link
                key={lnk.to}
                to={lnk.to}
                className="font-medium text-[#2563EB] hover:underline dark:text-blue-400"
              >
                {lnk.label} →
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

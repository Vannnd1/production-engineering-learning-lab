import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import { ScenarioDecisionCard } from '../../components/work-simulation/ScenarioDecisionCard';
import { WorkSimSubnav } from '../../components/work-simulation/WorkSimSubnav';
import { OBSERVATION_SCENARIOS } from '../../data/workSimulation/observationData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { DecisionOption } from '../../types/workSimulation';
import { useWorkSimulationState } from '../../utils/workSimulationStorage';

const FRAMEWORK = [
  'Observation',
  'Data Collection',
  'Analysis',
  'Discussion',
  'Recommendation',
];

const ZONES = [
  { id: 'conveyor' as const, label: 'Zona A: Conveyor', x: 20 },
  { id: 'buffer' as const, label: 'Zona B: Buffer WIP', x: 210 },
  { id: 'assembly' as const, label: 'Zona C: Assembly', x: 400 },
  { id: 'inspection' as const, label: 'Zona D: Inspeksi QC', x: 590 },
];

export function FactoryObservationSimPage() {
  useDocumentTitle('Factory Observation Simulation · PE Work Simulation');
  const { state, markVisited, recordAnswer } = useWorkSimulationState();
  const [selectedId, setSelectedId] = useState<string>(OBSERVATION_SCENARIOS[0].id);

  useEffect(() => {
    markVisited('observation');
  }, [markVisited]);

  const current =
    OBSERVATION_SCENARIOS.find((s) => s.id === selectedId) ?? OBSERVATION_SCENARIOS[0];

  const handleDecision = (opt: DecisionOption) => {
    recordAnswer(current.question.id, opt.id, opt.isBest, opt.rubric, 'observation');
  };

  return (
    <div className="space-y-6">
      <WorkSimSubnav />

      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
          Modul C · Factory Observation Simulation
        </span>
        <h2 className="mt-1 text-xl font-bold text-heading">
          Simulasi Observasi Area Produksi (Ilustratif)
        </h2>
        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-body">
          Berlatihlah mengamati gejala lapangan dari jalur aman tanpa menyentuh mesin
          maupun mengubah pengaturan. Ikuti alur disiplin:
        </p>

        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {FRAMEWORK.map((step, i) => (
            <div key={step} className="flex shrink-0 items-center gap-1.5">
              <span className="rounded-md border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-[11px] font-medium text-cyan-900 dark:border-cyan-900/70 dark:bg-cyan-950/40 dark:text-cyan-200 whitespace-nowrap">
                {i + 1}. {step}
              </span>
              {i < FRAMEWORK.length - 1 && <span className="text-muted">→</span>}
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Factory Schematic */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-heading">
            <Eye className="h-4 w-4 text-[#06B6D4]" />
            <span>Denah Lini Ilustratif (Klik zona untuk memilih skenario)</span>
          </div>
          <span className="font-mono text-[10px] text-muted">
            Aktif: {current.zoneLabel}
          </span>
        </div>

        <div className="mt-3 overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A] p-3">
          <svg
            viewBox="0 0 760 140"
            className="h-auto w-full min-w-[600px]"
            role="img"
            aria-label="Denah ilustratif lini produksi untuk simulasi observasi pabrik"
          >
            <rect x="0" y="0" width="760" height="140" fill="#0F172A" />
            <line x1="170" y1="70" x2="210" y2="70" stroke="#64748B" strokeWidth="3" />
            <line x1="360" y1="70" x2="400" y2="70" stroke="#64748B" strokeWidth="3" />
            <line x1="550" y1="70" x2="590" y2="70" stroke="#64748B" strokeWidth="3" />

            {ZONES.map((z) => {
              const sc = OBSERVATION_SCENARIOS.find((s) => s.zoneId === z.id);
              const isSelected = current.zoneId === z.id;
              return (
                <g
                  key={z.id}
                  onClick={() => sc && setSelectedId(sc.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x={z.x}
                    y={30}
                    width={150}
                    height={80}
                    rx="10"
                    fill={isSelected ? '#1E3A8A' : '#132036'}
                    stroke={isSelected ? '#06B6D4' : '#334155'}
                    strokeWidth={isSelected ? '2.5' : '1.5'}
                  />
                  <text
                    x={z.x + 75}
                    y={64}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {z.label}
                  </text>
                  <text
                    x={z.x + 75}
                    y={84}
                    textAnchor="middle"
                    fill={isSelected ? '#67E8F9' : '#94A3B8'}
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {sc?.code}
                  </text>
                </g>
              );
            })}
            <text x="20" y="18" fill="#94A3B8" fontSize="9.5" fontFamily="monospace">
              JALUR AMAN PENGAMATAN PE INTERN (DI LUAR GARIS MESIN)
            </text>
          </svg>
        </div>

        {/* Scenario buttons */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {OBSERVATION_SCENARIOS.map((sc) => {
            const active = sc.id === selectedId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedId(sc.id)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                    : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
                }`}
              >
                <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                  {sc.code}
                </span>
                <p className="mt-0.5 text-xs font-semibold text-heading">{sc.title}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Scenario Detail */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3 text-xs">
          <h3 className="text-base font-semibold text-heading">
            {current.code} — {current.title}
          </h3>
          <p className="leading-relaxed text-body">
            <strong className="text-heading">Kondisi Area:</strong> {current.areaCondition}
          </p>
          <p className="leading-relaxed text-body">
            <strong className="text-heading">Deskripsi Kejadian:</strong> {current.eventDescription}
          </p>
          <div>
            <p className="font-semibold text-heading">Indikator yang Dapat Diamati:</p>
            <ul className="mt-1.5 space-y-1 text-body">
              {current.observableIndicators.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3 text-xs">
          <div>
            <p className="font-semibold text-heading">Data yang Perlu Dikumpulkan:</p>
            <ul className="mt-1.5 space-y-1 text-body">
              {current.dataToCollect.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-heading">Kemungkinan Penyebab (Perlu Verifikasi):</p>
            <ul className="mt-1.5 space-y-1 text-body">
              {current.possibleCauses.map((i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="rounded-lg bg-surface-muted/60 p-3 text-body">
            <strong className="text-heading">Pertanyaan Diskusi:</strong> {current.discussionPrompt}
          </p>
        </div>
      </section>

      <ScenarioDecisionCard
        question={current.question}
        savedOptionId={state.answeredQuestions[current.question.id]?.optionId}
        onSelect={handleDecision}
      />
    </div>
  );
}

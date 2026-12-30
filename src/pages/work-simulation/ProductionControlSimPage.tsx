import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lock,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ScenarioDecisionCard } from '../../components/work-simulation/ScenarioDecisionCard';
import { WorkSimSubnav } from '../../components/work-simulation/WorkSimSubnav';
import { PRODUCTION_SCENARIOS } from '../../data/workSimulation/productionControlData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { usePreferences } from '../../hooks/usePreferences';
import type { DecisionOption, ProductionScenario, ShiftKey } from '../../types/workSimulation';
import { useWorkSimulationState } from '../../utils/workSimulationStorage';

export function ProductionControlSimPage() {
  useDocumentTitle('Production Control Dashboard · PE Work Simulation');
  const { resolvedTheme } = usePreferences();
  const { state, markVisited, recordAnswer } = useWorkSimulationState();

  const [scenarioId, setScenarioId] = useState<ProductionScenario['id']>('below-target');
  const [shiftKey, setShiftKey] = useState<ShiftKey>('shift_a');
  const [extraOpen, setExtraOpen] = useState(false);

  useEffect(() => {
    markVisited('dashboard');
  }, [markVisited]);

  const scenario =
    PRODUCTION_SCENARIOS.find((s) => s.id === scenarioId) ?? PRODUCTION_SCENARIOS[0];
  const dataset = scenario.shifts[shiftKey];

  const achievement = dataset.target > 0 ? (dataset.actual / dataset.target) * 100 : 0;
  const variance = dataset.actual - dataset.target;
  const goodOutput = Math.max(0, dataset.actual - dataset.defect);
  const goodGap = goodOutput - dataset.target;
  const defectRate = dataset.actual > 0 ? (dataset.defect / dataset.actual) * 100 : 0;

  const canCalculateOee =
    dataset.plannedProductionTimeMin !== null &&
    dataset.plannedProductionTimeMin > dataset.downtimeMin &&
    dataset.idealCycleTimeSec !== null &&
    dataset.idealCycleTimeSec > 0 &&
    dataset.actual > 0;

  const operatingTimeMin =
    dataset.plannedProductionTimeMin !== null
      ? Math.max(0, dataset.plannedProductionTimeMin - dataset.downtimeMin)
      : null;

  const availability =
    canCalculateOee && dataset.plannedProductionTimeMin && operatingTimeMin !== null
      ? (operatingTimeMin / dataset.plannedProductionTimeMin) * 100
      : null;
  const performance =
    canCalculateOee && dataset.idealCycleTimeSec && operatingTimeMin
      ? ((dataset.idealCycleTimeSec * dataset.actual) / (operatingTimeMin * 60)) * 100
      : null;
  const quality = dataset.actual > 0 ? (goodOutput / dataset.actual) * 100 : null;
  const oee =
    availability !== null && performance !== null && quality !== null
      ? (availability / 100) * (performance / 100) * (quality / 100) * 100
      : null;

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  const summaryBarData = [
    { name: 'Target', value: dataset.target, color: '#2563EB' },
    { name: 'Actual', value: dataset.actual, color: '#06B6D4' },
    { name: 'Good Output', value: goodOutput, color: '#16A34A' },
  ];

  const handleScenarioSwitch = (nextId: ProductionScenario['id']) => {
    setScenarioId(nextId);
    setExtraOpen(false);
  };

  const handleDecision = (opt: DecisionOption) => {
    recordAnswer(scenario.question.id, opt.id, opt.isBest, opt.rubric, 'dashboard');
  };

  return (
    <div className="space-y-6">
      <WorkSimSubnav />

      {/* Controls */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                Modul A · Production Control Dashboard
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-muted">
                <Calendar className="h-3 w-3" />
                {dataset.dateLabel}
              </span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-heading">
              {scenario.code} — {scenario.title}
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-body">
              {scenario.initialCondition}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'shift_a' as const, label: 'Shift A' },
                { key: 'shift_b' as const, label: 'Shift B' },
                { key: 'all_day' as const, label: 'Total Hari' },
              ] as const
            ).map((sh) => (
              <button
                key={sh.key}
                type="button"
                onClick={() => setShiftKey(sh.key)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  shiftKey === sh.key
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
                }`}
              >
                {sh.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scenario selector */}
        <div className="mt-4 grid gap-2.5 border-t border-border-subtle pt-4 md:grid-cols-3">
          {PRODUCTION_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleScenarioSwitch(sc.id)}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                    : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                    {sc.code}
                  </span>
                  <span className="rounded-full border border-border-subtle bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                    {sc.badge}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-heading">{sc.title}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Primary KPI Grid */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Production Target', val: `${dataset.target} unit`, sub: dataset.label },
          { label: 'Actual Production', val: `${dataset.actual} unit`, sub: `Output per shift` },
          {
            label: 'Achievement Rate',
            val: `${achievement.toFixed(1).replace('.', ',')}%`,
            sub: `Target ≥ 95% (ilustrasi)`,
            warn: achievement < 90,
          },
          {
            label: 'Production Variance',
            val: `${variance > 0 ? '+' : ''}${variance} unit`,
            sub: `Good gap: ${goodGap} unit`,
            warn: variance < 0,
          },
          { label: 'Good Output', val: `${goodOutput} unit`, sub: 'Actual − Defect' },
          {
            label: 'Defect & Defect Rate',
            val: `${dataset.defect} unit`,
            sub: `${defectRate.toFixed(2).replace('.', ',')}% dari Actual`,
            warn: defectRate >= 4,
          },
          {
            label: 'Downtime',
            val: `${dataset.downtimeMin} mnt`,
            sub: 'Unplanned stop',
            warn: dataset.downtimeMin >= 60,
          },
          {
            label: 'Cycle Time (Aktual)',
            val: dataset.cycleTimeSec !== null ? `${dataset.cycleTimeSec.toFixed(1).replace('.', ',')} dtk` : 'Belum tersedia',
            sub: dataset.cycleTimeSec !== null ? 'Rata-rata per unit' : 'Perlu data waktu operasi',
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`rounded-xl border p-4 ${
              card.warn
                ? 'border-amber-300 bg-amber-50/60 dark:border-amber-900/70 dark:bg-amber-950/25'
                : 'border-border-subtle bg-surface'
            }`}
          >
            <p className="text-[11px] font-medium text-muted">{card.label}</p>
            <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums sm:text-xl">
              {card.val}
            </p>
            <p className="mt-0.5 text-[11px] text-muted">{card.sub}</p>
          </div>
        ))}
      </section>

      {/* OEE Gated Strip */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-heading">
            Ringkasan Availability, Performance, Quality &amp; OEE
          </h3>
          {!canCalculateOee && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300">
              <Lock className="h-3 w-3" />
              OEE Belum Dapat Dihitung
            </span>
          )}
        </div>

        {canCalculateOee &&
        availability !== null &&
        performance !== null &&
        quality !== null &&
        oee !== null ? (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'Availability', value: availability },
              { label: 'Performance', value: performance },
              { label: 'Quality', value: quality },
              { label: 'OEE (A × P × Q)', value: oee },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border-subtle bg-surface-muted/45 p-3"
              >
                <p className="text-[11px] text-muted">{item.label}</p>
                <p className="mt-1 font-mono text-xl font-bold text-heading tabular-nums">
                  {item.value.toFixed(1).replace('.', ',')}%
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-2 text-xs leading-relaxed text-body">
            OEE sengaja <strong>tidak ditampilkan</strong> pada dataset ini karena{' '}
            <strong>Planned Production Time</strong> dan{' '}
            <strong>Ideal Cycle Time</strong> belum tersedia. Sebagai PE Intern, minta
            kedua data tersebut terlebih dahulu sebelum menyimpulkan nilai OEE. (Coba
            pindah ke <strong>Shift B</strong>, <strong>Scenario B</strong>, atau{' '}
            <strong>Scenario C</strong> untuk melihat contoh data OEE lengkap.)
          </p>
        )}
      </section>

      {/* Recharts Visualizations */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Perbandingan Target vs Actual vs Good Output
          </h3>
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summaryBarData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} />
                <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" name="Unit" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {summaryBarData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Output per Jam (Target vs Actual)
          </h3>
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataset.hourly} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="hour" tick={{ fill: axisColor, fontSize: 11 }} />
                <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="target" name="Target" fill="#94A3B8" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="actual" name="Actual" fill="#2563EB" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Ringkasan Downtime (Menit)
          </h3>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dataset.downtimeBreakdown}
                margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 10 }} />
                <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" name="Menit" fill="#F59E0B" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Distribusi Defect (Unit)
          </h3>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dataset.defectBreakdown}
                margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 10 }} />
                <YAxis tick={{ fill: axisColor, fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" name="Unit Defect" fill="#DC2626" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Abnormal Indicators & Extra Data Request */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-4.5 w-4.5" />
            <h3 className="text-sm font-semibold text-heading">
              Indikator Abnormal Terdeteksi
            </h3>
          </div>
          <p className="mt-1.5 text-xs text-body">{scenario.problemSummary}</p>
          <ul className="mt-3 space-y-1.5">
            {scenario.abnormalIndicators.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-body">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <button
            type="button"
            onClick={() => setExtraOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-2 text-left"
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4.5 w-4.5 text-[#06B6D4]" />
              <h3 className="text-sm font-semibold text-heading">
                Minta Data Tambahan ({scenario.extraDataAvailable.length} item)
              </h3>
            </div>
            {extraOpen ? (
              <ChevronUp className="h-4 w-4 text-muted" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted" />
            )}
          </button>

          {!extraOpen ? (
            <p className="mt-2 text-xs text-muted">
              Klik untuk membuka informasi pendukung hipotetis sebelum mengambil
              kesimpulan sementara.
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {scenario.extraDataAvailable.map((extra) => (
                <div
                  key={extra.label}
                  className="rounded-lg border border-border-subtle bg-surface-muted/45 p-3 text-xs"
                >
                  <p className="font-semibold text-heading">{extra.label}</p>
                  <p className="mt-1 leading-relaxed text-body">{extra.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Analysis Decision Exercise */}
      <ScenarioDecisionCard
        question={scenario.question}
        savedOptionId={state.answeredQuestions[scenario.question.id]?.optionId}
        onSelect={handleDecision}
      />
    </div>
  );
}

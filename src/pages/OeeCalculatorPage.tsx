import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import { calculateProductionMetrics } from '../utils/calculations';

interface OeeInputs {
  plannedMinutes: number;
  downtimeMinutes: number;
  idealCycleSeconds: number;
  totalCount: number;
  goodCount: number;
  rejectCount: number;
}

const PRESETS: { id: string; label: string; values: OeeInputs }[] = [
  {
    id: 'balanced',
    label: 'Contoh Seimbang',
    values: {
      plannedMinutes: 450,
      downtimeMinutes: 65,
      idealCycleSeconds: 50,
      totalCount: 420,
      goodCount: 402,
      rejectCount: 18,
    },
  },
  {
    id: 'low-avail',
    label: 'Availability Rendah',
    values: {
      plannedMinutes: 480,
      downtimeMinutes: 135,
      idealCycleSeconds: 48,
      totalCount: 400,
      goodCount: 388,
      rejectCount: 12,
    },
  },
  {
    id: 'low-perf',
    label: 'Performance Rendah',
    values: {
      plannedMinutes: 450,
      downtimeMinutes: 30,
      idealCycleSeconds: 42,
      totalCount: 450,
      goodCount: 436,
      rejectCount: 14,
    },
  },
  {
    id: 'low-qual',
    label: 'Quality Rendah',
    values: {
      plannedMinutes: 450,
      downtimeMinutes: 35,
      idealCycleSeconds: 52,
      totalCount: 450,
      goodCount: 378,
      rejectCount: 72,
    },
  },
];

function fmtPct(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function OeeCalculatorPage() {
  useDocumentTitle('Kalkulator OEE · Lab Interaktif');
  const { resolvedTheme } = usePreferences();
  const [inputs, setInputs] = useState<OeeInputs>(PRESETS[0].values);

  const updateField = (field: keyof OeeInputs, raw: string) => {
    const parsed = raw === '' ? 0 : Number(raw);
    if (!Number.isFinite(parsed)) return;
    setInputs((prev) => {
      if (field === 'totalCount') {
        const nextReject = Math.min(Math.max(0, parsed), Math.max(0, prev.rejectCount));
        return {
          ...prev,
          totalCount: parsed,
          rejectCount: nextReject,
          goodCount: Math.max(0, parsed - nextReject),
        };
      }
      if (field === 'rejectCount' && parsed >= 0 && parsed <= prev.totalCount) {
        return {
          ...prev,
          rejectCount: parsed,
          goodCount: prev.totalCount - parsed,
        };
      }
      if (field === 'goodCount' && parsed >= 0 && parsed <= prev.totalCount) {
        return {
          ...prev,
          goodCount: parsed,
          rejectCount: prev.totalCount - parsed,
        };
      }
      return { ...prev, [field]: parsed };
    });
  };

  const result = useMemo(() => {
    const errors: string[] = [];
    const {
      plannedMinutes,
      downtimeMinutes,
      idealCycleSeconds,
      totalCount,
      goodCount,
      rejectCount,
    } = inputs;

    if (
      plannedMinutes < 0 ||
      downtimeMinutes < 0 ||
      idealCycleSeconds < 0 ||
      totalCount < 0 ||
      goodCount < 0 ||
      rejectCount < 0
    ) {
      errors.push('Semua nilai input tidak boleh negatif.');
    }
    if (plannedMinutes <= 0) {
      errors.push('Planned Production Time harus lebih besar dari 0 menit.');
    }
    if (idealCycleSeconds <= 0) {
      errors.push('Ideal Cycle Time harus lebih besar dari 0 detik/unit.');
    }
    if (totalCount <= 0) {
      errors.push('Total Production Count harus lebih besar dari 0 unit.');
    }
    const operatingMinutes = plannedMinutes - downtimeMinutes;
    if (operatingMinutes <= 0) {
      errors.push(
        'Operating Time (Planned Time − Downtime) harus lebih besar dari 0 menit.',
      );
    }
    if (goodCount > totalCount) {
      errors.push('Good Count tidak boleh melebihi Total Production Count.');
    }
    if (Math.abs(goodCount + rejectCount - totalCount) > 0.0001) {
      errors.push(
        `Jumlah Good Count (${goodCount}) + Reject Count (${rejectCount}) harus sama dengan Total Count (${totalCount}).`,
      );
    }

    if (errors.length > 0) {
      return { valid: false as const, errors };
    }

    const shared = calculateProductionMetrics({
      target: totalCount,
      actual: totalCount,
      defect: rejectCount,
      downtimeMin: downtimeMinutes,
      goodOutput: goodCount,
      plannedProductionTimeMin: plannedMinutes,
      idealCycleTimeSec: idealCycleSeconds,
    });

    if (!shared.canCalculateOee || shared.operatingTimeMin === null) {
      return { valid: false as const, errors: shared.errors.length > 0 ? shared.errors : errors };
    }

    const aPct = shared.availability ?? 0;
    const pPct = shared.performance ?? 0;
    const qPct = shared.quality ?? 0;
    const oeePct = shared.oee ?? 0;
    const warnings = shared.warnings;

    // Identify lowest factor for actionable PE insight
    const factors = [
      { key: 'Availability', pct: aPct },
      { key: 'Performance', pct: pPct },
      { key: 'Quality', pct: qPct },
    ].sort((x, y) => x.pct - y.pct);

    return {
      valid: true as const,
      operatingMinutes,
      actualCycleSeconds: (operatingMinutes * 60) / totalCount,
      availabilityPct: aPct,
      performancePct: pPct,
      qualityPct: qPct,
      oeePct,
      warnings,
      lowestFactor: factors[0],
      chartData: [
        { name: 'Availability', value: Number(Math.min(120, aPct).toFixed(1)), fill: '#0F766E' },
        { name: 'Performance', value: Number(Math.min(120, pPct).toFixed(1)), fill: '#06B6D4' },
        { name: 'Quality', value: Number(Math.min(120, qPct).toFixed(1)), fill: '#16A34A' },
        { name: 'OEE Total', value: Number(Math.min(120, oeePct).toFixed(1)), fill: oeePct >= 85 ? '#16A34A' : oeePct >= 65 ? '#F59E0B' : '#DC2626' },
      ],
    };
  }, [inputs]);

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/practice"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-heading"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Practice Lab</span>
          </Link>
          <Link
            to="/learn/production-engineering-fundamentals/l3-08"
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand/30 bg-brand-soft px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand-solid hover:text-white"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Baca Lesson 3.8 (OEE)</span>
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <Calculator className="h-3 w-3" />
            LAB-04 · Skor Kesehatan Mesin
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          Kalkulator OEE Interaktif
        </h2>
        <p className="reading-prose mt-2 text-sm text-body">
          Ubah angka jam kerja, waktu berhenti (<strong>Availability</strong>), kecepatan
          produksi (<strong>Performance</strong>), dan jumlah cacat (<strong>Quality</strong>)
          untuk melihat langsung skor <strong>OEE</strong> dan bagian mana yang paling bocor.
        </p>

        {/* Preset buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted">Skenario cepat:</span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setInputs(p.values)}
              className="rounded-md border border-border-subtle bg-surface-muted px-2.5 py-1 text-xs font-medium text-heading transition-colors hover:border-brand hover:text-brand"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setInputs(PRESETS[0].values)}
            className="inline-flex items-center gap-1 rounded-md border border-border-subtle px-2.5 py-1 text-xs text-muted hover:bg-surface-hover hover:text-heading"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start">
        {/* Inputs panel */}
        <section className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">Input Data Shift</h3>

          <div className="space-y-3.5 text-sm">
            {[
              {
                key: 'plannedMinutes' as const,
                label: 'Planned Production Time',
                unit: 'menit',
                hint: 'Total waktu kerja terjadwal (setelah dikurangi istirahat resmi).',
              },
              {
                key: 'downtimeMinutes' as const,
                label: 'Downtime (Henti Mesin)',
                unit: 'menit',
                hint: 'Total waktu berhenti akibat kerusakan, changeover, atau henti singkat.',
              },
              {
                key: 'idealCycleSeconds' as const,
                label: 'Ideal Cycle Time',
                unit: 'detik/unit',
                hint: 'Waktu siklus teoritis tercepat untuk 1 unit.',
              },
              {
                key: 'totalCount' as const,
                label: 'Total Production Count',
                unit: 'unit',
                hint: 'Seluruh unit yang selesai diproses (bagus + cacat).',
              },
              {
                key: 'goodCount' as const,
                label: 'Good Count',
                unit: 'unit',
                hint: 'Unit yang langsung memenuhi standar kualitas.',
              },
              {
                key: 'rejectCount' as const,
                label: 'Reject Count',
                unit: 'unit',
                hint: 'Unit cacat / rework (Good + Reject harus = Total).',
              },
            ].map((field) => (
              <div key={field.key}>
                <label
                  htmlFor={`oee-${field.key}`}
                  className="flex items-center justify-between text-xs font-medium text-heading"
                >
                  <span>{field.label}</span>
                  <span className="font-mono text-[11px] text-muted">{field.unit}</span>
                </label>
                <input
                  id={`oee-${field.key}`}
                  type="number"
                  min={0}
                  step="any"
                  value={inputs[field.key]}
                  onChange={(e) => updateField(field.key, e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-border-subtle bg-surface-muted/50 px-3 font-mono text-sm text-heading focus:border-brand focus:bg-surface focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
                <p className="mt-0.5 text-[11px] text-muted">{field.hint}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Results & Visualization */}
        <section className="space-y-5">
          {!result.valid ? (
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-5 dark:border-red-900/70 dark:bg-red-950/40">
              <div className="flex items-center gap-2 text-sm font-semibold text-red-800 dark:text-red-300">
                <AlertCircle className="h-4.5 w-4.5" />
                <span>Input Belum Valid</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs leading-relaxed text-red-800 dark:text-red-200">
                {result.errors.map((err) => (
                  <li key={err}>• {err}</li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              {result.warnings.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{result.warnings[0]}</span>
                  </div>
                </div>
              )}

              {/* KPI Readouts */}
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Operating Time</p>
                  <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">
                    {result.operatingMinutes.toFixed(0)} mnt
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Availability</p>
                  <p className="mt-1 font-mono text-lg font-bold text-brand tabular-nums">
                    {fmtPct(result.availabilityPct)}
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Performance</p>
                  <p className="mt-1 font-mono text-lg font-bold text-cyan-accent tabular-nums">
                    {fmtPct(result.performancePct)}
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Quality</p>
                  <p className="mt-1 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {fmtPct(result.qualityPct)}
                  </p>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/60 dark:bg-blue-950/30 sm:col-span-2 xl:col-span-1">
                  <p className="text-[11px] font-medium text-brand">
                    OEE Total
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold text-heading tabular-nums">
                    {fmtPct(result.oeePct)}
                  </p>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="rounded-xl border border-border-subtle bg-surface p-5">
                <h3 className="text-sm font-semibold text-heading">
                  Perbandingan Komponen OEE (%)
                </h3>
                <p className="text-xs text-muted">
                  Garis putus-putus menandai acuan 85% (ilustrasi kelas dunia industri
                  umum — bukan target resmi PMI).
                </p>
                <div className="mt-4 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={result.chartData}
                      margin={{ top: 10, right: 12, left: -16, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                      <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} axisLine={{ stroke: gridColor }} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        formatter={(val: number) => [`${val.toFixed(1)}%`, 'Nilai']}
                        contentStyle={{
                          backgroundColor: resolvedTheme === 'dark' ? '#0f172a' : '#ffffff',
                          borderColor: resolvedTheme === 'dark' ? '#334155' : '#e2e8f0',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <ReferenceLine y={85} stroke="#16A34A" strokeDasharray="4 3" />
                      <Bar dataKey="value" isAnimationActive={false} radius={[6, 6, 0, 0]} maxBarSize={64}>
                        {result.chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Diagnostic Indicators */}
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  {
                    title: 'Availability',
                    pct: result.availabilityPct,
                    threshold: 85,
                    isAlert: result.availabilityPct < 85,
                    msg:
                      result.availabilityPct < 85
                        ? 'Downtime cukup besar — periksa pola kerusakan, changeover, atau henti singkat.'
                        : 'Waktu jalan efektif terhadap jadwal produksi sudah kuat.',
                    detail: `Operating ${result.operatingMinutes.toFixed(0)} dari ${inputs.plannedMinutes} mnt`,
                  },
                  {
                    title: 'Performance',
                    pct: result.performancePct,
                    threshold: 90,
                    isAlert: result.performancePct < 90 || result.performancePct > 100,
                    msg:
                      result.performancePct > 100
                        ? 'Performance > 100% — periksa kembali standar Ideal Cycle Time atau total output yang dicatat.'
                        : result.performancePct < 90
                          ? 'Kecepatan aktual lebih lambat dari Ideal Cycle Time — cek minor stop atau bottleneck.'
                          : 'Irama kerja mendekati kecepatan teoritis mesin.',
                    detail: `CT Aktual: ${result.actualCycleSeconds.toFixed(1)} dtk vs Ideal: ${inputs.idealCycleSeconds} dtk`,
                  },
                  {
                    title: 'Quality',
                    pct: result.qualityPct,
                    threshold: 95,
                    isAlert: result.qualityPct < 95,
                    msg:
                      result.qualityPct < 95
                        ? 'Tingkat cacat tinggi — tinjau Pareto defect dan titik inspeksi hulu.'
                        : 'Mayoritas unit lolos pemeriksaan kualitas pertama kali.',
                    detail: `Good ${inputs.goodCount} / Total ${inputs.totalCount} unit`,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`rounded-xl border p-4 text-xs leading-relaxed ${
                      item.isAlert
                        ? 'border-amber-200 bg-amber-50/50 dark:border-amber-900/60 dark:bg-amber-950/25'
                        : 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-semibold text-heading">
                      <span className="flex items-center gap-1.5">
                        <span>{item.title}</span>
                        <span className="rounded bg-surface/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted border border-border-subtle">
                          Acuan ≥ {item.threshold}%
                        </span>
                      </span>
                      {item.isAlert ? (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      )}
                    </div>
                    <p className="mt-1.5 text-body">{item.msg}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-muted tabular-nums">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Formula breakdown */}
              <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4 text-xs leading-relaxed text-body">
                <p className="font-mono font-semibold text-heading">
                  Rumus &amp; Hasil Verifikasi:
                </p>
                <p className="mt-1 font-mono tabular-nums">
                  Operating = {inputs.plannedMinutes} − {inputs.downtimeMinutes} = {result.operatingMinutes} mnt ·
                  A = {result.operatingMinutes}/{inputs.plannedMinutes} = {fmtPct(result.availabilityPct)} ·
                  P = (({inputs.idealCycleSeconds}/60) × {inputs.totalCount}) / {result.operatingMinutes} = {fmtPct(result.performancePct)} ·
                  Q = {inputs.goodCount}/{inputs.totalCount} = {fmtPct(result.qualityPct)} ·
                  OEE = A × P × Q = <strong>{fmtPct(result.oeePct)}</strong>
                </p>
                <p className="mt-2">
                  <strong>Fokus Observasi Utama PE:</strong> Komponen terendah saat ini adalah{' '}
                  <strong>{result.lowestFactor.key}</strong> ({fmtPct(result.lowestFactor.pct)}).
                </p>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

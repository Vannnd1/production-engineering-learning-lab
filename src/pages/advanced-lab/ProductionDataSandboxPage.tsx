import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Lock,
  Upload,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  SAMPLE_CSV_CONTENT,
  SANDBOX_PRESETS,
} from '../../data/advancedLab/sandboxPresets';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { usePreferences } from '../../hooks/usePreferences';
import type { SandboxInput } from '../../types/advancedLab';
import { useAdvancedLabState } from '../../utils/advancedLabStorage';
import {
  calculateProductionMetrics,
  validateProductionCsv,
  type ParsedCsvRow,
} from '../../utils/calculations';
import {
  readWorkSimState,
  writeWorkSimState,
} from '../../utils/workSimulationStorage';

function parseOptionalNumber(raw: string): number | null {
  if (raw.trim() === '') return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : Number.NaN;
}

export function ProductionDataSandboxPage() {
  useDocumentTitle('LAB-05 · Custom Production Data Sandbox');
  const { resolvedTheme } = usePreferences();
  const { markLabVisited, markLabCompleted } = useAdvancedLabState();

  const [tab, setTab] = useState<'manual' | 'csv'>('manual');
  const [presetId, setPresetId] = useState<string>('below-target');
  const [input, setInput] = useState<SandboxInput>(SANDBOX_PRESETS[1].data);

  // CSV states
  const [csvPreviewRows, setCsvPreviewRows] = useState<ParsedCsvRow[]>([]);
  const [csvErrors, setCsvErrors] = useState<string[]>([]);
  const [csvApplied, setCsvApplied] = useState(false);

  // Export & TPL-D handoff states
  const [copied, setCopied] = useState(false);
  const [tplConfirmOpen, setTplConfirmOpen] = useState(false);
  const [tplSavedNotice, setTplSavedNotice] = useState(false);

  useEffect(() => {
    markLabVisited('lab05');
  }, [markLabVisited]);

  const applyPreset = (id: string) => {
    const found = SANDBOX_PRESETS.find((p) => p.id === id);
    if (!found) return;
    setPresetId(id);
    setInput(found.data);
    setCsvApplied(false);
  };

  const handleFieldChange = (field: keyof SandboxInput, raw: string) => {
    setPresetId('custom');
    if (field === 'label' || field === 'shift') {
      setInput((prev) => ({ ...prev, [field]: raw }));
      return;
    }
    const parsed = parseOptionalNumber(raw);
    if (
      field === 'goodOutput' ||
      field === 'plannedProductionTimeMin' ||
      field === 'idealCycleTimeSec' ||
      field === 'totalProductionTimeMin'
    ) {
      setInput((prev) => ({
        ...prev,
        [field]: parsed === null || Number.isNaN(parsed) ? null : parsed,
      }));
    } else {
      setInput((prev) => ({
        ...prev,
        [field]: parsed === null || Number.isNaN(parsed) ? 0 : parsed,
      }));
    }
  };

  const handleDownloadSampleCsv = () => {
    const blob = new Blob([SAMPLE_CSV_CONTENT], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-production-data.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCsvUpload = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    setCsvApplied(false);
    const reader = new FileReader();
    reader.onload = () => {
      const { rows, errors } = validateProductionCsv(String(reader.result ?? ''));
      setCsvErrors(errors);
      setCsvPreviewRows(rows);
    };
    reader.readAsText(file);
  };

  const applyCsvRows = () => {
    if (csvPreviewRows.length === 0 || csvErrors.length > 0) return;
    const sum = <K extends keyof ParsedCsvRow>(key: K) =>
      csvPreviewRows.reduce((acc, r) => acc + Number(r[key]), 0);

    setInput({
      label: `CSV Import (${csvPreviewRows.length} shift)`,
      shift: csvPreviewRows.map((r) => r.shift).join(' + '),
      target: sum('target'),
      actual: sum('actual'),
      goodOutput: sum('goodOutput'),
      defect: sum('defect'),
      downtimeMin: sum('downtimeMin'),
      plannedProductionTimeMin: sum('plannedTimeMin'),
      idealCycleTimeSec:
        csvPreviewRows.reduce((acc, r) => acc + r.idealCycleTimeSec, 0) /
        csvPreviewRows.length,
      totalProductionTimeMin: sum('plannedTimeMin'),
      trend: csvPreviewRows.map((r) => ({
        period: r.shift,
        target: r.target,
        actual: r.actual,
      })),
    });
    setCsvApplied(true);
    markLabCompleted('lab05');
  };

  // Calculations & Strict Validations (Single Source of Truth)
  const calc = useMemo(() => {
    const res = calculateProductionMetrics({
      target: input.target,
      actual: input.actual,
      goodOutput: input.goodOutput,
      defect: input.defect,
      downtimeMin: input.downtimeMin,
      plannedProductionTimeMin: input.plannedProductionTimeMin,
      idealCycleTimeSec: input.idealCycleTimeSec,
    });
    return {
      warnings: res.warnings,
      errors: res.errors,
      effectiveGood: res.effectiveGood,
      achievement: res.achievementRate,
      variance: res.variance,
      defectRate: res.defectRate,
      operatingTimeMin: res.operatingTimeMin,
      availability: res.availability,
      performance: res.performance,
      quality: res.quality,
      oee: res.oee,
      canCalcOee: res.canCalculateOee,
    };
  }, [input]);

  const fmt = (n: number | null, suffix = '%') =>
    n === null ? '—' : `${n.toFixed(1).replace('.', ',')}${suffix}`;

  const summaryText = useMemo(
    () =>
      [
        `=== RINGKASAN ANALISIS LAB-05 (${input.label}) ===`,
        `Target: ${input.target} unit | Actual: ${input.actual} unit | Good: ${calc.effectiveGood} unit | Defect: ${input.defect} unit`,
        `Achievement: ${fmt(calc.achievement)} | Variance: ${calc.variance} unit | Defect Rate: ${fmt(calc.defectRate)}`,
        `Downtime: ${input.downtimeMin} mnt | Operating Time: ${calc.operatingTimeMin ?? 'N/A'} mnt`,
        calc.canCalcOee
          ? `OEE: ${fmt(calc.oee)} (A: ${fmt(calc.availability)}, P: ${fmt(calc.performance)}, Q: ${fmt(calc.quality)})`
          : `OEE: Belum dapat dihitung (butuh Planned Production Time & Ideal Cycle Time valid)`,
        `Catatan: Data sintetis/simulasi. Achievement tidak sama dengan OEE.`,
      ].join('\n'),
    [input, calc],
  );

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = summaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    markLabCompleted('lab05');
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handleExportResultCsv = () => {
    const csv = [
      'metric,value',
      `label,"${input.label}"`,
      `target,${input.target}`,
      `actual,${input.actual}`,
      `good_output,${calc.effectiveGood}`,
      `defect,${input.defect}`,
      `downtime_min,${input.downtimeMin}`,
      `achievement_pct,${calc.achievement?.toFixed(2) ?? ''}`,
      `variance_unit,${calc.variance}`,
      `defect_rate_pct,${calc.defectRate?.toFixed(2) ?? ''}`,
      `availability_pct,${calc.availability?.toFixed(2) ?? ''}`,
      `performance_pct,${calc.performance?.toFixed(2) ?? ''}`,
      `quality_pct,${calc.quality?.toFixed(2) ?? ''}`,
      `oee_pct,${calc.oee?.toFixed(2) ?? ''}`,
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'production-sandbox-analysis.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    markLabCompleted('lab05');
  };

  const writeTplD = () => {
    const ws = readWorkSimState();
    const draft = {
      target: `${input.target} unit`,
      actual: `${input.actual} unit (Good: ${calc.effectiveGood} unit)`,
      achievement: fmt(calc.achievement),
      variance: `${calc.variance} unit`,
      defect: `${input.defect} unit (${fmt(calc.defectRate)})`,
      downtime: `${input.downtimeMin} menit`,
      analysis: calc.canCalcOee
        ? `OEE tercatat ${fmt(calc.oee)} (A ${fmt(calc.availability)}, P ${fmt(calc.performance)}, Q ${fmt(calc.quality)}). Catatan: ${calc.warnings.join(' ') || 'Data konsisten.'}`
        : `OEE belum dapat dihitung karena Planned Time / Ideal Cycle Time belum lengkap.`,
      recommendation:
        'Verifikasi rincian penyebab downtime & defect bersama leader/QC sebelum menyusun rencana tindakan permanen.',
    };
    writeWorkSimState({
      ...ws,
      updatedAt: new Date().toISOString(),
      reportDrafts: {
        ...ws.reportDrafts,
        'performance-summary': draft,
      },
    });
    setTplConfirmOpen(false);
    setTplSavedNotice(true);
    markLabCompleted('lab05');
    window.setTimeout(() => setTplSavedNotice(false), 3200);
  };

  const handleRequestTplD = () => {
    const ws = readWorkSimState();
    const existing = ws.reportDrafts['performance-summary'];
    const hasContent = existing && Object.values(existing).some((v) => v.trim().length > 0);
    if (hasContent) {
      setTplConfirmOpen(true);
    } else {
      writeTplD();
    }
  };

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  const compareData = [
    { name: 'Target', value: input.target, color: '#2563EB' },
    { name: 'Actual', value: input.actual, color: '#06B6D4' },
    { name: 'Good', value: calc.effectiveGood, color: '#16A34A' },
    { name: 'Defect', value: input.defect, color: '#DC2626' },
  ];

  const oeeData = calc.canCalcOee
    ? [
        { name: 'Availability', value: Number((calc.availability ?? 0).toFixed(1)), color: '#2563EB' },
        { name: 'Performance', value: Number((calc.performance ?? 0).toFixed(1)), color: '#06B6D4' },
        { name: 'Quality', value: Number((calc.quality ?? 0).toFixed(1)), color: '#16A34A' },
        { name: 'OEE', value: Number((calc.oee ?? 0).toFixed(1)), color: '#0F172A' },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/lab"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Lab Interaktif
        </Link>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
          LAB-05 · Stage 8
        </span>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Custom Production Data Sandbox
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-body">
          Masukkan data produksi buatan sendiri atau unggah file CSV tervalidasi untuk
          menghitung Achievement, Variance, Defect Rate, Availability, Performance,
          Quality, dan OEE. Seluruh data diolah lokal di browser Anda.
        </p>

        {/* Presets */}
        <div className="mt-4 grid gap-2.5 md:grid-cols-3">
          {SANDBOX_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              className={`rounded-lg border p-3 text-left transition-colors ${
                presetId === preset.id
                  ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                  : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-heading">{preset.title}</span>
                <span className="font-mono text-[10px] text-[#2563EB] dark:text-blue-400">
                  {preset.badge}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-muted">{preset.description}</p>
            </button>
          ))}
        </div>

        {/* Mode Switch */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={() => setTab('manual')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
              tab === 'manual'
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            Manual Input
          </button>
          <button
            type="button"
            onClick={() => setTab('csv')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
              tab === 'csv'
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            CSV Import &amp; Validasi
          </button>
        </div>

        {tab === 'manual' ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { key: 'target' as const, label: 'Production Target (unit)', val: input.target },
              { key: 'actual' as const, label: 'Actual Production (unit)', val: input.actual },
              { key: 'goodOutput' as const, label: 'Good Output (opsional)', val: input.goodOutput ?? '' },
              { key: 'defect' as const, label: 'Defect (unit)', val: input.defect },
              { key: 'downtimeMin' as const, label: 'Downtime (menit)', val: input.downtimeMin },
              { key: 'plannedProductionTimeMin' as const, label: 'Planned Production Time (mnt)', val: input.plannedProductionTimeMin ?? '' },
              { key: 'idealCycleTimeSec' as const, label: 'Ideal Cycle Time (detik)', val: input.idealCycleTimeSec ?? '' },
              { key: 'totalProductionTimeMin' as const, label: 'Total Production Time (mnt)', val: input.totalProductionTimeMin ?? '' },
            ].map((f) => (
              <div key={f.key}>
                <label
                  htmlFor={`sb-${f.key}`}
                  className="block text-[11px] font-medium text-heading"
                >
                  {f.label}
                </label>
                <input
                  id={`sb-${f.key}`}
                  type="number"
                  value={f.val}
                  onChange={(e) => handleFieldChange(f.key, e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 font-mono text-xs text-heading"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]">
                <Upload className="h-3.5 w-3.5" />
                <span>Unggah File CSV</span>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleCsvUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={handleDownloadSampleCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh Contoh Format CSV</span>
              </button>
            </div>

            {csvErrors.length > 0 && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300">
                <p className="font-semibold">Validasi CSV gagal:</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {csvErrors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            {csvPreviewRows.length > 0 && (
              <div className="space-y-2">
                <div className="overflow-x-auto rounded-lg border border-border-subtle">
                  <table className="w-full min-w-[640px] text-left text-xs">
                    <thead className="bg-surface-muted/60 text-muted">
                      <tr>
                        <th className="px-3 py-2">Shift</th>
                        <th className="px-3 py-2">Target</th>
                        <th className="px-3 py-2">Actual</th>
                        <th className="px-3 py-2">Good</th>
                        <th className="px-3 py-2">Defect</th>
                        <th className="px-3 py-2">Downtime</th>
                        <th className="px-3 py-2">Planned Time</th>
                        <th className="px-3 py-2">Ideal CT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle font-mono">
                      {csvPreviewRows.map((r) => (
                        <tr key={r.shift}>
                          <td className="px-3 py-2 font-sans font-medium text-heading">{r.shift}</td>
                          <td className="px-3 py-2">{r.target}</td>
                          <td className="px-3 py-2">{r.actual}</td>
                          <td className="px-3 py-2">{r.goodOutput}</td>
                          <td className="px-3 py-2">{r.defect}</td>
                          <td className="px-3 py-2">{r.downtimeMin}</td>
                          <td className="px-3 py-2">{r.plannedTimeMin}</td>
                          <td className="px-3 py-2">{r.idealCycleTimeSec}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button
                  type="button"
                  disabled={csvErrors.length > 0}
                  onClick={applyCsvRows}
                  className="rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  {csvApplied ? 'Data CSV Diterapkan' : 'Proses Data CSV Valid'}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Errors / Warnings */}
      {(calc.errors.length > 0 || calc.warnings.length > 0) && (
        <section className="space-y-2">
          {calc.errors.map((e) => (
            <div
              key={e}
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{e}</span>
            </div>
          ))}
          {calc.warnings.map((w) => (
            <div
              key={w}
              className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-300"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{w}</span>
            </div>
          ))}
        </section>
      )}

      {/* KPI Output */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: 'Achievement Rate', val: fmt(calc.achievement), note: '≠ OEE' },
          { label: 'Production Variance', val: `${calc.variance} unit`, note: 'Actual − Target' },
          { label: 'Good Output', val: `${calc.effectiveGood} unit`, note: `Defect: ${input.defect}` },
          { label: 'Defect Rate', val: fmt(calc.defectRate), note: 'Defect / Actual' },
          { label: 'OEE (A × P × Q)', val: calc.canCalcOee ? fmt(calc.oee) : 'Belum Lengkap', note: calc.canCalcOee ? `A ${fmt(calc.availability)}` : 'Perlu Planned & CT' },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-border-subtle bg-surface p-4">
            <p className="text-[11px] text-muted">{k.label}</p>
            <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">{k.val}</p>
            <p className="mt-0.5 text-[10px] text-muted">{k.note}</p>
          </div>
        ))}
      </section>

      {/* Charts */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">Target, Actual, Good &amp; Defect</h3>
          <div className="mt-4 h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compareData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} />
                <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" name="Unit" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                  {compareData.map((d) => (
                    <Cell key={d.name} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-heading">Breakdown Komponen OEE (%)</h3>
            {!calc.canCalcOee && (
              <span className="inline-flex items-center gap-1 text-[10px] text-amber-600 dark:text-amber-400">
                <Lock className="h-3 w-3" /> Data kurang
              </span>
            )}
          </div>
          {calc.canCalcOee ? (
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={oeeData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                  <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} />
                  <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="value" name="%" radius={[6, 6, 0, 0]} isAnimationActive={false}>
                    {oeeData.map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="mt-6 text-xs text-muted">
              Lengkapi Planned Production Time dan Ideal Cycle Time agar breakdown OEE dapat ditampilkan.
            </p>
          )}
        </div>

        {input.trend && input.trend.length > 0 && (
          <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5 lg:col-span-2">
            <h3 className="text-sm font-semibold text-heading">Tren Produksi (Target vs Actual)</h3>
            <div className="mt-4 h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={input.trend} margin={{ top: 8, right: 16, left: -12, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="period" tick={{ fill: axisColor, fontSize: 11 }} />
                  <YAxis tick={{ fill: axisColor, fontSize: 11 }} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line type="monotone" dataKey="target" name="Target" stroke="#94A3B8" strokeWidth={2} isAnimationActive={false} />
                  <Line type="monotone" dataKey="actual" name="Actual" stroke="#2563EB" strokeWidth={2.5} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </section>

      {/* Analysis & Export */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5 text-xs space-y-2">
          <h3 className="text-sm font-semibold text-heading">Panduan Analisis (Bukan Root Cause Otomatis)</h3>
          <p className="text-body">
            <strong>Status:</strong>{' '}
            {calc.achievement !== null && calc.achievement >= 95
              ? 'Pencapaian mendekati atau melampaui target rencana.'
              : 'Output di bawah target — perlu pengumpulan bukti tambahan.'}
          </p>
          <p className="text-body">
            <strong>Data tambahan yang disarankan:</strong> rincian kode downtime per menit,
            sebaran jenis defect per batch, dan verifikasi Ideal Cycle Time standar.
          </p>
          <p className="text-body">
            <strong>Pertanyaan analisis:</strong> Apakah kerugian lebih besar berasal dari
            Availability (downtime), Performance (perlambatan), atau Quality (defect)?
          </p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3">
          <h3 className="text-sm font-semibold text-heading">Ekspor &amp; Integrasi Pelaporan</h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Tersalin!' : 'Copy Summary'}</span>
            </button>
            <button
              type="button"
              onClick={handleExportResultCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Hasil CSV</span>
            </button>
            <button
              type="button"
              onClick={handleRequestTplD}
              className="rounded-lg bg-[#2563EB] px-3 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
            >
              Kirim ke Draft TPL-D Stage 7
            </button>
          </div>

          {tplConfirmOpen && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200">
              <p>Sudah ada draf TPL-D sebelumnya di PE Work Simulation. Timpa draf tersebut?</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={writeTplD}
                  className="rounded bg-amber-700 px-2.5 py-1 font-medium text-white"
                >
                  Ya, Timpa Draft
                </button>
                <button
                  type="button"
                  onClick={() => setTplConfirmOpen(false)}
                  className="rounded border border-amber-400 px-2.5 py-1"
                >
                  Batal
                </button>
              </div>
            </div>
          )}

          {tplSavedNotice && (
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Draft TPL-D disimpan!{' '}
              <Link to="/work-simulation/reporting" className="underline">
                Buka Reporting Stage 7 →
              </Link>
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

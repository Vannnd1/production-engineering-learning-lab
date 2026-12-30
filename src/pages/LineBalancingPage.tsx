import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Plus,
  RotateCcw,
  Sliders,
  Trash2,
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
import { calculateLineBalancing } from '../utils/calculations';

interface Station {
  id: string;
  name: string;
  timeSeconds: number;
}

const DEFAULT_STATIONS: Station[] = [
  { id: 'st-1', name: 'Pasang Kompresor', timeSeconds: 42 },
  { id: 'st-2', name: 'Rangkai Pipa', timeSeconds: 56 },
  { id: 'st-3', name: 'Wiring Listrik', timeSeconds: 38 },
  { id: 'st-4', name: 'Pasang Pintu', timeSeconds: 44 },
  { id: 'st-5', name: 'Aksesori & Cek', timeSeconds: 40 },
];

const BALANCED_STATIONS: Station[] = [
  { id: 'b-1', name: 'Pasang Kompresor', timeSeconds: 44 },
  { id: 'b-2', name: 'Rangkai Pipa', timeSeconds: 46 },
  { id: 'b-3', name: 'Wiring Listrik', timeSeconds: 44 },
  { id: 'b-4', name: 'Pasang Pintu', timeSeconds: 43 },
  { id: 'b-5', name: 'Aksesori & Cek', timeSeconds: 43 },
];

export function LineBalancingPage() {
  useDocumentTitle('Simulator Line Balancing · Lab Interaktif');
  const { resolvedTheme } = usePreferences();

  const [availableMinutes, setAvailableMinutes] = useState(450);
  const [customerDemand, setCustomerDemand] = useState(500);
  const [stations, setStations] = useState<Station[]>(DEFAULT_STATIONS);

  const addStation = () => {
    if (stations.length >= 10) return;
    const nextNum = stations.length + 1;
    setStations((prev) => [
      ...prev,
      { id: `st-${Date.now()}`, name: `Stasiun ${nextNum}`, timeSeconds: 40 },
    ]);
  };

  const removeStation = (id: string) => {
    if (stations.length <= 2) return;
    setStations((prev) => prev.filter((s) => s.id !== id));
  };

  const updateStation = (id: string, patch: Partial<Station>) => {
    setStations((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    );
  };

  const analysis = useMemo(() => {
    if (availableMinutes <= 0 || customerDemand <= 0) {
      return {
        valid: false as const,
        error: 'Available Production Time dan Customer Demand harus lebih besar dari 0.',
      };
    }
    if (stations.some((s) => s.timeSeconds <= 0)) {
      return {
        valid: false as const,
        error: 'Waktu proses setiap workstation harus lebih besar dari 0 detik.',
      };
    }

    const core = calculateLineBalancing({
      availableTimeMin: availableMinutes,
      customerDemand,
      stationCycleTimesSec: stations.map((s) => s.timeSeconds),
    });

    if (!core.valid) {
      return {
        valid: false as const,
        error: core.error ?? 'Input Line Balancing tidak valid.',
      };
    }

    const taktTime = core.taktTimeSec;
    const bottleneckTime = core.bottleneckSec;
    const bottleneckNames = stations
      .filter((s) => s.timeSeconds === bottleneckTime)
      .map((s) => s.name);
    const totalWorkContent = core.totalWorkContentSec;
    const idleTime = core.idleTimeSec;
    const lineEfficiency = core.lineEfficiencyPct;
    const estimatedOutput = core.estimatedOutputUnits;
    const meetsDemand = estimatedOutput >= customerDemand;

    return {
      valid: true as const,
      taktTime,
      bottleneckTime,
      bottleneckNames,
      totalWorkContent,
      idleTime,
      lineEfficiency,
      estimatedOutput,
      meetsDemand,
      chartData: stations.map((s, idx) => ({
        code: `S${idx + 1}`,
        name: s.name,
        time: s.timeSeconds,
        idle: Number((bottleneckTime - s.timeSeconds).toFixed(1)),
        isBottleneck: s.timeSeconds === bottleneckTime,
        overTakt: s.timeSeconds > taktTime,
      })),
    };
  }, [availableMinutes, customerDemand, stations]);

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/lab"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-heading"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Lab Interaktif</span>
          </Link>
          <Link
            to="/modules/production-engineering-fundamentals/m03-l08"
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#2563EB] hover:bg-[#2563EB] hover:text-white dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Baca Materi 03.08 (Line Balancing)</span>
          </Link>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <Sliders className="h-3 w-3" />
            LAB-03 · Aktif
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          Simulator Line Balancing (Contoh Lini Kulkas)
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body">
          Ubah waktu kerja tiap stasiun, tambah atau kurangi workstation, dan amati
          dampak langsung terhadap <strong>Takt Time</strong>,{' '}
          <strong>Bottleneck</strong>, <strong>Idle Time</strong>,{' '}
          <strong>Line Efficiency</strong>, serta estimasi output shift.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAvailableMinutes(450);
              setCustomerDemand(500);
              setStations(DEFAULT_STATIONS);
            }}
            className="rounded-md border border-border-subtle bg-surface-muted px-2.5 py-1 text-xs font-medium text-heading hover:border-[#2563EB]"
          >
            Contoh Tidak Seimbang (Bottleneck)
          </button>
          <button
            type="button"
            onClick={() => {
              setAvailableMinutes(450);
              setCustomerDemand(500);
              setStations(BALANCED_STATIONS);
            }}
            className="rounded-md border border-border-subtle bg-surface-muted px-2.5 py-1 text-xs font-medium text-heading hover:border-[#2563EB]"
          >
            Contoh Seimbang
          </button>
          <button
            type="button"
            onClick={() => {
              setAvailableMinutes(450);
              setCustomerDemand(500);
              setStations(DEFAULT_STATIONS);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-border-subtle px-2.5 py-1 text-xs text-muted hover:bg-surface-hover hover:text-heading"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start">
        {/* Controls & Workstation list */}
        <section className="min-w-0 space-y-4 rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
          <h3 className="text-sm font-semibold text-heading">Parameter Lini</h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="lb-time"
                className="text-xs font-medium text-heading"
              >
                Available Time (mnt)
              </label>
              <input
                id="lb-time"
                type="number"
                min={1}
                value={availableMinutes}
                onChange={(e) => setAvailableMinutes(Number(e.target.value) || 0)}
                className="mt-1 h-9 w-full rounded-lg border border-border-subtle bg-surface-muted/50 px-3 font-mono text-sm text-heading focus:border-[#2563EB] focus:bg-surface focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="lb-demand"
                className="text-xs font-medium text-heading"
              >
                Demand (unit/shift)
              </label>
              <input
                id="lb-demand"
                type="number"
                min={1}
                value={customerDemand}
                onChange={(e) => setCustomerDemand(Number(e.target.value) || 0)}
                className="mt-1 h-9 w-full rounded-lg border border-border-subtle bg-surface-muted/50 px-3 font-mono text-sm text-heading focus:border-[#2563EB] focus:bg-surface focus:outline-none"
              />
            </div>
          </div>

          <div className="border-t border-border-subtle pt-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold text-heading">
                Workstation ({stations.length}/10)
              </h4>
              <button
                type="button"
                onClick={addStation}
                disabled={stations.length >= 10}
                className="inline-flex items-center gap-1 rounded-md border border-border-subtle bg-surface px-2 py-1 text-[11px] font-medium text-[#2563EB] hover:bg-surface-hover disabled:opacity-45 dark:text-blue-400"
              >
                <Plus className="h-3 w-3" />
                <span>Tambah</span>
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {stations.map((s, idx) => (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center gap-2 rounded-lg border border-border-subtle bg-surface-muted/40 p-2 sm:flex-nowrap"
                >
                  <span className="w-6 shrink-0 font-mono text-[11px] font-semibold text-muted">
                    S{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={s.name}
                    aria-label={`Nama stasiun ${idx + 1}`}
                    onChange={(e) => updateStation(s.id, { name: e.target.value })}
                    className="h-8 min-w-[110px] flex-1 rounded border border-border-subtle bg-surface px-2 text-xs text-heading focus:border-[#2563EB] focus:outline-none"
                  />
                  <div className="flex shrink-0 items-center gap-1.5">
                    <input
                      type="number"
                      min={1}
                      value={s.timeSeconds}
                      aria-label={`Waktu proses stasiun ${idx + 1} dalam detik`}
                      onChange={(e) =>
                        updateStation(s.id, {
                          timeSeconds: Number(e.target.value) || 0,
                        })
                      }
                      className="h-8 w-14 rounded border border-border-subtle bg-surface px-2 text-right font-mono text-xs text-heading focus:border-[#2563EB] focus:outline-none"
                    />
                    <span className="text-[10px] text-muted">dtk</span>
                    <button
                      type="button"
                      onClick={() => removeStation(s.id)}
                      disabled={stations.length <= 2}
                      aria-label={`Hapus stasiun ${idx + 1}`}
                      className="rounded p-1 text-muted hover:text-red-600 disabled:opacity-35"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Results & Chart */}
        <section className="min-w-0 space-y-5">
          {!analysis.valid ? (
            <div className="rounded-xl border border-red-200 bg-red-50/70 p-5 text-sm text-red-800 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-200">
              <div className="flex items-center gap-2 font-semibold">
                <AlertCircle className="h-4.5 w-4.5" />
                <span>{analysis.error}</span>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Takt Time</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#06B6D4] tabular-nums">
                    {analysis.taktTime.toFixed(1)} dtk
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Bottleneck (Max CT)</p>
                  <p className="mt-1 font-mono text-lg font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                    {analysis.bottleneckTime} dtk
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Total Idle Time</p>
                  <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">
                    {analysis.idleTime} dtk
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-[11px] text-muted">Line Efficiency</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#2563EB] dark:text-blue-400 tabular-nums">
                    {analysis.lineEfficiency.toFixed(1)}%
                  </p>
                </div>
                <div
                  className={`rounded-xl border p-4 sm:col-span-2 xl:col-span-1 ${
                    analysis.meetsDemand
                      ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/30'
                      : 'border-red-200 bg-red-50/50 dark:border-red-900/60 dark:bg-red-950/30'
                  }`}
                >
                  <p className="text-[11px] font-medium text-muted">Est. Output Lini</p>
                  <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">
                    {analysis.estimatedOutput} unit
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface p-5">
                <h3 className="text-sm font-semibold text-heading">
                  Cycle Time per Workstation vs. Takt Time
                </h3>
                <p className="text-xs text-muted">
                  Batang berwarna oranye adalah <strong>Bottleneck</strong>; garis
                  putus-putus cyan adalah <strong>Takt Time ({analysis.taktTime.toFixed(1)} dtk)</strong>.
                </p>

                <div className="mt-4 h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={analysis.chartData}
                      margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                      <XAxis dataKey="code" tick={{ fill: axisColor, fontSize: 12 }} axisLine={{ stroke: gridColor }} tickLine={false} />
                      <YAxis tick={{ fill: axisColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip
                        formatter={(val: number) => [`${val} detik`, 'Cycle Time']}
                        labelFormatter={(_, payload) => {
                          const p = payload?.[0]?.payload as { code: string; name: string } | undefined;
                          return p ? `${p.code} · ${p.name}` : '';
                        }}
                        contentStyle={{
                          backgroundColor: resolvedTheme === 'dark' ? '#0f172a' : '#ffffff',
                          borderColor: resolvedTheme === 'dark' ? '#334155' : '#e2e8f0',
                          borderRadius: '8px',
                          fontSize: '12px',
                        }}
                      />
                      <ReferenceLine
                        y={analysis.taktTime}
                        stroke="#06B6D4"
                        strokeWidth={2}
                        strokeDasharray="5 3"
                      />
                      <Bar dataKey="time" isAnimationActive={false} radius={[6, 6, 0, 0]} maxBarSize={52}>
                        {analysis.chartData.map((entry) => (
                          <Cell
                            key={entry.code}
                            fill={entry.isBottleneck ? '#F59E0B' : '#2563EB'}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4 text-xs leading-relaxed text-body">
                <p>
                  <strong>Bottleneck saat ini:</strong>{' '}
                  {analysis.bottleneckNames.join(', ')} ({analysis.bottleneckTime} dtk/unit).
                  {analysis.meetsDemand
                    ? ` Estimasi output (${analysis.estimatedOutput} unit) mencukupi target permintaan (${customerDemand} unit).`
                    : ` Estimasi output (${analysis.estimatedOutput} unit) BELUM mencukupi target permintaan (${customerDemand} unit) karena Cycle Time bottleneck melebihi Takt Time (${analysis.taktTime.toFixed(1)} dtk).`}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-muted tabular-nums">
                  Total Work Content = {analysis.totalWorkContent} dtk · Line Efficiency = {analysis.totalWorkContent} / ({stations.length} × {analysis.bottleneckTime}) = {analysis.lineEfficiency.toFixed(1)}%
                </p>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

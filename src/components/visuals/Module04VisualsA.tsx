import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ProductionControlCycleDiagram } from '../diagrams/MaintenanceDiagrams';
import { ProcessFlowDiagram, VisualFrame } from './index';

/**
 * m04-l01 — Production Control Closed-Loop Cycle (Wrapped with VisualFrame + Legend)
 */
export function ProductionControlCycleVisual() {
  return (
    <VisualFrame
      title="Siklus Pengendalian Produksi (Closed-Loop Control)"
      subtitle="Integrasi perencanaan, pemantauan per jam, deteksi deviasi, dan tindak lanjut lintas shift."
      visualType="Interactive Cycle Diagram"
      relationshipNote="Temuan deviasi pada satu shift langsung menjadi umpan balik bagi penyesuaian jadwal dan pengawasan shift berikutnya."
    >
      <ProductionControlCycleDiagram />
    </VisualFrame>
  );
}

/**
 * m04-l02 — Production Planning Gantt Chart
 */
export function ProductionGanttVisual() {
  const rows = [
    { label: 'Line A — Forming', bars: [{ start: 0, dur: 42, txt: 'Model R-1 (200)', cls: 'fill-blue-600' }, { start: 42, dur: 8, txt: 'CO', cls: 'fill-amber-500' }, { start: 50, dur: 38, txt: 'Model R-2 (180)', cls: 'fill-cyan-600' }, { start: 88, dur: 12, txt: 'PM', cls: 'fill-emerald-600' }] },
    { label: 'Line B — Cabinet', bars: [{ start: 0, dur: 10, txt: 'Buffer', cls: 'fill-slate-400' }, { start: 10, dur: 40, txt: 'Model R-1', cls: 'fill-blue-600' }, { start: 50, dur: 8, txt: 'CO', cls: 'fill-amber-500' }, { start: 58, dur: 42, txt: 'Model R-2', cls: 'fill-cyan-600' }] },
    { label: 'Line C — Final Assy', bars: [{ start: 0, dur: 18, txt: 'WIP Awal', cls: 'fill-slate-400' }, { start: 18, dur: 36, txt: 'Model R-1', cls: 'fill-blue-600' }, { start: 54, dur: 8, txt: 'CO', cls: 'fill-amber-500' }, { start: 62, dur: 38, txt: 'Model R-2', cls: 'fill-cyan-600' }] },
  ];

  return (
    <VisualFrame
      title="Contoh Jadwal Produksi — Gantt Chart Sintetis (1 Shift)"
      subtitle="Memvisualisasikan urutan model, waktu changeover (CO), buffer awal, dan slot Preventive Maintenance (PM)."
      visualType="Gantt Chart Schedule"
      relationshipNote="Keterlambatan changeover atau kekurangan material di Line A akan menggeser blok jadwal Line B dan Line C."
    >
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-3 dark:bg-slate-900/70">
        <svg viewBox="0 0 740 165" className="h-auto w-full min-w-[580px]" role="img" aria-label="Gantt chart jadwal produksi satu shift">
          {/* Hour grid */}
          {Array.from({ length: 9 }).map((_, h) => {
            const x = 160 + h * 70;
            return (
              <g key={h}>
                <line x1={x} y1="24" x2={x} y2="132" className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="3 3" />
                <text x={x} y="18" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">Jam {h}</text>
              </g>
            );
          })}

          {rows.map((r, rIdx) => {
            const y = 34 + rIdx * 34;
            return (
              <g key={r.label}>
                <text x="148" y={y + 15} textAnchor="end" className="fill-slate-800 text-[10px] font-semibold dark:fill-slate-100">
                  {r.label}
                </text>
                {r.bars.map((b, bIdx) => (
                  <g key={bIdx}>
                    <rect x={160 + b.start * 5.6} y={y} width={b.dur * 5.6 - 2} height="22" rx="4" className={b.cls} />
                    <text x={160 + b.start * 5.6 + (b.dur * 5.6 - 2) / 2} y={y + 14} textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">
                      {b.txt}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}

          <text x="370" y="152" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px] dark:fill-slate-400">
            Biru/Cyan: Produksi Model · Kuning (CO): Changeover · Hijau (PM): Perawatan Terjadwal · Abu-abu: Buffer WIP
          </text>
        </svg>
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l03 — Production Monitoring Board (Andon + Hour-by-Hour)
 */
export function ProductionMonitoringBoardVisual() {
  const hours = [
    { h: 'J1', target: 62, actual: 64, status: 'OK' },
    { h: 'J2', target: 62, actual: 60, status: 'WARN' },
    { h: 'J3', target: 63, actual: 42, status: 'STOP' },
    { h: 'J4', target: 63, actual: 58, status: 'WARN' },
    { h: 'J5', target: 63, actual: 62, status: 'OK' },
    { h: 'J6', target: 63, actual: 64, status: 'OK' },
  ];
  return (
    <VisualFrame
      title="Papan Pemantauan Produksi Hour-by-Hour & Andon (Data Sintetis)"
      subtitle="Memantau pencapaian per jam agar masalah terdeteksi segera, bukan menunggu akhir shift."
      visualType="Monitoring Board · Andon"
      relationshipNote="Penurunan tajam di Jam 3 (42 vs 63 unit) langsung memicu lampu Andon merah/kuning dan pencatatan alasan henti."
    >
      <div className="space-y-3">
        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {hours.map((row) => (
            <div
              key={row.h}
              className={`rounded-lg border p-2.5 text-center text-xs ${
                row.status === 'OK'
                  ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/30'
                  : row.status === 'WARN'
                    ? 'border-amber-300 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/30'
                    : 'border-red-400 bg-red-50/60 dark:border-red-900 dark:bg-red-950/35'
              }`}
            >
              <p className="font-mono text-[10px] font-bold text-heading">{row.h}</p>
              <p className="mt-1 font-mono text-base font-bold text-heading tabular-nums">{row.actual}</p>
              <p className="font-mono text-[9.5px] text-muted">Target {row.target}</p>
              <span className={`mt-1 inline-block rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-white ${row.status === 'OK' ? 'bg-emerald-600' : row.status === 'WARN' ? 'bg-amber-500' : 'bg-red-600'}`}>
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-2 rounded-lg border border-border-subtle bg-surface-muted/50 px-3.5 py-2 font-mono text-[10.5px] text-heading">
          <span>Target: 376 unit</span>
          <span>Actual: 350 unit</span>
          <span>Achievement: 93,1%</span>
          <span>Downtime: 28 mnt</span>
          <span>Defect: 7 unit</span>
          <span>WIP: 18 unit</span>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l04 — Production Control Dashboard (Case: Target 500, Actual 420, Defect 18, Downtime 65 mnt)
 */
const HOURLY_CASE = [
  { jam: '08:00', target: 63, actual: 62 },
  { jam: '09:00', target: 63, actual: 60 },
  { jam: '10:00', target: 63, actual: 32 },
  { jam: '11:00', target: 62, actual: 46 },
  { jam: '13:00', target: 63, actual: 56 },
  { jam: '14:00', target: 62, actual: 55 },
  { jam: '15:00', target: 62, actual: 56 },
  { jam: '16:00', target: 62, actual: 53 },
];

export function ProductionControlDashboardVisual() {
  const [focus, setFocus] = useState<'gap' | 'quality' | 'downtime'>('gap');
  return (
    <VisualFrame
      title="Simulasi Dashboard Production Control (Kasus Hipotetis)"
      subtitle="Target 500 · Aktual 420 · Defect 18 · Downtime 65 mnt — klik indikator untuk menyoroti data tambahan yang wajib diminta."
      visualType="Interactive KPI Dashboard"
      relationshipNote="Jangan menghitung OEE tanpa Planned Production Time dan Ideal Cycle Time yang terkonfirmasi; gunakan indikator yang valid terlebih dahulu."
      controls={
        <div className="flex flex-wrap gap-1">
          {([
            ['gap', 'Variance −80'],
            ['quality', 'Defect 4,29%'],
            ['downtime', 'Downtime 65 mnt'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFocus(id)}
              aria-pressed={focus === id}
              className={`rounded border px-2 py-1 font-mono text-[10px] font-medium ${focus === id ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-3 rounded-xl border border-slate-700 bg-[#0F172A] p-4 text-slate-100">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { l: 'TARGET', v: '500 unit', c: 'text-slate-100' },
            { l: 'ACTUAL', v: '420 unit', c: 'text-amber-300' },
            { l: 'ACHIEVEMENT', v: '84,0%', c: 'text-amber-300' },
            { l: 'GOOD OUTPUT', v: '402 unit', c: 'text-emerald-300' },
            { l: 'DEFECT / DT', v: '18 / 65 mnt', c: 'text-red-300' },
          ].map((k) => (
            <div key={k.l} className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
              <p className="font-mono text-[9px] text-slate-400">{k.l}</p>
              <p className={`mt-1 font-mono text-sm font-bold tabular-nums ${k.c}`}>{k.v}</p>
            </div>
          ))}
        </div>

        <div className="h-44 w-full rounded-lg border border-slate-800 bg-slate-900/60 p-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={HOURLY_CASE} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
              <XAxis dataKey="jam" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="target" name="Target" fill="#475569" radius={[3, 3, 0, 0]} isAnimationActive={false} />
              <Bar dataKey="actual" name="Actual" fill="#2563EB" radius={[3, 3, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <p className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-2 text-xs text-slate-200">
          <strong className="text-cyan-300">Data Tambahan yang Perlu Diminta:</strong>{' '}
          {focus === 'gap' && 'Rincian output per jam dan perbandingan dengan target per model (apakah ada changeover panjang).'}
          {focus === 'quality' && 'Kategori defect dominan (Pareto), lokasi stasiun ditemukannya NG, dan status rework vs scrap.'}
          {focus === 'downtime' && 'Kode penyebab henti di jam 10:00–11:00, waktu tunggu teknisi, serta apakah ada gangguan berulang (WO sebelumnya).'}
        </p>
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l05 — Production Data Collection & Validation Flow
 */
export function DataCollectionFlowVisual() {
  return (
    <VisualFrame
      title="Alur Pengumpulan, Validasi, dan Pelaporan Data Produksi"
      subtitle="Menjamin angka yang masuk ke dashboard bebas salah ketik, satuan campur, atau pencatatan ganda."
      visualType="Data Pipeline Flow"
      relationshipNote="Data yang tidak direkonsiliasi (mis. counter HMI berbeda dengan checksheet fisik) akan menyesatkan keputusan analisis PE."
    >
      <ProcessFlowDiagram
        steps={[
          { id: 'cap', code: '01', title: 'Capture', shortDesc: 'HMI & Checksheet', detail: 'Kumpulkan counter produksi, catatan downtime, serta lembar inspeksi QC per shift.', tone: 'gray' },
          { id: 'val', code: '02', title: 'Validate', shortDesc: 'Cek 4 kriteria data', detail: 'Pastikan data lengkap, akurat, tepat waktu, dan konsisten satuan (unit/menit/jam).', tone: 'blue' },
          { id: 'rec', code: '03', title: 'Reconcile', shortDesc: 'Cek silang fisik', detail: 'Bandingkan Good + Defect = Actual dan cocokkan stok fisik bila ada selisih mencolok.', tone: 'amber' },
          { id: 'rep', code: '04', title: 'Report', shortDesc: 'Ringkasan 1 halaman', detail: 'Sajikan kondisi aktual, gap terhadap target, tren, serta pertanyaan untuk pembimbing.', tone: 'green' },
        ]}
      />
    </VisualFrame>
  );
}

/**
 * m04-l06 — Maintenance Strategy Comparison (PM vs CM vs BM)
 */
export function MaintenanceStrategyVisual() {
  const rows = [
    {
      name: 'Preventive (PM)',
      when: 'Terjadwal sebelum rusak',
      risk: 'Rendah (terencana)',
      impact: 'Slot PM dijadwalkan di luar puncak produksi',
      cls: 'border-emerald-400 bg-emerald-50/45 dark:bg-emerald-950/25',
      badge: 'bg-emerald-600',
    },
    {
      name: 'Corrective (CM)',
      when: 'Saat gejala awal ditemukan',
      risk: 'Sedang (terkendali)',
      impact: 'Diperbaiki sebelum mesin mati total di jam sibuk',
      cls: 'border-amber-400 bg-amber-50/45 dark:bg-amber-950/25',
      badge: 'bg-amber-500',
    },
    {
      name: 'Breakdown (BM)',
      when: 'Setelah mesin berhenti total',
      risk: 'Tinggi (darurat)',
      impact: 'Unplanned downtime panjang & mengganggu target shift',
      cls: 'border-red-400 bg-red-50/45 dark:bg-red-950/25',
      badge: 'bg-red-600',
    },
  ];
  return (
    <VisualFrame
      title="Perbandingan Strategi Maintenance: PM vs CM vs BM"
      subtitle="Menggeser porsi kerja dari reaktif (BM) ke terencana (PM) menurunkan gangguan mendadak."
      visualType="Strategy Comparison Diagram"
      relationshipNote="PM mencegah kerusakan umum, CM menangani temuan inspeksi lebih dini, dan BM tetap ada untuk kejadian tak terduga."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {rows.map((r) => (
          <div key={r.name} className={`rounded-xl border p-4 text-xs ${r.cls}`}>
            <span className={`inline-flex rounded px-2 py-0.5 font-mono text-[10px] font-bold text-white ${r.badge}`}>
              {r.name}
            </span>
            <p className="mt-2 font-semibold text-heading">Waktu Eksekusi:</p>
            <p className="text-body">{r.when}</p>
            <p className="mt-2 font-semibold text-heading">Risiko Gangguan:</p>
            <p className="text-body">{r.risk}</p>
            <p className="mt-2 font-semibold text-heading">Dampak ke Lini:</p>
            <p className="text-body">{r.impact}</p>
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

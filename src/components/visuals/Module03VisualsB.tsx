import { useState } from 'react';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  calculateLineBalancing,
  calculateProductionMetrics,
} from '../../utils/calculations';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import {
  BeforeAfterComparison,
  InteractiveVisualViewport,
  VisualFrame,
} from './index';

/**
 * m03-l07 — Realistic Multi-Workstation Factory Conveyor & WIP Bottleneck Simulation
 */
export function BottleneckConveyorVisual() {
  const [st2Time, setSt2Time] = useState(58);
  const times = [42, st2Time, 40, 44];
  const maxCt = Math.max(...times);
  const bnIndex = times.indexOf(maxCt);
  const names = ['Prep Kabinet', 'Injeksi & Check', 'Cooling Assy', 'Uji & Pack'];

  return (
    <VisualFrame
      title="Conveyor Multi-Workstation & Penumpukan WIP pada Bottleneck"
      subtitle="Geser waktu siklus Stasiun 2 untuk mengamati secara fisik kapan produk menumpuk di hulu dan stasiun hilir mengalami starvation."
      visualType="Interactive 3D-Shaded Line Simulation"
      conceptualBadge="Simulasi Lini Pabrik"
      relationshipNote="Stasiun paling lambat menentukan output seluruh lini. Mempercepat stasiun yang bukan bottleneck hanya memperbesar tumpukan WIP."
      controls={
        <label className="flex items-center gap-2 text-[11px] text-heading">
          <span>CT St. 2: <strong className="font-mono">{st2Time} dtk</strong></span>
          <input type="range" min={36} max={68} value={st2Time} onChange={(e) => setSt2Time(Number(e.target.value))} className="w-24 accent-blue-600" />
        </label>
      }
    >
      <InteractiveVisualViewport
        title="Simulasi Bottleneck Conveyor"
        hasLabelToggle={false}
        surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
      >
        {() => (
          <svg viewBox="0 0 760 198" className="h-auto w-full p-1 sm:p-2" role="img" aria-label="Visual bottleneck pada conveyor 4 workstation">
            <IndustrialSvgDefs prefix="bn" />
            {/* Aluminum conveyor frame & dark green PVC belt */}
            <rect x="20" y="120" width="720" height="24" rx="4" fill="url(#bn-belt-tex)" stroke="#14532d" strokeWidth="1.8" />
            <rect x="20" y="144" width="720" height="10" fill="url(#bn-steel)" stroke="#475569" strokeWidth="1" />
            <line x1="36" y1="132" x2="724" y2="132" stroke="#86efac" strokeWidth="2.2" className="anim-flow" />
            {[60, 260, 480, 690].map((x) => (
              <rect key={x} x={x} y="154" width="12" height="18" fill="#334155" />
            ))}

            {times.map((ct, idx) => {
              const x = 36 + idx * 178;
              const isBn = idx === bnIndex;
              const hasWipPile = idx === bnIndex - 1 && maxCt - Math.min(...times) >= 8;
              const isStarved = idx > bnIndex && maxCt - times[idx] >= 10;
              return (
                <g key={idx}>
                  {/* Workstation Booth Overhead */}
                  <rect
                    x={x}
                    y="28"
                    width="128"
                    height="78"
                    rx="8"
                    className={isBn ? 'fill-red-50 stroke-red-600 dark:fill-red-950/60' : 'fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600'}
                    strokeWidth={isBn ? 2.6 : 1.5}
                    filter="url(#bn-shadow)"
                  />
                  <rect x={x} y="28" width="128" height="10" rx="4" fill={isBn ? '#dc2626' : isStarved ? '#f59e0b' : '#2563eb'} />
                  <text x={x + 64} y="54" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold dark:fill-slate-100">
                    ST{idx + 1}: {names[idx]}
                  </text>
                  <text x={x + 64} y="76" textAnchor="middle" className={`font-mono text-[13px] font-bold ${isBn ? 'fill-red-600 dark:fill-red-400' : 'fill-blue-700 dark:fill-blue-300'}`}>
                    {ct} dtk {isBn ? '★' : ''}
                  </text>
                  <text x={x + 64} y="94" textAnchor="middle" className={`font-mono text-[8px] font-bold ${isBn ? 'fill-red-700 dark:fill-red-300' : isStarved ? 'fill-amber-700 dark:fill-amber-300' : 'fill-emerald-700 dark:fill-emerald-400'}`}>
                    {isBn ? 'BOTTLENECK' : isStarved ? 'IDLE / STARVED' : 'NORMAL'}
                  </text>

                  {/* Product cabinet inside station */}
                  <rect x={x + 50} y="102" width="24" height="20" rx="2" fill="url(#bn-steel)" stroke="#0f172a" strokeWidth="1" />

                  {/* Realistic Physical WIP Queue piling right before Bottleneck */}
                  {hasWipPile && (
                    <g>
                      {[0, 1, 2, 3].map((k) => (
                        <rect
                          key={k}
                          x={x + 128 + k * 12}
                          y={102 - (k % 2) * 3}
                          width="10"
                          height="20"
                          rx="1.5"
                          fill="#fbbf24"
                          stroke="#92400e"
                          strokeWidth="1"
                        />
                      ))}
                      <rect x={x + 122} y="64" width="58" height="18" rx="4" fill="#d97706" />
                      <text x={x + 151} y="76" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="700">WIP NUMPUK</text>
                    </g>
                  )}
                </g>
              );
            })}

            <text x="380" y="186" textAnchor="middle" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-200">
              Bottleneck: Stasiun {bnIndex + 1} ({maxCt} dtk/unit) → Estimasi Output Maksimum: {(3600 / maxCt).toFixed(1)} unit/jam
            </text>
          </svg>
        )}
      </InteractiveVisualViewport>
    </VisualFrame>
  );
}

/**
 * m03-l08 — Line Balancing Before vs After Visual (Conveyor Flow + CT Bars)
 */
export function LineBalancingVisual() {
  const before = [42, 58, 40, 44, 36];
  const after = [44, 46, 44, 44, 42];
  const takt = 54;
  const bRes = calculateLineBalancing({ availableTimeMin: 450, customerDemand: 500, stationCycleTimesSec: before });
  const aRes = calculateLineBalancing({ availableTimeMin: 450, customerDemand: 500, stationCycleTimesSec: after });

  const renderBars = (vals: number[], colorBn: string, dur: string) => (
    <div className="space-y-2">
      <svg viewBox="0 0 320 155" className="h-auto w-full min-w-[240px]" role="img" aria-label="Grafik beban waktu stasiun kerja">
        <IndustrialSvgDefs prefix="lb" />
        <line x1="20" y1={130 - takt * 1.7} x2="305" y2={130 - takt * 1.7} className="stroke-emerald-600" strokeWidth="1.6" strokeDasharray="4 3" />
        <rect x="240" y={114 - takt * 1.7} width="66" height="15" rx="4" className="fill-white/95 stroke-emerald-500 dark:fill-slate-900/95" strokeWidth="0.9" />
        <text x="273" y={124.5 - takt * 1.7} textAnchor="middle" className="fill-emerald-700 font-mono text-[8px] font-bold dark:fill-emerald-300">Takt 54 dtk</text>
        {vals.map((v, i) => {
          const h = v * 1.7;
          const over = v > takt;
          return (
            <g key={i}>
              <rect x={28 + i * 54} y={130 - h} width={38} height={h} rx="4" className={over ? colorBn : 'fill-blue-600'} />
              <text x={47 + i * 54} y={124 - h} textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-bold dark:fill-slate-100">{v}s</text>
              <text x={47 + i * 54} y={145} textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">ST{i + 1}</text>
            </g>
          );
        })}
      </svg>
      {/* Mini animated product conveyor strip indicating flow smoothness */}
      <svg viewBox="0 0 320 26" className="h-auto w-full" aria-hidden="true">
        <rect x="8" y="8" width="304" height="12" rx="3" fill="url(#lb-belt-tex)" />
        <line x1="16" y1="14" x2="304" y2="14" stroke="#86efac" strokeWidth="1.8" className="anim-flow" style={{ animationDuration: dur }} />
      </svg>
    </div>
  );

  return (
    <VisualFrame
      title="Perbandingan Line Balancing: Sebelum vs Sesudah Pembagian Ulang Kerja"
      subtitle="Data sintetis 5 workstation menggunakan perhitungan Single Source of Truth (selaras dengan LAB-03) lengkap dengan ritme aliran conveyor."
      visualType="Before/After Balancing · Animated"
      relationshipNote="Memindahkan sebagian tugas ringan dari stasiun bottleneck (ST2) ke stasiun yang idle (ST5) meratakan beban kerja tanpa menambah mesin."
    >
      <BeforeAfterComparison
        beforeTitle={`Sebelum: Efficiency ${bRes.valid ? bRes.lineEfficiencyPct.toFixed(1) : '—'}% · Output ${bRes.valid ? bRes.estimatedOutputUnits : '—'} unit`}
        afterTitle={`Sesudah: Efficiency ${aRes.valid ? aRes.lineEfficiencyPct.toFixed(1) : '—'}% · Output ${aRes.valid ? aRes.estimatedOutputUnits : '—'} unit`}
        beforeContent={renderBars(before, 'fill-red-600', '1.8s')}
        afterContent={renderBars(after, 'fill-red-600', '0.9s')}
        tradeOffNote="Pemindahan elemen kerja harus memperhatikan keamanan ergonomi, ketersediaan alat di stasiun tujuan, dan kebutuhan pelatihan ulang operator."
      />
    </VisualFrame>
  );
}

/**
 * m03-l09 — Industrial SCADA / MES OEE Dashboard linked to Machine State & Units
 */
export function OeeDashboardVisual() {
  const [downtime, setDowntime] = useState(65);
  const [defect, setDefect] = useState(18);
  const total = 420;
  const good = Math.max(0, total - defect);
  const res = calculateProductionMetrics({
    target: 500,
    actual: total,
    defect,
    goodOutput: good,
    downtimeMin: downtime,
    plannedProductionTimeMin: 450,
    idealCycleTimeSec: 50,
  });

  const oeeVal = res.oee ?? 0;
  const machineHealth = oeeVal >= 75 ? { lbl: 'OPTIMAL', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50' } : oeeVal >= 60 ? { lbl: 'PERLU PERHATIAN', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/50' } : { lbl: 'LOSS TINGGI', cls: 'bg-red-500/20 text-red-300 border-red-500/50' };

  const bars = [
    { label: 'Availability', val: res.availability ?? 0, sub: `Downtime ${downtime} mnt`, color: 'bg-blue-500' },
    { label: 'Performance', val: Math.min(100, res.performance ?? 0), sub: 'Speed & Minor Stop', color: 'bg-cyan-500' },
    { label: 'Quality', val: res.quality ?? 0, sub: `${good} OK · ${defect} NG`, color: 'bg-amber-400' },
    { label: 'OEE (A×P×Q)', val: oeeVal, sub: 'Efektivitas Total', color: 'bg-emerald-500' },
  ];

  return (
    <VisualFrame
      title="Dashboard OEE Industri (Terkait Kondisi Mesin & Produk)"
      subtitle="Geser downtime dan defect untuk mengamati dampak langsung ke komponen A, P, Q, OEE, dan status performa lini."
      visualType="Industrial MES Dashboard"
      relationshipNote="OEE bersifat perkalian: satu komponen yang rendah menyeret turun skor keseluruhan secara signifikan."
      controls={
        <div className="flex flex-wrap gap-3 text-[11px] text-heading">
          <label className="flex items-center gap-1.5">
            <span>Downtime: <strong className="font-mono">{downtime} mnt</strong></span>
            <input type="range" min={0} max={180} value={downtime} onChange={(e) => setDowntime(Number(e.target.value))} className="w-20 accent-blue-600" />
          </label>
          <label className="flex items-center gap-1.5">
            <span>Defect: <strong className="font-mono">{defect} unit</strong></span>
            <input type="range" min={0} max={80} value={defect} onChange={(e) => setDefect(Number(e.target.value))} className="w-20 accent-amber-500" />
          </label>
        </div>
      }
    >
      <div className="rounded-xl border border-slate-700 bg-[#0F172A] p-4 text-slate-100">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5 text-xs">
          <span className="font-mono text-[10px] text-slate-400">MES MONITORING · DATA SINTETIS · TARGET 500 UNIT / 450 MNT</span>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${machineHealth.cls}`}>
            KONDISI LINI: {machineHealth.lbl}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {bars.map((b) => (
            <div key={b.label} className="rounded-xl border border-slate-800 bg-slate-900/80 p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase text-slate-400">{b.label}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                {res.canCalculateOee ? `${b.val.toFixed(1)}%` : '—'}
              </p>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div className={`h-full rounded-full transition-all ${b.color}`} style={{ width: `${Math.max(0, Math.min(100, b.val))}%` }} />
              </div>
              <p className="mt-1.5 text-[10.5px] text-slate-400">{b.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l10 — Paired KPI Map
 */
export function KpiMapVisual() {
  const pairs = [
    { left: 'Output / Shift', right: 'Defect Rate', why: 'Output tinggi tanpa cek mutu bisa menumpuk barang NG.' },
    { left: 'Cycle Time', right: 'Takt Time', why: 'Cepat/lambat baru bermakna bila dibandingkan ritme permintaan.' },
    { left: 'Availability', right: 'MTBF & MTTR', why: 'Membedakan apakah henti karena sering rusak atau lama diperbaiki.' },
    { left: 'Productivity', right: 'OEE', why: 'Satu menilai efisiensi input manusia/mesin, satu menilai efektivitas aset.' },
  ];
  return (
    <VisualFrame
      title="Peta Hubungan KPI Produksi Berpasangan"
      subtitle="Menghindari bias analisis dengan selalu membaca indikator kinerja secara berpasangan."
      visualType="KPI Relationship Map"
      relationshipNote="Mengejar satu KPI saja (mis. Output) sering memicu trade-off tersembunyi di KPI lain (mis. Defect Rate atau keausan mesin)."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {pairs.map((p) => (
          <div key={p.left} className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
              <span className="rounded bg-blue-600 px-2 py-0.5 text-white">{p.left}</span>
              <span className="text-muted">⟷</span>
              <span className="rounded bg-emerald-600 px-2 py-0.5 text-white">{p.right}</span>
            </div>
            <p className="mt-2 leading-relaxed text-body">{p.why}</p>
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l11 — Fishbone 6M + Pareto Chart
 */
const PARETO_DEFECTS = [
  { name: 'Gasket Celah', count: 24, cumPct: 48 },
  { name: 'Baret Panel', count: 13, cumPct: 74 },
  { name: 'Void Foam', count: 7, cumPct: 88 },
  { name: 'Baut Kendur', count: 4, cumPct: 96 },
  { name: 'Lainnya', count: 2, cumPct: 100 },
];

export function FishboneParetoVisual() {
  const [cat, setCat] = useState('Machine');
  const branches = [
    { id: 'Man', top: true, x: 150, ex: 'Urutan kerja belum konsisten, operator baru perlu pendampingan.' },
    { id: 'Machine', top: true, x: 320, ex: 'Jig pintu bergeser, torsi obeng tidak stabil, tekanan pneumatik turun.' },
    { id: 'Method', top: true, x: 490, ex: 'Standard work belum mencantumkan cek kerataan sudut gasket.' },
    { id: 'Material', top: false, x: 150, ex: 'Variasi elastisitas karet gasket dari batch pemasok.' },
    { id: 'Measurement', top: false, x: 320, ex: 'Metode uji selip kertas belum seragam antar-shift.' },
    { id: 'Environment', top: false, x: 490, ex: 'Pencahayaan area inspeksi redup sehingga cacat halus terlewat.' },
  ];
  const selected = branches.find((b) => b.id === cat) ?? branches[1];

  return (
    <VisualFrame
      title="Root Cause Analysis: Diagram Fishbone (6M) & Pareto Defect (Sintetis)"
      subtitle="Gunakan Pareto untuk memprioritaskan masalah dominan, lalu Fishbone 6M untuk memetakan kandidat akar masalah."
      visualType="Interactive Fishbone · Pareto Chart"
      relationshipNote="Pareto menjawab 'apa yang paling banyak terjadi?' sedangkan Fishbone + 5 Whys menjawab 'mengapa masalah itu terjadi?'."
    >
      <div className="space-y-4">
        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
          <svg viewBox="0 0 740 215" className="h-auto w-full min-w-[560px]" role="img" aria-label="Diagram Fishbone 6M">
            <line x1="40" y1="108" x2="590" y2="108" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3.5" />
            <rect x="590" y="76" width="134" height="64" rx="8" className="fill-red-600" />
            <text x="657" y="102" textAnchor="middle" className="fill-white text-[10px] font-bold">MASALAH UTAMA</text>
            <text x="657" y="118" textAnchor="middle" className="fill-red-100 font-mono text-[8.5px]">Defect Gasket Tinggi*</text>

            {branches.map((b) => {
              const active = b.id === cat;
              const yEnd = b.top ? 36 : 180;
              return (
                <g key={b.id} onClick={() => setCat(b.id)} className="cursor-pointer">
                  <line x1={b.x - 40} y1={yEnd} x2={b.x} y2="108" className={active ? 'stroke-blue-600' : 'stroke-slate-400'} strokeWidth={active ? 3 : 2} />
                  <rect
                    x={b.x - 94}
                    y={b.top ? 14 : 176}
                    width="108"
                    height="24"
                    rx="12"
                    className={active ? 'fill-blue-600' : 'fill-white stroke-slate-400 dark:fill-slate-800'}
                    strokeWidth="1.4"
                  />
                  <text x={b.x - 40} y={b.top ? 30 : 192} textAnchor="middle" className={`font-mono text-[9.5px] font-bold ${active ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'}`}>
                    {b.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="rounded-lg border border-blue-200 bg-blue-50/50 px-3 py-2 text-xs text-body dark:border-blue-900/60 dark:bg-blue-950/25">
          <strong className="text-heading">Contoh hipotesis kategori {selected.id}:</strong> {selected.ex}
        </p>

        <div className="h-52 w-full rounded-xl border border-border-subtle bg-surface p-3">
          <p className="mb-1 font-mono text-[10px] font-semibold uppercase text-muted">
            Contoh Diagram Pareto (Total 50 Unit Defect Sintetis)
          </p>
          <ResponsiveContainer width="100%" height="88%">
            <ComposedChart data={PARETO_DEFECTS} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 10 }} />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} unit="%" tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar yAxisId="left" dataKey="count" name="Jumlah (unit)" fill="#2563EB" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              <Line yAxisId="right" type="monotone" dataKey="cumPct" name="Kumulatif (%)" stroke="#F59E0B" strokeWidth={2.5} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l12 — Kaizen Before vs After & PDCA Cycle
 */
export function KaizenPdcaVisual() {
  const [phase, setPhase] = useState<'P' | 'D' | 'C' | 'A'>('P');
  const pdca = {
    P: 'Plan: Tetapkan target terukur dan hipotesis perbaikan berbasis data observasi.',
    D: 'Do: Uji coba perubahan skala kecil secara aman di bawah persetujuan pembimbing.',
    C: 'Check: Bandingkan KPI sebelum vs sesudah uji coba untuk melihat apakah benar membaik.',
    A: 'Act: Jika efektif, standarisasi menjadi prosedur baru; jika tidak, ulangi evaluasi.',
  };

  return (
    <VisualFrame
      title="Kaizen: Perbandingan Area Kerja Sebelum vs Sesudah & Siklus PDCA"
      subtitle="Menunjukkan perbaikan sederhana pada tata letak workstation dan pengulangan siklus evaluasi."
      visualType="Before/After · PDCA Cycle"
      relationshipNote="Standarisasi (Act) mencegah proses kembali ke kebiasaan lama setelah perbaikan selesai."
    >
      <div className="space-y-4">
        <BeforeAfterComparison
          beforeTitle="Sebelum Kaizen (Mencari Alat & Gerak Berlebih)"
          afterTitle="Sesudah Kaizen (Shadow Board & Alur Pendek)"
          beforeContent={
            <svg viewBox="0 0 300 110" className="h-auto w-full min-w-[230px]" role="img" aria-label="Area kerja sebelum kaizen">
              <rect x="20" y="20" width="80" height="44" rx="5" className="fill-slate-300 dark:fill-slate-700" />
              <text x="60" y="45" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold dark:fill-slate-100">Workstation</text>
              <rect x="210" y="64" width="68" height="30" rx="4" className="fill-amber-200 stroke-amber-500" />
              <text x="244" y="83" textAnchor="middle" className="fill-amber-900 font-mono text-[8px]">Rak Baut Jauh</text>
              <path d="M100 42 Q160 12 210 74" fill="none" className="stroke-red-500 anim-flow" strokeWidth="2" />
              <text x="155" y="100" textAnchor="middle" className="fill-red-700 font-mono text-[8.5px] dark:fill-red-300">Jalan jauh bolak-balik (+8 dtk)</text>
            </svg>
          }
          afterContent={
            <svg viewBox="0 0 300 110" className="h-auto w-full min-w-[230px]" role="img" aria-label="Area kerja sesudah kaizen">
              <rect x="20" y="20" width="80" height="44" rx="5" className="fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60" />
              <text x="60" y="45" textAnchor="middle" className="fill-emerald-900 text-[9px] font-bold dark:fill-emerald-200">Workstation</text>
              <rect x="114" y="24" width="68" height="36" rx="4" className="fill-blue-100 stroke-blue-600 dark:fill-blue-950" />
              <text x="148" y="45" textAnchor="middle" className="fill-blue-900 font-mono text-[8px] dark:fill-blue-200">Shadow Board</text>
              <line x1="100" y1="42" x2="114" y2="42" className="stroke-emerald-600" strokeWidth="2.5" />
              <text x="150" y="100" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] dark:fill-emerald-300">Jangkauan pendek &amp; rapi (visual 5S)</text>
            </svg>
          }
        />

        <div className="flex flex-wrap items-center gap-2">
          {(['P', 'D', 'C', 'A'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPhase(k)}
              aria-pressed={phase === k}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-xs font-bold ${
                phase === k ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'
              }`}
            >
              {k === 'P' ? '1. Plan' : k === 'D' ? '2. Do' : k === 'C' ? '3. Check' : '4. Act'}
            </button>
          ))}
        </div>
        <p className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2 text-xs text-body">
          {pdca[phase]}
        </p>
      </div>
    </VisualFrame>
  );
}

import { useState } from 'react';
import {
  calculateCapacityUtilization,
  calculateEfficiency,
  calculateProductivity,
} from '../../utils/calculations';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import {
  InteractiveVisualViewport,
  MachineAnimation,
  ProcessFlowDiagram,
  VisualFrame,
} from './index';

/**
 * m03-l01 — PE Role & SQCD Pillars
 */
export function PeSqcdVisual() {
  const pillars = [
    { k: 'S', name: 'Safety', desc: 'Zero accident, guard, LOTO, ergonomi kerja.', tone: 'border-red-400 bg-red-50/40 dark:bg-red-950/20', badge: 'bg-red-600' },
    { k: 'Q', name: 'Quality', desc: 'Defect rate rendah, FPY tinggi, cegah cacat berulang.', tone: 'border-blue-400 bg-blue-50/40 dark:bg-blue-950/20', badge: 'bg-blue-600' },
    { k: 'C', name: 'Cost', desc: 'Minim scrap, energi, downtime, dan pemborosan WIP.', tone: 'border-amber-400 bg-amber-50/40 dark:bg-amber-950/20', badge: 'bg-amber-500' },
    { k: 'D', name: 'Delivery', desc: 'Target shift tercapai tepat waktu sesuai permintaan.', tone: 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20', badge: 'bg-emerald-600' },
  ];
  return (
    <VisualFrame
      title="Pilar SQCD & Posisi Production Engineering di Lantai Pabrik"
      subtitle="PE menghubungkan kebutuhan target dengan stabilitas proses, kualitas, keselamatan, dan efisiensi berbasis data."
      visualType="Conceptual Framework Diagram"
      relationshipNote="Safety selalu menjadi prasyarat utama sebelum mengejar Quality, Cost, maupun Delivery."
    >
      <div className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div key={p.k} className={`rounded-xl border p-3.5 ${p.tone}`}>
              <span className={`inline-flex h-7 w-7 items-center justify-center rounded-md font-mono text-sm font-bold text-white ${p.badge}`}>
                {p.k}
              </span>
              <h5 className="mt-2 text-sm font-semibold text-heading">{p.name}</h5>
              <p className="mt-1 text-xs leading-relaxed text-body">{p.desc}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3.5 py-2.5 text-center font-mono text-[10.5px] text-heading">
          Produksi (Operasi Harian) · QC (Inspeksi Mutu) · Maintenance (Keandalan Mesin) ⟷ <strong>PE (Data, Analisis, &amp; Perbaikan Sistem)</strong>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l02 — Realistic Factory Layout Flow: Raw Material -> Workstations & Conveyor -> Finished Goods
 */
export function ProductionFlowWipVisual() {
  return (
    <VisualFrame
      title="Tata Letak Lantai Pabrik: Aliran Material, Workstation & Conveyor"
      subtitle="Visualisasi layout pabrik konseptual lengkap dengan jalur aman kuning, workstation paralel plastik/logam, conveyor penghubung, dan buffer WIP."
      visualType="Factory Layout · Material Flow"
      conceptualBadge="Layout Pabrik Konseptual"
      relationshipNote="Semakin tinggi tumpukan WIP tanpa peningkatan throughput, semakin lama produk menunggu di lantai pabrik (Little's Law: Lead Time = WIP ÷ Throughput)."
    >
      <div className="space-y-4">
        <InteractiveVisualViewport
          title="Layout Lantai Pabrik & Aliran Conveyor"
          hasLabelToggle={false}
          enable3dTilt
          surfaceClassName="bg-slate-100 dark:bg-slate-900"
        >
          {() => (
            <svg viewBox="0 0 780 265" className="h-auto w-full" role="img" aria-label="Layout lantai pabrik dengan workstation, conveyor, dan jalur aman">
              <IndustrialSvgDefs prefix="fl" />
              {/* Factory concrete floor */}
              <rect x="10" y="10" width="760" height="245" rx="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" className="dark:fill-slate-800 dark:stroke-slate-600" />
              {/* Yellow pedestrian safety walkway */}
              <rect x="20" y="220" width="740" height="24" rx="3" fill="#fef08a" fillOpacity="0.8" stroke="#ca8a04" strokeWidth="1.5" strokeDasharray="8 4" />
              <text x="390" y="236" textAnchor="middle" fill="#713f12" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                JALUR PEJALAN KAKI &amp; OBSERVASI AMAN PE (DILARANG MASUK ZONA MESIN)
              </text>

              {/* Main Conveyor Spine (dedicated clear lane y=104..128) */}
              <rect x="100" y="104" width="600" height="24" rx="4" fill="url(#fl-belt-tex)" stroke="#14532d" strokeWidth="1.6" />
              <line x1="112" y1="116" x2="688" y2="116" stroke="#86efac" strokeWidth="2" className="anim-flow" />

              {/* Branch Connectors */}
              <path d="M210 74 V104 M385 74 V104 M548 74 V104 M694 74 V104 M210 156 V128" stroke="#64748b" strokeWidth="4" />

              {/* Workstations — strictly ABOVE (y=26..74) or BELOW (y=156..198) the conveyor! */}
              {[
                { x: 24, y: 84, w: 72, h: 64, code: 'RM', title: 'Raw Mat', sub: 'Coil/Sheet', color: '#475569' },
                { x: 150, y: 26, w: 120, h: 48, code: 'ST-P', title: 'Vacuum Form', sub: 'Liner Plastik', color: '#0284c7' },
                { x: 150, y: 156, w: 120, h: 44, code: 'ST-M', title: 'Press / Bend', sub: 'Sheet Metal', color: '#2563eb' },
                { x: 312, y: 26, w: 146, h: 48, code: 'ST-C', title: 'Cabinet & Foam', sub: 'Jig Polyurethane', color: '#d97706' },
                { x: 492, y: 26, w: 112, h: 48, code: 'ST-A', title: 'Final Assy', sub: 'Cooling·Door', color: '#2563eb' },
                { x: 636, y: 26, w: 116, h: 48, code: 'QC/FG', title: 'Test & Pack', sub: 'FIFO Gudang', color: '#16a34a' },
              ].map((ws) => (
                <g key={ws.code} filter="url(#fl-shadow)">
                  <rect x={ws.x} y={ws.y} width={ws.w} height={ws.h} rx="6" fill="#ffffff" stroke={ws.color} strokeWidth="2" className="dark:fill-slate-900" />
                  <rect x={ws.x} y={ws.y} width={ws.w} height="10" rx="4" fill={ws.color} />
                  <text x={ws.x + ws.w / 2} y={ws.y + 25} textAnchor="middle" className="fill-slate-900 text-[9.5px] font-bold dark:fill-slate-100">{ws.title}</text>
                  <text x={ws.x + ws.w / 2} y={ws.y + 37} textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px] dark:fill-slate-400">{ws.sub}</text>
                </g>
              ))}

              {/* Moving Fridge Cabinets along conveyor */}
              {[136, 290, 444, 598].map((x, idx) => (
                <g key={x}>
                  <rect x={x} y={108} width="24" height="16" rx="2" fill="url(#fl-steel)" stroke="#0f172a" strokeWidth="1" />
                  <rect x={x + 2} y={110} width="6" height="12" fill="#e2e8f0" />
                  {idx === 1 && (
                    <g>
                      <rect x={x - 18} y="138" width="60" height="16" rx="4" fill="#d97706" />
                      <text x={x + 12} y="149" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="monospace" fontWeight="700">WIP Buffer</text>
                    </g>
                  )}
                </g>
              ))}
            </svg>
          )}
        </InteractiveVisualViewport>

        <ProcessFlowDiagram
          steps={[
            { id: 'rm', code: 'RM', title: 'Raw Material', shortDesc: 'Coil baja & sheet plastik', detail: 'Bahan baku disimpan sementara sebelum masuk proses pemotongan atau pemanasan.', tone: 'gray' },
            { id: 'p1', code: 'WIP-1', title: 'Forming (Paralel)', shortDesc: 'Liner & panel logam', detail: 'Cabang plastik dan logam berjalan paralel; ketidakseimbangan laju membentuk WIP sebelum kabinet.', tone: 'amber' },
            { id: 'p2', code: 'WIP-2', title: 'Cabinet & Foaming', shortDesc: 'Kabinet siap rakit', detail: 'Antrean kabinet di buffer pra-foaming atau curing sebelum masuk Final Assembly.', tone: 'amber' },
            { id: 'p3', code: 'ASSY', title: 'Final Assembly & QC', shortDesc: 'Integrasi & pengujian', detail: 'Cooling system, kelistrikan, pintu, lalu pengujian mutu dan keselamatan listrik.', tone: 'blue' },
            { id: 'fg', code: 'FG', title: 'Finished Goods', shortDesc: 'Packing & gudang', detail: 'Produk lulus uji, dikemas karton, dilabeli seri, siap distribusi ke pelanggan.', tone: 'green' },
          ]}
        />
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l03 — Productivity vs Efficiency Interactive Comparison
 */
export function ProductivityEfficiencyVisual() {
  const [output, setOutput] = useState(420);
  const [workers, setWorkers] = useState(14);
  const [stdTarget, setStdTarget] = useState(500);

  const productivity = calculateProductivity(output, workers);
  const efficiency = calculateEfficiency(output, stdTarget);

  return (
    <VisualFrame
      title="Perbandingan Produktivitas (Output/Input) vs Efisiensi (Aktual/Standar)"
      subtitle="Ubah angka contoh sintetis untuk melihat mengapa satu angka tidak cukup untuk menilai performa lini."
      visualType="Interactive KPI Visual"
      relationshipNote="Efficiency mengukur pencapaian terhadap standar target (%), sedangkan Productivity mengukur seberapa banyak output dihasilkan per sumber daya."
    >
      <div className="space-y-4">
        <div className="grid gap-3 text-xs sm:grid-cols-3">
          <label className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3">
            <span className="font-medium text-heading">Good Output: <strong className="font-mono">{output} unit</strong></span>
            <input type="range" min={100} max={600} step={10} value={output} onChange={(e) => setOutput(Number(e.target.value))} className="mt-2 w-full accent-blue-600" />
          </label>
          <label className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3">
            <span className="font-medium text-heading">Input Operator: <strong className="font-mono">{workers} orang</strong></span>
            <input type="range" min={5} max={25} step={1} value={workers} onChange={(e) => setWorkers(Number(e.target.value))} className="mt-2 w-full accent-blue-600" />
          </label>
          <label className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3">
            <span className="font-medium text-heading">Target Standar: <strong className="font-mono">{stdTarget} unit</strong></span>
            <input type="range" min={200} max={600} step={10} value={stdTarget} onChange={(e) => setStdTarget(Number(e.target.value))} className="mt-2 w-full accent-blue-600" />
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/60 dark:bg-blue-950/25">
            <p className="font-mono text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">Productivity = Output ÷ Input</p>
            <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
              {productivity !== null ? `${productivity.toFixed(1)}` : '—'} <span className="text-xs font-normal text-muted">unit/operator</span>
            </p>
            <p className="mt-1 text-xs text-body">{output} unit ÷ {workers} operator</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/25">
            <p className="font-mono text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Efficiency = Aktual ÷ Standar × 100%</p>
            <p className="mt-1 font-mono text-2xl font-bold text-heading tabular-nums">
              {efficiency !== null ? `${efficiency.toFixed(1)}%` : '—'}
            </p>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div className={`h-full rounded-full transition-all ${efficiency !== null && efficiency >= 90 ? 'bg-emerald-600' : 'bg-amber-500'}`} style={{ width: `${Math.min(100, efficiency ?? 0)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l04 — Cycle Time, Takt Time & Lead Time Animated Timeline
 */
const TIME_STEPS = [
  { label: 'Cycle Time (CT)', description: 'Waktu aktual satu stasiun menyelesaikan 1 unit produk. Contoh: 48 detik/unit.' },
  { label: 'Takt Time (TT)', description: 'Ritme maksimal yang dibutuhkan agar target permintaan pelanggan tercapai: Available Time ÷ Demand. Contoh: 54 detik/unit.' },
  { label: 'Lead Time (LT)', description: 'Total waktu produk dari bahan masuk sampai selesai jadi, termasuk waktu antre/tunggu (WIP). Contoh: 2,5 jam.' },
];

export function CycleTaktLeadTimelineVisual() {
  return (
    <VisualFrame
      title="Timeline Animasi: Cycle Time vs Takt Time vs Lead Time"
      subtitle="Membedakan ritme kerja mesin, ritme permintaan pelanggan, dan total waktu perjalanan satu produk."
      visualType="Animated Timeline Diagram"
      relationshipNote="Agar target terpenuhi tanpa lembur, Cycle Time stasiun bottleneck harus ≤ Takt Time. Sementara Lead Time juga harus menekan waktu tunggu antarproses."
    >
      <MachineAnimation
        steps={TIME_STEPS}
        renderStage={(step) => (
          <svg viewBox="0 0 740 190" className="h-auto w-full min-w-[540px]" role="img" aria-label={`Perbandingan ${TIME_STEPS[step].label}`}>
            <text x="20" y="34" className="fill-emerald-700 font-mono text-[9.5px] font-bold dark:fill-emerald-300">TAKT TIME (54 dtk — Batas Ritme Pelanggan)</text>
            <rect x="20" y="42" width="240" height="22" rx="4" className={step === 1 ? 'fill-emerald-500 stroke-emerald-300' : 'fill-emerald-200 dark:fill-emerald-900/60'} strokeWidth={step === 1 ? 2.5 : 1} />
            <text x="140" y="57" textAnchor="middle" className={`font-mono text-[9px] font-bold ${step === 1 ? 'fill-white' : 'fill-emerald-900 dark:fill-emerald-100'}`}>54 dtk / unit</text>

            <text x="20" y="88" className="fill-blue-700 font-mono text-[9.5px] font-bold dark:fill-blue-300">CYCLE TIME (48 dtk — Ritme Aktual Stasiun)</text>
            <rect x="20" y="96" width="212" height="22" rx="4" className={step === 0 ? 'fill-blue-600 stroke-blue-300' : 'fill-blue-200 dark:fill-blue-900/60'} strokeWidth={step === 0 ? 2.5 : 1} />
            <text x="126" y="111" textAnchor="middle" className={`font-mono text-[9px] font-bold ${step === 0 ? 'fill-white' : 'fill-blue-900 dark:fill-blue-100'}`}>48 dtk (CT ≤ TT ✓)</text>
            <line x1="260" y1="38" x2="260" y2="122" className="stroke-emerald-600" strokeWidth="1.5" strokeDasharray="4 3" />

            <text x="20" y="142" className="fill-amber-700 font-mono text-[9.5px] font-bold dark:fill-amber-300">LEAD TIME (Proses + Tunggu/WIP = Total Waktu End-to-End)</text>
            <rect x="20" y="150" width="90" height="22" rx="3" className="fill-blue-600" />
            <rect x="112" y="150" width="130" height="22" rx="3" className={step === 2 ? 'fill-amber-500 anim-pulse-soft' : 'fill-amber-300 dark:fill-amber-400'} />
            <rect x="244" y="150" width="96" height="22" rx="3" className="fill-blue-600" />
            <rect x="342" y="150" width="170" height="22" rx="3" className={step === 2 ? 'fill-amber-500 anim-pulse-soft' : 'fill-amber-300 dark:fill-amber-400'} />
            <rect x="514" y="150" width="84" height="22" rx="3" className="fill-blue-600" />
            <rect x="600" y="150" width="118" height="22" rx="3" className="fill-emerald-600" />

            <text x="65" y="165" textAnchor="middle" className="fill-white font-mono text-[8px]">Proses</text>
            <text x="177" y="165" textAnchor="middle" className="fill-slate-900 font-mono text-[8px] font-bold">Antre WIP</text>
            <text x="292" y="165" textAnchor="middle" className="fill-white font-mono text-[8px]">Proses</text>
            <text x="427" y="165" textAnchor="middle" className="fill-slate-900 font-mono text-[8px] font-bold">Curing / Tunggu</text>
            <text x="556" y="165" textAnchor="middle" className="fill-white font-mono text-[8px]">Rakit</text>
            <text x="659" y="165" textAnchor="middle" className="fill-white font-mono text-[8px]">Uji &amp; Pack</text>
          </svg>
        )}
      />
    </VisualFrame>
  );
}

/**
 * m03-l05 — Capacity & Utilization Visual
 */
export function CapacityUtilizationVisual() {
  const [actual, setActual] = useState(420);
  const maxCap = 540;
  const util = calculateCapacityUtilization(actual, maxCap);
  const gap = Math.max(0, maxCap - actual);

  return (
    <VisualFrame
      title="Ilustrasi Kapasitas Maksimum vs Kapasitas Aktual (Utilization)"
      subtitle="Menunjukkan ruang kapasitas tersembunyi (idle/loss) dibandingkan kapasitas desain mesin."
      visualType="Interactive Gauge Visual"
      relationshipNote="Utilisasi rendah belum tentu buruk bila memang dijadwalkan untuk PM atau menunggu pesanan; yang penting adalah mengetahui sumber gap."
    >
      <div className="space-y-3">
        <label className="block rounded-lg border border-border-subtle bg-surface-muted/40 p-3 text-xs">
          <span className="font-medium text-heading">Output Aktual: <strong className="font-mono">{actual} unit</strong> / Kapasitas Teoritis: <strong className="font-mono">{maxCap} unit</strong></span>
          <input type="range" min={120} max={540} step={10} value={actual} onChange={(e) => setActual(Number(e.target.value))} className="mt-2 w-full accent-blue-600" />
        </label>

        <div className="rounded-xl border border-border-subtle bg-surface p-4">
          <div className="flex h-10 w-full overflow-hidden rounded-lg border border-border-subtle">
            <div className="flex items-center justify-center bg-blue-600 font-mono text-[11px] font-bold text-white transition-all" style={{ width: `${util ?? 0}%` }}>
              {util !== null && util > 18 ? `Terpakai ${util.toFixed(1)}%` : ''}
            </div>
            <div className="flex flex-1 items-center justify-center bg-amber-100 font-mono text-[10px] font-semibold text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">
              {gap > 0 ? `Gap: ${gap} unit` : 'Penuh'}
            </div>
          </div>
          <div className="mt-2 flex flex-wrap justify-between gap-2 text-[11px] text-muted">
            <span>Biru: output produktif terpakai ({actual} unit)</span>
            <span>Kuning: kapasitas tidak terpakai (downtime / changeover / PM / idle)</span>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m03-l06 — Downtime 5 Machine States (Normal -> Stop -> Breakdown -> Maintenance -> Restart Verified)
 */
const DT_STEPS = [
  { label: '1. Normal Operation', description: 'Mesin beroperasi normal, lampu Andon hijau menyala, output mengalir sesuai standar.' },
  { label: '2. Machine Stop', description: 'Sensor/interlock memicu berhenti sementara (minor stop / tunggu material). Operator mengecek dari zona aman.' },
  { label: '3. Breakdown', description: 'Mesin berhenti mendadak (unplanned downtime). Lampu Andon merah berkedip & eskalasi dibuka ke Maintenance.' },
  { label: '4. Maintenance', description: 'Teknisi berwenang menerapkan LOTO bila diperlukan, mendiagnosis akar masalah, lalu melakukan perbaikan.' },
  { label: '5. Restart Verifikasi', description: 'Guard dipasang kembali, uji jalan aman dan pengecekan kualitas unit pertama dilakukan sebelum produksi penuh.' },
];

export function DowntimeTimelineVisual() {
  return (
    <VisualFrame
      title="Status Kondisi Mesin Downtime (5 Tahap) & Timeline Shift"
      subtitle="Memvisualisasikan perubahan status fisik mesin dan lampu Andon mulai dari operasi normal, stop, breakdown, perbaikan, hingga restart terverifikasi."
      visualType="Machine State Animation · Timeline"
      relationshipNote="Total Planned Production Time dikurangi Downtime menghasilkan Operating Time — penentu langsung komponen Availability pada OEE."
    >
      <MachineAnimation
        steps={DT_STEPS}
        renderStage={(step) => {
          const lampColors = ['#16a34a', '#f59e0b', '#dc2626', '#2563eb', '#06b6d4'];
          const stateText = ['RUNNING NORMAL', 'MINOR STOP / STANDBY', 'BREAKDOWN · FAULT', 'UNDER MAINTENANCE (LOTO)', 'RESTART VERIFIED ✓'];
          return (
            <svg viewBox="0 0 740 198" className="h-auto w-full min-w-[560px]" role="img" aria-label={`Status mesin ${DT_STEPS[step].label}`}>
              <IndustrialSvgDefs prefix="dt" />
              {/* Realistic Andon Stack Tower + Machine Silhouette */}
              <rect x="20" y="16" width="700" height="74" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
              <circle cx="62" cy="53" r="20" fill={lampColors[step]} className={step === 2 ? 'anim-pulse-soft' : ''} />
              <circle cx="62" cy="53" r="25" fill="none" stroke={lampColors[step]} strokeWidth="2" opacity="0.5" />
              <text x="104" y="45" fill="#94a3b8" fontSize="9" fontFamily="monospace">STATUS TOWER ANDON</text>
              <text x="104" y="65" fill="#f8fafc" fontSize="14" fontFamily="monospace" fontWeight="700">{stateText[step]}</text>
              {/* Status pills right */}
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={478 + i * 44} y="38" width="36" height="30" rx="5" fill={i === step ? lampColors[i] : '#1e293b'} stroke={i === step ? '#ffffff' : '#475569'} strokeWidth="1.4" />
              ))}
              {['OK', 'STP', 'BD', 'MNT', 'RST'].map((lbl, i) => (
                <text key={lbl} x={496 + i * 44} y="57" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="700">{lbl}</text>
              ))}

              {/* Shift Timeline bar */}
              <text x="20" y="116" className="fill-slate-600 font-mono text-[9px] font-semibold dark:fill-slate-300">
                TIMELINE 1 SHIFT CONTOH (450 mnt Planned · 65 mnt Downtime → Availability 85,6%)
              </text>
              <rect x="20" y="126" width="230" height="36" rx="4" className={`fill-emerald-600 ${step === 0 ? 'stroke-slate-900 dark:stroke-white stroke-[3]' : ''}`} />
              <text x="135" y="148" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="700">NORMAL (210 mnt)</text>

              <rect x="254" y="126" width="44" height="36" rx="4" className={`fill-amber-500 ${step === 1 ? 'stroke-slate-900 dark:stroke-white stroke-[3]' : ''}`} />
              <text x="276" y="148" textAnchor="middle" fill="#0f172a" fontSize="7.5" fontFamily="monospace" fontWeight="700">STOP</text>

              <rect x="302" y="126" width="54" height="36" rx="4" className={`fill-red-600 ${step === 2 ? 'stroke-slate-900 dark:stroke-white stroke-[3]' : ''}`} />
              <text x="329" y="148" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="700">BREAK</text>

              <rect x="360" y="126" width="118" height="36" rx="4" className={`fill-blue-600 ${step === 3 ? 'stroke-slate-900 dark:stroke-white stroke-[3]' : ''}`} />
              <text x="419" y="148" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="700">MAINTENANCE</text>

              <rect x="482" y="126" width="238" height="36" rx="4" className={`fill-cyan-600 ${step === 4 ? 'stroke-slate-900 dark:stroke-white stroke-[3]' : ''}`} />
              <text x="601" y="148" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="700">RESTART &amp; NORMAL (175 mnt)</text>

              <text x="370" y="184" textAnchor="middle" className="fill-red-700 font-mono text-[9px] font-semibold dark:fill-red-400">
                Total Unplanned Downtime = 65 mnt (Tunggu + Perbaikan + Restart)
              </text>
            </svg>
          );
        }}
      />
    </VisualFrame>
  );
}

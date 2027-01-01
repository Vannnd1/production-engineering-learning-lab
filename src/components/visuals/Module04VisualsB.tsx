import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { calculateMaintenanceKpis } from '../../utils/calculations';
import { INDUSTRIAL_ASSETS } from '../../data/visuals/industrialAssets';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import { WorkOrderLifecycleDiagram } from '../diagrams/MaintenanceDiagrams';
import {
  InteractiveVisualViewport,
  ProcessFlowDiagram,
  RealisticHotspotViewer,
  VisualFrame,
} from './index';

/**
 * m04-l07 — REALISTIC 3D Preventive Maintenance Inspection Map (Conveyor + Motor Reference)
 */
const PM_POINTS = [
  { id: 'roller', xPct: 27, yPct: 58, label: 'Roller & Bearing', shortCode: '1', freq: 'Mingguan', check: 'Amati suara abnormal, getaran, suhu bearing, serta kondisi pelumasan terjadwal.' },
  { id: 'belt', xPct: 34, yPct: 39, label: 'Belt & Tension', shortCode: '2', freq: 'Harian / Mingguan', check: 'Periksa retak, aus, mis-tracking, dan ketegangan sabuk PVC conveyor.' },
  { id: 'estop', xPct: 38, yPct: 47, label: 'E-Stop & Guard', shortCode: '3', freq: 'Harian', check: 'Uji fungsi tombol Emergency Stop dan pengunci pintu safety guard oleh personel berwenang.' },
  { id: 'sensor', xPct: 56, yPct: 40, label: 'Sensor & Bracket', shortCode: '4', freq: 'Mingguan', check: 'Bersihkan lensa photoelectric, cek jarak proximity, dan pastikan baut bracket tidak kendur.' },
  { id: 'motor', xPct: 80, yPct: 43, label: 'Gearmotor & Gearbox', shortCode: '5', freq: 'Bulanan', check: 'Periksa suhu housing motor, kisi kipas pendingin, serta indikasi rembesan oli gearbox.' },
];

export function PreventiveMaintenanceMapVisual() {
  const [activeId, setActiveId] = useState('roller');
  const active = PM_POINTS.find((p) => p.id === activeId) ?? PM_POINTS[0];

  return (
    <VisualFrame
      title="Peta Titik Inspeksi Preventive Maintenance (PM) pada Mesin Nyata"
      subtitle="Klik setiap titik pemeriksaan pada model 3D conveyor industri untuk mempelajari jadwal & aspek inspeksi TBM/CBM."
      visualType="3D Inspection Map · Interactive"
      conceptualBadge="Visual 3D Edukatif"
      relationshipNote="Temuan awal pada checklist PM langsung diubah menjadi Work Order Corrective Maintenance sebelum memicu henti total."
    >
      <div className="space-y-3">
        <RealisticHotspotViewer
          src={INDUSTRIAL_ASSETS.industrialConveyor3d}
          alt="Peta titik inspeksi preventive maintenance pada conveyor industri 3D"
          title="Titik Inspeksi PM — Conveyor Industri"
          assetBadge="PM Inspection Map · 3D"
          aspectRatio="16 / 9"
          selectedId={activeId}
          onSelect={setActiveId}
          enable3dTilt
          hotspots={PM_POINTS.map((p, idx) => ({
            id: p.id,
            label: p.label,
            shortCode: p.shortCode,
            xPct: p.xPct,
            yPct: p.yPct,
            tone: idx === 2 ? 'red' : idx === 4 ? 'amber' : 'green',
            labelAlign: idx === 0 ? 'left' : idx === 1 ? 'top' : idx === 2 ? 'left' : idx === 3 ? 'top' : 'right',
          }))}
        />

        <div className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/25 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-block rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-white">
              Interval: {active.freq}
            </span>
            <p className="mt-1 font-semibold text-heading">
              Titik {active.shortCode} — {active.label}
            </p>
            <p className="mt-0.5 text-body">{active.check}</p>
          </div>
          {active.id === 'motor' && (
            <img
              src={INDUSTRIAL_ASSETS.electricMotorCutaway}
              alt="Referensi cutaway internal motor listrik untuk inspeksi PM"
              loading="lazy"
              decoding="async"
              className="h-16 w-24 shrink-0 rounded-md border border-border-subtle bg-[#f4f6f9] object-contain"
            />
          )}
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l08 — Corrective & Breakdown Maintenance Flow (Conceptual Diagnosis & Repair Scene)
 */
export function CorrectiveMaintenanceFlowVisual() {
  return (
    <VisualFrame
      title="Alur Corrective & Breakdown Maintenance (Diagnosis → Perbaikan → Verifikasi)"
      subtitle="Problem Detected → Work Order → Diagnosis (LOTO) → Repair → Verification → Close."
      visualType="Industrial Process Flow · Diagnosis"
      relationshipNote="Tahap Verification memastikan mesin benar-benar aman dan stabil sebelum Work Order ditutup (Close)."
    >
      <div className="space-y-4">
        {/* Conceptual Technician Diagnosis Strip */}
        <div className="grid gap-3 rounded-xl border border-border-subtle bg-slate-50/80 p-3.5 text-xs dark:bg-slate-900/60 sm:grid-cols-[auto_1fr] sm:items-center">
          <div className="flex items-center justify-center gap-2 rounded-lg border border-border-subtle bg-[#f4f6f9] p-2 dark:bg-slate-950">
            <img
              src={INDUSTRIAL_ASSETS.plcPanel3d}
              alt="Panel kontrol PLC sebagai objek diagnosis teknisi berwenang"
              loading="lazy"
              decoding="async"
              className="h-20 w-24 rounded object-contain"
            />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[10px] font-bold uppercase text-amber-700 dark:text-amber-400">
              Gambaran Konseptual Aktivitas Teknisi Berwenang
            </p>
            <p className="font-semibold text-heading">Diagnosis Aman Berbasis Fakta &amp; Panel Terisolasi</p>
            <p className="leading-relaxed text-body">
              Teknisi mengenakan APD lengkap (helm, kacamata keselamatan, sarung tangan sesuai bahaya) memeriksa LED status input/output PLC, terminal kabel, dan kode alarm sebelum mengganti atau menyetel komponen. Intern PE mengamati kronologi dari luar garis aman.
            </p>
          </div>
        </div>

        <ProcessFlowDiagram
          steps={[
            { id: 'det', code: '01', title: 'Problem Detected', shortDesc: 'Gejala / henti', detail: 'Operator atau sensor mendeteksi gangguan, menghentikan mesin secara aman, dan melapor ke leader.', tone: 'red' },
            { id: 'wo', code: '02', title: 'Work Order', shortDesc: 'Catat Asset & gejala', detail: 'Permintaan kerja resmi dibuka lengkap dengan ID mesin, jam kejadian, dan prioritas.', tone: 'blue' },
            { id: 'diag', code: '03', title: 'Diagnosis', shortDesc: 'Cek fakta & LOTO', detail: 'Teknisi berwenang menerapkan pengamanan energi bila perlu lalu mencari penyebab kerusakan.', tone: 'amber' },
            { id: 'rep', code: '04', title: 'Repair', shortDesc: 'Ganti/setel part', detail: 'Perbaikan dilakukan teknisi berwenang menggunakan suku cadang yang sesuai spesifikasi.', tone: 'amber' },
            { id: 'ver', code: '05', title: 'Verification', shortDesc: 'Uji jalan aman', detail: 'Guard ditutup kembali, dilakukan uji operasi dan pemeriksaan kualitas sampel awal bersama QC.', tone: 'blue' },
            { id: 'cls', code: '06', title: 'Close', shortDesc: 'Dokumentasi log', detail: 'Riwayat kerusakan, part diganti, durasi henti, dan catatan pencegahan disimpan ke histori.', tone: 'green' },
          ]}
        />
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l09 — Industrial CMMS Work Order Management Interface + Weekly Maintenance Calendar
 */
export function MaintenanceScheduleWoVisual() {
  const [filter, setFilter] = useState<'all' | 'PM' | 'CM' | 'overdue'>('all');
  const woRows = [
    { id: 'WO-101', day: 'Sen', asset: 'CONV-LINE-A', type: 'PM', task: 'Inspeksi belt & tension', status: 'Scheduled', cls: 'bg-emerald-600' },
    { id: 'WO-102', day: 'Sel', asset: 'DOOR-JIG-02', type: 'CM', task: 'Cek bracket sensor pintu', status: 'In Progress', cls: 'bg-amber-500' },
    { id: 'WO-103', day: 'Rab', asset: 'PRESS-01', type: 'CM', task: 'Ganti seal hidrolik bocor', status: 'OVERDUE', cls: 'bg-red-600' },
    { id: 'WO-104', day: 'Kam', asset: 'AIR-COMP-01', type: 'PM', task: 'Drain kondensat FRL & cek gauge', status: 'Scheduled', cls: 'bg-emerald-600' },
    { id: 'WO-105', day: 'Jum', asset: 'FOAM-JIG-01', type: 'PM', task: 'Verifikasi clamp & pembersihan nozzle', status: 'Planned', cls: 'bg-emerald-600' },
  ];

  const visible = woRows.filter((r) =>
    filter === 'all' ? true : filter === 'overdue' ? r.status === 'OVERDUE' : r.type === filter,
  );

  return (
    <VisualFrame
      title="Antarmuka Kalender Maintenance & Manajemen Work Order (CMMS Demo)"
      subtitle="Contoh tampilan pengelolaan jadwal perawatan mingguan dan tabel Work Order yang menyerupai sistem industri."
      visualType="CMMS Calendar · Work Order UI"
      conceptualBadge="Data Sintetis · Demo CMMS"
      relationshipNote="WO berstatus Overdue atau Waiting Part harus disorot pada koordinasi mingguan agar tidak berubah menjadi breakdown mendadak."
      controls={
        <div className="flex flex-wrap gap-1">
          {([
            ['all', 'Semua'],
            ['PM', 'PM'],
            ['CM', 'CM'],
            ['overdue', 'Overdue'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`rounded border px-2 py-1 font-mono text-[10px] font-medium ${filter === id ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        {/* Industrial Calendar Strip */}
        <div className="grid gap-2 sm:grid-cols-5">
          {woRows.map((c) => (
            <div key={c.id} className="rounded-lg border border-border-subtle bg-surface-muted/40 p-2.5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] font-bold uppercase text-muted">{c.day}</p>
                <span className="font-mono text-[9px] text-muted">{c.type}</span>
              </div>
              <div className="mt-1.5 rounded-md border border-border-subtle bg-surface p-2 text-[11px]">
                <span className={`inline-block rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-white ${c.cls}`}>
                  {c.id}
                </span>
                <p className="mt-1 font-medium text-heading">{c.task}</p>
                <p className="font-mono text-[9px] text-muted">{c.asset}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Realistic CMMS Work Order Table */}
        <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead className="border-b border-border-subtle bg-surface-muted/70 font-mono text-[10px] uppercase text-muted">
              <tr>
                <th className="px-3 py-2">WO ID</th>
                <th className="px-3 py-2">Asset ID</th>
                <th className="px-3 py-2">Tipe</th>
                <th className="px-3 py-2">Deskripsi Pekerjaan</th>
                <th className="px-3 py-2">Hari</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {visible.map((r) => (
                <tr key={r.id} className="hover:bg-surface-hover/60">
                  <td className="px-3 py-2 font-mono font-bold text-heading">{r.id}</td>
                  <td className="px-3 py-2 font-mono text-muted">{r.asset}</td>
                  <td className="px-3 py-2 font-mono">{r.type}</td>
                  <td className="px-3 py-2 text-body">{r.task}</td>
                  <td className="px-3 py-2">{r.day}</td>
                  <td className="px-3 py-2">
                    <span className={`inline-flex rounded px-2 py-0.5 font-mono text-[9.5px] font-bold text-white ${r.cls}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <WorkOrderLifecycleDiagram />
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l10 — MTBF & MTTR Timeline Visual
 */
export function MtbfMttrTimelineVisual() {
  const [failures, setFailures] = useState(4);
  const [totalRepair, setTotalRepair] = useState(8);
  const planned = 200;
  const kpi = calculateMaintenanceKpis({
    plannedTimeHours: planned,
    totalRepairHours: totalRepair,
    failureCount: failures,
    pmCompletedOnTime: 17,
    pmScheduledTotal: 20,
  });

  return (
    <VisualFrame
      title="Timeline Mesin: MTBF (Keandalan) & MTTR (Kecepatan Pemulihan)"
      subtitle="Memvisualisasikan selang waktu operasi antar-kerusakan (MTBF) dan rata-rata waktu perbaikan (MTTR)."
      visualType="Interactive Reliability Timeline"
      relationshipNote="MTBF tinggi berarti mesin jarang rusak; MTTR rendah berarti ketika rusak, mesin cepat pulih kembali ke kondisi aman."
      controls={
        <div className="flex flex-wrap gap-3 text-[11px] text-heading">
          <label className="flex items-center gap-1.5">
            <span>Frekuensi Gagal: <strong className="font-mono">{failures}×</strong></span>
            <input type="range" min={1} max={10} value={failures} onChange={(e) => setFailures(Number(e.target.value))} className="w-16 accent-blue-600" />
          </label>
          <label className="flex items-center gap-1.5">
            <span>Total Repair: <strong className="font-mono">{totalRepair} jam</strong></span>
            <input type="range" min={2} max={40} value={totalRepair} onChange={(e) => setTotalRepair(Number(e.target.value))} className="w-16 accent-amber-500" />
          </label>
        </div>
      }
    >
      <div className="space-y-3">
        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-3 dark:bg-slate-900/70">
          <svg viewBox="0 0 740 120" className="h-auto w-full min-w-[540px]" role="img" aria-label="Timeline MTBF dan MTTR">
            <rect x="20" y="42" width="160" height="32" rx="4" className="fill-emerald-600" />
            <text x="100" y="62" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">OPERASI (MTBF)</text>
            <rect x="184" y="42" width="44" height="32" rx="4" className="fill-red-600" />
            <text x="206" y="62" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">MTTR</text>

            <rect x="232" y="42" width="160" height="32" rx="4" className="fill-emerald-600" />
            <text x="312" y="62" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">OPERASI (MTBF)</text>
            <rect x="396" y="42" width="44" height="32" rx="4" className="fill-red-600" />
            <text x="418" y="62" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">MTTR</text>

            <rect x="444" y="42" width="160" height="32" rx="4" className="fill-emerald-600" />
            <text x="524" y="62" textAnchor="middle" className="fill-white font-mono text-[9.5px] font-bold">OPERASI (MTBF)</text>
            <rect x="608" y="42" width="44" height="32" rx="4" className="fill-red-600" />
            <text x="630" y="62" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">MTTR</text>

            <rect x="656" y="42" width="64" height="32" rx="4" className="fill-emerald-600" />

            <text x="100" y="28" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-bold dark:fill-emerald-300">Makin panjang makin baik ↑</text>
            <text x="418" y="98" textAnchor="middle" className="fill-red-700 font-mono text-[9px] font-bold dark:fill-red-300">Makin singkat makin baik ↓</text>
          </svg>
        </div>

        <div className="grid gap-3 text-center text-xs sm:grid-cols-3">
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/25">
            <p className="font-mono text-[10px] text-muted">MTBF (Operating ÷ Failures)</p>
            <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">
              {kpi.mtbfHours !== null ? `${kpi.mtbfHours.toFixed(1)} jam` : '—'}
            </p>
          </div>
          <div className="rounded-lg border border-red-200 bg-red-50/50 p-3 dark:border-red-900 dark:bg-red-950/25">
            <p className="font-mono text-[10px] text-muted">MTTR (Repair ÷ Failures)</p>
            <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">
              {kpi.mttrHours !== null ? `${kpi.mttrHours.toFixed(2)} jam` : '—'}
            </p>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3 dark:border-blue-900 dark:bg-blue-950/25">
            <p className="font-mono text-[10px] text-muted">Downtime Rate</p>
            <p className="mt-1 font-mono text-lg font-bold text-heading tabular-nums">
              {kpi.downtimeRatePct !== null ? `${kpi.downtimeRatePct.toFixed(1)}%` : '—'}
            </p>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l11 — Maintenance Documentation & 7-Day Follow-up Flow
 */
export function MaintenanceDocumentationFlowVisual() {
  return (
    <VisualFrame
      title="Alur Dokumentasi 5W1H, Machine History Log & Follow-up 7 Hari"
      subtitle="Memastikan pengetahuan perbaikan tidak hilang saat pergantian shift dan gangguan berulang terdeteksi."
      visualType="Process Flow Diagram"
      relationshipNote="Machine History Log yang konsisten memudahkan analisis Pareto kerusakan dan penentuan interval PM yang tepat."
    >
      <ProcessFlowDiagram
        steps={[
          { id: 'log', code: '5W1H', title: 'Catat Kejadian', shortDesc: 'Asset, gejala, waktu', detail: 'Tulis fakta spesifik (What, Where, When, Who, Why sementara, How action) — hindari catatan samar seperti "rusak".', tone: 'blue' },
          { id: 'handover', code: 'HO', title: 'Handover Shift', shortDesc: 'Status terbuka/selesai', detail: 'Informasikan WO yang belum tuntas, part yang ditunggu, dan risiko yang perlu diawasi shift berikutnya.', tone: 'amber' },
          { id: 'fu', code: 'H+7', title: 'Follow-up 7 Hari', shortDesc: 'Cek kambuh / tidak', detail: 'Pantau apakah alarm atau henti yang sama muncul kembali dalam 7 hari setelah perbaikan.', tone: 'green' },
          { id: 'rev', code: 'REV', title: 'Update PM / RCA', shortDesc: 'Cegah berulang', detail: 'Jika berulang, eskalasikan untuk evaluasi RCA dan usulan pembaruan checklist PM.', tone: 'blue' },
        ]}
        loopLabel="Umpan balik histori mesin ke jadwal Preventive Maintenance"
      />
    </VisualFrame>
  );
}

/**
 * m04-l12 — LOTO 3D-Shaded Industrial Disconnect Switch, Lockout Hasp, Padlock & Danger Tag
 */
export function LotoIsolationVisual() {
  return (
    <VisualFrame
      title="Konsep Fisik Isolasi Energi & Lockout/Tagout (LOTO)"
      subtitle="Visualisasi disconnect switch listrik, katup pneumatik, pengunci hasp + gembok keselamatan, dan tag peringatan."
      visualType="3D-Shaded Safety Illustration"
      conceptualBadge="Edukasi Konseptual · Bukan Instruksi LOTO Mandiri"
      relationshipNote="Tombol Emergency Stop TIDAK menggantikan isolasi fisik energi. Pelaksanaan LOTO di pabrik hanya dilakukan personel berwenang (authorized personnel)."
    >
      <div className="space-y-3">
        <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            Ilustrasi ini menjelaskan konsep keselamatan secara umum (referensi OSHA 29 CFR 1910.147). Intern PE <strong>tidak diperbolehkan</strong> melakukan isolasi energi atau membuka gembok LOTO tanpa izin &amp; kualifikasi resmi.
          </span>
        </div>

        <InteractiveVisualViewport title="Ilustrasi Fisik LOTO Disconnect & Padlock" hasLabelToggle={false} surfaceClassName="bg-[#0F172A]">
          {() => (
            <svg viewBox="0 0 760 225" className="h-auto w-full p-1 sm:p-2" role="img" aria-label="Ilustrasi 3D disconnect switch, isolation valve, lockout hasp, padlock dan danger tag LOTO">
              <IndustrialSvgDefs prefix="loto" />
              {/* Energy Sources */}
              <rect x="16" y="34" width="148" height="126" rx="8" fill="#450a0a" stroke="#dc2626" strokeWidth="1.8" />
              <text x="90" y="56" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontFamily="monospace" fontWeight="700">SUMBER ENERGI</text>
              {['Listrik (Panel 380V*)', 'Pneumatik (Udara)', 'Hidrolik (Oli)', 'Mekanis / Pegas', 'Termal / Kimia'].map((e, i) => (
                <text key={e} x="90" y={78 + i * 16} textAnchor="middle" fill="#fee2e2" fontSize="9">{e}</text>
              ))}

              <line x1="164" y1="97" x2="224" y2="97" stroke="#ef4444" strokeWidth="4.5" className="anim-flow-fast" />

              {/* Realistic Metal Disconnect Box */}
              <g filter="url(#loto-shadow)">
                <rect x="224" y="28" width="146" height="138" rx="8" fill="url(#loto-steel)" stroke="#334155" strokeWidth="2" />
                <rect x="236" y="40" width="122" height="114" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
                {/* Red/Yellow rotary disconnect handle turned OFF */}
                <rect x="272" y="64" width="50" height="50" rx="6" fill="#facc15" stroke="#854d0e" strokeWidth="1.5" />
                <rect x="279" y="83" width="36" height="12" rx="2" fill="#dc2626" />
                <text x="297" y="138" textAnchor="middle" fill="#0f172a" fontSize="9" fontFamily="monospace" fontWeight="700">DISCONNECT OFF</text>
              </g>

              {/* Lockout Hasp + Red Safety Padlock + Danger Tag */}
              <line x1="370" y1="97" x2="432" y2="97" stroke="#475569" strokeWidth="3.5" strokeDasharray="5 4" />
              <g filter="url(#loto-shadow)">
                <rect x="432" y="28" width="166" height="138" rx="8" fill="#132036" stroke="#2563eb" strokeWidth="2" />
                {/* Hasp jaws */}
                <circle cx="482" cy="70" r="14" fill="none" stroke="#cbd5e1" strokeWidth="4" />
                {/* Shackle + Red safety padlock */}
                <path d="M470 96 V82 A12 12 0 0 1 494 82 V96" fill="none" stroke="url(#loto-chrome)" strokeWidth="4.5" />
                <rect x="462" y="96" width="40" height="36" rx="5" fill="#dc2626" stroke="#fecaca" strokeWidth="1.4" />
                <circle cx="482" cy="112" r="3" fill="#0f172a" />
                <rect x="480" y="114" width="4" height="7" fill="#0f172a" />
                {/* White/Red/Yellow Danger Tagout Card */}
                <rect x="524" y="64" width="54" height="68" rx="4" fill="#ffffff" stroke="#dc2626" strokeWidth="2" />
                <rect x="524" y="64" width="54" height="18" rx="2" fill="#dc2626" />
                <text x="551" y="76" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="monospace" fontWeight="700">DANGER</text>
                <line x1="532" y1="94" x2="570" y2="94" stroke="#94a3b8" strokeWidth="2" />
                <line x1="532" y1="104" x2="570" y2="104" stroke="#94a3b8" strokeWidth="2" />
                <line x1="532" y1="114" x2="562" y2="114" stroke="#94a3b8" strokeWidth="2" />
                <text x="515" y="152" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="monospace" fontWeight="700">1 Orang = 1 Gembok</text>
              </g>

              {/* Verified Zero Energy State */}
              <line x1="598" y1="97" x2="628" y2="97" stroke="#10b981" strokeWidth="3.5" strokeDasharray="4 3" />
              <rect x="628" y="42" width="116" height="110" rx="8" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
              <text x="686" y="84" textAnchor="middle" fill="#d1fae5" fontSize="11" fontWeight="700">MESIN</text>
              <text x="686" y="102" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace" fontWeight="700">ZERO ENERGY</text>
              <text x="686" y="122" textAnchor="middle" fill="#a7f3d0" fontSize="8">(Terverifikasi)</text>

              <text x="380" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
                6 Tahap Konseptual: 1. Persiapan → 2. Shutdown → 3. Isolasi → 4. Lock &amp; Tag → 5. Buang Energi Sisa → 6. Verifikasi Try-Out
              </text>
            </svg>
          )}
        </InteractiveVisualViewport>
      </div>
    </VisualFrame>
  );
}

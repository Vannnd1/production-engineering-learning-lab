import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { calculateMaintenanceKpis } from '../../utils/calculations';
import { WorkOrderLifecycleDiagram } from '../diagrams/MaintenanceDiagrams';
import { ProcessFlowDiagram, VisualFrame } from './index';

/**
 * m04-l07 — Preventive Maintenance Machine Inspection Map
 */
const PM_POINTS = [
  { id: 'belt', x: 168, y: 92, label: 'Belt & Tension', check: 'Cek retak, selip, dan ketegangan sabuk secara berkala.' },
  { id: 'bearing', x: 266, y: 122, label: 'Bearing & Suhu', check: 'Amati suara abnormal, getaran, serta pelumasan terjadwal.' },
  { id: 'frl', x: 376, y: 58, label: 'FRL & Tekanan', check: 'Buang kondensat air filter & pastikan tekanan gauge stabil.' },
  { id: 'sensor', x: 484, y: 84, label: 'Sensor & Kabel', check: 'Bersihkan lensa/ujung sensor & pastikan bracket tidak kendur.' },
  { id: 'guard', x: 582, y: 112, label: 'Guard & Interlock', check: 'Uji fungsi pintu pelindung & tombol E-Stop oleh personel berwenang.' },
];

export function PreventiveMaintenanceMapVisual() {
  const [activeId, setActiveId] = useState('belt');
  const active = PM_POINTS.find((p) => p.id === activeId) ?? PM_POINTS[0];

  return (
    <VisualFrame
      title="Peta Titik Inspeksi Preventive Maintenance (PM) pada Mesin Industri"
      subtitle="Klik setiap titik pemeriksaan untuk memahami aspek TBM/CBM yang dipantau secara berkala."
      visualType="Interactive Inspection Map"
      relationshipNote="Temuan awal pada checklist PM langsung diubah menjadi Work Order Corrective Maintenance sebelum memicu henti total."
    >
      <div className="space-y-3">
        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
          <svg viewBox="0 0 700 185" className="h-auto w-full min-w-[520px]" role="img" aria-label="Peta titik inspeksi preventive maintenance pada mesin">
            {/* Simplified generic conveyor/machine silhouette */}
            <rect x="76" y="70" width="548" height="72" rx="10" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="1.8" />
            <rect x="96" y="142" width="32" height="24" className="fill-slate-500" />
            <rect x="572" y="142" width="32" height="24" className="fill-slate-500" />
            <rect x="348" y="34" width="56" height="36" rx="4" className="fill-blue-100 stroke-blue-500 dark:fill-blue-950" strokeWidth="1.4" />

            {PM_POINTS.map((p, idx) => {
              const sel = p.id === activeId;
              return (
                <g key={p.id} onClick={() => setActiveId(p.id)} className="cursor-pointer">
                  <circle cx={p.x} cy={p.y} r={sel ? 16 : 13} className={sel ? 'fill-emerald-600 stroke-white stroke-[3]' : 'fill-blue-600 stroke-white stroke-[2]'} />
                  <text x={p.x} y={p.y + 4} textAnchor="middle" className="fill-white font-mono text-[10px] font-bold">
                    {idx + 1}
                  </text>
                  <text x={p.x} y={p.y + 28} textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-semibold dark:fill-slate-100">
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 px-3.5 py-2.5 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/25">
          <strong className="text-heading">Titik {PM_POINTS.indexOf(active) + 1} — {active.label}:</strong>{' '}
          <span className="text-body">{active.check}</span>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m04-l08 — Corrective & Breakdown Maintenance Flow
 */
export function CorrectiveMaintenanceFlowVisual() {
  return (
    <VisualFrame
      title="Alur Corrective & Breakdown Maintenance"
      subtitle="Problem Detected → Work Order → Diagnosis → Repair → Verification → Close."
      visualType="Process Flow Diagram"
      relationshipNote="Tahap Verification memastikan mesin benar-benar aman dan stabil sebelum Work Order ditutup (Close)."
    >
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
    </VisualFrame>
  );
}

/**
 * m04-l09 — Maintenance Schedule Calendar + Work Order Lifecycle
 */
export function MaintenanceScheduleWoVisual() {
  const calendar = [
    { day: 'Sen', items: [{ id: 'WO-101', t: 'PM Conveyor A', cls: 'bg-emerald-600' }] },
    { day: 'Sel', items: [{ id: 'WO-102', t: 'CM Sensor Pintu', cls: 'bg-amber-500' }] },
    { day: 'Rab', items: [{ id: 'WO-103', t: 'OVERDUE: Seal Press', cls: 'bg-red-600' }] },
    { day: 'Kam', items: [{ id: 'WO-104', t: 'PM Compressor', cls: 'bg-emerald-600' }] },
    { day: 'Jum', items: [{ id: 'WO-105', t: 'PM Jig Foaming', cls: 'bg-emerald-600' }] },
  ];

  return (
    <VisualFrame
      title="Kalender Maintenance Mingguan & Siklus Hidup Work Order (Sintetis)"
      subtitle="Menghubungkan perencanaan jadwal mingguan dengan pemantauan status dan aging backlog Work Order."
      visualType="Schedule Calendar · Lifecycle Diagram"
      relationshipNote="WO berstatus Overdue atau Waiting Part harus disorot pada koordinasi mingguan agar tidak berubah menjadi breakdown mendadak."
    >
      <div className="space-y-4">
        <div className="grid gap-2 sm:grid-cols-5">
          {calendar.map((c) => (
            <div key={c.day} className="rounded-lg border border-border-subtle bg-surface-muted/40 p-2.5">
              <p className="font-mono text-[10px] font-bold uppercase text-muted">{c.day}</p>
              {c.items.map((it) => (
                <div key={it.id} className="mt-1.5 rounded-md border border-border-subtle bg-surface p-2 text-[11px]">
                  <span className={`inline-block rounded px-1.5 py-0.5 font-mono text-[9px] font-bold text-white ${it.cls}`}>
                    {it.id}
                  </span>
                  <p className="mt-1 font-medium text-heading">{it.t}</p>
                </div>
              ))}
            </div>
          ))}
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

        <div className="grid gap-3 sm:grid-cols-3 text-center text-xs">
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
 * m04-l12 — LOTO Conceptual Diagram (Energy Sources, Isolation Point, Padlock & Tag)
 */
export function LotoIsolationVisual() {
  return (
    <VisualFrame
      title="Konsep Isolasi Energi & Lockout/Tagout (LOTO)"
      subtitle="Memvisualisasikan sumber energi berbahaya, titik isolasi (isolation point), serta perangkat penguncian gembok dan tag."
      visualType="Safety Conceptual Illustration"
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

        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A] p-3">
          <svg viewBox="0 0 760 205" className="h-auto w-full min-w-[580px]" role="img" aria-label="Ilustrasi sumber energi, isolation point, padlock dan tag LOTO">
            {/* Energy Sources */}
            <rect x="18" y="34" width="150" height="118" rx="8" fill="#450A0A" stroke="#DC2626" strokeWidth="1.6" />
            <text x="93" y="56" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontFamily="monospace" fontWeight="700">SUMBER ENERGI</text>
            {['Listrik (Motor/Panel)', 'Pneumatik (Udara)', 'Hidrolik (Oli)', 'Mekanis / Pegas', 'Termal / Kimia'].map((e, i) => (
              <text key={e} x="93" y={76 + i * 15} textAnchor="middle" fill="#FEE2E2" fontSize="9">{e}</text>
            ))}

            {/* Energy path -> blocked */}
            <line x1="168" y1="93" x2="262" y2="93" stroke="#EF4444" strokeWidth="4" className="anim-flow-fast" />

            {/* Isolation Point */}
            <rect x="262" y="34" width="166" height="118" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
            <text x="345" y="56" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontFamily="monospace" fontWeight="700">ISOLATION POINT</text>
            <text x="345" y="74" textAnchor="middle" fill="#CBD5E1" fontSize="9">Disconnect Switch / Valve</text>
            {/* Switch open visual */}
            <line x1="292" y1="108" x2="328" y2="108" stroke="#94A3B8" strokeWidth="3.5" />
            <line x1="328" y1="108" x2="362" y2="86" stroke="#F59E0B" strokeWidth="3.5" />
            <line x1="364" y1="108" x2="400" y2="108" stroke="#94A3B8" strokeWidth="3.5" />
            <text x="345" y="132" textAnchor="middle" fill="#FCD34D" fontSize="8.5" fontFamily="monospace">POSISI TERPUTUS (OFF)</text>

            {/* Lock & Tag attached */}
            <line x1="428" y1="93" x2="478" y2="93" stroke="#475569" strokeWidth="3" strokeDasharray="5 4" />
            <rect x="478" y="34" width="128" height="118" rx="8" fill="#132036" stroke="#2563EB" strokeWidth="2" />
            {/* Padlock icon */}
            <path d="M522 82 V70 A12 12 0 0 1 546 70 V82" fill="none" stroke="#FDE68A" strokeWidth="4" />
            <rect x="514" y="82" width="40" height="32" rx="5" fill="#DC2626" stroke="#FEE2E2" strokeWidth="1.2" />
            <text x="534" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="monospace" fontWeight="700">LOCK</text>
            <rect x="562" y="76" width="30" height="44" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.2" />
            <text x="577" y="96" textAnchor="middle" fill="#78350F" fontSize="7" fontFamily="monospace" fontWeight="700">TAG</text>
            <text x="542" y="136" textAnchor="middle" fill="#93C5FD" fontSize="8.5" fontFamily="monospace">1 Orang = 1 Gembok</text>

            {/* Safe Machine */}
            <line x1="606" y1="93" x2="634" y2="93" stroke="#10B981" strokeWidth="3" strokeDasharray="4 3" />
            <rect x="634" y="48" width="108" height="90" rx="8" fill="#064E3B" stroke="#10B981" strokeWidth="1.8" />
            <text x="688" y="86" textAnchor="middle" fill="#D1FAE5" fontSize="10" fontWeight="700">MESIN</text>
            <text x="688" y="102" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace">ZERO ENERGY</text>
            <text x="688" y="118" textAnchor="middle" fill="#A7F3D0" fontSize="8">(Terverifikasi)</text>

            <text x="380" y="182" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="monospace">
              6 Tahap Konseptual: 1. Persiapan → 2. Shutdown → 3. Isolasi → 4. Lock &amp; Tag → 5. Buang Energi Sisa → 6. Verifikasi Try-Out
            </text>
          </svg>
        </div>
      </div>
    </VisualFrame>
  );
}

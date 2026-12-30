import { useState } from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';

interface CycleStage {
  id: number;
  label: string;
  shortDesc: string;
  peFocus: string;
  example: string;
  accent: string;
}

const PC_STAGES: CycleStage[] = [
  {
    id: 0,
    label: '1. Plan (Rencana)',
    shortDesc: 'Target shift, urutan model & 4M',
    peFocus: 'Verifikasi target selaras dengan kapasitas aktual, waktu changeover, dan slot Preventive Maintenance.',
    example: 'Target shift: 500 unit (jadwal rilis sebelum shift mulai).',
    accent: '#2563EB',
  },
  {
    id: 1,
    label: '2. Monitor (Pantau)',
    shortDesc: 'Output, defect & henti per jam',
    peFocus: 'Pastikan data dicatat akurat, lengkap, tepat waktu, dan konsisten satuannya (menit/jam).',
    example: 'Papan per jam / dashboard mencatat output kumulatif, 18 defect, & 65 mnt downtime.',
    accent: '#06B6D4',
  },
  {
    id: 2,
    label: '3. Detect Variance',
    shortDesc: 'Bandingkan aktual vs target',
    peFocus: 'Hitung Variance, Achievement, & Good Output; catat data tambahan yang masih kurang sebelum menyimpulkan.',
    example: 'Aktual 420 vs Target 500 → Variance −80 unit (402 Good Output / −98 unit baik).',
    accent: '#F59E0B',
  },
  {
    id: 3,
    label: '4. Escalate & Follow-up',
    shortDesc: 'Koordinasi & umpan balik shift',
    peFocus: 'Susun ringkasan faktual bagi pembimbing & leader; pantau apakah isu kembali berulang di shift berikutnya.',
    example: 'Rekap Pareto downtime/defect → eskalasi ke Maintenance/QC → handover shift.',
    accent: '#16A34A',
  },
];

/**
 * Siklus Pengendalian Produksi (Production Control Closed-Loop Cycle)
 */
export function ProductionControlCycleDiagram() {
  const [active, setActive] = useState<number>(2);
  const current = PC_STAGES[active];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
          Klik tahap untuk melihat peran Production Engineering
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PC_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActive(stage.id)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                active === stage.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A] p-3">
        <svg
          viewBox="0 0 760 220"
          className="h-auto w-full min-w-[600px]"
          role="img"
          aria-label="Diagram siklus tertutup Pengendalian Produksi: Plan, Monitor, Detect Variance, Escalate dan Follow-up"
        >
          <defs>
            <marker
              id="pc-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748B" />
            </marker>
            <marker
              id="pc-arrow-cyan"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#06B6D4" />
            </marker>
          </defs>

          {/* Subtle grid */}
          <rect x="0" y="0" width="760" height="220" fill="#0F172A" />
          <path
            d="M0 110 H760 M190 0 V220 M380 0 V220 M570 0 V220"
            stroke="#1E293B"
            strokeWidth="1"
          />

          {/* Forward connectors */}
          <line x1="176" y1="90" x2="204" y2="90" stroke="#64748B" strokeWidth="2.5" markerEnd="url(#pc-arrow)" />
          <line x1="366" y1="90" x2="394" y2="90" stroke="#64748B" strokeWidth="2.5" markerEnd="url(#pc-arrow)" />
          <line x1="556" y1="90" x2="584" y2="90" stroke="#64748B" strokeWidth="2.5" markerEnd="url(#pc-arrow)" />

          {/* Feedback loop back to Plan */}
          <path
            d="M 664 134 L 664 176 L 96 176 L 96 138"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="2"
            strokeDasharray="6 5"
            markerEnd="url(#pc-arrow-cyan)"
          />
          <rect x="262" y="162" width="236" height="24" rx="12" fill="#0F172A" stroke="#0891B2" strokeWidth="1" />
          <text x="380" y="178" textAnchor="middle" fill="#67E8F9" fontSize="11" fontFamily="monospace">
            Umpan balik ke rencana &amp; handover shift
          </text>

          {/* 4 stage boxes */}
          {PC_STAGES.map((stage, idx) => {
            const x = 16 + idx * 190;
            const isSelected = active === stage.id;
            return (
              <g
                key={stage.id}
                onClick={() => setActive(stage.id)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={x}
                  y={44}
                  width={160}
                  height={90}
                  rx="10"
                  fill={isSelected ? '#1E293B' : '#132036'}
                  stroke={isSelected ? stage.accent : '#334155'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                />
                <rect x={x} y={44} width={160} height={8} rx="4" fill={stage.accent} />
                <text
                  x={x + 80}
                  y={78}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="12"
                  fontWeight="700"
                >
                  {stage.label}
                </text>
                <text
                  x={x + 80}
                  y={100}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="10"
                >
                  {stage.shortDesc}
                </text>
                <text
                  x={x + 80}
                  y={121}
                  textAnchor="middle"
                  fill={isSelected ? '#38BDF8' : '#64748B'}
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {isSelected ? '● DIPILIH' : 'KLIK DETAIL'}
                </text>
              </g>
            );
          })}

          <text x="16" y="24" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            SIKLUS TERTUTUP PENGENDALIAN PRODUKSI (KONSEPTUAL · TEORI UMUM)
          </text>
        </svg>
      </div>

      <div className="rounded-lg border border-border-subtle bg-surface-muted/50 p-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: current.accent }}
            aria-hidden="true"
          />
          <strong className="text-heading">{current.label}</strong>
          <span className="text-muted">· {current.shortDesc}</span>
        </div>
        <p className="mt-1.5 leading-relaxed text-body">
          <strong className="text-heading">Fokus PE:</strong> {current.peFocus}
        </p>
        <p className="mt-1 font-mono text-[11px] text-muted">
          Contoh: {current.example}
        </p>
      </div>
    </div>
  );
}

interface WoStage {
  id: string;
  label: string;
  owner: string;
  meaning: string;
  peRole: string;
  color: string;
}

const WO_STAGES: WoStage[] = [
  {
    id: 'open',
    label: '1. Open',
    owner: 'Operator / Leader',
    meaning: 'Permintaan kerja baru dicatat dengan Asset ID & gejala spesifik.',
    peRole: 'Mengecek kelengkapan deskripsi gejala (bukan sekadar "rusak").',
    color: '#64748B',
  },
  {
    id: 'approved',
    label: '2. Prioritas',
    owner: 'Supervisor Maint.',
    meaning: 'Disetujui & diberi tingkat urgensi (P1 Keselamatan/Kritis, P2, P3).',
    peRole: 'Memberi konteks dampak ke bottleneck & target pengiriman.',
    color: '#2563EB',
  },
  {
    id: 'scheduled',
    label: '3. Scheduled',
    owner: 'Planner & Produksi',
    meaning: 'Suku cadang siap & jendela waktu kerja disepakati.',
    peRole: 'Memastikan jadwal PM/CM tidak bentrok dengan changeover padat.',
    color: '#06B6D4',
  },
  {
    id: 'progress',
    label: '4. In Progress',
    owner: 'Teknisi Berwenang',
    meaning: 'Pekerjaan dijalankan dengan prosedur keselamatan LOTO.',
    peRole: 'Observasi dari zona aman & catat linimasa henti bila diperlukan.',
    color: '#F59E0B',
  },
  {
    id: 'verified',
    label: '5. Verified & Follow-up',
    owner: 'Maint. + QC + PE',
    meaning: 'Uji jalan aman selesai, riwayat dicatat, dipantau 7 hari.',
    peRole: 'Meninjau apakah alarm kambuh & menghitung MTBF/MTTR/PM Compliance.',
    color: '#16A34A',
  },
];

/**
 * Siklus Hidup Work Order & KPI Maintenance
 */
export function WorkOrderLifecycleDiagram() {
  const [selectedId, setSelectedId] = useState<string>('progress');
  const [showHold, setShowHold] = useState<boolean>(true);
  const current = WO_STAGES.find((s) => s.id === selectedId) ?? WO_STAGES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {WO_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                selectedId === stage.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowHold((v) => !v)}
          className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
            showHold
              ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
              : 'border-border-subtle bg-surface text-muted'
          }`}
        >
          Jalur Waiting Part: {showHold ? 'Tampil' : 'Sembunyi'}
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A] p-3">
        <svg
          viewBox="0 0 780 230"
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-label="Diagram siklus hidup Work Order dari Open sampai Verified dan Follow-up dengan jalur Waiting Part"
        >
          <defs>
            <marker
              id="wo-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#94A3B8" />
            </marker>
            <marker
              id="wo-arrow-amber"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" fill="#F59E0B" />
            </marker>
          </defs>

          <rect x="0" y="0" width="780" height="230" fill="#0F172A" />

          <text x="16" y="24" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            SIKLUS HIDUP WORK ORDER (WO) &amp; PEMANTAUAN AGING BACKLOG
          </text>

          {/* Horizontal connectors */}
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={144 + i * 152}
              y1={86}
              x2={166 + i * 152}
              y2={86}
              stroke="#94A3B8"
              strokeWidth="2"
              markerEnd="url(#wo-arrow)"
            />
          ))}

          {/* 5 stage cards */}
          {WO_STAGES.map((stage, i) => {
            const x = 16 + i * 152;
            const active = stage.id === selectedId;
            return (
              <g
                key={stage.id}
                onClick={() => setSelectedId(stage.id)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={x}
                  y={48}
                  width={128}
                  height={76}
                  rx="9"
                  fill={active ? '#1E293B' : '#132036'}
                  stroke={active ? stage.color : '#334155'}
                  strokeWidth={active ? '2.5' : '1.5'}
                />
                <rect x={x} y={48} width={128} height={6} rx="3" fill={stage.color} />
                <text
                  x={x + 64}
                  y={80}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="10"
                  fontWeight="700"
                >
                  {stage.label}
                </text>
                <text
                  x={x + 64}
                  y={99}
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9.5"
                >
                  {stage.owner}
                </text>
                <text
                  x={x + 64}
                  y={114}
                  textAnchor="middle"
                  fill={active ? '#38BDF8' : '#64748B'}
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {active ? 'AKTIF' : 'KLIK'}
                </text>
              </g>
            );
          })}

          {/* Waiting Part / Hold branch */}
          {showHold && (
            <g>
              <path
                d="M 536 124 L 536 154"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeDasharray="4 4"
                markerEnd="url(#wo-arrow-amber)"
              />
              <path
                d="M 426 180 L 384 180 L 384 130"
                fill="none"
                stroke="#F59E0B"
                strokeWidth="2"
                strokeDasharray="4 4"
                markerEnd="url(#wo-arrow-amber)"
              />
              <rect
                x="426"
                y="156"
                width="220"
                height="48"
                rx="8"
                fill="#451A03"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              <text
                x="536"
                y="176"
                textAnchor="middle"
                fill="#FDE68A"
                fontSize="11"
                fontWeight="700"
              >
                Waiting Part / Hold
              </text>
              <text
                x="536"
                y="193"
                textAnchor="middle"
                fill="#FCD34D"
                fontSize="9.5"
                fontFamily="monospace"
              >
                Soroti aging backlog (&gt; 7–14 hari)
              </text>
            </g>
          )}

          {/* KPI Strip */}
          <rect x="16" y="160" width="330" height="44" rx="8" fill="#132036" stroke="#334155" strokeWidth="1" />
          <text x="30" y="178" fill="#67E8F9" fontSize="9.5" fontFamily="monospace" fontWeight="700">
            OUTPUT DATA KE KPI MAINTENANCE
          </text>
          <text x="30" y="194" fill="#CBD5E1" fontSize="10">
            MTBF · MTTR · PM Compliance · Downtime Rate
          </text>
        </svg>
      </div>

      <div className="rounded-lg border border-border-subtle bg-surface-muted/50 p-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: current.color }}
            aria-hidden="true"
          />
          <strong className="text-heading">{current.label}</strong>
          <span className="font-mono text-[11px] text-muted">· {current.owner}</span>
        </div>
        <p className="mt-1.5 text-body">{current.meaning}</p>
        <p className="mt-1 text-body">
          <strong className="text-heading">Peran PE Intern:</strong> {current.peRole}
        </p>
      </div>
    </div>
  );
}

const HAZARDOUS_ENERGIES = [
  { name: 'Listrik', note: 'Motor & panel' },
  { name: 'Pneumatik', note: 'Udara bertekanan' },
  { name: 'Hidrolik', note: 'Oli bertekanan' },
  { name: 'Mekanis', note: 'Pegas / gravitasi' },
  { name: 'Termal', note: 'Pemanas / panas' },
  { name: 'Kimia', note: 'Bahan PU foam' },
];

const LOTO_STEPS = [
  '1. Persiapan',
  '2. Shutdown',
  '3. Isolasi Energi',
  '4. Lock & Tag',
  '5. Buang Energi Sisa',
  '6. Verifikasi (Try-Out)',
];

/**
 * Ilustrasi Konseptual LOTO & 6 Sumber Energi Berbahaya (OSHA 29 CFR 1910.147)
 */
export function LotoConceptDiagram() {
  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Edukasi Konseptual Saja:</strong> Diagram ini merangkum konsep OSHA 29
          CFR 1910.147 dan <strong>BUKAN</strong> instruksi untuk melakukan LOTO mandiri.
          Pelaksanaan fisik hanya oleh personel berwenang (authorized personnel).
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A] p-3">
        <svg
          viewBox="0 0 780 240"
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-label="Diagram konseptual 6 energi berbahaya dan 6 tahap Lockout Tagout menurut OSHA"
        >
          <rect x="0" y="0" width="780" height="240" fill="#0F172A" />

          <text x="16" y="24" fill="#FCA5A5" fontSize="10" fontFamily="monospace" fontWeight="700">
            6 SUMBER ENERGI BERBAHAYA (HAZARDOUS ENERGY)
          </text>

          {HAZARDOUS_ENERGIES.map((e, i) => {
            const x = 16 + i * 126;
            return (
              <g key={e.name}>
                <rect
                  x={x}
                  y={36}
                  width={116}
                  height={48}
                  rx="7"
                  fill="#450A0A"
                  stroke="#DC2626"
                  strokeWidth="1.2"
                />
                <text
                  x={x + 58}
                  y={57}
                  textAnchor="middle"
                  fill="#FEE2E2"
                  fontSize="11"
                  fontWeight="700"
                >
                  {e.name}
                </text>
                <text
                  x={x + 58}
                  y={73}
                  textAnchor="middle"
                  fill="#FCA5A5"
                  fontSize="9"
                >
                  {e.note}
                </text>
              </g>
            );
          })}

          <text x="16" y="114" fill="#67E8F9" fontSize="10" fontFamily="monospace" fontWeight="700">
            6 TAHAP KONSEPTUAL LOTO (OLEH AUTHORIZED PERSONNEL)
          </text>

          {LOTO_STEPS.map((step, i) => {
            const x = 16 + i * 126;
            return (
              <g key={step}>
                <rect
                  x={x}
                  y={126}
                  width={116}
                  height={48}
                  rx="7"
                  fill="#132036"
                  stroke="#06B6D4"
                  strokeWidth="1.5"
                />
                <text
                  x={x + 58}
                  y={154}
                  textAnchor="middle"
                  fill="#F8FAFC"
                  fontSize="10"
                  fontWeight="600"
                >
                  {step}
                </text>
                {i < 5 && (
                  <line
                    x1={x + 116}
                    y1={150}
                    x2={x + 126}
                    y2={150}
                    stroke="#06B6D4"
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}

          <rect x="16" y="190" width="748" height="36" rx="7" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.2" />
          <text x="390" y="212" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="600">
            Tombol Emergency Stop TIDAK menggantikan isolasi fisik energi LOTO · Satu gembok hanya dibuka pemiliknya
          </text>
        </svg>
      </div>

      <p className="inline-flex items-center gap-1.5 text-[11px] text-muted">
        <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
        Peran intern PE: tetap di zona aman, amati linimasa henti, dan laporkan kondisi tak aman ke pembimbing atau K3.
      </p>
    </div>
  );
}

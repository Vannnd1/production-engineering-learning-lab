import { useState } from 'react';
import {
  DOOR_COMPONENT_SPECS,
  FINAL_ASSEMBLY_SPECS,
} from '../../data/visuals/module01Specs';
import { INDUSTRIAL_ASSETS, MANUFACTURER_REFS } from '../../data/visuals/industrialAssets';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import {
  BeforeAfterComparison,
  CrossSectionDiagram,
  ExplodedView,
  InteractiveComponentDiagram,
  InteractiveVisualViewport,
  MachineAnimation,
  ProcessFlowDiagram,
  VisualFrame,
} from './index';

type SheetOpId = 'mechanical-press' | 'hydraulic-press' | 'cutting' | 'bending' | 'stamping';

const SHEET_OPS: {
  id: SheetOpId;
  label: string;
  machineName: string;
  summary: string;
  keyParts: { num: number; name: string; desc: string }[];
}[] = [
  {
    id: 'mechanical-press',
    label: 'Mechanical Power Press',
    machineName: 'Mesin Power Press Mekanis (C-Frame / Eccentric Flywheel)',
    summary: 'Menggunakan flywheel, clutch, dan poros engkol untuk langkah cepat dan konsisten pada pemotongan atau punching volume tinggi.',
    keyParts: [
      { num: 1, name: 'Flywheel & Motor', desc: 'Menyimpan energi kinetik putar untuk torsi hentakan tekan.' },
      { num: 2, name: 'Ram / Slide', desc: 'Bergerak vertikal turun-naik membawa upper die.' },
      { num: 3, name: 'Upper & Lower Die', desc: 'Cetakan baja keras sesuai geometri panel/lubang.' },
      { num: 4, name: 'Bolster Plate', desc: 'Meja baja tebal ber-T-slot penahan lower die.' },
      { num: 5, name: 'Light Curtain & Guard', desc: 'Sensor pengaman optik menghentikan ram jika tangan melintas.' },
    ],
  },
  {
    id: 'hydraulic-press',
    label: 'Hydraulic Press',
    machineName: 'Mesin Press Hidrolik (H-Frame / Twin Cylinder)',
    summary: 'Menggunakan oli bertekanan tinggi untuk gaya tekan besar yang rata di seluruh langkah — ideal untuk deep drawing & forming kabinet.',
    keyParts: [
      { num: 1, name: 'Hydraulic Cylinder', desc: 'Silinder oli bertekanan tinggi mendorong ram secara halus.' },
      { num: 2, name: 'Guide Tie-Rods', desc: 'Empat kolom pemandu menjaga keselarasan vertikal.' },
      { num: 3, name: 'Upper & Lower Die', desc: 'Cetakan pembentukan kontur pelat pintu/kabinet.' },
      { num: 4, name: 'HPU & Gauge', desc: 'Tangki, pompa, relief valve, dan pengukur tekanan kerja.' },
      { num: 5, name: 'Two-Hand Console', desc: 'Tombol tekan dua tangan agar tangan operator di luar zona jepit.' },
    ],
  },
  {
    id: 'cutting',
    label: 'Cutting / Shearing',
    machineName: 'Mesin Shearing / Guillotine Sheet Metal Cutting',
    summary: 'Pisau atas miring turun memotong coil/lembaran baja menjadi blank berukuran presisi sebelum proses tekuk.',
    keyParts: [
      { num: 1, name: 'Upper Shear Blade', desc: 'Pisau baja tajam bersudut miring untuk potong halus.' },
      { num: 2, name: 'Hold-Down Clamps', desc: 'Silinder penjepit mencegah pelat bergeser saat dipotong.' },
      { num: 3, name: 'Backgauge', desc: 'Pembatas belakang otomatis penentu panjang potongan.' },
      { num: 4, name: 'Lower Blade & Bed', desc: 'Landasan pisau bawah; clearance menentukan bebas burr.' },
    ],
  },
  {
    id: 'bending',
    label: 'Bending (Press Brake)',
    machineName: 'Mesin CNC Press Brake Bending',
    summary: 'Upper V-punch menekan pelat ke V-die untuk membentuk sudut 90° dinding luar dan flensa pintu kulkas.',
    keyParts: [
      { num: 1, name: 'Ram Beam', desc: 'Balok penekan atas yang dikendalikan silinder kiri-kanan.' },
      { num: 2, name: 'Segmented V-Punch', desc: 'Pisau tekuk modular sesuai lebar kabinet.' },
      { num: 3, name: 'Multi-V Lower Die', desc: 'Alur V penentu radius tekuk dan sudut springback.' },
      { num: 4, name: 'Sheet Support Arms', desc: 'Penopang lembaran depan agar pelat panjang tetap rata.' },
    ],
  },
  {
    id: 'stamping',
    label: 'Stamping / Emboss',
    machineName: 'Stamping Die & Embossing Kontur',
    summary: 'Kombinasi forming, piercing, dan embossing rusuk penguat dalam satu atau beberapa tahapan progressive die.',
    keyParts: [
      { num: 1, name: 'Die Set Guide Pins', desc: 'Pin pemandu memastikan posisi upper/lower die presisi.' },
      { num: 2, name: 'Embossing Rib Insert', desc: 'Membentuk rusuk pengaku agar panel tipis tidak melendut.' },
      { num: 3, name: 'Piercing Punches', desc: 'Membuat lubang baut engsel dan slot kabel presisi.' },
      { num: 4, name: 'Stripper Plate', desc: 'Melepaskan panel logam rata setelah langkah tekan selesai.' },
    ],
  },
];

/**
 * m01-l06 — Realistic Sheet Metal Industrial Machines + Labeled Parts + Before/After
 */
export function SheetMetalExpandedVisual() {
  const [op, setOp] = useState<SheetOpId>('mechanical-press');
  const currentOp = SHEET_OPS.find((o) => o.id === op) ?? SHEET_OPS[0];

  const renderMachineIllustration = (id: SheetOpId, showLabels: boolean) => {
    const pin = (n: number, x: number, y: number, lbl: string, align: 'start' | 'end' = 'start') =>
      showLabels ? (
        <g key={`${id}-${n}`}>
          <circle cx={x} cy={y} r="9" className="fill-blue-600 stroke-white" strokeWidth="1.8" />
          <text x={x} y={y + 3.2} textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">{n}</text>
          <rect
            x={align === 'start' ? x + 13 : x - 13 - lbl.length * 5.2 - 10}
            y={y - 8}
            width={lbl.length * 5.2 + 10}
            height="16"
            rx="4"
            className="fill-white/95 stroke-slate-300 dark:fill-slate-900/95 dark:stroke-slate-600"
            strokeWidth="0.9"
          />
          <text
            x={align === 'start' ? x + 18 : x - 18}
            y={y + 3}
            textAnchor={align}
            className="fill-slate-900 font-mono text-[8px] font-semibold dark:fill-slate-100"
          >
            {lbl}
          </text>
        </g>
      ) : null;

    return (
      <svg viewBox="0 0 640 285" className="h-auto w-full" role="img" aria-label={currentOp.machineName}>
        <IndustrialSvgDefs prefix={`sm-${id}`} />
        {/* Floor perspective shadow */}
        <ellipse cx="320" cy="260" rx="220" ry="14" className="fill-slate-900/15 dark:fill-black/40" />

        {id === 'mechanical-press' && (
          <g filter={`url(#sm-${id}-shadow)`}>
            {/* C-Frame industrial body */}
            <path d="M220 250 L220 42 L404 42 L404 108 L296 108 L296 184 L414 184 L414 250 Z" fill={`url(#sm-${id}-machine-blue)`} stroke="#10253a" strokeWidth="2" strokeLinejoin="round" />
            {/* Side depth bevel */}
            <path d="M404 42 L434 54 L434 118 L404 108 Z" fill="#18324a" />
            <path d="M414 184 L444 192 L444 250 L414 250 Z" fill="#18324a" />
            {/* Flywheel side wheel */}
            <circle cx="212" cy="76" r="34" fill={`url(#sm-${id}-cast-dark)`} stroke="#94a3b8" strokeWidth="3" />
            <circle cx="212" cy="76" r="14" fill={`url(#sm-${id}-steel)`} />
            <circle cx="212" cy="76" r="5" fill="#1e293b" />
            {/* Slide / Ram */}
            <rect x="304" y="108" width="90" height="36" rx="2" fill={`url(#sm-${id}-steel)`} stroke="#334155" strokeWidth="1.4" />
            <rect x="300" y="108" width="8" height="44" fill={`url(#sm-${id}-brass)`} />
            <rect x="390" y="108" width="8" height="44" fill={`url(#sm-${id}-brass)`} />
            {/* Upper & Lower die + Sheet */}
            <rect x="312" y="144" width="74" height="14" fill={`url(#sm-${id}-cast-dark)`} />
            <rect x="292" y="160" width="114" height="4" fill="#38bdf8" />
            <rect x="312" y="165" width="74" height="16" fill={`url(#sm-${id}-cast-dark)`} />
            {/* T-slot bolster plate */}
            <rect x="288" y="181" width="128" height="14" fill={`url(#sm-${id}-steel)`} stroke="#334155" strokeWidth="1.2" />
            <line x1="288" y1="186" x2="416" y2="186" stroke="#334155" strokeWidth="1" />
            {/* Light curtain yellow bar */}
            <rect x="424" y="114" width="10" height="72" rx="2" fill="#eab308" stroke="#854d0e" strokeWidth="1.2" />
            {[124, 138, 152, 166, 178].map((y) => (
              <line key={y} x1="424" y1={y} x2="298" y2={y} stroke="#ef4444" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.7" />
            ))}
            {/* Control pedestal */}
            <rect x="478" y="168" width="12" height="86" fill={`url(#sm-${id}-cast-dark)`} />
            <rect x="462" y="156" width="46" height="22" rx="4" fill={`url(#sm-${id}-steel)`} stroke="#334155" strokeWidth="1.2" />
            <circle cx="474" cy="167" r="4" fill="#22c55e" />
            <circle cx="485" cy="167" r="4.5" fill="#dc2626" />
            <circle cx="496" cy="167" r="4" fill="#22c55e" />
            {pin(1, 182, 74, 'Flywheel & Clutch', 'end')}
            {pin(2, 350, 124, 'Ram / Slide (Gibs)', 'start')}
            {pin(3, 352, 162, 'Upper & Lower Die', 'end')}
            {pin(4, 344, 191, 'Bolster T-Slot', 'end')}
            {pin(5, 434, 134, 'Safety Light Curtain', 'start')}
          </g>
        )}

        {id === 'hydraulic-press' && (
          <g filter={`url(#sm-${id}-shadow)`}>
            {/* H-Frame Crown + Base */}
            <rect x="196" y="42" width="248" height="44" rx="4" fill={`url(#sm-${id}-machine-blue)`} stroke="#10253a" strokeWidth="2" />
            <rect x="196" y="206" width="248" height="48" rx="4" fill={`url(#sm-${id}-machine-blue)`} stroke="#10253a" strokeWidth="2" />
            {/* 4 Chrome Tie-Rods */}
            <rect x="212" y="86" width="18" height="120" fill={`url(#sm-${id}-chrome)`} stroke="#475569" strokeWidth="1" />
            <rect x="410" y="86" width="18" height="120" fill={`url(#sm-${id}-chrome)`} stroke="#475569" strokeWidth="1" />
            {/* Dual hydraulic cylinders above crown */}
            <rect x="262" y="16" width="40" height="44" rx="3" fill={`url(#sm-${id}-cast-dark)`} stroke="#1e293b" strokeWidth="1.5" />
            <rect x="338" y="16" width="40" height="44" rx="3" fill={`url(#sm-${id}-cast-dark)`} stroke="#1e293b" strokeWidth="1.5" />
            <rect x="275" y="60" width="14" height="58" fill={`url(#sm-${id}-chrome)`} />
            <rect x="351" y="60" width="14" height="58" fill={`url(#sm-${id}-chrome)`} />
            {/* Moving platen & deep-draw die */}
            <rect x="234" y="116" width="172" height="26" rx="2" fill={`url(#sm-${id}-steel)`} stroke="#334155" strokeWidth="1.4" />
            <path d="M256 142 H384 V156 H356 V172 H284 V156 H256 Z" fill={`url(#sm-${id}-cast-dark)`} />
            <path d="M248 173 H282 V186 H358 V173 H392" fill="none" stroke="#38bdf8" strokeWidth="4" />
            <path d="M254 176 H280 V189 H360 V176 H386 V206 H254 Z" fill={`url(#sm-${id}-cast-dark)`} />
            {/* Side HPU tank + gauge */}
            <rect x="466" y="146" width="84" height="106" rx="4" fill={`url(#sm-${id}-cast-dark)`} stroke="#1e293b" strokeWidth="1.6" />
            <rect x="480" y="182" width="10" height="42" rx="2" fill={`url(#sm-${id}-oil)`} />
            <circle cx="508" cy="128" r="13" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
            <line x1="508" y1="128" x2="516" y2="121" stroke="#dc2626" strokeWidth="2" />
            <path d="M484 146 V32 H378" fill="none" stroke="#1e293b" strokeWidth="3.5" />
            {/* Two-hand operator box */}
            <rect x="132" y="176" width="44" height="78" fill={`url(#sm-${id}-steel)`} stroke="#475569" strokeWidth="1.2" />
            <rect x="122" y="168" width="64" height="16" rx="3" fill={`url(#sm-${id}-cast-dark)`} />
            <circle cx="136" cy="176" r="4" fill="#22c55e" />
            <circle cx="172" cy="176" r="4" fill="#22c55e" />
            {pin(1, 282, 34, 'Hydraulic Cylinder', 'end')}
            {pin(2, 221, 134, 'Guide Tie-Rod', 'end')}
            {pin(3, 322, 166, 'Deep-Draw Die', 'start')}
            {pin(4, 508, 128, 'HPU & Gauge', 'start')}
            {pin(5, 154, 176, 'Two-Hand Control', 'end')}
          </g>
        )}

        {id === 'cutting' && (
          <g filter={`url(#sm-${id}-shadow)`}>
            {/* Guillotine Shear housing */}
            <rect x="180" y="64" width="290" height="186" rx="6" fill={`url(#sm-${id}-machine-blue)`} stroke="#10253a" strokeWidth="2" />
            <rect x="200" y="138" width="250" height="44" rx="2" fill="#0f172a" opacity="0.45" />
            {/* Front support bed */}
            <path d="M168 182 L482 182 L462 214 L188 214 Z" fill={`url(#sm-${id}-steel)`} stroke="#334155" strokeWidth="1.5" />
            {/* Angled shear blade */}
            <path d="M210 130 L440 156 L440 142 L210 116 Z" fill={`url(#sm-${id}-chrome)`} stroke="#334155" strokeWidth="1.4" />
            {/* Hold-down clamps */}
            {[232, 276, 320, 364, 408].map((x) => (
              <g key={x}>
                <rect x={x - 7} y="148" width="14" height="22" rx="2" fill={`url(#sm-${id}-brass)`} stroke="#78350f" strokeWidth="1" />
                <rect x={x - 10} y="170" width="20" height="5" fill="#1e293b" />
              </g>
            ))}
            {/* Sheet metal blank being sheared */}
            <rect x="190" y="175" width="248" height="6" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
            {/* Backgauge rail hint */}
            <rect x="218" y="190" width="214" height="8" fill="#eab308" opacity="0.85" />
            {/* Guard */}
            <rect x="200" y="158" width="250" height="6" fill={`url(#sm-${id}-hazard)`} />
            {pin(1, 318, 134, 'Upper Shear Blade', 'start')}
            {pin(2, 232, 160, 'Hold-Down Clamps', 'end')}
            {pin(3, 412, 194, 'Backgauge Stop', 'start')}
            {pin(4, 240, 210, 'Support Bed & Lower Blade', 'end')}
          </g>
        )}

        {id === 'bending' && (
          <g filter={`url(#sm-${id}-shadow)`}>
            {/* CNC Press Brake Side Frames */}
            <rect x="166" y="42" width="44" height="212" rx="4" fill={`url(#sm-${id}-machine-blue)`} stroke="#10253a" strokeWidth="2" />
            <rect x="430" y="42" width="44" height="212" rx="4" fill={`url(#sm-${id}-machine-blue)`} stroke="#10253a" strokeWidth="2" />
            {/* Upper hydraulic ram beam */}
            <rect x="192" y="54" width="256" height="62" rx="3" fill={`url(#sm-${id}-steel-v)`} stroke="#334155" strokeWidth="1.6" />
            <rect x="176" y="34" width="24" height="44" rx="2" fill={`url(#sm-${id}-cast-dark)`} />
            <rect x="440" y="34" width="24" height="44" rx="2" fill={`url(#sm-${id}-cast-dark)`} />
            {/* Segmented V-Punch */}
            <path d="M226 116 H414 V142 L320 174 L226 142 Z" fill={`url(#sm-${id}-cast-dark)`} stroke="#0f172a" strokeWidth="1.4" />
            {/* Bent Sheet Metal Panel */}
            <path d="M226 142 L320 180 L414 142" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinejoin="round" />
            {/* Lower Multi-V Die */}
            <path d="M214 186 H286 L320 198 L354 186 H426 V226 H214 Z" fill={`url(#sm-${id}-cast-dark)`} stroke="#0f172a" strokeWidth="1.6" />
            {/* Front support arms */}
            <rect x="242" y="218" width="16" height="36" fill={`url(#sm-${id}-steel)`} stroke="#475569" />
            <rect x="382" y="218" width="16" height="36" fill={`url(#sm-${id}-steel)`} stroke="#475569" />
            {/* Swing arm CNC console */}
            <line x1="474" y1="84" x2="522" y2="84" stroke="#475569" strokeWidth="5" />
            <rect x="514" y="92" width="58" height="46" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
            <rect x="520" y="98" width="46" height="28" rx="2" fill="#0ea5e9" opacity="0.3" />
            {pin(1, 320, 82, 'Upper Ram Beam', 'start')}
            {pin(2, 260, 144, 'Segmented V-Punch', 'end')}
            {pin(3, 392, 200, 'Lower Multi-V Die', 'start')}
            {pin(4, 248, 242, 'Sheet Support Arm', 'end')}
          </g>
        )}

        {id === 'stamping' && (
          <g filter={`url(#sm-${id}-shadow)`}>
            {/* Upper Die Shoe */}
            <rect x="190" y="42" width="260" height="28" rx="3" fill={`url(#sm-${id}-steel)`} stroke="#334155" strokeWidth="1.6" />
            {/* Precision Guide Pins */}
            <rect x="210" y="70" width="14" height="114" fill={`url(#sm-${id}-chrome)`} stroke="#475569" />
            <rect x="416" y="70" width="14" height="114" fill={`url(#sm-${id}-chrome)`} stroke="#475569" />
            {/* Embossing Rib Insert & Piercing Punches */}
            <rect x="256" y="70" width="128" height="38" fill={`url(#sm-${id}-cast-dark)`} stroke="#0f172a" />
            <rect x="284" y="108" width="72" height="18" rx="3" fill={`url(#sm-${id}-brass)`} />
            <rect x="240" y="108" width="12" height="30" fill="#0f172a" />
            <rect x="388" y="108" width="12" height="30" fill="#0f172a" />
            {/* Stripper Plate */}
            <rect x="228" y="138" width="184" height="12" fill={`url(#sm-${id}-steel)`} stroke="#334155" />
            {/* Stamped Metal Sheet */}
            <path d="M168 172 H246 L268 158 H372 L394 172 H472" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinejoin="round" />
            {/* Lower Die Shoe & Cavity */}
            <path d="M190 184 H240 L262 170 H378 L400 184 H450 V228 H190 Z" fill={`url(#sm-${id}-cast-dark)`} stroke="#0f172a" strokeWidth="1.6" />
            <rect x="178" y="228" width="284" height="20" rx="3" fill={`url(#sm-${id}-steel)`} stroke="#334155" />
            {pin(1, 217, 94, 'Die Guide Pin', 'end')}
            {pin(2, 320, 114, 'Emboss Rib Insert', 'start')}
            {pin(3, 394, 122, 'Piercing Punch', 'start')}
            {pin(4, 240, 144, 'Stripper Plate', 'end')}
          </g>
        )}
      </svg>
    );
  };

  return (
    <VisualFrame
      title="Mesin Sheet Metal Industri & Perbandingan Sebelum/Sesudah Proses"
      subtitle="Pilih jenis mesin industri untuk mengenali komponen fisik utamanya, lalu bandingkan profil lembaran logam sebelum dan sesudah dibentuk."
      visualType="Industrial Machine · Before/After"
      conceptualBadge="Ilustrasi Teknis 3D-Shaded"
      relationshipNote="Presisi blank pada Cutting & Punching menentukan apakah flensa saat Bending dan kontur Stamping tepat masuk ke jig perakitan kabinet."
      controls={
        <div className="flex flex-wrap gap-1">
          {SHEET_OPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOp(item.id)}
              aria-pressed={op === item.id}
              className={`rounded-md border px-2 py-1 font-mono text-[10px] font-medium transition-colors ${
                op === item.id
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        <InteractiveVisualViewport
          title={currentOp.machineName}
          enable3dTilt
          surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
        >
          {({ showLabels }) => (
            <div className="p-2">{renderMachineIllustration(op, showLabels)}</div>
          )}
        </InteractiveVisualViewport>

        <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-3.5 text-xs">
          <p className="font-semibold text-heading">{currentOp.machineName}</p>
          <p className="mt-0.5 text-body">{currentOp.summary}</p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {currentOp.keyParts.map((p) => (
              <div key={p.num} className="flex items-start gap-2 rounded-lg border border-border-subtle bg-surface p-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 font-mono text-[9.5px] font-bold text-white">
                  {p.num}
                </span>
                <div>
                  <p className="font-semibold text-heading">{p.name}</p>
                  <p className="text-[10.5px] text-muted">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BeforeAfterComparison
          beforeTitle="Sebelum Proses: Lembaran Logam Datar (Flat Blank)"
          afterTitle={`Sesudah Proses: ${currentOp.label}`}
          beforeContent={
            <svg viewBox="0 0 300 120" className="h-auto w-full min-w-[220px]" role="img" aria-label="Lembaran baja datar sebelum diproses">
              <IndustrialSvgDefs prefix="sm-bef" />
              <polygon points="36,64 134,26 264,54 166,94" fill="url(#sm-bef-steel)" stroke="#475569" strokeWidth="1.6" />
              <polygon points="36,64 166,94 166,100 36,70" fill="#64748b" />
              <polygon points="166,94 264,54 264,60 166,100" fill="#475569" />
              <text x="150" y="114" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">
                Flat Galvanized / Pre-Coated Steel Blank
              </text>
            </svg>
          }
          afterContent={
            <svg viewBox="0 0 300 120" className="h-auto w-full min-w-[220px]" role="img" aria-label={`Hasil sheet metal setelah ${currentOp.label}`}>
              <IndustrialSvgDefs prefix="sm-aft" />
              {op === 'cutting' && (
                <g>
                  <polygon points="24,62 96,34 176,52 104,80" fill="url(#sm-aft-steel)" stroke="#0284c7" strokeWidth="1.8" />
                  <polygon points="148,70 218,44 274,56 204,84" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" strokeDasharray="3 2" />
                  <line x1="126" y1="22" x2="178" y2="96" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="150" y="112" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">Blank Presisi Terpotong + Sisa Offcut</text>
                </g>
              )}
              {op === 'mechanical-press' && (
                <g>
                  <polygon points="36,64 134,26 264,54 166,94" fill="url(#sm-aft-steel)" stroke="#0284c7" strokeWidth="1.8" />
                  <ellipse cx="118" cy="52" rx="10" ry="5" fill="#0f172a" />
                  <ellipse cx="188" cy="68" rx="10" ry="5" fill="#0f172a" />
                  <polygon points="128,60 158,48 182,53 152,65" fill="#0f172a" />
                  <text x="150" y="112" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">Lubang Baut, Slot Kabel &amp; Bukaan Presisi</text>
                </g>
              )}
              {op === 'bending' && (
                <g>
                  <path d="M56 32 L56 76 L176 102 L248 64 L248 24 L176 62 L56 32" fill="url(#sm-aft-steel)" stroke="#0284c7" strokeWidth="1.8" strokeLinejoin="round" />
                  <path d="M56 76 L56 82 L176 108 L248 70 L248 64" fill="none" stroke="#475569" strokeWidth="2" />
                  <text x="150" y="116" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">Flensa U / Tekukan 90° Rangka Kabinet</text>
                </g>
              )}
              {(op === 'stamping' || op === 'hydraulic-press') && (
                <g>
                  <polygon points="36,68 134,30 264,58 166,96" fill="url(#sm-aft-steel)" stroke="#0284c7" strokeWidth="1.8" />
                  <polygon points="74,62 138,38 220,56 156,82" fill="url(#sm-aft-steel-v)" stroke="#1d4ed8" strokeWidth="1.5" />
                  <line x1="100" y1="62" x2="148" y2="44" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="126" y1="70" x2="174" y2="52" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                  <text x="150" y="112" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">Kontur 3D &amp; Rusuk Penguat (Emboss)</text>
                </g>
              )}
            </svg>
          }
          tradeOffNote="Keausan pisau/die (clearance terlalu longgar atau sempit) menimbulkan burr tajam dan dimensi melenceng, yang mengganggu perakitan kabinet di hilir."
        />
      </div>
    </VisualFrame>
  );
}

/**
 * m01-l07 — Cabinet Forming & Cross-Section Assembly
 */
export function CabinetAssemblySectionVisual() {
  return (
    <VisualFrame
      title="Struktur Cross-Section Kabinet Pra-Foaming (Normal vs Celah Sambungan)"
      subtitle="Memperlihatkan pertemuan Outer Cabinet (sheet metal), Inner Liner (plastik), seal penutup, dan jig pengunci sebelum injeksi busa PU."
      visualType="Technical Cutaway · Normal vs Abnormal"
      conceptualBadge="Cutaway Teknis Edukatif"
      relationshipNote="Flensa dan seal penutup di antara logam luar dan plastik dalam harus rapat sebelum cairan polyurethane disuntikkan ke rongga."
    >
      <CrossSectionDiagram
        normalLabel="Sambungan Rapat (Siap Foaming)"
        abnormalLabel="Celah / Flange Miring (Risiko Bocor Foam)"
        normalNote="Outer Cabinet dan Inner Liner sejajar di dalam jig, seal terpasang rapat sehingga rongga siap menerima tekanan ekspansi busa PU."
        abnormalNote="Adanya celah di sudut sambungan menyebabkan cairan PU foam berpotensi merembes keluar saat mengembang dan membuat ketebalan insulasi tidak rata."
        renderSection={(mode) => (
          <svg viewBox="0 0 700 230" className="h-auto w-full min-w-[520px]" role="img" aria-label={`Cross section kabinet kondisi ${mode}`}>
            <IndustrialSvgDefs prefix={`cab-${mode}`} />
            {/* Steel Jig Clamp left */}
            <rect x="76" y="28" width="28" height="164" rx="3" fill={`url(#cab-${mode}-cast-dark)`} stroke="#0f172a" strokeWidth="1.5" />
            <rect x="64" y="64" width="12" height="16" fill={`url(#cab-${mode}-brass)`} />
            <rect x="64" y="140" width="12" height="16" fill={`url(#cab-${mode}-brass)`} />

            {/* Outer steel sheet cabinet wall */}
            <rect x="108" y="34" width="24" height="150" rx="2" fill={`url(#cab-${mode}-steel)`} stroke="#475569" strokeWidth="1.8" />
            {/* Insulation cavity (empty before foaming) */}
            <rect x="132" y="34" width="124" height="150" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.4" strokeDasharray="5 3" className="dark:fill-amber-950/30" />
            <text x="194" y="106" textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-bold dark:fill-amber-300">RONGGA</text>
            <text x="194" y="119" textAnchor="middle" className="fill-amber-700 font-mono text-[8px] dark:fill-amber-300">TARGET PU</text>
            {/* Inner plastic wall */}
            <rect
              x={mode === 'normal' ? 256 : 268}
              y="34"
              width="20"
              height="150"
              rx="3"
              transform={mode === 'abnormal' ? 'rotate(3 268 90)' : undefined}
              fill={`url(#cab-${mode}-plastic-white)`}
              stroke="#0284c7"
              strokeWidth="2"
            />
            {/* Seal strip */}
            <rect x={mode === 'normal' ? 248 : 262} y="176" width="12" height="8" rx="2" fill="#1e293b" />
            {/* Bottom metal plate */}
            <rect x="108" y="184" width="168" height="14" rx="2" fill={`url(#cab-${mode}-cast-dark)`} />
            {/* Leak indicator */}
            {mode === 'abnormal' && (
              <g>
                <circle cx="272" cy="182" r="11" className="fill-amber-400 stroke-red-600 anim-pulse-soft" strokeWidth="2.2" />
                <text x="294" y="186" className="fill-red-600 font-mono text-[9.5px] font-bold dark:fill-red-400">← CELAH BOCOR FOAM!</text>
              </g>
            )}
            {[
              { x: 90, y: 50, t: 'Fixture / Jig Clamp Baja', d: 'Mengunci dinding agar tidak menggelembung saat foaming' },
              { x: 120, y: 84, t: 'Outer Cabinet (Sheet Metal)', d: 'Kekuatan rangka luar & dudukan engsel pintu' },
              { x: 194, y: 124, t: 'Rongga Insulasi (Pra-Foaming)', d: 'Ruang kosong target pengisian busa PU kaku' },
              { x: 266, y: 158, t: 'Inner Liner (HIPS / ABS)', d: 'Dinding bersih kompartemen makanan' },
            ].map((c) => (
              <g key={c.t}>
                <line x1={c.x} y1={c.y} x2="366" y2={c.y} className="stroke-slate-400" strokeWidth="1.2" />
                <circle cx={c.x} cy={c.y} r="3.5" className="fill-blue-600 stroke-white" strokeWidth="1" />
                <text x="376" y={c.y - 3} className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">{c.t}</text>
                <text x="376" y={c.y + 11} className="fill-slate-500 text-[9.5px] dark:fill-slate-400">{c.d}</text>
              </g>
            ))}
          </svg>
        )}
      />
    </VisualFrame>
  );
}

/**
 * m01-l08 — Detailed Cutaway PU Foaming Animated Process + Void Thermal Bridge Comparison
 */
const PU_ANIM_STEPS = [
  { label: '1. Jig Clamp', description: 'Kabinet dikunci kaku di dalam fixture/jig baja agar dinding luar & liner tidak menggelembung saat tekanan busa meningkat.' },
  { label: '2. Inject & Mix', description: 'Dua komponen cair (polyol + isocyanate) dicampur bertekanan tinggi di mix head lalu disuntikkan ke rongga insulasi.' },
  { label: '3. Expansion', description: 'Reaksi kimia menghasilkan jutaan sel gas mikro sehingga busa mengembang naik mengisi seluruh celah dinding kabinet.' },
  { label: '4. Cure & Harden', description: 'Busa mengeras (curing), merekatkan outer cabinet dan inner liner secara struktural sekaligus membentuk penghalang termal.' },
];

export function PuFoamingAnimatedVisual() {
  return (
    <VisualFrame
      title="Cutaway Detail Urethane Foaming & Perbandingan Cacat Void"
      subtitle="Dua visual edukatif: (1) cutaway injeksi dan ekspansi busa PU bertahap di dalam jig baja, dan (2) cross-section insulasi padat vs rongga udara (void)."
      visualType="Technical Cutaway · Animation · Defect"
      conceptualBadge="Cutaway & Simulasi Edukatif"
      relationshipNote="Jika rasio campuran, temperatur jig, urutan injeksi, atau ventilasi udara tidak sesuai, busa bisa berhenti sebelum sudut terisi dan menciptakan void."
    >
      <div className="space-y-5">
        <MachineAnimation
          steps={PU_ANIM_STEPS}
          renderStage={(step) => {
            const fillH = step === 0 ? 0 : step === 1 ? 36 : step === 2 ? 104 : 138;
            return (
              <svg viewBox="0 0 680 230" className="h-auto w-full min-w-[520px]" role="img" aria-label={`Urethane foaming tahap ${PU_ANIM_STEPS[step].label}`}>
                <IndustrialSvgDefs prefix="puf" />
                {/* Heavy bolted steel jig clamps left & right */}
                <rect x="128" y="42" width="26" height="156" rx="3" fill="url(#puf-cast-dark)" stroke="#0f172a" strokeWidth="1.6" />
                <rect x="526" y="42" width="26" height="156" rx="3" fill="url(#puf-cast-dark)" stroke="#0f172a" strokeWidth="1.6" />
                {[66, 120, 174].map((y) => (
                  <g key={y}>
                    <rect x="114" y={y - 5} width="16" height="10" rx="1" fill="url(#puf-brass)" />
                    <rect x="550" y={y - 5} width="16" height="10" rx="1" fill="url(#puf-brass)" />
                  </g>
                ))}
                {/* Outer steel cabinet skin */}
                <rect x="164" y="46" width="352" height="148" rx="6" fill="url(#puf-steel)" stroke="#475569" strokeWidth="2.2" />
                {/* Empty cavity */}
                <rect x="172" y="54" width="336" height="132" rx="4" fill="#fefce8" stroke="#ca8a04" strokeWidth="1" className="dark:fill-slate-800" />
                {/* Organic rising PU foam layer */}
                {fillH > 0 && (
                  <g>
                    <rect x="172" y={186 - fillH} width="66" height={fillH} fill="url(#puf-pu-foam)" className="transition-all duration-500" />
                    <rect x="442" y={186 - fillH} width="66" height={fillH} fill="url(#puf-pu-foam)" className="transition-all duration-500" />
                    <rect x="172" y="160" width="336" height="26" fill="url(#puf-pu-foam)" className="transition-all duration-500" />
                    {step >= 3 && <rect x="172" y="54" width="336" height="24" fill="url(#puf-pu-foam)" className="transition-all duration-500" />}
                    {step === 2 && (
                      <>
                        <ellipse cx="205" cy={186 - fillH} rx="33" ry="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
                        <ellipse cx="475" cy={186 - fillH} rx="33" ry="8" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
                      </>
                    )}
                  </g>
                )}
                {/* Inner plastic liner cavity */}
                <rect x="238" y="78" width="204" height="82" rx="5" fill="url(#puf-plastic-white)" stroke="#0284c7" strokeWidth="2.2" />
                {/* Top mixing head + braided chemical hoses */}
                <path d="M326 0 V18 M354 0 V18" stroke="#334155" strokeWidth="4" />
                <rect x="306" y="10" width="68" height="26" rx="4" fill="url(#puf-machine-blue)" stroke="#0f172a" strokeWidth="1.4" />
                <rect x="332" y="36" width="16" height="16" fill="url(#puf-chrome)" stroke="#334155" />
                <text x="340" y="26" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="700">MIX HEAD</text>
                {step === 1 && <line x1="340" y1="52" x2="340" y2="78" stroke="#d97706" strokeWidth="5" className="anim-flow-fast" />}

                <text x="340" y="114" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">Ruang Dalam Kulkas (Inner Liner)</text>
                <text x="340" y="131" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px]">
                  {step === 0 && 'Rongga kosong · Jig baja terkunci rapat'}
                  {step === 1 && 'Injeksi campuran cair Polyol + Isocyanate'}
                  {step === 2 && 'Busa mengembang naik mengisi celah ↑'}
                  {step === 3 && 'Curing selesai · Insulasi padat & merekat'}
                </text>
                <text x="141" y="212" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold dark:fill-slate-300">JIG BAJA</text>
                <text x="539" y="212" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] font-bold dark:fill-slate-300">JIG BAJA</text>
              </svg>
            );
          }}
        />

        <CrossSectionDiagram
          normalLabel="Distribusi Micro-Cellular Foam Merata"
          abnormalLabel="Cacat Void (Rongga Udara & Jembatan Panas)"
          normalNote="Sel busa padat mengisi seluruh sudut sehingga panas luar tertahan dan dinding luar tidak mudah berembun."
          abnormalNote="Rongga kosong (void) menjadi jalur jembatan panas (thermal bridge), memicu embun/keringat di dinding luar, dan memperberat kerja kompresor."
          renderSection={(mode) => (
            <svg viewBox="0 0 640 136" className="h-auto w-full min-w-[460px]" role="img" aria-label={`Perbandingan insulasi foam ${mode}`}>
              <IndustrialSvgDefs prefix={`puf-c-${mode}`} />
              <rect x="44" y="20" width="22" height="96" fill={`url(#puf-c-${mode}-steel)`} stroke="#475569" strokeWidth="1.5" />
              <rect x="66" y="20" width="180" height="96" fill={`url(#puf-c-${mode}-pu-foam)`} stroke="#ca8a04" strokeWidth="1.5" />
              <rect x="246" y="20" width="20" height="96" fill={`url(#puf-c-${mode}-plastic-white)`} stroke="#0284c7" strokeWidth="1.6" />
              <text x="38" y="72" textAnchor="end" className="fill-slate-600 font-mono text-[7.5px] dark:fill-slate-300">Steel</text>
              <text x="272" y="72" className="fill-blue-700 font-mono text-[7.5px] dark:fill-blue-300">Liner</text>

              {mode === 'abnormal' ? (
                <g>
                  <ellipse cx="152" cy="58" rx="46" ry="24" className="fill-white stroke-red-600 anim-pulse-soft" strokeWidth="2.4" strokeDasharray="5 3" />
                  <text x="152" y="61" textAnchor="middle" className="fill-red-700 font-mono text-[9.5px] font-bold">VOID (KOSONG)</text>
                  <line x1="66" y1="58" x2="246" y2="58" className="stroke-red-500 anim-flow-fast" strokeWidth="2.2" />
                  <text x="308" y="50" className="fill-red-700 text-[11px] font-bold dark:fill-red-400">Jembatan Panas (Thermal Bridge)!</text>
                  <text x="308" y="68" className="fill-slate-700 text-[10px] dark:fill-slate-300">Gejala luar: area dinding berkeringat/berembun.</text>
                  <text x="308" y="84" className="fill-slate-700 text-[10px] dark:fill-slate-300">Deteksi: cek berat unit, ketuk/termografi, audit injeksi.</text>
                </g>
              ) : (
                <g>
                  <text x="308" y="52" className="fill-emerald-700 text-[11px] font-bold dark:fill-emerald-400">Struktur Micro-Cellular Padat &amp; Seragam</text>
                  <text x="308" y="70" className="fill-slate-700 text-[10px] dark:fill-slate-300">Menghambat perpindahan panas luar (hangat) → dalam (dingin).</text>
                  <text x="308" y="86" className="fill-slate-700 text-[10px] dark:fill-slate-300">Logam luar dan plastik dalam merekat kokoh menjadi satu kabinet kaku.</text>
                </g>
              )}
            </svg>
          )}
        />
      </div>
    </VisualFrame>
  );
}

/**
 * m01-l09 — Door Manufacturing 3D Isometric Exploded View (Clickable 6 Parts)
 * Fixed geometry, back-to-front painter's order, hollow magnetic gasket frame,
 * true top/bottom door caps with hinge pins, flush assembled handle, fixed
 * non-overlapping callout strip, dark-mode contrast, and responsive mobile scaling.
 */
export function DoorExplodedVisual() {
  return (
    <VisualFrame
      title="Exploded View 3D Isometrik Pintu Kulkas (6 Komponen Utama)"
      subtitle="Gunakan tombol terurai/terpasang, zoom/pan, dan klik setiap lapisan pintu untuk mengenali bentuk fisik dan hubungan antarbagian."
      visualType="Isometric 3D Exploded · Interactive"
      conceptualBadge="Visual Teknis Edukatif"
      relationshipNote="Door Panel, Insulation Foam, dan Door Liner membentuk struktur kaku, sedangkan Cap & Hinge, Handle, dan Door Gasket memastikan poros engsel, ergonomi, serta kerapatan udara."
    >
      <InteractiveComponentDiagram
        components={DOOR_COMPONENT_SPECS}
        renderGraphic={(selectedId, onSelect) => (
          <ExplodedView
            views={[{ id: 'door', label: 'Susunan Pintu Kulkas' }]}
            showExplodeControl
            defaultExploded
            renderView={(_, exploded) => {
              // Oblique 3D isometric slab basis: door wide face is angled cleanly
              // dx/dy define the receding depth plane of a single door face.
              const w = 68; // projected face width
              const dy = -26; // projected top tilt upward
              const h = 148; // door vertical height
              const topY = 74;

              // Center assembly horizontally around x = 380 in both modes!
              // Horizontal center positions of the 4 main stacked slabs along X axis:
              // Order from OUTER (front-left) -> INNER (back-right):
              //   Handle -> Door Panel -> Insulation Foam -> Door Liner -> Door Gasket
              //   with Cap & Hinge mounted on TOP and BOTTOM edges of the door shell.
              const pos = exploded
                ? {
                    handleX: 66,
                    panelX: 132,
                    foamX: 268,
                    linerX: 404,
                    gasketX: 540,
                    capX: 132, // aligned above/below Door Panel
                    capGapY: 14,
                    capDepth: 22,
                  }
                : {
                    // Assembled flush refrigerator door centered around x = 380
                    handleX: 306,
                    panelX: 320,
                    foamX: 332,
                    linerX: 354,
                    gasketX: 366,
                    capX: 320,
                    capGapY: 0,
                    capDepth: 46, // spans Panel (12) + Foam (22) + Liner (12)
                  };

              const thick = {
                panel: 12,
                foam: 22,
                liner: 12,
                gasket: 9,
              };

              const isSel = (id: string) => selectedId === id;
              const strokeFor = (id: string, fallbackLight: string) =>
                isSel(id) ? '#2563eb' : fallbackLight;
              const swFor = (id: string) => (isSel(id) ? 3 : 1.4);

              // Helper to render a clean extruded oblique slab (front face + top + right side)
              const renderSlab = (
                x: number,
                y: number,
                t: number,
                frontFill: string,
                topFill: string,
                sideFill: string,
                stroke: string,
                sw: number,
              ) => (
                <g>
                  {/* Top edge */}
                  <polygon
                    points={`${x},${y} ${x + w},${y + dy} ${x + w + t},${y + dy} ${x + t},${y}`}
                    fill={topFill}
                    stroke={stroke}
                    strokeWidth={sw}
                    strokeLinejoin="round"
                  />
                  {/* Right thickness face */}
                  <polygon
                    points={`${x + w},${y + dy} ${x + w + t},${y + dy} ${x + w + t},${y + dy + h} ${x + w},${y + h + dy}`}
                    fill={sideFill}
                    stroke={stroke}
                    strokeWidth={sw}
                    strokeLinejoin="round"
                  />
                  {/* Main angled face */}
                  <polygon
                    points={`${x},${y} ${x + w},${y + dy} ${x + w},${y + dy + h} ${x},${y + h}`}
                    fill={frontFill}
                    stroke={stroke}
                    strokeWidth={sw}
                    strokeLinejoin="round"
                  />
                </g>
              );

              // Fixed non-overlapping bottom callout strip (x evenly distributed across 760px)
              const callouts = [
                {
                  id: 'door-handle',
                  cx: 66,
                  label: 'Handle',
                  sub: 'Pegangan + Baut',
                  tx: pos.handleX + (exploded ? 14 : 6),
                  ty: topY + h * 0.56,
                },
                {
                  id: 'door-panel',
                  cx: 186,
                  label: 'Door Panel',
                  sub: 'Sheet Metal',
                  tx: pos.panelX + w * 0.35,
                  ty: topY + h - 8,
                },
                {
                  id: 'door-cap',
                  cx: 312,
                  label: 'Cap & Hinge',
                  sub: 'Tutup Atas/Bawah',
                  tx: pos.capX + pos.capDepth * 0.5 + w * 0.3,
                  ty: topY + h + pos.capGapY - 4,
                },
                {
                  id: 'door-foam',
                  cx: 440,
                  label: 'Insulation Foam',
                  sub: 'Busa PU Kaku',
                  tx: pos.foamX + w * 0.5,
                  ty: topY + h - 12,
                },
                {
                  id: 'door-liner',
                  cx: 568,
                  label: 'Door Liner',
                  sub: 'Inner Door + Rak',
                  tx: pos.linerX + w * 0.5,
                  ty: topY + h - 12,
                },
                {
                  id: 'door-gasket',
                  cx: 690,
                  label: 'Door Gasket',
                  sub: 'Karet Magnetik',
                  tx: pos.gasketX + w * 0.5,
                  ty: topY + h - 10,
                },
              ];

              return (
                <InteractiveVisualViewport
                  title="Exploded View Pintu Kulkas (6 Komponen)"
                  hasLabelToggle={false}
                  enable3dTilt
                  minHeightClassName="min-h-[200px]"
                  surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
                >
                  {() => (
                    <svg
                      viewBox="0 0 760 322"
                      className="h-auto w-full p-1 sm:p-2"
                      role="img"
                      aria-label={
                        exploded
                          ? 'Exploded view 3D isometrik 6 komponen pintu kulkas'
                          : 'Pintu kulkas terpasang lengkap dengan 6 komponen utama'
                      }
                    >
                      <IndustrialSvgDefs prefix="dr" />

                      {/* Subtle floor contact shadow strictly beneath the door assembly */}
                      <ellipse
                        cx={exploded ? 345 : 372}
                        cy={226}
                        rx={exploded ? 295 : 88}
                        ry={10}
                        className="fill-slate-900/12 dark:fill-slate-950/60"
                      />

                      {/* Exploded axis guide line (drawn behind layers) */}
                      {exploded && (
                        <line
                          x1={pos.handleX + 18}
                          y1={142}
                          x2={pos.gasketX + w + 10}
                          y2={142}
                          className="stroke-blue-500/70 dark:stroke-sky-400/75"
                          strokeWidth="1.6"
                          strokeDasharray="5 4"
                        />
                      )}

                      {/* BACK-TO-FRONT PAINTER'S ORDER: Gasket -> Liner -> Foam -> Panel -> Cap & Hinge -> Handle */}

                      {/* 5. Door Gasket — HOLLOW rectangular accordion magnetic frame */}
                      <g
                        onClick={() => onSelect('door-gasket')}
                        className="cursor-pointer transition-all duration-300"
                        filter="url(#dr-shadow)"
                      >
                        <path
                          fillRule="evenodd"
                          d={`M ${pos.gasketX},${topY + 4} L ${pos.gasketX + w},${topY + dy + 4} L ${pos.gasketX + w},${topY + dy + h - 4} L ${pos.gasketX},${topY + h - 4} Z M ${pos.gasketX + 11},${topY + 14} L ${pos.gasketX + w - 11},${topY + dy + 14} L ${pos.gasketX + w - 11},${topY + dy + h - 14} L ${pos.gasketX + 11},${topY + h - 14} Z`}
                          fill="#334155"
                          stroke={strokeFor('door-gasket', '#94a3b8')}
                          strokeWidth={swFor('door-gasket')}
                          strokeLinejoin="round"
                        />
                        {/* Outer right lip of magnetic gasket */}
                        <polygon
                          points={`${pos.gasketX + w},${topY + dy + 4} ${pos.gasketX + w + thick.gasket},${topY + dy + 4} ${pos.gasketX + w + thick.gasket},${topY + dy + h - 4} ${pos.gasketX + w},${topY + dy + h - 4}`}
                          fill="#475569"
                          stroke={strokeFor('door-gasket', '#cbd5e1')}
                          strokeWidth={isSel('door-gasket') ? 2.5 : 1.1}
                          strokeLinejoin="round"
                        />
                        {/* Top lip of gasket */}
                        <polygon
                          points={`${pos.gasketX},${topY + 4} ${pos.gasketX + w},${topY + dy + 4} ${pos.gasketX + w + thick.gasket},${topY + dy + 4} ${pos.gasketX + thick.gasket},${topY + 4}`}
                          fill="#64748b"
                          stroke={strokeFor('door-gasket', '#cbd5e1')}
                          strokeWidth={isSel('door-gasket') ? 2.5 : 1.1}
                          strokeLinejoin="round"
                        />
                      </g>

                      {/* 4. Door Liner (Inner Door) — White thermoformed shell + 3 bottle pockets */}
                      <g
                        onClick={() => onSelect('door-liner')}
                        className="cursor-pointer transition-all duration-300"
                        filter="url(#dr-shadow)"
                      >
                        {renderSlab(
                          pos.linerX,
                          topY,
                          thick.liner,
                          'url(#dr-plastic-white)',
                          '#f8fafc',
                          '#cbd5e1',
                          strokeFor('door-liner', '#0284c7'),
                          swFor('door-liner'),
                        )}
                        {/* 3 angled molded bottle racks on liner face */}
                        {[24, 64, 104].map((ry) => (
                          <polygon
                            key={ry}
                            points={`${pos.linerX + 9},${topY + ry} ${pos.linerX + w - 9},${topY + ry + dy * 0.72} ${pos.linerX + w - 9},${topY + ry + 24 + dy * 0.72} ${pos.linerX + 9},${topY + ry + 24}`}
                            fill="#dbeafe"
                            stroke="#3b82f6"
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                          />
                        ))}
                      </g>

                      {/* 3. Insulation Foam — Pale cream-yellow rigid PU foam slab */}
                      <g
                        onClick={() => onSelect('door-foam')}
                        className="cursor-pointer transition-all duration-300"
                        filter="url(#dr-shadow)"
                      >
                        {renderSlab(
                          pos.foamX,
                          topY,
                          thick.foam,
                          'url(#dr-pu-foam)',
                          '#f7ebc4',
                          '#e6cf8e',
                          strokeFor('door-foam', '#ca8a04'),
                          swFor('door-foam'),
                        )}
                      </g>

                      {/* 2. Door Panel — Brushed stainless sheet metal outer shell */}
                      <g
                        onClick={() => onSelect('door-panel')}
                        className="cursor-pointer transition-all duration-300"
                        filter="url(#dr-shadow)"
                      >
                        {renderSlab(
                          pos.panelX,
                          topY,
                          thick.panel,
                          'url(#dr-steel)',
                          '#e2e8f0',
                          '#94a3b8',
                          strokeFor('door-panel', '#64748b'),
                          swFor('door-panel'),
                        )}
                        {/* Subtle folded seam highlight on panel */}
                        <line
                          x1={pos.panelX + 4}
                          y1={topY + 6}
                          x2={pos.panelX + 4}
                          y2={topY + h - 6}
                          stroke="#ffffff"
                          strokeWidth="1.4"
                          opacity="0.55"
                        />
                      </g>

                      {/* 6. Cap & Hinge — TRUE Top & Bottom Door Caps + steel hinge pin bushings */}
                      <g
                        onClick={() => onSelect('door-cap')}
                        className="cursor-pointer transition-all duration-300"
                        filter="url(#dr-shadow)"
                      >
                        {/* Top Door Cap (real thickness capDepth along X!) */}
                        <polygon
                          points={`${pos.capX},${topY - pos.capGapY} ${pos.capX + w},${topY + dy - pos.capGapY} ${pos.capX + w + pos.capDepth},${topY + dy - pos.capGapY} ${pos.capX + pos.capDepth},${topY - pos.capGapY}`}
                          fill="#475569"
                          stroke={strokeFor('door-cap', '#cbd5e1')}
                          strokeWidth={swFor('door-cap')}
                          strokeLinejoin="round"
                        />
                        <polygon
                          points={`${pos.capX + w},${topY + dy - pos.capGapY} ${pos.capX + w + pos.capDepth},${topY + dy - pos.capGapY} ${pos.capX + w + pos.capDepth},${topY + dy - pos.capGapY + 10} ${pos.capX + w},${topY + dy - pos.capGapY + 10}`}
                          fill="#1e293b"
                          stroke={strokeFor('door-cap', '#94a3b8')}
                          strokeWidth={isSel('door-cap') ? 2.5 : 1.2}
                          strokeLinejoin="round"
                        />
                        <polygon
                          points={`${pos.capX},${topY - pos.capGapY} ${pos.capX + w},${topY + dy - pos.capGapY} ${pos.capX + w},${topY + dy - pos.capGapY + 10} ${pos.capX},${topY - pos.capGapY + 10}`}
                          fill="#334155"
                          stroke={strokeFor('door-cap', '#94a3b8')}
                          strokeWidth={isSel('door-cap') ? 2.5 : 1.2}
                          strokeLinejoin="round"
                        />
                        {/* Top brass hinge pin bushing */}
                        <circle
                          cx={pos.capX + w + pos.capDepth * 0.45}
                          cy={topY + dy - pos.capGapY}
                          r="4.5"
                          fill="url(#dr-brass)"
                          stroke="#78350f"
                          strokeWidth="1"
                        />

                        {/* Bottom Door Cap */}
                        <polygon
                          points={`${pos.capX},${topY + h + pos.capGapY - 10} ${pos.capX + w},${topY + dy + h + pos.capGapY - 10} ${pos.capX + w + pos.capDepth},${topY + dy + h + pos.capGapY - 10} ${pos.capX + pos.capDepth},${topY + h + pos.capGapY - 10}`}
                          fill="#475569"
                          stroke={strokeFor('door-cap', '#cbd5e1')}
                          strokeWidth={isSel('door-cap') ? 2.5 : 1.2}
                          strokeLinejoin="round"
                        />
                        <polygon
                          points={`${pos.capX + w},${topY + dy + h + pos.capGapY - 10} ${pos.capX + w + pos.capDepth},${topY + dy + h + pos.capGapY - 10} ${pos.capX + w + pos.capDepth},${topY + dy + h + pos.capGapY} ${pos.capX + w},${topY + dy + h + pos.capGapY}`}
                          fill="#1e293b"
                          stroke={strokeFor('door-cap', '#94a3b8')}
                          strokeWidth={isSel('door-cap') ? 2.5 : 1.2}
                          strokeLinejoin="round"
                        />
                        <polygon
                          points={`${pos.capX},${topY + h + pos.capGapY - 10} ${pos.capX + w},${topY + dy + h + pos.capGapY - 10} ${pos.capX + w},${topY + dy + h + pos.capGapY} ${pos.capX},${topY + h + pos.capGapY}`}
                          fill="#334155"
                          stroke={strokeFor('door-cap', '#94a3b8')}
                          strokeWidth={swFor('door-cap')}
                          strokeLinejoin="round"
                        />
                        <circle
                          cx={pos.capX + w + pos.capDepth * 0.45}
                          cy={topY + dy + h + pos.capGapY - 3}
                          r="4.5"
                          fill="url(#dr-brass)"
                          stroke="#78350f"
                          strokeWidth="1"
                        />
                      </g>

                      {/* 1. Handle — Brushed bar handle flush against Door Panel in assembled mode */}
                      <g
                        onClick={() => onSelect('door-handle')}
                        className="cursor-pointer transition-all duration-300"
                        filter="url(#dr-shadow)"
                      >
                        {/* Mounting standoffs (connect cleanly to panel face when assembled) */}
                        <rect
                          x={pos.handleX + 10}
                          y={topY + 34}
                          width={exploded ? 14 : 16}
                          height="8"
                          rx="2"
                          fill="#475569"
                          stroke={strokeFor('door-handle', '#94a3b8')}
                          strokeWidth="1"
                        />
                        <rect
                          x={pos.handleX + 10}
                          y={topY + 106}
                          width={exploded ? 14 : 16}
                          height="8"
                          rx="2"
                          fill="#475569"
                          stroke={strokeFor('door-handle', '#94a3b8')}
                          strokeWidth="1"
                        />
                        {/* Vertical grip bar */}
                        <rect
                          x={pos.handleX}
                          y={topY + 28}
                          width="12"
                          height="92"
                          rx="5"
                          fill="url(#dr-chrome)"
                          stroke={strokeFor('door-handle', '#64748b')}
                          strokeWidth={swFor('door-handle')}
                        />
                      </g>

                      {/* Mode badge top-left */}
                      <text
                        x="18"
                        y="16"
                        className="fill-slate-600 font-mono text-[9.5px] font-semibold uppercase tracking-wide dark:fill-slate-300"
                      >
                        {exploded
                          ? 'MODE TERURAI — URUTAN LUAR (KIRI) → DALAM (KANAN)'
                          : 'MODE TERPASANG — PINTU KULKAS UTUH (SIAP UJI)'}
                      </text>

                      {/* Fixed Non-Overlapping Bottom Callout Strip with Leader Lines */}
                      <line
                        x1="20"
                        y1="256"
                        x2="740"
                        y2="256"
                        className="stroke-slate-300 dark:stroke-slate-700"
                        strokeWidth="1"
                      />
                      {callouts.map((c) => {
                        const active = isSel(c.id);
                        return (
                          <g
                            key={c.id}
                            onClick={() => onSelect(c.id)}
                            className="cursor-pointer"
                          >
                            {/* Leader line from label chip to component */}
                            <polyline
                              points={`${c.cx},262 ${c.cx},248 ${c.tx},${c.ty}`}
                              fill="none"
                              className={
                                active
                                  ? 'stroke-blue-600 dark:stroke-sky-400'
                                  : 'stroke-slate-400/70 dark:stroke-slate-500/80'
                              }
                              strokeWidth={active ? 1.8 : 1}
                              strokeDasharray={active ? undefined : '3 2'}
                            />
                            <circle
                              cx={c.tx}
                              cy={c.ty}
                              r={active ? 4 : 2.8}
                              className={
                                active
                                  ? 'fill-blue-600 stroke-white dark:fill-sky-400'
                                  : 'fill-slate-500 dark:fill-slate-400'
                              }
                              strokeWidth="1.2"
                            />
                            <rect
                              x={c.cx - 56}
                              y={264}
                              width="112"
                              height="40"
                              rx="7"
                              className={
                                active
                                  ? 'fill-blue-600 stroke-blue-400'
                                  : 'fill-white stroke-slate-300 hover:stroke-blue-400 dark:fill-slate-800 dark:stroke-slate-600'
                              }
                              strokeWidth={active ? 1.8 : 1.1}
                            />
                            <text
                              x={c.cx}
                              y={281}
                              textAnchor="middle"
                              className={`font-mono text-[9.5px] font-bold ${
                                active
                                  ? 'fill-white'
                                  : 'fill-slate-900 dark:fill-slate-100'
                              }`}
                            >
                              {c.label}
                            </text>
                            <text
                              x={c.cx}
                              y={295}
                              textAnchor="middle"
                              className={`font-mono text-[8px] ${
                                active
                                  ? 'fill-blue-100'
                                  : 'fill-slate-500 dark:fill-slate-400'
                              }`}
                            >
                              {c.sub}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  )}
                </InteractiveVisualViewport>
              );
            }}
          />
        )}
      />
    </VisualFrame>
  );
}

/**
 * m01-l10 — Realistic Final Assembly Workstation on Roller Conveyor
 */
export function FinalAssemblyInteractiveVisual() {
  return (
    <VisualFrame
      title="Stasiun Kerja Final Assembly Kulkas (Konveyor & Posisi Komponen)"
      subtitle="Memperlihatkan posisi logis kompresor, kondensor, evaporator, fan, wiring harness, controller, dan rak pintu saat dirakit."
      visualType="Realistic Workstation · Interactive"
      conceptualBadge="Visual Teknis Edukatif"
      relationshipNote="Final Assembly menyatukan output dari alur plastik, logam, dan sistem pendingin. Satu keterlambatan sub-unit dapat menahan seluruh lini utama."
    >
      <InteractiveComponentDiagram
        components={FINAL_ASSEMBLY_SPECS}
        renderGraphic={(selectedId, onSelect) => {
          const hl = (id: string) =>
            selectedId === id
              ? { stroke: '#2563eb', strokeWidth: 3 }
              : { stroke: '#475569', strokeWidth: 1.4 };

          return (
            <div className="space-y-3">
              <InteractiveVisualViewport
                title="Final Assembly Workstation"
                hasLabelToggle={false}
                enable3dTilt
                surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
              >
                {() => (
                  <svg viewBox="0 0 760 310" className="h-auto w-full p-1" role="img" aria-label="Stasiun kerja Final Assembly kulkas realistis">
                    <IndustrialSvgDefs prefix="fa" />
                    {/* Overhead Aluminum Tool Balancer Rail */}
                    <rect x="60" y="18" width="640" height="12" rx="3" fill="url(#fa-steel)" stroke="#475569" strokeWidth="1.2" />
                    <line x1="252" y1="30" x2="252" y2="96" stroke="#334155" strokeWidth="2.5" strokeDasharray="3 2" />
                    <rect x="242" y="96" width="20" height="24" rx="3" fill="#2563eb" />
                    <text x="252" y="132" textAnchor="middle" className="fill-slate-600 font-mono text-[7.5px] dark:fill-slate-300">Torque Driver</text>

                    {/* Powered Roller Conveyor */}
                    <rect x="76" y="256" width="608" height="24" rx="4" fill="url(#fa-cast-dark)" stroke="#0f172a" strokeWidth="1.5" />
                    {Array.from({ length: 18 }).map((_, i) => (
                      <rect key={i} x={90 + i * 32} y={258} width="18" height="14" rx="7" fill="url(#fa-chrome)" stroke="#334155" strokeWidth="0.8" />
                    ))}
                    <rect x="110" y="280" width="16" height="24" fill="#334155" />
                    <rect x="634" y="280" width="16" height="24" fill="#334155" />

                    {/* Wooden / Steel Assembly Pallet */}
                    <rect x="278" y="244" width="204" height="14" rx="2" fill="#b45309" stroke="#78350f" strokeWidth="1.2" />

                    {/* Zone 1: Insulated Refrigerator Cabinet */}
                    <g onClick={() => onSelect('fa-cabinet')} className="cursor-pointer" filter="url(#fa-shadow)">
                      <rect x="300" y="42" width="154" height="202" rx="8" fill="url(#fa-steel)" {...hl('fa-cabinet')} />
                      <rect x="310" y="52" width="134" height="146" rx="4" fill="url(#fa-pu-foam)" stroke="#ca8a04" strokeWidth="1" />
                      <rect x="318" y="60" width="118" height="130" rx="3" fill="url(#fa-plastic-white)" stroke="#0284c7" strokeWidth="1.4" />
                    </g>

                    {/* Zone 3: Evaporator & Fan (top freezer back) */}
                    <g onClick={() => onSelect('fa-evap-fan')} className="cursor-pointer">
                      <rect x="330" y="68" width="94" height="42" rx="3" fill="#dbeafe" {...hl('fa-evap-fan')} />
                      {[76, 86, 96, 104].map((y) => (
                        <line key={y} x1="336" y1={y} x2="394" y2={y} stroke="#0284c7" strokeWidth="2.4" />
                      ))}
                      <circle cx="410" cy="89" r="11" fill="#1e293b" stroke="#22c55e" strokeWidth="1.8" />
                      <text x="377" y="124" textAnchor="middle" className="fill-blue-800 font-mono text-[7.5px] font-bold">3. Evap &amp; Fan</text>
                    </g>

                    {/* Zone 2: Compressor Bay (bottom) */}
                    <g onClick={() => onSelect('fa-cooling')} className="cursor-pointer">
                      <rect x="312" y="200" width="130" height="42" rx="3" fill="#1e293b" {...hl('fa-cooling')} />
                      <rect x="338" y="206" width="52" height="32" rx="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
                      <text x="364" y="225" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="monospace" fontWeight="700">COMP</text>
                      <circle cx="414" cy="222" r="10" fill="#334155" stroke="#22c55e" strokeWidth="1.4" />
                    </g>

                    {/* Zone 4: Condenser & Copper Piping (right exterior rear) */}
                    <g onClick={() => onSelect('fa-condenser')} className="cursor-pointer">
                      <rect x="454" y="54" width="38" height="148" rx="4" fill="#fef3c7" opacity="0.7" {...hl('fa-condenser')} />
                      <path d="M462 64 h22 v16 h-22 v16 h22 v16 h-22 v16 h22 v16 h-22 v16 h22 v16 h-22 v24 h-26" fill="none" stroke="url(#fa-copper)" strokeWidth="3.2" />
                    </g>

                    {/* Zone 5: Electrical Wiring Harness & Controller */}
                    <g onClick={() => onSelect('fa-wiring')} className="cursor-pointer">
                      <rect x="430" y="128" width="18" height="72" rx="3" fill="#dbeafe" {...hl('fa-wiring')} />
                      <path d="M439 128 V198" stroke="#2563eb" strokeWidth="2.5" className="anim-flow" />
                      <rect x="394" y="42" width="46" height="14" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                    </g>

                    {/* Zone 6: Door Rack beside conveyor */}
                    <g onClick={() => onSelect('fa-door-acc')} className="cursor-pointer" filter="url(#fa-shadow)">
                      <rect x="134" y="72" width="54" height="170" rx="5" fill="url(#fa-steel)" {...hl('fa-door-acc')} />
                      <rect x="180" y="76" width="7" height="162" rx="2" fill="#1e293b" />
                      <text x="161" y="160" textAnchor="middle" className="fill-slate-900 font-mono text-[8px] font-bold">6. Pintu</text>
                      <text x="161" y="172" textAnchor="middle" className="fill-slate-600 font-mono text-[7px]">+ Gasket</text>
                    </g>

                    {/* Numbered callout pins */}
                    {[
                      { id: 'fa-door-acc', n: '6', x: 161, y: 60 },
                      { id: 'fa-cabinet', n: '1', x: 300, y: 42 },
                      { id: 'fa-evap-fan', n: '3', x: 326, y: 68 },
                      { id: 'fa-wiring', n: '5', x: 438, y: 128 },
                      { id: 'fa-condenser', n: '4', x: 492, y: 128 },
                      { id: 'fa-cooling', n: '2', x: 312, y: 242 },
                    ].map((p) => (
                      <g key={p.id} onClick={() => onSelect(p.id)} className="cursor-pointer">
                        <circle cx={p.x} cy={p.y} r="10" className={selectedId === p.id ? 'fill-blue-600 stroke-white' : 'fill-slate-800 stroke-white'} strokeWidth="2" />
                        <text x={p.x} y={p.y + 3.5} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="700">{p.n}</text>
                      </g>
                    ))}

                    {/* Right side sequence guide */}
                    <rect x="524" y="64" width="194" height="156" rx="8" className="fill-white/90 stroke-slate-300 dark:fill-slate-800/90 dark:stroke-slate-600" strokeWidth="1.2" />
                    <text x="538" y="84" className="fill-blue-700 font-mono text-[8.5px] font-bold dark:fill-blue-400">ALUR RAKIT KONSEPTUAL:</text>
                    {[
                      '1. Kabinet berinsulasi masuk conveyor',
                      '2. Pasang kompresor (ruang bawah)',
                      '3. Pasang evaporator & fan freezer',
                      '4. Sambung kondensor & pipa (brazing)',
                      '5. Wiring harness & controller atas',
                      '6. Gantung pintu, gasket & rak interior',
                    ].map((line, idx) => (
                      <text key={line} x="538" y={106 + idx * 18} className="fill-slate-700 text-[9px] dark:fill-slate-200">{line}</text>
                    ))}
                  </svg>
                )}
              </InteractiveVisualViewport>

              {/* Quick real cutaway reference thumbnail */}
              <div className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface-muted/40 p-3 text-[11px] sm:flex-row sm:items-center">
                <img
                  src={INDUSTRIAL_ASSETS.fridgeCutaway}
                  alt="Penampang nyata posisi komponen kulkas"
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-16 shrink-0 self-start rounded border border-border-subtle bg-[#f4f6f9] object-contain sm:h-16 sm:w-12 sm:self-center"
                />
                <p className="min-w-0 flex-1 leading-relaxed text-body">
                  <strong className="text-heading">Cek Realitas Fisik:</strong> Posisi kompresor di ruang bawah-belakang, evaporator + fan di dinding belakang freezer, dan thermostat di sisi dinding chiller sesuai penampang fisik kulkas 3D (Modul 01.02).
                </p>
                <a
                  href={MANUFACTURER_REFS.panasonicFridge.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-[10px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
                >
                  Ref. Panasonic Global ↗
                </a>
              </div>
            </div>
          );
        }}
      />
    </VisualFrame>
  );
}

/**
 * m01-l11 — Quality Inspection Process + 5 Panasonic Global Tests
 */
const QC_PROCESS_STEPS = [
  { label: '1. Leak Test', description: 'Mendeteksi kebocoran mikro pada sambungan pipa refrigeran sebelum sistem diisi.' },
  { label: '2. Vacuum Process', description: 'Menghisap udara dan uap air dari dalam pipa agar tidak menyumbat capillary tube atau merusak kompresor.' },
  { label: '3. Refrigerant Charging', description: 'Pengisian refrigeran terukur ke sistem tertutup sesuai spesifikasi desain produk (tidak ditampilkan angka internal).' },
  { label: '4. Electrical Safety Test', description: 'Verifikasi grounding, tahanan isolasi, dan arus bocor agar unit aman dari sengatan listrik.' },
  { label: '5. Cooling Performance', description: 'Pengujian penurunan suhu dan kestabilan operasi sebelum dinyatakan lulus (OK) menuju packing.' },
];

export function QualityTestingProcessVisual() {
  const globalTests = [
    { code: 'T1', name: 'Temperature Distribution', risk: 'Pendinginan tidak merata di suhu ekstrem' },
    { code: 'T2', name: 'Impact Resistance', risk: 'Kerusakan akibat getaran / benturan kirim' },
    { code: 'T3', name: 'Operating Noise', risk: 'Suara operasi mengganggu kenyamanan' },
    { code: 'T4', name: 'Inclination (Stability)', risk: 'Risiko unit miring atau terguling' },
    { code: 'T5', name: 'Copper Pipe Durability', risk: 'Kelelahan/kebocoran pipa jangka panjang' },
  ];

  return (
    <VisualFrame
      title="Alur Inspeksi Lini (5 Tahap Konseptual) & 5 Uji Resmi Panasonic Global"
      subtitle="Simulasi alur uji umum di lini kulkas serta referensi publik uji kualitas lab Panasonic Global."
      visualType="Process Animation · Reference Matrix"
      relationshipNote="Uji lini menyaring setiap unit secara cepat sebelum kirim, sementara uji lab Panasonic Global memvalidasi keandalan desain jangka panjang."
    >
      <div className="space-y-4">
        <MachineAnimation
          steps={QC_PROCESS_STEPS}
          renderStage={(step) => (
            <svg viewBox="0 0 740 165" className="h-auto w-full min-w-[540px]" role="img" aria-label={`Tahap pengujian ${QC_PROCESS_STEPS[step].label}`}>
              <IndustrialSvgDefs prefix="qc" />
              {QC_PROCESS_STEPS.map((st, idx) => {
                const x = 18 + idx * 144;
                const active = idx === step;
                const done = idx < step;
                return (
                  <g key={st.label}>
                    <rect
                      x={x}
                      y={34}
                      width={126}
                      height={88}
                      rx="8"
                      className={
                        active
                          ? 'fill-blue-50 stroke-blue-600 dark:fill-blue-950/60 dark:stroke-blue-400'
                          : done
                            ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/40 dark:stroke-emerald-400'
                            : 'fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600'
                      }
                      strokeWidth={active ? 2.5 : 1.4}
                    />
                    <rect x={x} y={34} width={126} height={8} rx="4" fill={done ? '#16a34a' : active ? '#2563eb' : '#94a3b8'} />
                    <text x={x + 63} y={66} textAnchor="middle" className="fill-blue-700 font-mono text-[9.5px] font-bold dark:fill-blue-300">
                      {done ? '✓ LULUS' : active ? '● AKTIF' : `UJI 0${idx + 1}`}
                    </text>
                    <text x={x + 63} y={88} textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">
                      {st.label.replace(/^\d+\.\s/, '')}
                    </text>
                    <text x={x + 63} y={106} textAnchor="middle" className="fill-slate-500 font-mono text-[8px] dark:fill-slate-400">
                      {idx === 0 && 'Pressure / Detector'}
                      {idx === 1 && 'Buang Udara & Uap'}
                      {idx === 2 && 'Dosis Terukur'}
                      {idx === 3 && 'Ground & Isolasi'}
                      {idx === 4 && 'Kurva Suhu OK'}
                    </text>
                    {idx < 4 && (
                      <line x1={x + 126} y1={78} x2={x + 144} y2={78} className={done || active ? 'stroke-blue-600 anim-flow' : 'stroke-slate-300'} strokeWidth="2.5" />
                    )}
                  </g>
                );
              })}
              <text x="370" y="148" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">
                Unit NG langsung dipisahkan ke jalur karantina/analisis — tidak boleh lolos ke Packing.
              </text>
            </svg>
          )}
        />

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
              Referensi Panasonic Global — 5 Pengujian Kualitas Terpublikasi
            </p>
            <a
              href={MANUFACTURER_REFS.panasonicTest.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Buka Dokumentasi Resmi ↗
            </a>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {globalTests.map((t) => (
              <div key={t.code} className="rounded-lg border border-blue-200 bg-blue-50/40 p-3 dark:border-blue-900/60 dark:bg-blue-950/25">
                <span className="inline-flex rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {t.code}
                </span>
                <h5 className="mt-1.5 text-xs font-semibold text-heading">{t.name}</h5>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">{t.risk}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m01-l12 — Packing & Warehouse Physical Flow
 */
export function PackingWarehouseVisual() {
  return (
    <VisualFrame
      title="Alur Fisik Packing, Pelabelan & Gudang Barang Jadi"
      subtitle="Tahapan perlindungan unit agar kulkas yang sudah lulus uji tetap bebas baret/penyok sampai ke pelanggan."
      visualType="Process Flow Diagram"
      relationshipNote="Nomor seri pada label kemasan memungkinkan penelusuran balik (traceability) bila ditemukan isu kualitas di pasar."
    >
      <ProcessFlowDiagram
        steps={[
          { id: 'clean', code: '01', title: 'Cleaning', shortDesc: 'Bersih luar & dalam', detail: 'Debu, sisa tape, dan bekas tangan dibersihkan sebelum rak dikunci pita pelindung kirim.', tone: 'gray' },
          { id: 'cushion', code: '02', title: 'Cushion & Guard', shortDesc: 'Pelindung sudut', detail: 'Styrofoam/cushion atas-bawah dan pelindung sudut menjaga unit dari benturan saat pemindahan forklift/truk.', tone: 'blue' },
          { id: 'label', code: '03', title: 'Label & Seri', shortDesc: 'Model & barcode', detail: 'Identitas model, kode produksi, serta panduan penanganan dipasang untuk akurasi stok & traceability.', tone: 'blue' },
          { id: 'box', code: '04', title: 'Carton & Strap', shortDesc: 'Kemas & ikat rapi', detail: 'Karton luar ditutup rapat, diikat strap agar stabil saat ditumpuk sesuai batas tumpukan aman.', tone: 'amber' },
          { id: 'wh', code: '05', title: 'Warehouse', shortDesc: 'FIFO & distribusi', detail: 'Disimpan berdasarkan zona model dengan prinsip FIFO/FEFO agar tidak terjadi kerusakan penyimpanan atau salah kirim.', tone: 'green' },
        ]}
      />
    </VisualFrame>
  );
}

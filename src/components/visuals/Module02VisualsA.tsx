import { useState } from 'react';
import { MACHINE_ANATOMY_SPECS } from '../../data/visuals/module02Specs';
import {
  InteractiveComponentDiagram,
  VisualFrame,
} from './index';

/**
 * m02-l01 — 5-Block Industrial Machine Anatomy
 */
export function MachineAnatomyVisual() {
  return (
    <VisualFrame
      title="Anatomi 5 Blok Mesin Industri"
      subtitle="Setiap mesin manufaktur (press, forming, conveyor, maupun foaming) tersusun dari lima fungsi utama yang saling bergantung."
      visualType="Interactive Component Diagram"
      relationshipNote="Safety & Interlock memiliki prioritas tertinggi memutus sistem Drive saat kondisi bahaya terdeteksi oleh sensor pengaman."
    >
      <InteractiveComponentDiagram
        components={MACHINE_ANATOMY_SPECS}
        renderGraphic={(selectedId, onSelect) => {
          const blocks = [
            { id: 'frame', x: 18, y: 158, w: 684, h: 46, label: '1. RANGKA & STRUKTUR (FRAME / BASE)' },
            { id: 'safety', x: 18, y: 20, w: 684, h: 36, label: '5. PENGAMAN (GUARD · INTERLOCK · LIGHT CURTAIN · E-STOP)' },
            { id: 'control', x: 26, y: 74, w: 196, h: 68, label: '4. KENDALI (PLC/HMI/SENSOR)' },
            { id: 'drive', x: 262, y: 74, w: 196, h: 68, label: '2. PENGGERAK (MOTOR/FLUIDA)' },
            { id: 'tooling', x: 498, y: 74, w: 196, h: 68, label: '3. TOOLING (DIE/MOLD/JIG)' },
          ];
          return (
            <svg viewBox="0 0 720 220" className="h-auto w-full min-w-[540px]" role="img" aria-label="Anatomi 5 blok mesin industri">
              {blocks.map((b) => {
                const active = selectedId === b.id;
                const fill =
                  b.id === 'safety'
                    ? 'fill-red-100 dark:fill-red-950/60'
                    : b.id === 'frame'
                      ? 'fill-slate-300 dark:fill-slate-700'
                      : b.id === 'tooling'
                        ? 'fill-amber-100 dark:fill-amber-950/60'
                        : 'fill-blue-100 dark:fill-blue-950/60';
                return (
                  <g key={b.id} onClick={() => onSelect(b.id)} className="cursor-pointer">
                    <rect
                      x={b.x}
                      y={b.y}
                      width={b.w}
                      height={b.h}
                      rx="8"
                      className={`${fill} ${active ? 'stroke-blue-600 stroke-[3]' : 'stroke-slate-500 stroke-[1.4]'}`}
                    />
                    <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 4} textAnchor="middle" className="fill-slate-900 font-mono text-[10px] font-bold dark:fill-slate-100">
                      {b.label}
                    </text>
                  </g>
                );
              })}
              {/* Flow arrows */}
              <line x1="222" y1="108" x2="262" y2="108" className="stroke-blue-600 anim-flow" strokeWidth="2.5" />
              <line x1="458" y1="108" x2="498" y2="108" className="stroke-amber-600 anim-flow" strokeWidth="2.5" />
              <line x1="360" y1="56" x2="360" y2="74" className="stroke-red-600" strokeWidth="2" strokeDasharray="3 2" />
            </svg>
          );
        }}
      />
    </VisualFrame>
  );
}

/**
 * m02-l02 — Machine Classification Matrix
 */
export function MachineClassificationVisual() {
  const [flexMode, setFlexMode] = useState<'all' | 'dedicated' | 'flexible'>('all');
  const cats = [
    {
      cat: 'Forming',
      desc: 'Mengubah bentuk fisik material',
      dedicated: 'Mold vacuum forming khusus 1 ukuran kabinet',
      flexible: 'CNC press brake untuk berbagai tekukan pelat',
      tone: 'border-amber-400 bg-amber-50/40 dark:bg-amber-950/20',
    },
    {
      cat: 'Handling',
      desc: 'Memindahkan & memposisikan unit',
      dedicated: 'Conveyor jalur tetap antar-stasiun',
      flexible: 'AGV / robot lengan yang bisa diprogram ulang',
      tone: 'border-blue-400 bg-blue-50/40 dark:bg-blue-950/20',
    },
    {
      cat: 'Assembly',
      desc: 'Menggabungkan komponen',
      dedicated: 'Jig foaming / fixture pintu satu tipe',
      flexible: 'Stasiun obeng torsi multi-model dengan sensor',
      tone: 'border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/20',
    },
    {
      cat: 'Inspection',
      desc: 'Memverifikasi mutu & keamanan',
      dedicated: 'Rig uji kebocoran / grounding otomatis',
      flexible: 'Kamera vision atau instrumen ukur multi-produk',
      tone: 'border-slate-400 bg-slate-100/70 dark:bg-slate-800/50',
    },
  ];

  return (
    <VisualFrame
      title="Klasifikasi Mesin Manufaktur: Fungsi × Fleksibilitas"
      subtitle="Contoh umum pengelompokan mesin pabrik (bukan daftar mesin aktual PMI)."
      visualType="Classification Matrix"
      relationshipNote="Mesin dedicated cepat untuk volume tinggi namun kurang fleksibel; mesin fleksibel lebih mudah changeover untuk banyak varian model."
      controls={
        <div className="flex flex-wrap gap-1">
          {([
            ['all', 'Tampilkan Semua'],
            ['dedicated', 'Dedicated'],
            ['flexible', 'Fleksibel'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFlexMode(id)}
              aria-pressed={flexMode === id}
              className={`rounded-md border px-2 py-1 text-[11px] font-medium ${
                flexMode === id
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cats.map((c) => (
          <div key={c.cat} className={`rounded-xl border p-3.5 ${c.tone}`}>
            <p className="font-mono text-[10px] font-bold uppercase text-heading">{c.cat}</p>
            <p className="mt-0.5 text-[11px] text-muted">{c.desc}</p>
            {(flexMode === 'all' || flexMode === 'dedicated') && (
              <div className="mt-2.5 rounded-lg border border-border-subtle bg-surface p-2 text-[11px]">
                <strong className="font-mono text-[9.5px] uppercase text-blue-700 dark:text-blue-400">Dedicated</strong>
                <p className="mt-0.5 text-body">{c.dedicated}</p>
              </div>
            )}
            {(flexMode === 'all' || flexMode === 'flexible') && (
              <div className="mt-2 rounded-lg border border-border-subtle bg-surface p-2 text-[11px]">
                <strong className="font-mono text-[9.5px] uppercase text-emerald-700 dark:text-emerald-400">Fleksibel</strong>
                <p className="mt-0.5 text-body">{c.flexible}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l03 — Full Mechanical Power Transmission (Motor, Shaft, Gear, Belt, Pulley, Chain, Bearing)
 */
export function PowerTransmissionFullVisual() {
  const [ratio, setRatio] = useState<'1:1' | '1:4' | '1:10'>('1:4');
  const [running, setRunning] = useState(true);
  const info = {
    '1:1': { speed: 'Cepat (100%)', torque: '1× (Ringan)', dur: '0.6s' },
    '1:4': { speed: 'Sedang (25%)', torque: '4× (Sedang)', dur: '1.2s' },
    '1:10': { speed: 'Lambat (10%)', torque: '10× (Kuat)', dur: '2.2s' },
  }[ratio];

  return (
    <VisualFrame
      title="Transmisi Daya Mekanis — Motor hingga Beban"
      subtitle="Memperlihatkan peran motor, shaft, bearing, gear, belt & pulley, dan chain (rantai) dalam menyalurkan putaran dan torsi."
      visualType="Interactive Diagram · Motion Flow"
      relationshipNote="Menaikkan rasio reduksi menurunkan RPM namun memperbesar torsi keluaran; keausan belt/chain atau bearing macet langsung memicu rugi daya dan panas."
      controls={
        <div className="flex flex-wrap gap-1.5">
          {(['1:1', '1:4', '1:10'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatio(r)}
              aria-pressed={ratio === r}
              className={`rounded-md border px-2 py-1 font-mono text-[10.5px] font-medium ${
                ratio === r ? 'border-blue-600 bg-blue-600 text-white' : 'border-border-subtle bg-surface text-body'
              }`}
            >
              Rasio {r}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setRunning((v) => !v)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${
              running ? 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'border-border-subtle bg-surface text-muted'
            }`}
          >
            {running ? '● ON' : '○ OFF'}
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
        <svg viewBox="0 0 780 185" className="h-auto w-full min-w-[600px]" role="img" aria-label="Diagram transmisi daya mekanis lengkap">
          {/* Motor */}
          <rect x="16" y="54" width="96" height="64" rx="8" className="fill-slate-800 stroke-slate-600" strokeWidth="1.6" />
          <text x="64" y="83" textAnchor="middle" className="fill-white text-[10px] font-semibold">Motor</text>
          <text x="64" y="98" textAnchor="middle" className="fill-cyan-300 font-mono text-[8px]">1450 RPM*</text>

          {/* Shaft 1 + Bearing */}
          <line x1="112" y1="86" x2="178" y2="86" className={running ? 'stroke-blue-600' : 'stroke-slate-400'} strokeWidth="7" />
          <rect x="134" y="70" width="22" height="32" rx="3" className="fill-slate-300 stroke-slate-600 dark:fill-slate-600" strokeWidth="1.2" />
          <text x="145" y="122" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">Bearing</text>
          <text x="145" y="60" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">Shaft</text>

          {/* Gear Pair */}
          <rect x="178" y="48" width="118" height="76" rx="8" className="fill-white stroke-blue-600 dark:fill-slate-800" strokeWidth="1.8" />
          <circle cx="212" cy="86" r="16" className={`fill-blue-100 stroke-blue-600 dark:fill-blue-950 ${running ? 'anim-pulse-soft' : ''}`} strokeWidth="2.5" strokeDasharray="4 2" />
          <circle cx="256" cy="86" r="24" className={`fill-blue-100 stroke-blue-600 dark:fill-blue-950 ${running ? 'anim-pulse-soft' : ''}`} strokeWidth="2.5" strokeDasharray="5 2" />
          <text x="237" y="140" textAnchor="middle" className="fill-blue-700 font-mono text-[8.5px] font-semibold dark:fill-blue-300">Gear ({ratio})</text>

          {/* Pulley + Belt */}
          <line x1="296" y1="86" x2="340" y2="86" className={running ? 'stroke-blue-600' : 'stroke-slate-400'} strokeWidth="6" />
          <circle cx="358" cy="86" r="18" className="fill-slate-200 stroke-slate-600 dark:fill-slate-700" strokeWidth="2" />
          <circle cx="468" cy="86" r="22" className="fill-slate-200 stroke-slate-600 dark:fill-slate-700" strokeWidth="2" />
          <path
            d="M358 68 L468 64 M358 104 L468 108"
            className={`${running ? 'stroke-amber-500 anim-flow' : 'stroke-slate-400'}`}
            strokeWidth="3.5"
            style={running ? { animationDuration: info.dur } : undefined}
          />
          <text x="413" y="54" textAnchor="middle" className="fill-amber-700 font-mono text-[8.5px] font-semibold dark:fill-amber-300">Belt &amp; Pulley</text>

          {/* Chain & Sprocket */}
          <line x1="490" y1="86" x2="532" y2="86" className={running ? 'stroke-blue-600' : 'stroke-slate-400'} strokeWidth="6" />
          <circle cx="548" cy="86" r="16" className="fill-slate-300 stroke-slate-700 dark:fill-slate-600" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="628" cy="86" r="16" className="fill-slate-300 stroke-slate-700 dark:fill-slate-600" strokeWidth="2" strokeDasharray="3 2" />
          <path
            d="M548 70 L628 70 M548 102 L628 102"
            className={`${running ? 'stroke-slate-700 dark:stroke-slate-200 anim-flow' : 'stroke-slate-400'}`}
            strokeWidth="3"
            strokeDasharray="4 4"
            style={running ? { animationDuration: info.dur } : undefined}
          />
          <text x="588" y="54" textAnchor="middle" className="fill-slate-700 font-mono text-[8.5px] font-semibold dark:fill-slate-300">Chain / Rantai</text>

          {/* Load */}
          <rect x="660" y="54" width="104" height="64" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.8" />
          <text x="712" y="81" textAnchor="middle" className="fill-emerald-900 text-[10px] font-semibold dark:fill-emerald-200">Beban</text>
          <text x="712" y="96" textAnchor="middle" className="fill-emerald-700 font-mono text-[8px] dark:fill-emerald-300">{running ? info.speed : '0 RPM'}</text>

          <text x="390" y="168" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-300">
            Torsi Keluaran (Konsep): {running ? info.torque : '—'} · *Angka RPM motor hanya contoh edukasi 4-pole 50Hz.
          </text>
        </svg>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l04 — Electric Motor Cutaway & Energy Control Flow
 */
export function ElectricMotorVisual() {
  return (
    <VisualFrame
      title="Struktur Motor Listrik AC Induksi & Alur Energi Kendali"
      subtitle="Ilustrasi cutaway bagian utama motor serta jalur daya dari sumber listrik menuju poros penggerak."
      visualType="Cutaway Illustration · Energy Flow"
      relationshipNote="Overload relay dan VFD melindungi motor dari arus lebih serta memungkinkan pengaturan kecepatan konveyor secara halus."
    >
      <div className="space-y-3">
        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-3 dark:bg-slate-900/70">
          <svg viewBox="0 0 740 210" className="h-auto w-full min-w-[560px]" role="img" aria-label="Diagram cutaway motor listrik dan alur energi">
            {/* Control chain top strip */}
            {[
              { x: 20, w: 96, t: 'Sumber AC', s: '3-Fase / 1-Fase', cls: 'fill-slate-800 text-white' },
              { x: 142, w: 96, t: 'Breaker', s: 'Proteksi hubung singkat', cls: 'fill-red-100 stroke-red-500' },
              { x: 264, w: 102, t: 'Contactor', s: 'Sakelar daya', cls: 'fill-blue-100 stroke-blue-600' },
              { x: 392, w: 102, t: 'Overload', s: 'Proteksi panas/arus', cls: 'fill-amber-100 stroke-amber-500' },
              { x: 520, w: 102, t: 'VFD / Inverter', s: 'Atur frekuensi/RPM', cls: 'fill-blue-600 text-white' },
            ].map((b, idx) => (
              <g key={b.t}>
                <rect x={b.x} y="14" width={b.w} height="44" rx="6" className={idx === 0 || idx === 4 ? b.cls : `${b.cls} dark:fill-slate-800`} strokeWidth="1.4" />
                <text x={b.x + b.w / 2} y="34" textAnchor="middle" className={`text-[9.5px] font-semibold ${idx === 0 || idx === 4 ? 'fill-white' : 'fill-slate-900 dark:fill-slate-100'}`}>{b.t}</text>
                <text x={b.x + b.w / 2} y="48" textAnchor="middle" className={`font-mono text-[7.5px] ${idx === 0 || idx === 4 ? 'fill-blue-100' : 'fill-slate-500 dark:fill-slate-300'}`}>{b.s}</text>
                {idx < 4 && <line x1={b.x + b.w} y1="36" x2={b.x + b.w + 26} y2="36" className="stroke-blue-600 anim-flow" strokeWidth="2.2" />}
              </g>
            ))}
            <path d="M622 36 H676 V92 H520" fill="none" className="stroke-blue-600 anim-flow" strokeWidth="2.2" />

            {/* Motor Cutaway Body */}
            <rect x="220" y="96" width="230" height="94" rx="10" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300" strokeWidth="2" />
            {/* Terminal box */}
            <rect x="302" y="76" width="66" height="22" rx="3" className="fill-blue-600 stroke-blue-300" strokeWidth="1.4" />
            <text x="335" y="91" textAnchor="middle" className="fill-white font-mono text-[7.5px]">TERMINAL</text>
            {/* Cooling Fan */}
            <rect x="228" y="108" width="20" height="70" rx="3" className="fill-emerald-200 stroke-emerald-600 dark:fill-emerald-900" strokeWidth="1.4" />
            {/* Stator windings */}
            <rect x="264" y="104" width="164" height="16" rx="2" className="fill-amber-400/75 stroke-amber-600" strokeWidth="1.2" />
            <rect x="264" y="166" width="164" height="16" rx="2" className="fill-amber-400/75 stroke-amber-600" strokeWidth="1.2" />
            {/* Rotor */}
            <rect x="282" y="124" width="128" height="38" rx="4" className="fill-blue-200 stroke-blue-600 dark:fill-blue-900" strokeWidth="1.5" />
            {/* Shaft */}
            <rect x="248" y="138" width="272" height="10" rx="2" className="fill-slate-700 dark:fill-slate-200" />
            {/* Bearings */}
            <rect x="256" y="130" width="14" height="26" rx="2" className="fill-slate-500" />
            <rect x="424" y="130" width="14" height="26" rx="2" className="fill-slate-500" />

            {/* Labels */}
            <text x="198" y="146" textAnchor="end" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">Cooling Fan →</text>
            <text x="346" y="116" textAnchor="middle" className="fill-amber-950 font-mono text-[8px] font-bold">STATOR (KUMPARAN)</text>
            <text x="346" y="147" textAnchor="middle" className="fill-slate-900 font-mono text-[8.5px] font-bold dark:fill-white">ROTOR</text>
            <text x="530" y="146" className="fill-slate-800 font-mono text-[9px] font-semibold dark:fill-slate-100">← Output Shaft (Putar)</text>
            <text x="346" y="204" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">Bearing depan &amp; belakang menopang poros rotor agar berputar rendah gesekan</text>
          </svg>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l05 — Pneumatic System (Compressor -> FRL -> Valve -> Cylinder)
 */
export function PneumaticFullVisual() {
  const [extended, setExtended] = useState(false);

  return (
    <VisualFrame
      title="Sistem Pneumatik — Compressor → FRL → Valve → Cylinder"
      subtitle="Simulasi aliran udara bertekanan saat katup 5/2 berpindah posisi untuk menggerakkan silinder maju dan mundur."
      visualType="Interactive Fluid Flow Animation"
      relationshipNote="Udara lembap/kotor dari kompresor merusak spool valve dan seal silinder bila unit FRL tidak terawat."
      controls={
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setExtended(false)}
            aria-pressed={!extended}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${!extended ? 'border-blue-600 bg-blue-600 text-white' : 'border-border-subtle bg-surface text-body'}`}
          >
            Retract (Mundur)
          </button>
          <button
            type="button"
            onClick={() => setExtended(true)}
            aria-pressed={extended}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${extended ? 'border-blue-600 bg-blue-600 text-white' : 'border-border-subtle bg-surface text-body'}`}
          >
            Extend (Maju)
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
        <svg viewBox="0 0 760 190" className="h-auto w-full min-w-[580px]" role="img" aria-label={`Sistem pneumatik ${extended ? 'extend' : 'retract'}`}>
          {/* Compressor */}
          <rect x="14" y="72" width="102" height="62" rx="8" className="fill-slate-800 stroke-slate-600" strokeWidth="1.6" />
          <text x="65" y="99" textAnchor="middle" className="fill-white text-[10px] font-semibold">Air Compressor</text>
          <text x="65" y="114" textAnchor="middle" className="fill-cyan-300 font-mono text-[8px]">Udara Bertekanan</text>

          {/* Animated supply line */}
          <line x1="116" y1="103" x2="154" y2="103" className="stroke-blue-500 anim-flow-fast" strokeWidth="3.5" />

          {/* FRL Unit */}
          <rect x="154" y="72" width="102" height="62" rx="8" className="fill-white stroke-blue-600 dark:fill-slate-800" strokeWidth="1.8" />
          <text x="205" y="99" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">FRL Unit</text>
          <text x="205" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[8px]">Filter · Reg · Lube</text>

          <line x1="256" y1="103" x2="294" y2="103" className="stroke-blue-500 anim-flow-fast" strokeWidth="3.5" />

          {/* 5/2 Directional Valve */}
          <rect x="294" y="72" width="128" height="62" rx="8" className={extended ? 'fill-blue-50 stroke-blue-600 dark:fill-blue-950/60' : 'fill-white stroke-slate-500 dark:fill-slate-800'} strokeWidth="1.8" />
          <text x="358" y="97" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">Katup 5/2</text>
          <text x="358" y="113" textAnchor="middle" className="fill-blue-700 font-mono text-[8px] dark:fill-blue-300">
            {extended ? 'Coil ON → Port A' : 'Coil OFF → Port B'}
          </text>

          {/* Port A (left chamber) */}
          <path d="M336 72 V44 H478 V68" fill="none" className={extended ? 'stroke-blue-500 anim-flow-fast' : 'stroke-slate-300 dark:stroke-slate-700'} strokeWidth={extended ? 3.5 : 2} />
          {/* Port B (right chamber) */}
          <path d="M380 72 V24 H608 V68" fill="none" className={!extended ? 'stroke-blue-500 anim-flow-fast' : 'stroke-slate-300 dark:stroke-slate-700'} strokeWidth={!extended ? 3.5 : 2} />

          {/* Cylinder */}
          <rect x="462" y="68" width="166" height="68" rx="6" className="fill-white stroke-slate-600 dark:fill-slate-800 dark:stroke-slate-300" strokeWidth="2" />
          <rect
            x={extended ? 464 : 512}
            y="70"
            width="112"
            height="64"
            className="fill-blue-500/25 transition-all duration-300"
          />
          <rect
            x={extended ? 576 : 494}
            y="72"
            width="18"
            height="60"
            rx="2"
            className="fill-slate-700 transition-all duration-300 dark:fill-slate-200"
          />
          <rect
            x={extended ? 594 : 512}
            y="94"
            width="124"
            height="16"
            rx="2"
            className="fill-slate-400 transition-all duration-300 dark:fill-slate-500"
          />
          <rect x="722" y="76" width="22" height="52" rx="3" className={extended ? 'fill-emerald-400/50 stroke-emerald-600' : 'fill-slate-200 stroke-slate-400 dark:fill-slate-700'} strokeWidth="1.4" />

          <text x="380" y="168" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
            {extended ? 'PORT A BERTEKANAN → SILINDER BERGERAK MAJU (EXTEND) | PORT B EXHAUST' : 'PORT B BERTEKANAN → SILINDER BERGERAK MUNDUR (RETRACT) | PORT A EXHAUST'}
          </text>
        </svg>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l06 — Hydraulic System (Tank, Pump, Directional Valve, Cylinder, Return Line + Relief)
 */
export function HydraulicFullVisual() {
  const [state, setState] = useState<'extend' | 'retract' | 'overload'>('extend');
  const isOverload = state === 'overload';

  return (
    <VisualFrame
      title="Sistem Hidrolik — Tangki, Pompa, Katup Arah, Silinder & Return Line"
      subtitle="Aliran oli bertekanan tinggi untuk gaya tekan besar (mis. mesin press), lengkap dengan jalur balik dan relief valve."
      visualType="Interactive Hydraulic Flow"
      relationshipNote="Oli bersifat hampir tidak dapat dimampatkan (Hukum Pascal), sehingga relief valve wajib menjaga sistem dari lonjakan tekanan berlebih."
      controls={
        <div className="flex flex-wrap gap-1.5">
          {([
            ['extend', 'Aliran Normal (Extend)'],
            ['retract', 'Balik (Retract)'],
            ['overload', 'Overload (Relief)'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => setState(id)}
              aria-pressed={state === id}
              className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${
                state === id
                  ? id === 'overload'
                    ? 'border-red-600 bg-red-600 text-white'
                    : 'border-blue-600 bg-blue-600 text-white'
                  : 'border-border-subtle bg-surface text-body'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
        <svg viewBox="0 0 760 205" className="h-auto w-full min-w-[580px]" role="img" aria-label={`Sistem hidrolik mode ${state}`}>
          {/* Tank */}
          <rect x="20" y="96" width="96" height="68" rx="6" className="fill-slate-800 stroke-slate-600" strokeWidth="1.6" />
          <rect x="24" y="124" width="88" height="36" rx="3" className="fill-amber-500/60" />
          <text x="68" y="116" textAnchor="middle" className="fill-white text-[9.5px] font-semibold">Hydraulic Tank</text>
          <text x="68" y="146" textAnchor="middle" className="fill-slate-950 font-mono text-[8px] font-bold">OLI HIDROLIK</text>

          {/* Tank -> Pump */}
          <line x1="116" y1="126" x2="152" y2="96" className="stroke-amber-500 anim-flow-fast" strokeWidth="3.5" />

          {/* Pump */}
          <circle cx="176" cy="88" r="24" className="fill-blue-600 stroke-blue-300" strokeWidth="2" />
          <text x="176" y="91" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">PUMP</text>

          {/* Pump -> Directional Valve */}
          <line x1="200" y1="88" x2="292" y2="88" className={isOverload ? 'stroke-red-500 anim-flow-fast' : 'stroke-amber-500 anim-flow-fast'} strokeWidth="4" />

          {/* Relief Valve Branch */}
          <line x1="246" y1="88" x2="246" y2="148" className={isOverload ? 'stroke-red-500 anim-flow-fast' : 'stroke-slate-300 dark:stroke-slate-700'} strokeWidth={isOverload ? 3.5 : 1.6} />
          <rect x="210" y="132" width="74" height="30" rx="5" className={isOverload ? 'fill-red-100 stroke-red-600 dark:fill-red-950/60' : 'fill-white stroke-slate-400 dark:fill-slate-800'} strokeWidth="1.5" />
          <text x="247" y="150" textAnchor="middle" className={`font-mono text-[8px] font-bold ${isOverload ? 'fill-red-700 dark:fill-red-300' : 'fill-slate-600 dark:fill-slate-300'}`}>
            {isOverload ? 'RELIEF OPEN' : 'Relief Valve'}
          </text>
          <path d="M210 148 H116" fill="none" className={isOverload ? 'stroke-red-500 anim-flow-fast' : 'stroke-slate-300 dark:stroke-slate-700'} strokeWidth={isOverload ? 3 : 1.6} />

          {/* Directional Valve */}
          <rect x="292" y="58" width="132" height="60" rx="7" className="fill-white stroke-blue-600 dark:fill-slate-800" strokeWidth="1.8" />
          <text x="358" y="84" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">Directional Valve</text>
          <text x="358" y="100" textAnchor="middle" className="fill-blue-700 font-mono text-[8px] dark:fill-blue-300">
            {state === 'extend' ? 'A: Tekan | B: Balik' : state === 'retract' ? 'B: Tekan | A: Balik' : 'Bypass → Tangki'}
          </text>

          {/* Return line from valve to tank */}
          <path d="M358 118 V178 H68 V164" fill="none" className="stroke-emerald-600 anim-flow" strokeWidth="2.5" />
          <text x="220" y="192" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">
            RETURN LINE (KEMBALI KE TANGKI)
          </text>

          {/* Lines to Cylinder */}
          <path d="M424 72 H496" className={state === 'extend' ? 'stroke-amber-500 anim-flow-fast' : 'stroke-emerald-600 anim-flow-reverse'} strokeWidth="3.5" />
          <path d="M424 104 H622 V92" fill="none" className={state === 'retract' ? 'stroke-amber-500 anim-flow-fast' : 'stroke-emerald-600 anim-flow-reverse'} strokeWidth="3.2" />

          {/* Hydraulic Cylinder */}
          <rect x="496" y="48" width="144" height="68" rx="6" className="fill-white stroke-slate-600 dark:fill-slate-800 dark:stroke-slate-300" strokeWidth="2" />
          <rect x="498" y="50" width={state === 'retract' ? 38 : 88} height="64" className="fill-amber-500/35 transition-all duration-300" />
          <rect x={state === 'retract' ? 536 : 586} y="52" width="18" height="60" className="fill-slate-700 transition-all duration-300 dark:fill-slate-200" />
          <rect x={state === 'retract' ? 554 : 604} y="74" width="120" height="16" className="fill-slate-400 transition-all duration-300 dark:fill-slate-500" />
          <rect x="684" y="56" width="52" height="52" rx="4" className={isOverload ? 'fill-red-100 stroke-red-600' : 'fill-slate-200 stroke-slate-500 dark:fill-slate-700'} strokeWidth="1.6" />
          <text x="710" y="86" textAnchor="middle" className="fill-slate-900 font-mono text-[8.5px] font-bold dark:fill-slate-100">BEBAN</text>
        </svg>
      </div>
    </VisualFrame>
  );
}

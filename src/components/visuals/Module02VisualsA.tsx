import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { MACHINE_ANATOMY_SPECS } from '../../data/visuals/module02Specs';
import { INDUSTRIAL_ASSETS, MANUFACTURER_REFS } from '../../data/visuals/industrialAssets';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import {
  InteractiveComponentDiagram,
  InteractiveVisualViewport,
  RealisticHotspotViewer,
  VisualFrame,
  type HotspotPin,
} from './index';

/**
 * m02-l01 — 5-Block Industrial Machine Anatomy (Realistic Industrial Conveyor Context)
 */
export function MachineAnatomyVisual() {
  return (
    <VisualFrame
      title="Anatomi 5 Blok Mesin Industri (Contoh Nyata: Stasiun Conveyor Otomatis)"
      subtitle="Setiap mesin manufaktur tersusun dari lima fungsi utama yang saling bergantung. Klik pin atau tombol untuk mempelajari tiap blok."
      visualType="3D Machine · Interactive Anatomy"
      conceptualBadge="Visual 3D & Edukasi"
      relationshipNote="Safety & Interlock memiliki prioritas tertinggi memutus sistem Drive saat kondisi bahaya terdeteksi oleh sensor pengaman."
    >
      <InteractiveComponentDiagram
        components={MACHINE_ANATOMY_SPECS}
        renderGraphic={(selectedId, onSelect) => (
          <RealisticHotspotViewer
            src={INDUSTRIAL_ASSETS.industrialConveyor3d}
            alt="Anatomi 5 blok mesin pada conveyor industri realistis"
            title="Anatomi 5 Blok Mesin Industri"
            assetBadge="3D Industrial Illustration"
            aspectRatio="16 / 9"
            selectedId={selectedId}
            onSelect={onSelect}
            enable3dTilt
            hotspots={[
              { id: 'frame', label: '1. Frame & Struktur', shortCode: '1', xPct: 33, yPct: 76, tone: 'slate', labelAlign: 'bottom' },
              { id: 'drive', label: '2. Drive (Gearmotor)', shortCode: '2', xPct: 80, yPct: 43, tone: 'blue', labelAlign: 'left' },
              { id: 'tooling', label: '3. Area Kerja', shortCode: '3', xPct: 31, yPct: 35, tone: 'amber', labelAlign: 'top' },
              { id: 'control', label: '4. Control & Sensor', shortCode: '4', xPct: 56, yPct: 38, tone: 'blue', labelAlign: 'top' },
              { id: 'safety', label: '5. E-Stop (Safety)', shortCode: '5', xPct: 39, yPct: 52, tone: 'red', labelAlign: 'left' },
            ]}
          />
        )}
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
                  ? 'border-brand-solid bg-brand-solid text-white'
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
 * m02-l03 — Full Mechanical Power Transmission (3D-Shaded Baseplate Cutaway + Animated Drive)
 */
export function PowerTransmissionFullVisual() {
  const [ratio, setRatio] = useState<'1:1' | '1:4' | '1:10'>('1:4');
  const [running, setRunning] = useState(true);
  const info = {
    '1:1': { speed: 'Cepat (100%)', torque: '1× (Ringan)', dur: '0.6s', pinionR: 20, gearR: 20, spinDur: '1.0s', outDur: '1.0s' },
    '1:4': { speed: 'Sedang (25%)', torque: '4× (Sedang)', dur: '1.2s', pinionR: 14, gearR: 26, spinDur: '1.0s', outDur: '4.0s' },
    '1:10': { speed: 'Lambat (10%)', torque: '10× (Kuat)', dur: '2.2s', pinionR: 11, gearR: 29, spinDur: '1.0s', outDur: '6.5s' },
  }[ratio];
  // Exact center-to-center meshing: pinionR + gearR === 40 always!
  const pinionCx = 259 - info.gearR;
  const drivenCx = 259 + info.pinionR;

  return (
    <VisualFrame
      title="Transmisi Daya Mekanis — Motor, Coupling, Gearbox, Belt & Chain"
      subtitle="Visual cutaway mekanis di atas baseplate baja: lihat bagaimana putaran motor ditransmisikan dan torsi diperbesar ke beban."
      visualType="Interactive 3D-Shaded Cutaway · Motion"
      conceptualBadge="Visual Cutaway Edukatif"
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
                ratio === r ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'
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
      <InteractiveVisualViewport
        title="Rangkaian Transmisi Daya Mekanis"
        hasLabelToggle={false}
        surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
      >
        {() => (
          <svg viewBox="0 0 800 220" className="h-auto w-full p-1 sm:p-2" role="img" aria-label="Diagram transmisi daya mekanis 3D-shaded">
            <IndustrialSvgDefs prefix="pt" />
            {/* Steel Baseplate */}
            <rect x="16" y="148" width="768" height="22" rx="4" fill="url(#pt-cast-dark)" stroke="#0f172a" strokeWidth="1.6" />
            {[46, 200, 380, 560, 740].map((x) => (
              <rect key={x} x={x} y="144" width="10" height="6" rx="1" fill="url(#pt-brass)" />
            ))}

            {/* 1. Finned AC Electric Motor */}
            <g filter="url(#pt-shadow)">
              <rect x="26" y="72" width="92" height="68" rx="8" fill="url(#pt-machine-blue)" stroke="#10253a" strokeWidth="1.6" />
              {[84, 94, 104, 114, 124].map((y) => (
                <line key={y} x1="34" y1={y} x2="108" y2={y} stroke="#4f83b0" strokeWidth="1.8" />
              ))}
              <rect x="52" y="54" width="38" height="18" rx="3" fill="url(#pt-machine-blue)" stroke="#10253a" />
              <rect x="38" y="138" width="66" height="10" fill="#18324a" />
              <text x="72" y="190" textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-bold dark:fill-slate-100">AC Motor</text>
              <text x="72" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">1450 RPM*</text>
            </g>

            {/* Shaft + Pillow Block Bearing + Coupling */}
            <rect x="118" y="101" width="78" height="10" fill="url(#pt-chrome)" stroke="#475569" strokeWidth="0.9" />
            <rect x="132" y="92" width="14" height="28" rx="2" fill="url(#pt-brass)" stroke="#78350f" />
            <rect x="162" y="88" width="18" height="60" rx="3" fill="url(#pt-steel)" stroke="#334155" strokeWidth="1.2" />
            <circle cx="171" cy="106" r="8" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
            <text x="171" y="190" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">Bearing</text>
            <text x="171" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">&amp; Coupling</text>

            {/* 2. Cutaway Helical Gearbox — TRUE Rotating Meshing Gears */}
            <g filter="url(#pt-shadow)">
              <rect x="196" y="48" width="126" height="100" rx="8" fill="url(#pt-steel)" stroke="#334155" strokeWidth="1.8" />
              <rect x="206" y="58" width="106" height="80" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" />
              {/* Pinion gear (rotates CW) */}
              <g
                className={running ? 'anim-spin-cw' : ''}
                style={running ? { animationDuration: info.spinDur } : undefined}
              >
                <circle cx={pinionCx} cy="106" r={info.pinionR} fill="url(#pt-copper)" stroke="#fde68a" strokeWidth="4" strokeDasharray="5 3" />
                <line x1={pinionCx - info.pinionR + 4} y1="106" x2={pinionCx + info.pinionR - 4} y2="106" stroke="#7c2d12" strokeWidth="2" />
                <line x1={pinionCx} y1={106 - info.pinionR + 4} x2={pinionCx} y2={106 + info.pinionR - 4} stroke="#7c2d12" strokeWidth="2" />
                <circle cx={pinionCx} cy="106" r="4" fill="#e2e8f0" />
              </g>
              {/* Driven gear (rotates CCW in exact mesh!) */}
              <g
                className={running ? 'anim-spin-ccw' : ''}
                style={running ? { animationDuration: info.outDur } : undefined}
              >
                <circle cx={drivenCx} cy="106" r={info.gearR} fill="url(#pt-steel-v)" stroke="#cbd5e1" strokeWidth="4.5" strokeDasharray="6 3" />
                <line x1={drivenCx - info.gearR + 5} y1="106" x2={drivenCx + info.gearR - 5} y2="106" stroke="#334155" strokeWidth="2.2" />
                <line x1={drivenCx} y1={106 - info.gearR + 5} x2={drivenCx} y2={106 + info.gearR - 5} stroke="#334155" strokeWidth="2.2" />
                <circle cx={drivenCx} cy="106" r="5" fill="#334155" />
              </g>
              <text x="259" y="190" textAnchor="middle" className="fill-blue-700 font-mono text-[9px] font-bold dark:fill-blue-400">Gearbox ({ratio})</text>
              <text x="259" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">Cutaway Gigi</text>
            </g>

            {/* Secondary shaft */}
            <rect x="322" y="101" width="46" height="10" fill="url(#pt-chrome)" stroke="#475569" strokeWidth="0.9" />

            {/* 3. Grooved V-Belt & Pulleys */}
            <circle cx="384" cy="106" r="20" fill="url(#pt-steel)" stroke="#334155" strokeWidth="2.5" />
            <circle cx="384" cy="106" r="7" fill="#1e293b" />
            <circle cx="496" cy="106" r="25" fill="url(#pt-steel)" stroke="#334155" strokeWidth="2.5" />
            <circle cx="496" cy="106" r="8" fill="#1e293b" />
            <path
              d="M384 86 L496 81 M384 126 L496 131"
              stroke={running ? '#0f172a' : '#64748b'}
              strokeWidth="5"
            />
            <path
              d="M384 86 L496 81 M384 126 L496 131"
              stroke={running ? '#f59e0b' : '#94a3b8'}
              strokeWidth="2"
              strokeDasharray="6 6"
              className={running ? 'anim-flow' : ''}
              style={running ? { animationDuration: info.dur } : undefined}
            />
            <text x="440" y="190" textAnchor="middle" className="fill-amber-700 font-mono text-[9px] font-bold dark:fill-amber-400">V-Belt &amp; Pulley</text>
            <text x="440" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">Redam Getaran</text>

            {/* 4. Roller Chain & Sprockets */}
            <rect x="521" y="101" width="32" height="10" fill="url(#pt-chrome)" stroke="#475569" strokeWidth="0.9" />
            <circle cx="566" cy="106" r="18" fill="url(#pt-cast-dark)" stroke="#cbd5e1" strokeWidth="3.5" strokeDasharray="4 4" />
            <circle cx="648" cy="106" r="18" fill="url(#pt-cast-dark)" stroke="#cbd5e1" strokeWidth="3.5" strokeDasharray="4 4" />
            <path
              d="M566 88 L648 88 M566 124 L648 124"
              stroke={running ? '#334155' : '#64748b'}
              strokeWidth="4.5"
              strokeDasharray="6 6"
              className={running ? 'anim-flow' : ''}
              style={running ? { animationDuration: info.dur } : undefined}
            />
            <text x="607" y="190" textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-bold dark:fill-slate-100">Roller Chain</text>
            <text x="607" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">Transmisi Positif</text>

            {/* 5. Driven Load Roller */}
            <g filter="url(#pt-shadow)">
              <rect x="666" y="101" width="22" height="10" fill="url(#pt-chrome)" stroke="#475569" strokeWidth="0.9" />
              <rect x="688" y="68" width="84" height="76" rx="14" fill="url(#pt-belt-tex)" stroke="#14532d" strokeWidth="2" />
              <text x="730" y="102" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">BEBAN</text>
              <text x="730" y="118" textAnchor="middle" fill="#bbf7d0" fontSize="8" fontFamily="monospace">{running ? info.speed : '0 RPM'}</text>
              <text x="730" y="190" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-bold dark:fill-emerald-400">Output Roller</text>
              <text x="730" y="202" textAnchor="middle" className="fill-slate-500 font-mono text-[7.5px]">Torsi: {running ? info.torque : '—'}</text>
            </g>
          </svg>
        )}
      </InteractiveVisualViewport>
    </VisualFrame>
  );
}

/**
 * m02-l04 — REALISTIC 3D Electric Motor Cutaway + Interactive Hotspots + Energy Chain
 */
const MOTOR_PART_DETAILS: Record<string, { name: string; desc: string }> = {
  housing: { name: 'Motor Housing (Frame Bersirip)', desc: 'Rangka besi cor/aluminium dengan sirip pendingin (cooling fins) untuk membuang panas stator ke udara sekitar.' },
  fan: { name: 'Cooling Fan & Cowl', desc: 'Kipas radial di poros belakang meniup udara sepanjang sirip housing agar temperatur lilitan stator tetap aman.' },
  terminal: { name: 'Terminal Box', desc: 'Kotak sambungan daya 3-fase (baut kuningan U-V-W) dilengkapi cable gland agar terlindung dari debu dan air.' },
  shaft: { name: 'Output Shaft & Keyway', desc: 'Poros baja presisi dengan alur pasak (keyway) yang meneruskan torsi putar ke kopling, pulley, atau gearbox.' },
  bearing: { name: 'Ball Bearings (Depan & Belakang)', desc: 'Menopang poros rotor agar berputar konsentris dengan gesekan minimal; sumber umum getaran/bunyi jika aus.' },
  stator: { name: 'Stator (Inti Laminasi & Lilitan Tembaga)', desc: 'Kumparan tembaga diam yang dialiri listrik AC 3-fase untuk menghasilkan medan magnet putar (rotating magnetic field).' },
  rotor: { name: 'Rotor (Squirrel-Cage)', desc: 'Inti baja laminasi dengan batang konduktor miring (skewed bars) yang terinduksi arus sehingga ikut berputar menghasilkan torsi.' },
};

const MOTOR_HOTSPOTS: HotspotPin[] = [
  { id: 'fan', label: 'Cooling Fan', shortCode: '1', xPct: 22, yPct: 45, tone: 'green', labelAlign: 'top' },
  { id: 'bearing', label: 'Rear Bearing', shortCode: '2', xPct: 33, yPct: 46, tone: 'slate', labelAlign: 'bottom' },
  { id: 'stator', label: 'Stator Windings', shortCode: '3', xPct: 42, yPct: 28, tone: 'amber', labelAlign: 'left' },
  { id: 'terminal', label: 'Terminal Box', shortCode: '4', xPct: 57, yPct: 18, tone: 'blue', labelAlign: 'right' },
  { id: 'rotor', label: 'Squirrel-Cage Rotor', shortCode: '5', xPct: 51, yPct: 49, tone: 'blue', labelAlign: 'top' },
  { id: 'bearing', label: 'Front Bearing', shortCode: '6', xPct: 68, yPct: 55, tone: 'slate', labelAlign: 'top' },
  { id: 'shaft', label: 'Output Shaft', shortCode: '7', xPct: 84, yPct: 59, tone: 'slate', labelAlign: 'bottom' },
  { id: 'housing', label: 'Finned Housing', shortCode: '8', xPct: 44, yPct: 76, tone: 'slate', labelAlign: 'bottom' },
];

export function ElectricMotorVisual() {
  const [selectedId, setSelectedId] = useState('stator');
  const active = MOTOR_PART_DETAILS[selectedId] ?? MOTOR_PART_DETAILS.stator;

  return (
    <VisualFrame
      title="Cutaway 3D Motor Listrik AC Induksi & Alur Kendali Energi"
      subtitle="Eksplorasi struktur fisik internal motor 3-fase industri: housing bersirip, cooling fan, terminal box, bearing, stator tembaga, rotor sangkar tupai, dan shaft."
      visualType="3D Technical Cutaway · Interactive"
      conceptualBadge="Visual 3D Cutaway"
      relationshipNote="Overload relay dan VFD melindungi motor dari arus lebih serta memungkinkan pengaturan kecepatan konveyor secara halus."
    >
      <div className="space-y-3.5">
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(MOTOR_PART_DETAILS).map(([id, item]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedId(id)}
              aria-pressed={selectedId === id}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                selectedId === id ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {item.name.split(' (')[0]}
            </button>
          ))}
        </div>

        <RealisticHotspotViewer
          src={INDUSTRIAL_ASSETS.electricMotorCutaway}
          alt="Cutaway 3D motor listrik induksi 3-fase industri"
          title="Cutaway Motor Listrik AC Induksi 3-Fase"
          assetBadge="Technical Cutaway · 3D Studio"
          aspectRatio="16 / 9"
          hotspots={MOTOR_HOTSPOTS}
          selectedId={selectedId}
          onSelect={setSelectedId}
          enable3dTilt
        />

        <div className="flex flex-col gap-3 rounded-xl border border-blue-200 bg-blue-50/50 p-3.5 text-xs dark:border-blue-900/60 dark:bg-blue-950/25 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-heading">{active.name}</p>
            <p className="mt-0.5 leading-relaxed text-body">{active.desc}</p>
          </div>
          <a
            href={MANUFACTURER_REFS.abbMotor.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 font-mono text-[10px] font-semibold text-blue-700 hover:bg-surface-hover dark:text-blue-400"
          >
            Ref. ABB Library <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Electrical Control Chain Strip */}
        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2.5 dark:bg-slate-900/70">
          <svg viewBox="0 0 740 66" className="h-auto w-full min-w-[560px]" role="img" aria-label="Rantai kendali daya motor listrik">
            {[
              { x: 10, w: 104, t: 'Sumber AC', s: '3-Fase 380V*', fill: 'fill-slate-800', dark: true },
              { x: 138, w: 104, t: 'MCB / Breaker', s: 'Proteksi short', fill: 'fill-red-100 stroke-red-500 dark:fill-red-950/50', dark: false },
              { x: 266, w: 104, t: 'Contactor', s: 'Sakelar daya', fill: 'fill-blue-100 stroke-blue-600 dark:fill-blue-950/50', dark: false },
              { x: 394, w: 104, t: 'Overload', s: 'Proteksi panas', fill: 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/50', dark: false },
              { x: 522, w: 104, t: 'VFD / Inverter', s: 'Atur RPM/Hz', fill: 'fill-blue-600', dark: true },
              { x: 650, w: 80, t: 'Motor', s: 'Putar Shaft', fill: 'fill-emerald-600', dark: true },
            ].map((b, idx) => (
              <g key={b.t}>
                <rect x={b.x} y="10" width={b.w} height="46" rx="6" className={b.fill} strokeWidth="1.4" />
                <text x={b.x + b.w / 2} y="30" textAnchor="middle" className={`text-[9.5px] font-bold ${b.dark ? 'fill-white' : 'fill-slate-900 dark:fill-slate-100'}`}>{b.t}</text>
                <text x={b.x + b.w / 2} y="45" textAnchor="middle" className={`font-mono text-[7.5px] ${b.dark ? 'fill-blue-100' : 'fill-slate-600 dark:fill-slate-300'}`}>{b.s}</text>
                {idx < 5 && <line x1={b.x + b.w} y1="33" x2={b.x + b.w + 24} y2="33" className="stroke-blue-600 anim-flow" strokeWidth="2.4" />}
              </g>
            ))}
          </svg>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l05 — Realistic 3D-Shaded Industrial Pneumatic System + Animated Air Flow + Festo/SMC Refs
 */
export function PneumaticFullVisual() {
  const [extended, setExtended] = useState(false);

  return (
    <VisualFrame
      title="Sistem Pneumatik Industri — Compressor, Receiver, FRL, Valve & Cylinder"
      subtitle="Visual cutaway fisik dengan aliran udara bertekanan animasi saat katup 5/2 berpindah posisi untuk menggerakkan silinder maju/mundur."
      visualType="3D-Shaded Cutaway · Animated Flow"
      conceptualBadge="Visual Teknis Edukatif"
      relationshipNote="Udara lembap/kotor dari kompresor merusak spool valve dan seal silinder bila unit FRL tidak terawat."
      controls={
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setExtended(false)}
            aria-pressed={!extended}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${!extended ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'}`}
          >
            Retract (Mundur)
          </button>
          <button
            type="button"
            onClick={() => setExtended(true)}
            aria-pressed={extended}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${extended ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'}`}
          >
            Extend (Maju)
          </button>
        </div>
      }
    >
      <div className="space-y-3">
        <InteractiveVisualViewport
          title="Sistem Pneumatik Industri"
          hasLabelToggle={false}
          enable3dTilt
          surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
        >
          {() => (
            <svg viewBox="0 0 800 245" className="h-auto w-full p-1 sm:p-2" role="img" aria-label={`Sistem pneumatik industri ${extended ? 'extend' : 'retract'}`}>
              <IndustrialSvgDefs prefix="pn" />
              {/* Ground shadow */}
              <ellipse cx="400" cy="212" rx="355" ry="12" className="fill-slate-900/12 dark:fill-black/40" />

              {/* 1. Air Compressor on Horizontal Blue Steel Air Receiver Tank */}
              <g filter="url(#pn-shadow)">
                <rect x="20" y="138" width="132" height="54" rx="27" fill="url(#pn-machine-blue)" stroke="#10253a" strokeWidth="1.8" />
                <rect x="44" y="190" width="12" height="14" fill="#1e293b" />
                <rect x="116" y="190" width="12" height="14" fill="#1e293b" />
                {/* Pump motor block mounted atop tank */}
                <rect x="44" y="96" width="84" height="42" rx="5" fill="url(#pn-cast-dark)" stroke="#0f172a" strokeWidth="1.5" />
                <rect x="52" y="102" width="32" height="28" rx="3" fill="url(#pn-steel)" />
                <circle cx="106" cy="116" r="12" fill="url(#pn-steel)" stroke="#334155" strokeWidth="1.5" />
                {/* Safety valve + Tank pressure gauge */}
                <circle cx="136" cy="126" r="10" fill="#ffffff" stroke="#334155" strokeWidth="1.8" />
                <line x1="136" y1="126" x2="142" y2="120" stroke="#dc2626" strokeWidth="1.6" />
                <text x="86" y="169" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontFamily="monospace" fontWeight="700">AIR RECEIVER</text>
                <text x="86" y="218" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">1. Compressor &amp; Tangki</text>
              </g>

              {/* Blue PU supply tube to FRL */}
              <path d="M152 152 H194" stroke="#0284c7" strokeWidth="6" />
              <path d="M152 152 H194" stroke="#7dd3fc" strokeWidth="2.4" className="anim-flow-fast" />

              {/* 2. FRL Unit (Filter, Regulator w/ Gauge, Lubricator) */}
              <g filter="url(#pn-shadow)">
                {/* Header manifold */}
                <rect x="194" y="108" width="112" height="22" rx="3" fill="url(#pn-cast-dark)" stroke="#0f172a" strokeWidth="1.4" />
                {/* Regulator knob */}
                <rect x="240" y="88" width="20" height="20" rx="2" fill="#0f172a" />
                {/* Pressure gauge */}
                <circle cx="250" cy="70" r="15" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
                <line x1="250" y1="70" x2={extended ? 259 : 261} y2="62" stroke="#0284c7" strokeWidth="2" />
                <text x="250" y="79" textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#334155">6 bar*</text>
                {/* Filter polycarbonate bowl */}
                <rect x="202" y="130" width="32" height="52" rx="8" fill="#bae6fd" fillOpacity="0.6" stroke="#0369a1" strokeWidth="1.5" />
                <rect x="206" y="168" width="24" height="10" rx="2" fill="#0284c7" fillOpacity="0.45" />
                <text x="218" y="152" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill="#0c4a6e">F</text>
                {/* Lubricator polycarbonate bowl */}
                <rect x="266" y="130" width="32" height="52" rx="8" fill="#fef08a" fillOpacity="0.6" stroke="#a16207" strokeWidth="1.5" />
                <text x="282" y="152" textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="700" fill="#713f12">L</text>
                <text x="250" y="218" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">2. FRL + Gauge</text>
              </g>

              {/* Supply tube FRL -> 5/2 Valve */}
              <path d="M306 119 H354" stroke="#0284c7" strokeWidth="6" />
              <path d="M306 119 H354" stroke="#7dd3fc" strokeWidth="2.4" className="anim-flow-fast" />

              {/* 3. 5/2 Solenoid Directional Valve */}
              <g filter="url(#pn-shadow)">
                {/* Black solenoid coils */}
                <rect x="354" y="102" width="24" height="34" rx="3" fill={extended ? '#2563eb' : '#1e293b'} stroke="#0f172a" strokeWidth="1.2" />
                <rect x="454" y="102" width="24" height="34" rx="3" fill={!extended ? '#2563eb' : '#1e293b'} stroke="#0f172a" strokeWidth="1.2" />
                {/* Anodized aluminum valve body */}
                <rect x="378" y="98" width="76" height="42" rx="4" fill="url(#pn-steel)" stroke="#334155" strokeWidth="1.5" />
                {/* Brass exhaust mufflers underneath */}
                <rect x="388" y="140" width="12" height="18" rx="3" fill="url(#pn-brass)" />
                <rect x="432" y="140" width="12" height="18" rx="3" fill="url(#pn-brass)" />
                <text x="416" y="122" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#0f172a">5/2</text>
                <text x="416" y="218" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">3. Solenoid Valve</text>
              </g>

              {/* Blue PU Tubes: Port A (cap end) & Port B (rod end) */}
              <path d="M396 98 V56 H542 V92" fill="none" stroke={extended ? '#0284c7' : '#94a3b8'} strokeWidth={extended ? 5.5 : 3.2} />
              {extended && <path d="M396 98 V56 H542 V92" fill="none" stroke="#bae6fd" strokeWidth="2.2" className="anim-flow-fast" />}

              <path d="M436 98 V34 H682 V92" fill="none" stroke={!extended ? '#0284c7' : '#94a3b8'} strokeWidth={!extended ? 5.5 : 3.2} />
              {!extended && <path d="M436 98 V34 H682 V92" fill="none" stroke="#bae6fd" strokeWidth="2.2" className="anim-flow-fast" />}

              {/* 4. ISO Tie-Rod Double-Acting Pneumatic Cylinder (Cutaway) */}
              <g filter="url(#pn-shadow)">
                {/* End caps (right cap splits around rod gland bushing so rod visibly passes through!) */}
                <rect x="520" y="92" width="18" height="72" rx="3" fill="url(#pn-steel)" stroke="#334155" strokeWidth="1.5" />
                <rect x="688" y="92" width="18" height="72" rx="3" fill="url(#pn-steel)" stroke="#334155" strokeWidth="1.5" />
                <rect x="686" y="114" width="22" height="28" rx="3" fill="url(#pn-brass)" stroke="#78350f" strokeWidth="1.1" />
                {/* Barrel cutaway */}
                <rect x="538" y="98" width="150" height="60" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
                {/* Pressurized air chamber */}
                <rect
                  x={extended ? 539 : 574}
                  y="99"
                  width="112"
                  height="58"
                  fill="url(#pn-air)"
                  className="transition-all duration-300"
                />
                {/* Piston head with O-ring seals */}
                <rect x={extended ? 651 : 558} y="99" width="20" height="58" rx="2" fill="url(#pn-cast-dark)" className="transition-all duration-300" />
                <rect x={extended ? 653 : 560} y="99" width="4" height="58" fill="#0f172a" className="transition-all duration-300" />
                <rect x={extended ? 665 : 572} y="99" width="4" height="58" fill="#0f172a" className="transition-all duration-300" />
                {/* Chrome piston rod gliding visibly through brass gland collar */}
                <rect x={extended ? 671 : 578} y="120" width="108" height="16" rx="2" fill="url(#pn-chrome)" stroke="#475569" strokeWidth="1" className="transition-all duration-300" />
                {/* Tie rods */}
                <line x1="520" y1="96" x2="706" y2="96" stroke="#334155" strokeWidth="2.5" />
                <line x1="520" y1="160" x2="706" y2="160" stroke="#334155" strokeWidth="2.5" />
                {/* Push-in brass/blue fittings */}
                <rect x="536" y="88" width="12" height="10" rx="2" fill="#0284c7" />
                <rect x="676" y="88" width="12" height="10" rx="2" fill="#0284c7" />
                <text x="614" y="218" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">4. ISO Pneumatic Cylinder (Cutaway)</text>
              </g>

              <text x="400" y="238" textAnchor="middle" className="fill-blue-700 font-mono text-[9px] font-bold dark:fill-blue-400">
                {extended ? 'PORT A BERTEKANAN → PISTON MAJU (EXTEND) | PORT B EXHAUST KE MUFFLER' : 'PORT B BERTEKANAN → PISTON MUNDUR (RETRACT) | PORT A EXHAUST KE MUFFLER'}
              </text>
            </svg>
          )}
        </InteractiveVisualViewport>

        {/* Official Festo & SMC physical reference cards */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          {[MANUFACTURER_REFS.festoPneumatic, MANUFACTURER_REFS.smcPneumatic].map((ref) => (
            <a
              key={ref.org}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-2 rounded-lg border border-border-subtle bg-surface-muted/40 px-3 py-2 text-[11px] hover:border-blue-400 hover:bg-surface-hover"
            >
              <div>
                <p className="font-mono text-[9.5px] font-semibold uppercase text-blue-700 dark:text-blue-400">
                  Foto &amp; Katalog Fisik Resmi · {ref.org}
                </p>
                <p className="font-semibold text-heading">{ref.label}</p>
              </div>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
            </a>
          ))}
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l06 — REALISTIC 3D Hydraulic Power Unit (HPU) & Cylinder + Animated Oil Flow + Bosch Rexroth Ref
 */
const HYD_PART_INFO: Record<string, { name: string; desc: string }> = {
  tank: { name: 'Hydraulic Oil Reservoir Tank', desc: 'Menyimpan oli hidrolik, membantu pendinginan panas, dan dilengkapi sight glass untuk mengecek level/kejernihan oli.' },
  motor: { name: 'Electric Drive Motor', desc: 'Motor induksi AC bersirip memutar poros pompa hidrolik pada RPM tetap atau terkendali VFD.' },
  pump: { name: 'Hydraulic Pump', desc: 'Mengisap oli dari tangki dan menciptakan aliran bertekanan tinggi menuju katup pengarah.' },
  relief: { name: 'Relief Valve & Pressure Gauge', desc: 'Pengukur tekanan dial dan katup pengaman yang mem-bypass oli kembali ke tangki saat tekanan melampaui batas aman.' },
  return: { name: 'Return Filter & Return Line', desc: 'Menyaring partikel kotoran halus sebelum oli kembali masuk ke tangki reservoir.' },
  valve: { name: '4/3 Directional Control Valve', desc: 'Katup solenoid ganda yang mengarahkan aliran oli ke port belakang (extend) atau depan (retract) silinder.' },
  hose: { name: 'High-Pressure Braided Hose', desc: 'Selang hidrolik berpenguat kawat baja fleksibel untuk menahan tekanan oli tinggi dan getaran.' },
  cylinder: { name: 'Heavy-Duty Hydraulic Cylinder', desc: 'Mengubah energi tekanan oli (Hukum Pascal) menjadi gaya dorong linear besar pada batang piston krom.' },
};

export function HydraulicFullVisual() {
  const [state, setState] = useState<'extend' | 'retract' | 'overload'>('extend');
  const [selectedId, setSelectedId] = useState('cylinder');
  const isOverload = state === 'overload';
  const active = HYD_PART_INFO[selectedId] ?? HYD_PART_INFO.cylinder;

  return (
    <VisualFrame
      title="Sistem Hidrolik 3D — Tangki, Pompa, Motor, Valve, Selang, Silinder & Aliran Oli"
      subtitle="Eksplorasi fisik Hydraulic Power Unit (HPU) 3D dan uji mode Extend, Retract, maupun Overload (Relief Valve terbuka)."
      visualType="3D Studio · Oil Flow Animation"
      conceptualBadge="Visual 3D & Simulasi Edukatif"
      relationshipNote="Oli bersifat hampir tidak dapat dimampatkan (Hukum Pascal), sehingga relief valve wajib menjaga sistem dari lonjakan tekanan berlebih."
      controls={
        <div className="flex flex-wrap gap-1.5">
          {([
            ['extend', 'Extend (Maju)'],
            ['retract', 'Retract (Mundur)'],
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
                    : 'border-brand-solid bg-brand-solid text-white'
                  : 'border-border-subtle bg-surface text-body'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-3">
        <RealisticHotspotViewer
          src={INDUSTRIAL_ASSETS.hydraulicSystem3d}
          alt="Sistem hidrolik industri 3D: tangki, motor, pompa, pressure gauge, katup solenoid, selang, dan silinder hidrolik"
          title="Hydraulic Power Unit (HPU) & Cylinder 3D"
          assetBadge="3D Industrial Illustration"
          aspectRatio="16 / 9"
          selectedId={selectedId}
          onSelect={setSelectedId}
          enable3dTilt
          hotspots={[
            { id: 'tank', label: 'Hydraulic Tank + Sight Glass', shortCode: '1', xPct: 26, yPct: 68, tone: 'amber', labelAlign: 'bottom' },
            { id: 'motor', label: 'Electric Motor', shortCode: '2', xPct: 23, yPct: 27, tone: 'blue', labelAlign: 'left' },
            { id: 'pump', label: 'Pump', shortCode: '3', xPct: 35, yPct: 33, tone: 'blue', labelAlign: 'bottom' },
            { id: 'relief', label: 'Gauge & Relief', shortCode: '4', xPct: 42, yPct: 21, tone: isOverload ? 'red' : 'amber', labelAlign: 'top' },
            { id: 'return', label: 'Return Line', shortCode: '5', xPct: 26, yPct: 46, tone: 'green', labelAlign: 'left' },
            { id: 'valve', label: '4/3 Control Valve', shortCode: '6', xPct: 55, yPct: 66, tone: 'blue', labelAlign: 'bottom' },
            { id: 'hose', label: 'Braided Hose', shortCode: '7', xPct: 49, yPct: 48, tone: 'slate', labelAlign: 'left' },
            { id: 'cylinder', label: 'Cylinder & Load', shortCode: '8', xPct: 73, yPct: 50, tone: 'blue', labelAlign: 'top' },
          ]}
          svgOverlay={
            <svg viewBox="0 0 1000 562" className="h-full w-full" aria-hidden="true">
              {/* Animated oil pulse overlay highlighting active flow direction */}
              <path
                d="M420 198 Q490 210 518 340"
                fill="none"
                stroke={isOverload ? 'rgba(220,38,38,0.85)' : 'rgba(245,158,11,0.82)'}
                strokeWidth="5"
                className="anim-flow-fast"
              />
              {!isOverload && (
                <path
                  d={state === 'extend' ? 'M600 356 Q690 365 628 242' : 'M600 385 Q720 400 726 276'}
                  fill="none"
                  stroke="rgba(245,158,11,0.88)"
                  strokeWidth="4.5"
                  className="anim-flow-fast"
                />
              )}
              <path
                d="M492 388 L398 418 L394 316 L286 254"
                fill="none"
                stroke={isOverload ? 'rgba(220,38,38,0.88)' : 'rgba(16,185,129,0.72)'}
                strokeWidth="4"
                className="anim-flow-fast"
              />
            </svg>
          }
        />

        <div className="flex flex-col gap-2.5 rounded-xl border border-amber-200 bg-amber-50/45 p-3.5 text-xs dark:border-amber-900/60 dark:bg-amber-950/25 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-heading">
              {active.name} ·{' '}
              <span className={`font-mono ${isOverload ? 'text-red-600 dark:text-red-400' : 'text-blue-700 dark:text-blue-400'}`}>
                {state === 'extend' ? 'MODE: Oli → Ruang Belakang (Extend)' : state === 'retract' ? 'MODE: Oli → Ruang Depan (Retract)' : 'MODE: Overload! Relief Bypass → Tangki'}
              </span>
            </p>
            <p className="mt-0.5 leading-relaxed text-body">{active.desc}</p>
          </div>
          <a
            href={MANUFACTURER_REFS.boschHydraulic.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border-subtle bg-surface px-2.5 py-1.5 font-mono text-[10px] font-semibold text-blue-700 hover:bg-surface-hover dark:text-blue-400"
          >
            Ref. Bosch Rexroth <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </VisualFrame>
  );
}

import { useState } from 'react';

/**
 * PMI Historical 5-Stage Production Flow with Parallel Branches
 * Source: Hedi Nata (2018 / record 2019), Universitas Gunadarma
 */
export function PmiFlowDiagram() {
  return (
    <svg
      viewBox="0 0 820 300"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram alur lima tahap besar produksi refrigerator historis PMI dengan jalur paralel"
    >
      <defs>
        <marker
          id="arrowBlue"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 z" className="fill-blue-600 dark:fill-blue-400" />
        </marker>
        <marker
          id="arrowCyan"
          markerWidth="8"
          markerHeight="8"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M0,0 L8,4 L0,8 z" className="fill-cyan-600 dark:fill-cyan-400" />
        </marker>
      </defs>

      {/* Branch header labels */}
      <text x="16" y="26" className="fill-slate-500 font-mono text-[9.5px] font-semibold tracking-wider dark:fill-slate-400">
        ALUR PARALEL PLASTIK
      </text>
      <text x="16" y="164" className="fill-slate-500 font-mono text-[9.5px] font-semibold tracking-wider dark:fill-slate-400">
        ALUR PARALEL LOGAM (CABINET &amp; DOOR)
      </text>

      {/* Stage 1: Inner Liner & Inner Door Mfg */}
      <rect x="16" y="36" width="180" height="84" rx="8" className="fill-white stroke-cyan-600 dark:fill-slate-900 dark:stroke-cyan-500" strokeWidth="1.8" />
      <rect x="26" y="46" width="52" height="16" rx="4" className="fill-cyan-600/15" />
      <text x="52" y="57" textAnchor="middle" className="fill-cyan-800 font-mono text-[9px] font-semibold dark:fill-cyan-300">TAHAP 1</text>
      <text x="26" y="79" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Inner Liner &amp; Inner Door</text>
      <text x="26" y="95" className="fill-slate-500 text-[10px] dark:fill-slate-400">Manufacturing</text>
      <text x="26" y="110" className="fill-slate-400 font-mono text-[9px] dark:fill-slate-500">Plastic sheet → Forming → Trim</text>

      {/* Stage 2: Inner Liner Assembly */}
      <rect x="236" y="36" width="176" height="84" rx="8" className="fill-white stroke-cyan-600 dark:fill-slate-900 dark:stroke-cyan-500" strokeWidth="1.8" />
      <rect x="246" y="46" width="52" height="16" rx="4" className="fill-cyan-600/15" />
      <text x="272" y="57" textAnchor="middle" className="fill-cyan-800 font-mono text-[9px] font-semibold dark:fill-cyan-300">TAHAP 2</text>
      <text x="246" y="79" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Inner Liner Assembly</text>
      <text x="246" y="95" className="fill-slate-500 text-[10px] dark:fill-slate-400">Mullion, bracket, alignment</text>
      <text x="246" y="110" className="fill-slate-400 font-mono text-[9px] dark:fill-slate-500">Sub-line → Inspeksi</text>

      {/* Stage 3: Cabinet Forming & Assembly */}
      <rect x="236" y="176" width="192" height="90" rx="8" className="fill-white stroke-blue-600 dark:fill-slate-900 dark:stroke-blue-500" strokeWidth="1.8" />
      <rect x="246" y="186" width="52" height="16" rx="4" className="fill-blue-600/15" />
      <text x="272" y="197" textAnchor="middle" className="fill-blue-800 font-mono text-[9px] font-semibold dark:fill-blue-300">TAHAP 3</text>
      <text x="246" y="219" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Cabinet Forming &amp; Assembly</text>
      <text x="246" y="236" className="fill-slate-500 text-[10px] dark:fill-slate-400">Outer sheet + Inner liner</text>
      <text x="246" y="252" className="fill-slate-400 font-mono text-[9px] dark:fill-slate-500">Integrasi → PU Foaming</text>

      {/* Sheet Metal Prep feed node */}
      <rect x="16" y="182" width="180" height="78" rx="8" className="fill-slate-100 stroke-slate-400 dark:fill-slate-800/80 dark:stroke-slate-600" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="26" y="205" className="fill-slate-600 font-mono text-[9px] font-semibold dark:fill-slate-300">PERSIAPAN LOGAM</text>
      <text x="26" y="224" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Sheet Metal Processing</text>
      <text x="26" y="241" className="fill-slate-500 text-[10px] dark:fill-slate-400">Cut · Pierce · Bend · Press</text>

      {/* Stage 4: Door Manufacturing & Assembly */}
      <rect x="466" y="36" width="150" height="84" rx="8" className="fill-white stroke-blue-600 dark:fill-slate-900 dark:stroke-blue-500" strokeWidth="1.8" />
      <rect x="476" y="46" width="52" height="16" rx="4" className="fill-blue-600/15" />
      <text x="502" y="57" textAnchor="middle" className="fill-blue-800 font-mono text-[9px] font-semibold dark:fill-blue-300">TAHAP 4</text>
      <text x="476" y="79" className="fill-slate-900 text-[11.5px] font-semibold dark:fill-slate-100">Door Mfg &amp; Assembly</text>
      <text x="476" y="95" className="fill-slate-500 text-[10px] dark:fill-slate-400">Panel + Inner door + Foam</text>
      <text x="476" y="110" className="fill-slate-400 font-mono text-[9px] dark:fill-slate-500">Cap · Gasket · Align</text>

      {/* Stage 5: Final Assembly & Packing */}
      <rect x="646" y="102" width="158" height="106" rx="8" className="fill-slate-900 stroke-slate-900 dark:fill-blue-950/60 dark:stroke-blue-400" strokeWidth="1.8" />
      <rect x="656" y="114" width="52" height="16" rx="4" className="fill-emerald-500/25" />
      <text x="682" y="125" textAnchor="middle" className="fill-emerald-300 font-mono text-[9px] font-semibold">TAHAP 5</text>
      <text x="656" y="149" className="fill-white text-[12px] font-semibold">Final Assembly</text>
      <text x="656" y="165" className="fill-white text-[12px] font-semibold">&amp; Packing</text>
      <text x="656" y="183" className="fill-slate-300 text-[9.5px]">Cooling · Electric · Door</text>
      <text x="656" y="197" className="fill-cyan-300 font-mono text-[9px]">Test → Pack → Warehouse</text>

      {/* Connectors */}
      {/* Stage 1 -> Stage 2 */}
      <line x1="196" y1="78" x2="233" y2="78" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="2" markerEnd="url(#arrowCyan)" />
      {/* Stage 1 -> Stage 4 (Inner door branch!) */}
      <path d="M180 36 L180 16 L541 16 L541 33" fill="none" className="stroke-cyan-600/80 dark:stroke-cyan-400/80" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrowCyan)" />
      <text x="360" y="12" textAnchor="middle" className="fill-cyan-700 font-mono text-[8.5px] dark:fill-cyan-300">inner door (paralel)</text>
      {/* Stage 2 -> Stage 3 */}
      <path d="M324 120 L324 173" fill="none" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="2" markerEnd="url(#arrowCyan)" />
      <text x="332" y="150" className="fill-cyan-700 font-mono text-[8.5px] dark:fill-cyan-300">inner liner siap rakit</text>
      {/* Sheet metal -> Stage 3 */}
      <line x1="196" y1="221" x2="233" y2="221" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      {/* Sheet metal -> Stage 4 (Door outer panel branch) */}
      <path d="M106 260 L106 286 L541 286 L541 123" fill="none" className="stroke-blue-600/80 dark:stroke-blue-400/80" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#arrowBlue)" />
      <text x="320" y="281" textAnchor="middle" className="fill-blue-700 font-mono text-[8.5px] dark:fill-blue-300">door panel logam (paralel)</text>
      {/* Stage 3 -> Stage 5 */}
      <path d="M428 221 L596 221 L596 172 L643 172" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" markerEnd="url(#arrowBlue)" />
      {/* Stage 4 -> Stage 5 */}
      <path d="M616 78 L631 78 L631 136 L643 136" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" markerEnd="url(#arrowBlue)" />
    </svg>
  );
}

/**
 * Basic Vapor-Compression Refrigeration Cycle
 * Source: General Manufacturing Theory
 */
export function RefrigerationCycleDiagram() {
  return (
    <svg
      viewBox="0 0 700 260"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram siklus refrigerasi kompresi uap sederhana"
    >
      <defs>
        <marker id="cycleHot" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" className="fill-amber-500" />
        </marker>
        <marker id="cycleCold" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" className="fill-cyan-500" />
        </marker>
      </defs>

      {/* Loop labels */}
      <text x="350" y="24" textAnchor="middle" className="fill-amber-600 font-mono text-[10px] font-semibold tracking-wider dark:fill-amber-400">
        ↑ MELEPAS PANAS KE UDARA LUAR (TEKANAN TINGGI)
      </text>
      <text x="350" y="246" textAnchor="middle" className="fill-cyan-700 font-mono text-[10px] font-semibold tracking-wider dark:fill-cyan-400">
        ↓ MENYERAP PANAS DARI RUANG DALAM KULKAS (TEKANAN RENDAH)
      </text>

      {/* High pressure line (top & right to expansion) */}
      <path d="M165 130 L165 62 L495 62 L495 100" fill="none" className="stroke-amber-500" strokeWidth="3" markerEnd="url(#cycleHot)" />
      {/* Low pressure line (bottom & left to compressor) */}
      <path d="M495 162 L495 202 L165 202 L165 162" fill="none" className="stroke-cyan-500" strokeWidth="3" markerEnd="url(#cycleCold)" />

      {/* Condenser */}
      <rect x="260" y="40" width="180" height="46" rx="8" className="fill-white stroke-amber-500 dark:fill-slate-900" strokeWidth="1.8" />
      <text x="350" y="60" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Condenser</text>
      <text x="350" y="76" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Gas → Cair (lepas panas)</text>

      {/* Evaporator */}
      <rect x="260" y="178" width="180" height="46" rx="8" className="fill-white stroke-cyan-500 dark:fill-slate-900" strokeWidth="1.8" />
      <text x="350" y="198" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Evaporator</text>
      <text x="350" y="214" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Cair → Gas (serap panas)</text>

      {/* Compressor */}
      <rect x="82" y="102" width="166" height="58" rx="10" className="fill-slate-900 stroke-slate-700 dark:fill-slate-800 dark:stroke-blue-400" strokeWidth="1.8" />
      <text x="165" y="128" textAnchor="middle" className="fill-white text-[12px] font-semibold">Compressor</text>
      <text x="165" y="145" textAnchor="middle" className="fill-slate-300 text-[10px]">Menaikkan tekanan &amp; suhu gas</text>

      {/* Expansion / Capillary Tube */}
      <rect x="422" y="102" width="196" height="58" rx="10" className="fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-400" strokeWidth="1.8" />
      <text x="520" y="128" textAnchor="middle" className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">Expansion / Capillary</text>
      <text x="520" y="145" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Menurunkan tekanan refrigeran</text>

      {/* Direction notes */}
      <text x="64" y="92" className="fill-amber-600 font-mono text-[9px] dark:fill-amber-400">Gas panas</text>
      <text x="546" y="88" className="fill-amber-600 font-mono text-[9px] dark:fill-amber-400">Cair hangat</text>
      <text x="546" y="182" className="fill-cyan-700 font-mono text-[9px] dark:fill-cyan-400">Cair dingin</text>
      <text x="64" y="182" className="fill-cyan-700 font-mono text-[9px] dark:fill-cyan-400">Gas dingin</text>
    </svg>
  );
}

/**
 * Labeled Refrigerator Component Structure
 * Source: General Manufacturing Theory + PMI Historical Stage Names
 */
export function FridgeComponentsDiagram() {
  return (
    <svg
      viewBox="0 0 760 320"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram penampang komponen utama kulkas"
    >
      {/* Fridge cutaway centered */}
      {/* Outer cabinet */}
      <rect x="276" y="24" width="166" height="256" rx="10" className="fill-slate-200 stroke-slate-700 dark:fill-slate-700 dark:stroke-slate-300" strokeWidth="2.2" />
      {/* PU Foam layer */}
      <rect x="285" y="33" width="148" height="214" rx="6" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-500" strokeWidth="1.2" strokeDasharray="3 2" />
      {/* Inner liner */}
      <rect x="303" y="49" width="112" height="182" rx="4" className="fill-white stroke-cyan-600 dark:fill-slate-900 dark:stroke-cyan-400" strokeWidth="1.8" />
      {/* Freezer divider */}
      <line x1="303" y1="112" x2="415" y2="112" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
      {/* Evaporator coil */}
      <path d="M322 64h74M322 76h74M322 88h74" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="2.2" strokeLinecap="round" />
      {/* Thermostat box */}
      <rect x="380" y="124" width="24" height="16" rx="2" className="fill-blue-600/15 stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.3" />
      {/* Shelves */}
      <line x1="309" y1="158" x2="409" y2="158" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.8" />
      <line x1="309" y1="194" x2="409" y2="194" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.8" />
      {/* Door + gasket (drawn slightly open on left side) */}
      <rect x="252" y="34" width="16" height="214" rx="3" className="fill-slate-300 stroke-slate-700 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.6" />
      <rect x="268" y="38" width="5" height="206" rx="1" className="fill-slate-800 dark:fill-cyan-400" />
      {/* Compressor compartment */}
      <rect x="292" y="252" width="134" height="22" rx="3" className="fill-slate-800/10 stroke-slate-500 dark:fill-slate-900" strokeWidth="1" />
      <rect x="326" y="253" width="44" height="20" rx="6" className="fill-slate-800 dark:fill-slate-950 dark:stroke-blue-400" strokeWidth="1.4" />
      {/* Condenser pipe along right back */}
      <path d="M442 66h12v14h-12v14h12v14h-12v14h12v14h-12" fill="none" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />

      {/* Left Callouts */}
      {[
        { y: 58, targetX: 252, title: 'Door Panel & Inner Door', sub: 'Struktur pintu & rak botol' },
        { y: 112, targetX: 270, title: 'Door Gasket', sub: 'Perapat magnetik kedap udara' },
        { y: 168, targetX: 294, title: 'PU Insulation Foam', sub: 'Menghambat perpindahan panas' },
        { y: 222, targetX: 303, title: 'Inner Liner (Plastik)', sub: 'Dinding ruang dalam makanan' },
        { y: 266, targetX: 326, title: 'Compressor', sub: 'Jantung sirkulasi refrigeran' },
      ].map((c) => (
        <g key={c.title}>
          <line x1="210" y1={c.y} x2={c.targetX} y2={c.y} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.2" />
          <circle cx={c.targetX} cy={c.y} r="3" className="fill-blue-600 dark:fill-blue-400" />
          <text x="202" y={c.y - 3} textAnchor="end" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">{c.title}</text>
          <text x="202" y={c.y + 11} textAnchor="end" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">{c.sub}</text>
        </g>
      ))}

      {/* Right Callouts */}
      {[
        { y: 42, targetX: 442, title: 'Outer Cabinet', sub: 'Rangka logam luar & finishing' },
        { y: 78, targetX: 396, title: 'Evaporator', sub: 'Menyerap panas ruang dalam' },
        { y: 132, targetX: 404, title: 'Thermostat / Control', sub: 'Sensor & pengatur suhu kerja' },
        { y: 184, targetX: 454, title: 'Condenser & Piping', sub: 'Melepas panas ke lingkungan' },
        { y: 262, targetX: 426, title: 'Electrical Wiring', sub: 'Kabel daya, lampu, kontrol' },
      ].map((c) => (
        <g key={c.title}>
          <line x1={c.targetX} y1={c.y} x2="538" y2={c.y} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.2" />
          <circle cx={c.targetX} cy={c.y} r="3" className="fill-cyan-600 dark:fill-cyan-400" />
          <text x="546" y={c.y - 3} className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">{c.title}</text>
          <text x="546" y={c.y + 11} className="fill-slate-500 text-[9.5px] dark:fill-slate-400">{c.sub}</text>
        </g>
      ))}

      <text x="380" y="306" textAnchor="middle" className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400">
        Ilustrasi penampang skematik (bukan gambar teknik model PMI spesifik)
      </text>
    </svg>
  );
}

/**
 * Interactive Step-Through Vacuum Forming Diagram
 * Source: General Manufacturing Theory
 */
const VF_STEPS = [
  {
    id: 0,
    label: '1. Clamping',
    desc: 'Lembaran plastik dijepit rapat di atas rangka agar tidak bergeser saat dipanaskan.',
  },
  {
    id: 1,
    label: '2. Heating',
    desc: 'Heater memanaskan lembaran hingga melunak dan lentur (suhu aktual mengikuti jenis material & standar pabrik).',
  },
  {
    id: 2,
    label: '3. Vacuum Draw',
    desc: 'Udara di antara lembaran dan mold diisap keluar sehingga tekanan udara luar menekan plastik mengikuti bentuk mold.',
  },
  {
    id: 3,
    label: '4. Cooling',
    desc: 'Plastik didinginkan sampai kaku dan mempertahankan bentuk rongga inner liner.',
  },
  {
    id: 4,
    label: '5. Demold & Trim',
    desc: 'Hasil cetakan dilepas dari mold lalu kelebihan pinggiran dipotong (trimming) dan diperiksa.',
  },
];

export function VacuumFormingDiagram() {
  const [step, setStep] = useState(2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {VF_STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(s.id)}
            aria-pressed={step === s.id}
            className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              step === s.id
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 640 210"
        className="h-auto w-full rounded-lg border border-border-subtle bg-slate-50/70 dark:bg-slate-900/70"
        role="img"
        aria-label={`Visualisasi langkah Vacuum Forming: ${VF_STEPS[step].label}`}
      >
        {/* Heater panel (shown glowing softly on step 1) */}
        <rect
          x="150"
          y="20"
          width="340"
          height="18"
          rx="4"
          className={
            step === 1
              ? 'fill-amber-500/35 stroke-amber-500 transition-colors'
              : 'fill-slate-200 stroke-slate-400 transition-colors dark:fill-slate-800 dark:stroke-slate-600'
          }
          strokeWidth="1.5"
        />
        <text x="320" y="33" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-semibold dark:fill-slate-200">
          {step === 1 ? 'HEATER AKTIF (MELUNAKKAN SHEET)' : 'HEATER ELEMENT'}
        </text>

        {/* Heat waves */}
        {step === 1 &&
          [210, 265, 320, 375, 430].map((x) => (
            <path
              key={x}
              d={`M${x} 42 q-4 7 0 14 t0 14`}
              fill="none"
              className="stroke-amber-500"
              strokeWidth="1.8"
            />
          ))}

        {/* Clamping frame */}
        <rect x="132" y="76" width="26" height="14" rx="2" className="fill-slate-700 dark:fill-slate-300" />
        <rect x="482" y="76" width="26" height="14" rx="2" className="fill-slate-700 dark:fill-slate-300" />

        {/* Plastic sheet shape based on step */}
        {step <= 1 && (
          <path
            d={
              step === 0
                ? 'M158 83 L482 83'
                : 'M158 83 Q320 100 482 83'
            }
            fill="none"
            className={
              step === 1
                ? 'stroke-amber-500 transition-all duration-300'
                : 'stroke-cyan-600 transition-all duration-300 dark:stroke-cyan-400'
            }
            strokeWidth="5"
          />
        )}
        {step >= 2 && step <= 3 && (
          <path
            d="M158 83 L200 83 L220 156 L420 156 L440 83 L482 83"
            fill="none"
            className={
              step === 3
                ? 'stroke-blue-600 transition-all duration-300 dark:stroke-blue-400'
                : 'stroke-cyan-500 transition-all duration-300'
            }
            strokeWidth="5"
            strokeLinejoin="round"
          />
        )}
        {step === 4 && (
          <path
            d="M200 58 L220 130 L420 130 L440 58"
            fill="none"
            className="stroke-emerald-600 transition-all duration-300 dark:stroke-emerald-400"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        )}

        {/* Mold cavity */}
        <path
          d="M168 106 L194 106 L214 162 L426 162 L446 106 L472 106 L472 184 L168 184 Z"
          className="fill-slate-300/70 stroke-slate-700 dark:fill-slate-700/70 dark:stroke-slate-300"
          strokeWidth="1.6"
        />
        <text x="320" y="177" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] font-semibold dark:fill-slate-200">
          MOLD (CETAKAN)
        </text>

        {/* Vacuum vent arrows */}
        {step === 2 &&
          [260, 320, 380].map((x) => (
            <g key={x}>
              <line x1={x} y1="162" x2={x} y2="196" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.8" strokeDasharray="3 2" />
              <path d={`M${x - 4} 192 l4 6 4-6`} className="fill-blue-600 dark:fill-blue-400" />
            </g>
          ))}
        {step === 2 && (
          <text x="320" y="106" textAnchor="middle" className="fill-blue-700 font-mono text-[9px] font-semibold dark:fill-blue-300">
            ↓ TEKANAN UDARA LUAR + VAKUM ↓
          </text>
        )}
        {step === 3 && (
          <text x="320" y="128" textAnchor="middle" className="fill-blue-700 font-mono text-[9px] font-semibold dark:fill-blue-300">
            ❄ PENDINGINAN HINGGA KAKU
          </text>
        )}
        {step === 4 && (
          <text x="320" y="104" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300">
            ↑ DEMOLD &amp; TRIMMING TEPI
          </text>
        )}
        <text x="16" y="198" className="fill-slate-400 font-mono text-[8.5px]">
          Simulasi konsep (parameter aktual tidak ditampilkan)
        </text>
      </svg>

      <p className="rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2.5 text-xs leading-relaxed text-body">
        <span className="font-mono font-semibold text-heading">{VF_STEPS[step].label}:</span>{' '}
        {VF_STEPS[step].desc}
      </p>
    </div>
  );
}

/**
 * Inner Liner Assembly Schematic
 */
export function LinerAssemblyDiagram() {
  return (
    <svg
      viewBox="0 0 700 210"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram perakitan inner liner dan komponen pendukung"
    >
      <defs>
        <marker id="laArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" className="fill-blue-600 dark:fill-blue-400" />
        </marker>
      </defs>

      {/* Formed liner */}
      <rect x="28" y="34" width="136" height="140" rx="8" className="fill-white stroke-cyan-600 dark:fill-slate-900 dark:stroke-cyan-400" strokeWidth="2" />
      <text x="96" y="96" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Inner Liner</text>
      <text x="96" y="112" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">Hasil Vacuum Forming</text>

      {/* Supporting parts */}
      <rect x="208" y="34" width="136" height="36" rx="6" className="fill-blue-50 stroke-blue-500 dark:fill-blue-950/50" strokeWidth="1.4" />
      <text x="276" y="56" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold dark:fill-slate-100">Mullion / Pembatas</text>

      <rect x="208" y="86" width="136" height="36" rx="6" className="fill-blue-50 stroke-blue-500 dark:fill-blue-950/50" strokeWidth="1.4" />
      <text x="276" y="108" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold dark:fill-slate-100">Bracket &amp; Dudukan</text>

      <rect x="208" y="138" width="136" height="36" rx="6" className="fill-blue-50 stroke-blue-500 dark:fill-blue-950/50" strokeWidth="1.4" />
      <text x="276" y="160" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold dark:fill-slate-100">Tape / Seal Pendukung</text>

      {/* Connectors */}
      <line x1="164" y1="104" x2="205" y2="52" className="stroke-blue-600/60" strokeWidth="1.5" markerEnd="url(#laArrow)" />
      <line x1="164" y1="104" x2="205" y2="104" className="stroke-blue-600/60" strokeWidth="1.5" markerEnd="url(#laArrow)" />
      <line x1="164" y1="104" x2="205" y2="156" className="stroke-blue-600/60" strokeWidth="1.5" markerEnd="url(#laArrow)" />

      <line x1="344" y1="52" x2="394" y2="104" className="stroke-blue-600/60" strokeWidth="1.5" markerEnd="url(#laArrow)" />
      <line x1="344" y1="104" x2="394" y2="104" className="stroke-blue-600/60" strokeWidth="1.5" markerEnd="url(#laArrow)" />
      <line x1="344" y1="156" x2="394" y2="104" className="stroke-blue-600/60" strokeWidth="1.5" markerEnd="url(#laArrow)" />

      {/* Assembled liner + QC */}
      <rect x="398" y="34" width="144" height="140" rx="8" className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
      <line x1="398" y1="90" x2="542" y2="90" className="stroke-blue-600" strokeWidth="4" />
      <text x="470" y="66" textAnchor="middle" className="fill-slate-700 font-mono text-[9px] dark:fill-slate-300">RUANG ATAS</text>
      <text x="470" y="130" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Sub-Assembly</text>
      <text x="470" y="146" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">Aligned &amp; Fastened</text>

      <line x1="542" y1="104" x2="574" y2="104" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" markerEnd="url(#laArrow)" />

      <rect x="578" y="54" width="102" height="100" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.6" />
      <text x="629" y="96" textAnchor="middle" className="fill-emerald-800 text-[11px] font-semibold dark:fill-emerald-300">Pre-Check</text>
      <text x="629" y="114" textAnchor="middle" className="fill-emerald-700 text-[9.5px] dark:fill-emerald-400">Siap masuk</text>
      <text x="629" y="128" textAnchor="middle" className="fill-emerald-700 text-[9.5px] dark:fill-emerald-400">Tahap 3 (Cabinet)</text>
    </svg>
  );
}

/**
 * Sheet Metal Operations Comparison: Cutting vs Piercing vs Bending
 * Source: General Manufacturing Theory
 */
export function SheetMetalDiagram() {
  return (
    <svg
      viewBox="0 0 740 210"
      className="h-auto w-full"
      role="img"
      aria-label="Perbandingan proses sheet metal: Cutting, Piercing, dan Bending"
    >
      {/* Panel 1: Cutting / Shearing */}
      <g transform="translate(16, 16)">
        <rect width="222" height="178" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.4" />
        <text x="111" y="24" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-slate-100">1. CUTTING / SHEARING</text>
        {/* Upper blade */}
        <path d="M114 44 L154 44 L154 88 L114 78 Z" className="fill-slate-700 dark:fill-slate-300" />
        {/* Force arrow */}
        <line x1="134" y1="30" x2="134" y2="42" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" />
        {/* Sheet split */}
        <rect x="34" y="88" width="76" height="14" className="fill-cyan-500/40 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="1.4" />
        <rect x="114" y="96" width="74" height="14" className="fill-cyan-500/40 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="1.4" />
        {/* Lower die */}
        <rect x="34" y="102" width="76" height="24" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="1.2" />
        <text x="111" y="150" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Memotong lembaran logam</text>
        <text x="111" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">sesuai ukuran blank</text>
      </g>

      {/* Panel 2: Piercing / Punching */}
      <g transform="translate(259, 16)">
        <rect width="222" height="178" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.4" />
        <text x="111" y="24" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-slate-100">2. PIERCING / PUNCHING</text>
        {/* Punch */}
        <rect x="94" y="42" width="34" height="44" className="fill-slate-700 dark:fill-slate-300" />
        {/* Sheet with hole */}
        <rect x="34" y="86" width="60" height="14" className="fill-cyan-500/40 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="1.4" />
        <rect x="128" y="86" width="60" height="14" className="fill-cyan-500/40 stroke-cyan-700 dark:stroke-cyan-400" strokeWidth="1.4" />
        {/* Slug dropping */}
        <rect x="95" y="112" width="32" height="10" className="fill-amber-500/50 stroke-amber-600" strokeWidth="1.2" />
        {/* Die */}
        <rect x="34" y="100" width="58" height="28" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="1.2" />
        <rect x="130" y="100" width="58" height="28" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="1.2" />
        <text x="111" y="150" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Membuat lubang baut, slot,</text>
        <text x="111" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">atau bukaan ventilasi</text>
      </g>

      {/* Panel 3: Bending / Pressing */}
      <g transform="translate(502, 16)">
        <rect width="222" height="178" rx="8" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.4" />
        <text x="111" y="24" textAnchor="middle" className="fill-slate-900 font-mono text-[11px] font-semibold dark:fill-slate-100">3. BENDING / PRESSING</text>
        {/* V Punch */}
        <path d="M90 40 L132 40 L111 86 Z" className="fill-slate-700 dark:fill-slate-300" />
        {/* Bent sheet */}
        <path d="M44 74 L111 108 L178 74" fill="none" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="8" strokeLinejoin="round" />
        {/* V Die */}
        <path d="M36 92 L78 92 L111 116 L144 92 L186 92 L186 128 L36 128 Z" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="1.2" />
        <text x="111" y="150" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">Menekuk lembaran membentuk</text>
        <text x="111" y="164" textAnchor="middle" className="fill-slate-500 text-[10px] dark:fill-slate-400">sudut dinding &amp; flensa kabinet</text>
      </g>
    </svg>
  );
}

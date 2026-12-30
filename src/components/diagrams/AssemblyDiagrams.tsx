import { useState } from 'react';

/**
 * Cross-Section of a Refrigerator Cabinet Wall
 * Source: General Manufacturing Theory + Panasonic Global overview
 */
export function CabinetCrossSectionDiagram() {
  return (
    <svg
      viewBox="0 0 720 250"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram penampang dinding kabinet kulkas"
    >
      {/* Layers horizontal cutaway */}
      <rect x="64" y="42" width="52" height="156" rx="4" className="fill-slate-300 stroke-slate-700 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.8" />
      <rect x="116" y="42" width="128" height="156" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/60" strokeWidth="1.6" />
      {/* Foam cells pattern */}
      {[134, 162, 190, 218].map((x) =>
        [62, 92, 122, 152, 180].map((y) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="6"
            className="fill-amber-400/30 stroke-amber-500/60"
            strokeWidth="0.9"
          />
        )),
      )}
      <rect x="244" y="42" width="38" height="156" rx="3" className="fill-cyan-500/20 stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.8" />

      {/* Temperature side labels */}
      <text x="90" y="28" textAnchor="middle" className="fill-amber-600 font-mono text-[9.5px] font-semibold dark:fill-amber-400">LUAR (HANGAT)</text>
      <text x="263" y="28" textAnchor="middle" className="fill-cyan-700 font-mono text-[9.5px] font-semibold dark:fill-cyan-400">DALAM (DINGIN)</text>

      {/* Callouts on right */}
      {[
        { x: 90, y: 80, label: 'Outer Cabinet (Sheet Metal)', desc: 'Pelindung mekanis, kekuatan struktur, tampilan luar' },
        { x: 180, y: 120, label: 'Polyurethane (PU) Foam Core', desc: 'Insulasi termal utama & pengikat kaku antara logam dan plastik' },
        { x: 263, y: 162, label: 'Inner Liner (Plastik)', desc: 'Permukaan bersih, mudah dibersihkan, tahan kelembapan' },
      ].map((c) => (
        <g key={c.label}>
          <line x1={c.x} y1={c.y} x2="340" y2={c.y} className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="1.3" />
          <circle cx={c.x} cy={c.y} r="3.5" className="fill-blue-600 dark:fill-blue-400" />
          <text x="350" y={c.y - 3} className="fill-slate-900 text-[12px] font-semibold dark:fill-slate-100">{c.label}</text>
          <text x="350" y={c.y + 13} className="fill-slate-500 text-[10.5px] dark:fill-slate-400">{c.desc}</text>
        </g>
      ))}

      {/* Back / Bottom panel bar */}
      <rect x="64" y="206" width="218" height="14" rx="2" className="fill-slate-700 dark:fill-slate-300" />
      <text x="173" y="236" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-400">
        Flange, back panel &amp; bottom panel menutup rongga sebelum foaming
      </text>
    </svg>
  );
}

/**
 * Interactive Step-Through Urethane Foaming Diagram
 * Source: General Manufacturing Theory (no invented ratios/temps!)
 */
const PU_STEPS = [
  {
    id: 0,
    label: '1. Jig & Pre-Check',
    desc: 'Kabinet (outer + inner liner) dikunci dalam fixture/jig agar dinding tidak mengembang atau melengkung saat busa menekan.',
  },
  {
    id: 1,
    label: '2. Mixing',
    desc: 'Dua komponen cairan utama (secara umum polyol dan isocyanate beserta bahan pendukung) dicampur pada head mixer sebelum masuk rongga.',
  },
  {
    id: 2,
    label: '3. Injection',
    desc: 'Campuran cair disuntikkan ke dalam rongga dinding kabinet melalui lubang injeksi sesuai urutan proses pabrik.',
  },
  {
    id: 3,
    label: '4. Expansion & Cure',
    desc: 'Reaksi kimia menghasilkan gas mikro sehingga campuran mengembang mengisi celah sempit, lalu mengeras (curing) dan menempel pada dinding.',
  },
  {
    id: 4,
    label: '5. Demold & Inspect',
    desc: 'Setelah waktu curing tercapai, jig dibuka dan kabinet diperiksa terhadap deformasi, kelebihan busa, maupun indikasi rongga kosong.',
  },
];

export function PuFoamingDiagram() {
  const [step, setStep] = useState(3);
  const fillHeight = step <= 1 ? 0 : step === 2 ? 32 : 124;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {PU_STEPS.map((s) => (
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
        aria-label={`Visualisasi langkah Urethane Foaming: ${PU_STEPS[step].label}`}
      >
        {/* Outer Jig clamp */}
        {step < 4 && (
          <>
            <rect x="148" y="34" width="18" height="146" rx="3" className="fill-slate-700 dark:fill-slate-300" />
            <rect x="474" y="34" width="18" height="146" rx="3" className="fill-slate-700 dark:fill-slate-300" />
            <text x="157" y="25" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">JIG</text>
            <text x="483" y="25" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">JIG</text>
          </>
        )}

        {/* Cabinet wall frame */}
        <rect x="176" y="38" width="288" height="138" rx="6" className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
        {/* Inner cavity */}
        <rect x="236" y="64" width="168" height="86" rx="4" className="fill-slate-50 stroke-cyan-600 dark:fill-slate-950 dark:stroke-cyan-400" strokeWidth="1.8" />

        {/* Foam fill inside walls (bottom-up visual) */}
        {fillHeight > 0 && (
          <g>
            {/* Left wall */}
            <rect x="178" y={174 - fillHeight} width="56" height={fillHeight - 2} className="fill-amber-400/45 transition-all duration-500" />
            {/* Right wall */}
            <rect x="406" y={174 - fillHeight} width="56" height={fillHeight - 2} className="fill-amber-400/45 transition-all duration-500" />
            {/* Bottom wall */}
            <rect x="178" y="152" width="284" height="22" className="fill-amber-400/45 transition-all duration-500" />
            {/* Top wall on step 3+ */}
            {step >= 3 && (
              <rect x="178" y="40" width="284" height="22" className="fill-amber-400/45 transition-all duration-500" />
            )}
          </g>
        )}

        {/* Mixing head */}
        {step >= 1 && step <= 2 && (
          <g>
            <rect x="292" y="10" width="56" height="26" rx="4" className="fill-blue-600" />
            <text x="320" y="27" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-semibold">MIXER</text>
            {step === 2 && (
              <line x1="320" y1="36" x2="320" y2="64" className="stroke-amber-500" strokeWidth="4" strokeDasharray="4 2" />
            )}
          </g>
        )}

        {/* Inner label */}
        <text x="320" y="104" textAnchor="middle" className="fill-slate-700 text-[11px] font-semibold dark:fill-slate-200">
          Ruang Dalam Kulkas
        </text>
        <text x="320" y="120" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">
          {step === 0
            ? 'Rongga dinding kosong siap injeksi'
            : step === 1
              ? 'Komponen dicampur di head mixer'
              : step === 2
                ? 'Campuran cair masuk rongga'
                : step === 3
                  ? 'Mengembang, mengisi sudut & curing'
                  : 'Insulasi kaku & menempel merata'}
        </text>
      </svg>

      <p className="rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2.5 text-xs leading-relaxed text-body">
        <span className="font-mono font-semibold text-heading">{PU_STEPS[step].label}:</span>{' '}
        {PU_STEPS[step].desc}
      </p>
    </div>
  );
}

/**
 * Door Manufacturing & Layered Assembly Diagram
 */
export function DoorAssemblyDiagram() {
  return (
    <svg
      viewBox="0 0 700 200"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram struktur lapisan pintu kulkas"
    >
      {[
        { x: 24, w: 96, cls: 'fill-slate-300 stroke-slate-700 dark:fill-slate-600 dark:stroke-slate-300', title: 'Door Panel', sub: 'Sheet metal' },
        { x: 158, w: 108, cls: 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60', title: 'PU Foam', sub: 'Insulasi pintu' },
        { x: 304, w: 96, cls: 'fill-cyan-500/20 stroke-cyan-600 dark:stroke-cyan-400', title: 'Inner Door', sub: 'Plastik + rak' },
        { x: 438, w: 92, cls: 'fill-blue-50 stroke-blue-500 dark:fill-blue-950/50', title: 'Door Cap', sub: 'Tutup tepi/engsel' },
        { x: 568, w: 108, cls: 'fill-slate-900 stroke-slate-700 dark:fill-slate-800 dark:stroke-cyan-400', title: 'Gasket', sub: 'Perapat magnet' },
      ].map((layer, idx) => (
        <g key={layer.title}>
          <rect x={layer.x} y="42" width={layer.w} height="106" rx="6" className={layer.cls} strokeWidth="1.6" />
          <text
            x={layer.x + layer.w / 2}
            y="92"
            textAnchor="middle"
            className={
              idx === 4
                ? 'fill-white text-[11px] font-semibold'
                : 'fill-slate-900 text-[11px] font-semibold dark:fill-slate-100'
            }
          >
            {layer.title}
          </text>
          <text
            x={layer.x + layer.w / 2}
            y="108"
            textAnchor="middle"
            className={
              idx === 4
                ? 'fill-slate-300 text-[9.5px]'
                : 'fill-slate-500 text-[9.5px] dark:fill-slate-400'
            }
          >
            {layer.sub}
          </text>
          {idx < 4 && (
            <text
              x={layer.x + layer.w + 19}
              y="99"
              textAnchor="middle"
              className="fill-slate-400 font-mono text-[14px]"
            >
              +
            </text>
          )}
        </g>
      ))}
      <text x="350" y="180" textAnchor="middle" className="fill-slate-500 font-mono text-[9.5px] dark:fill-slate-400">
        Tahap akhir: cek kerataan engsel, celah pintu, dan kerapatan magnetik gasket
      </text>
    </svg>
  );
}

/**
 * Final Assembly Convergence Workflow
 */
export function FinalAssemblyDiagram() {
  return (
    <svg
      viewBox="0 0 740 220"
      className="h-auto w-full"
      role="img"
      aria-label="Diagram alur perakitan akhir kulkas"
    >
      <defs>
        <marker id="faArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0 L7,3.5 L0,7 z" className="fill-blue-600 dark:fill-blue-400" />
        </marker>
      </defs>

      {[
        { y: 20, title: 'Kabinet Berinsulasi', sub: 'Output Tahap 3' },
        { y: 74, title: 'Cooling System', sub: 'Kompresor, kondensor, pipa' },
        { y: 128, title: 'Electrical & Wiring', sub: 'Harness, kontrol, lampu' },
        { y: 182, title: 'Pintu & Aksesori', sub: 'Output Tahap 4 & rak' },
      ].map((item) => (
        <g key={item.title}>
          <rect x="20" y={item.y - 8} width="194" height="42" rx="6" className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700" strokeWidth="1.4" />
          <text x="34" y={item.y + 11} className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">{item.title}</text>
          <text x="34" y={item.y + 25} className="fill-slate-500 text-[9.5px] dark:fill-slate-400">{item.sub}</text>
          <line x1="214" y1={item.y + 13} x2="294" y2="112" className="stroke-blue-600/70 dark:stroke-blue-400/70" strokeWidth="1.6" markerEnd="url(#faArrow)" />
        </g>
      ))}

      <rect x="298" y="64" width="186" height="96" rx="8" className="fill-slate-900 stroke-slate-700 dark:fill-blue-950/60 dark:stroke-blue-400" strokeWidth="1.8" />
      <text x="391" y="98" textAnchor="middle" className="fill-cyan-300 font-mono text-[9.5px] font-semibold">MAIN LINE</text>
      <text x="391" y="118" textAnchor="middle" className="fill-white text-[12.5px] font-semibold">Final Assembly</text>
      <text x="391" y="136" textAnchor="middle" className="fill-slate-300 text-[9.5px]">Urutan, pengencangan, integrasi</text>

      <line x1="484" y1="112" x2="528" y2="112" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="2" markerEnd="url(#faArrow)" />

      <rect x="532" y="64" width="188" height="96" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.6" />
      <text x="626" y="98" textAnchor="middle" className="fill-emerald-800 font-mono text-[9.5px] font-semibold dark:fill-emerald-300">VERIFIKASI</text>
      <text x="626" y="118" textAnchor="middle" className="fill-emerald-900 text-[12px] font-semibold dark:fill-emerald-200">Inspeksi &amp; Uji</text>
      <text x="626" y="136" textAnchor="middle" className="fill-emerald-700 text-[9.5px] dark:fill-emerald-400">Lanjut ke Packing &amp; Gudang</text>
    </svg>
  );
}

/**
 * Five Publicly Documented Panasonic Global Quality Tests
 * Source: https://www.panasonic.com/global/consumer/jq/fridge/test.html
 */
export function QualityTestingDiagram() {
  const tests = [
    { code: 'T1', name: 'Temperature Distribution', risk: 'Pendinginan tidak merata di suhu ekstrem' },
    { code: 'T2', name: 'Impact Resistance', risk: 'Kerusakan produk saat getaran / benturan kirim' },
    { code: 'T3', name: 'Operating Noise', risk: 'Suara operasi mengganggu kenyamanan pengguna' },
    { code: 'T4', name: 'Inclination (Stability)', risk: 'Risiko unit miring atau terguling saat digunakan' },
    { code: 'T5', name: 'Copper Pipe Durability', risk: 'Kebocoran atau kelelahan pipa pendingin jangka panjang' },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {tests.map((t) => (
        <div
          key={t.code}
          className="rounded-lg border border-cyan-200 bg-cyan-50/50 p-3.5 dark:border-cyan-900/60 dark:bg-cyan-950/30"
        >
          <span className="inline-flex rounded bg-cyan-600 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
            {t.code}
          </span>
          <h4 className="mt-2 text-xs font-semibold leading-snug text-heading">
            {t.name}
          </h4>
          <p className="mt-1 text-[11px] leading-relaxed text-muted">{t.risk}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Packing & Warehouse Flow
 */
export function PackingFlowDiagram() {
  const steps = [
    { n: '01', title: 'Cleaning', desc: 'Bersihkan bodi & interior' },
    { n: '02', title: 'Protection', desc: 'Cushion & pelindung sudut' },
    { n: '03', title: 'Labeling', desc: 'Identitas model & seri' },
    { n: '04', title: 'Carton Box', desc: 'Kemas & ikat aman' },
    { n: '05', title: 'Warehouse', desc: 'Simpan & siap kirim' },
  ];

  return (
    <div className="grid gap-2.5 sm:grid-cols-5">
      {steps.map((s) => (
        <div
          key={s.n}
          className="rounded-lg border border-border-subtle bg-surface p-3.5 text-center"
        >
          <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
            STEP {s.n}
          </span>
          <p className="mt-1 text-xs font-semibold text-heading">{s.title}</p>
          <p className="mt-0.5 text-[11px] text-muted">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

import { useState } from 'react';
import {
  DOOR_COMPONENT_SPECS,
  FINAL_ASSEMBLY_SPECS,
} from '../../data/visuals/module01Specs';
import {
  BeforeAfterComparison,
  CrossSectionDiagram,
  ExplodedView,
  InteractiveComponentDiagram,
  MachineAnimation,
  ProcessFlowDiagram,
  VisualFrame,
} from './index';

/**
 * m01-l06 — Sheet Metal Processing (Cutting, Punching, Bending, Stamping, Press Machine + Before/After)
 */
export function SheetMetalExpandedVisual() {
  const ops = [
    { id: 'cutting', label: 'Cutting' },
    { id: 'punching', label: 'Punching' },
    { id: 'bending', label: 'Bending' },
    { id: 'stamping', label: 'Stamping' },
    { id: 'press', label: 'Press Machine' },
  ] as const;
  const [op, setOp] = useState<(typeof ops)[number]['id']>('stamping');

  return (
    <VisualFrame
      title="Pemrosesan Sheet Metal — Cutting, Punching, Bending, Stamping & Mesin Press"
      subtitle="Pilih operasi untuk melihat mekanisme alat, gaya tekan, serta perubahan bentuk lembaran logam sebelum dan sesudah proses."
      visualType="Technical Illustration · Before/After"
      relationshipNote="Presisi blank pada Cutting & Punching menentukan apakah flensa saat Bending dan kontur Stamping tepat masuk ke jig perakitan kabinet."
      controls={
        <div className="flex flex-wrap gap-1">
          {ops.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOp(item.id)}
              aria-pressed={op === item.id}
              className={`rounded-md border px-2 py-1 font-mono text-[10.5px] font-medium transition-colors ${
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
      <BeforeAfterComparison
        beforeTitle="Sheet Metal Sebelum Diproses (Flat Blank)"
        afterTitle={`Sesudah Proses: ${ops.find((o) => o.id === op)?.label}`}
        beforeContent={
          <svg viewBox="0 0 280 120" className="h-auto w-full min-w-[220px]" role="img" aria-label="Lembaran logam datar sebelum diproses">
            <rect x="44" y="34" width="192" height="52" rx="2" className="fill-slate-300 stroke-slate-600 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.8" />
            <text x="140" y="64" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] font-semibold dark:fill-slate-100">
              FLAT COIL / SHEET BLANK
            </text>
            <text x="140" y="104" textAnchor="middle" className="fill-slate-500 text-[9.5px] dark:fill-slate-400">
              Permukaan datar tanpa tekukan atau lubang
            </text>
          </svg>
        }
        afterContent={
          <svg viewBox="0 0 280 120" className="h-auto w-full min-w-[220px]" role="img" aria-label={`Hasil sheet metal setelah proses ${op}`}>
            {op === 'cutting' && (
              <g>
                <rect x="34" y="34" width="102" height="52" className="fill-blue-100 stroke-blue-600 dark:fill-blue-950" strokeWidth="1.8" />
                <rect x="148" y="34" width="98" height="52" className="fill-amber-100 stroke-amber-500 dark:fill-amber-950/60" strokeWidth="1.5" strokeDasharray="3 2" />
                <line x1="142" y1="22" x2="142" y2="96" className="stroke-red-500" strokeWidth="2" strokeDasharray="4 2" />
                <text x="85" y="64" textAnchor="middle" className="fill-blue-900 font-mono text-[9px] font-semibold dark:fill-blue-200">BLANK</text>
                <text x="197" y="64" textAnchor="middle" className="fill-amber-800 font-mono text-[9px] dark:fill-amber-200">SISA / POTONG</text>
              </g>
            )}
            {op === 'punching' && (
              <g>
                <rect x="44" y="34" width="192" height="52" rx="2" className="fill-blue-100 stroke-blue-600 dark:fill-blue-950" strokeWidth="1.8" />
                <circle cx="80" cy="60" r="8" className="fill-white stroke-slate-600 dark:fill-slate-900" strokeWidth="1.5" />
                <circle cx="200" cy="60" r="8" className="fill-white stroke-slate-600 dark:fill-slate-900" strokeWidth="1.5" />
                <rect x="118" y="54" width="44" height="12" rx="3" className="fill-white stroke-slate-600 dark:fill-slate-900" strokeWidth="1.5" />
                <text x="140" y="106" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] dark:fill-emerald-300">
                  Lubang baut &amp; slot ventilasi presisi
                </text>
              </g>
            )}
            {op === 'bending' && (
              <g>
                <path d="M54 34 L54 78 L226 78 L226 34" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="7" strokeLinejoin="round" />
                <text x="140" y="62" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300">
                  PROFIL U / FLENSA KABINET
                </text>
              </g>
            )}
            {op === 'stamping' && (
              <g>
                <path d="M40 76 L72 76 L88 40 L192 40 L208 76 L240 76" fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="7" strokeLinejoin="round" />
                <rect x="112" y="48" width="56" height="10" rx="2" className="fill-amber-400/50 stroke-amber-600" strokeWidth="1.2" />
                <text x="140" y="106" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] dark:fill-emerald-300">
                  Kontur 3D &amp; rusuk penguat (emboss)
                </text>
              </g>
            )}
            {op === 'press' && (
              <g>
                {/* Press machine schematic */}
                <rect x="66" y="10" width="148" height="14" rx="2" className="fill-slate-700 dark:fill-slate-300" />
                <rect x="66" y="24" width="12" height="72" className="fill-slate-500" />
                <rect x="202" y="24" width="12" height="72" className="fill-slate-500" />
                <rect x="116" y="26" width="48" height="24" rx="2" className="fill-blue-600" />
                <text x="140" y="41" textAnchor="middle" className="fill-white font-mono text-[7.5px]">RAM / SLIDE</text>
                <path d="M104 50 H176 L158 64 H122 Z" className="fill-slate-600 dark:fill-slate-400" />
                <rect x="92" y="65" width="96" height="6" className="fill-amber-500" />
                <rect x="92" y="72" width="96" height="16" rx="2" className="fill-slate-400 dark:fill-slate-600" />
                <rect x="58" y="88" width="164" height="14" rx="2" className="fill-slate-800 dark:fill-slate-200" />
                <text x="140" y="114" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">
                  Upper Die menekan sheet di atas Lower Die
                </text>
              </g>
            )}
          </svg>
        }
        tradeOffNote="Keausan pisau/die (clearance terlalu longgar atau sempit) menimbulkan burr tajam dan dimensi melenceng, yang mengganggu perakitan kabinet di hilir."
      />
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
      subtitle="Memperlihatkan pertemuan Outer Cabinet (sheet metal), Inner Liner (plastik), back panel, bottom panel, dan jig pengunci."
      visualType="Cross-Section Diagram · Normal vs Abnormal"
      relationshipNote="Flensa dan seal penutup di antara logam luar dan plastik dalam harus rapat sebelum cairan polyurethane disuntikkan ke rongga."
    >
      <CrossSectionDiagram
        normalLabel="Sambungan Rapat (Siap Foaming)"
        abnormalLabel="Celah / Flange Miring (Risiko Bocor Foam)"
        normalNote="Outer Cabinet dan Inner Liner sejajar di dalam jig, seal terpasang rapat sehingga rongga siap menerima tekanan ekspansi busa PU."
        abnormalNote="Adanya celah di sudut sambungan menyebabkan cairan PU foam berpotensi merembes keluar saat mengembang dan membuat ketebalan insulasi tidak rata."
        renderSection={(mode) => (
          <svg viewBox="0 0 700 220" className="h-auto w-full min-w-[520px]" role="img" aria-label={`Cross section kabinet kondisi ${mode}`}>
            {/* Outer metal wall */}
            <rect x="110" y="34" width="38" height="146" rx="3" className="fill-slate-300 stroke-slate-600 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.8" />
            {/* Cavity */}
            <rect x="148" y="34" width="106" height="146" className="fill-amber-100/70 stroke-amber-400 dark:fill-amber-950/35" strokeWidth="1.4" strokeDasharray="4 3" />
            {/* Inner plastic wall */}
            <rect
              x={mode === 'normal' ? 254 : 262}
              y="34"
              width="30"
              height="146"
              rx="3"
              transform={mode === 'abnormal' ? 'rotate(2.5 262 100)' : undefined}
              className="fill-blue-100 stroke-blue-600 dark:fill-blue-950"
              strokeWidth="1.8"
            />
            {/* Bottom panel */}
            <rect x="110" y="180" width="174" height="14" rx="2" className="fill-slate-700 dark:fill-slate-300" />
            {/* Leak indicator */}
            {mode === 'abnormal' && (
              <g>
                <circle cx="268" cy="176" r="10" className="fill-red-500/80 anim-pulse-soft" />
                <text x="292" y="178" className="fill-red-600 font-mono text-[9.5px] font-bold dark:fill-red-400">← CELAH BOCOR!</text>
              </g>
            )}
            {/* Callouts */}
            {[
              { x: 129, y: 66, t: 'Outer Cabinet (Sheet Metal)', d: 'Kekuatan rangka luar & dudukan engsel' },
              { x: 201, y: 108, t: 'Rongga Insulasi (Pra-Foaming)', d: 'Ruang kosong target pengisian busa PU' },
              { x: 268, y: 148, t: 'Inner Liner (Plastik)', d: 'Dinding bersih kompartemen makanan' },
            ].map((c) => (
              <g key={c.t}>
                <line x1={c.x} y1={c.y} x2="368" y2={c.y} className="stroke-slate-400" strokeWidth="1.2" />
                <circle cx={c.x} cy={c.y} r="3" className="fill-blue-600" />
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
 * m01-l08 — PU Foaming Animated Process + Void Defect Comparison
 */
const PU_ANIM_STEPS = [
  { label: '1. Jig Clamp', description: 'Kabinet dikunci kaku di dalam fixture/jig agar dinding tidak menggelembung saat tekanan busa meningkat.' },
  { label: '2. Inject & Mix', description: 'Komponen cair polyurethane (umumnya polyol + isocyanate) dicampur di head mixer lalu disuntikkan ke rongga.' },
  { label: '3. Expansion', description: 'Reaksi kimia menghasilkan sel gas mikro sehingga busa mengembang mengisi seluruh celah dinding kabinet.' },
  { label: '4. Cure & Harden', description: 'Busa mengeras (curing), merekatkan outer cabinet dan inner liner sekaligus membentuk penghalang termal.' },
];

export function PuFoamingAnimatedVisual() {
  return (
    <VisualFrame
      title="Animasi Pengisian Urethane Foaming & Perbandingan Cacat Void"
      subtitle="Dua visual edukatif: (1) tahapan injeksi hingga curing, dan (2) cross-section distribusi normal vs rongga udara (void)."
      visualType="Machine Animation · Cross-Section Defect"
      relationshipNote="Jika viskositas, urutan injeksi, atau ventilasi udara tidak sesuai, busa bisa berhenti sebelum sudut terisi dan menciptakan rongga udara (void) yang menurunkan insulasi."
    >
      <div className="space-y-5">
        <MachineAnimation
          steps={PU_ANIM_STEPS}
          renderStage={(step) => {
            const fillH = step === 0 ? 0 : step === 1 ? 30 : step === 2 ? 96 : 132;
            return (
              <svg viewBox="0 0 640 205" className="h-auto w-full min-w-[500px]" role="img" aria-label={`Urethane foaming tahap ${PU_ANIM_STEPS[step].label}`}>
                {/* Jig clamps */}
                <rect x="148" y="34" width="18" height="144" rx="3" className="fill-slate-700 dark:fill-slate-300" />
                <rect x="474" y="34" width="18" height="144" rx="3" className="fill-slate-700 dark:fill-slate-300" />
                {/* Outer cabinet */}
                <rect x="176" y="38" width="288" height="136" rx="6" className="fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
                {/* Foam fill walls */}
                {fillH > 0 && (
                  <g>
                    <rect x="178" y={172 - fillH} width="56" height={fillH} className="fill-amber-400/65 transition-all duration-500" />
                    <rect x="406" y={172 - fillH} width="56" height={fillH} className="fill-amber-400/65 transition-all duration-500" />
                    <rect x="178" y="150" width="284" height="22" className="fill-amber-400/65 transition-all duration-500" />
                    {step >= 3 && <rect x="178" y="40" width="284" height="22" className="fill-amber-400/65 transition-all duration-500" />}
                  </g>
                )}
                {/* Inner liner cavity */}
                <rect x="234" y="62" width="172" height="88" rx="4" className="fill-slate-50 stroke-blue-600 dark:fill-slate-950 dark:stroke-blue-400" strokeWidth="1.8" />
                {/* Mixer head */}
                {step <= 2 && (
                  <g>
                    <rect x="288" y="8" width="64" height="26" rx="4" className="fill-blue-600" />
                    <text x="320" y="25" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-semibold">MIX HEAD</text>
                    {step === 1 && <line x1="320" y1="34" x2="320" y2="62" className="stroke-amber-500 anim-flow-fast" strokeWidth="4" />}
                  </g>
                )}
                <text x="320" y="102" textAnchor="middle" className="fill-slate-800 text-[11px] font-semibold dark:fill-slate-100">Ruang Dalam Kulkas</text>
                <text x="320" y="118" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">
                  {step === 0 && 'Rongga kosong · Jig terkunci'}
                  {step === 1 && 'Injeksi cairan campuran'}
                  {step === 2 && 'Busa mengembang ke atas ↑'}
                  {step === 3 && 'Curing selesai · Insulasi padat'}
                </text>
                <text x="157" y="192" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">JIG</text>
                <text x="483" y="192" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">JIG</text>
              </svg>
            );
          }}
        />

        <CrossSectionDiagram
          normalLabel="Distribusi Foam Merata"
          abnormalLabel="Cacat Void (Rongga Udara)"
          normalNote="Sel busa padat mengisi seluruh sudut sehingga panas luar tertahan dan permukaan luar tidak mudah berembun."
          abnormalNote="Rongga kosong (void) menjadi jalur jembatan panas (thermal bridge), memicu embun/keringat di dinding luar, dan kerja kompresor lebih berat."
          renderSection={(mode) => (
            <svg viewBox="0 0 640 130" className="h-auto w-full min-w-[460px]" role="img" aria-label={`Perbandingan insulasi foam ${mode}`}>
              <rect x="44" y="20" width="22" height="90" className="fill-slate-400 stroke-slate-600" strokeWidth="1.5" />
              <rect x="66" y="20" width="180" height="90" className="fill-amber-300/65 stroke-amber-500" strokeWidth="1.5" />
              <rect x="246" y="20" width="20" height="90" className="fill-blue-200 stroke-blue-600" strokeWidth="1.5" />

              {mode === 'abnormal' ? (
                <g>
                  <ellipse cx="152" cy="54" rx="44" ry="22" className="fill-white stroke-red-600 anim-pulse-soft" strokeWidth="2.2" strokeDasharray="5 3" />
                  <text x="152" y="57" textAnchor="middle" className="fill-red-700 font-mono text-[10px] font-bold">VOID (KOSONG)</text>
                  <line x1="66" y1="54" x2="246" y2="54" className="stroke-red-500/70 anim-flow-fast" strokeWidth="2" />
                  <text x="300" y="50" className="fill-red-700 text-[11px] font-semibold dark:fill-red-400">Panas masuk lebih cepat lewat void!</text>
                  <text x="300" y="68" className="fill-slate-600 text-[10px] dark:fill-slate-300">Gejala: titik dingin/berembun di dinding luar.</text>
                  <text x="300" y="84" className="fill-slate-600 text-[10px] dark:fill-slate-300">Deteksi: cek berat unit, ketuk/termografi, atau audit proses.</text>
                </g>
              ) : (
                <g>
                  {[92, 128, 164, 200, 228].map((x) =>
                    [42, 66, 90].map((y) => (
                      <circle key={`${x}-${y}`} cx={x} cy={y} r="7" className="fill-amber-400/40 stroke-amber-600/50" strokeWidth="1" />
                    )),
                  )}
                  <text x="300" y="54" className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-400">Struktur insulasi padat &amp; seragam</text>
                  <text x="300" y="72" className="fill-slate-600 text-[10px] dark:fill-slate-300">Menghambat perpindahan panas dari luar (hangat) ke dalam (dingin).</text>
                  <text x="300" y="88" className="fill-slate-600 text-[10px] dark:fill-slate-300">Dinding logam dan plastik merekat kokoh menjadi satu kesatuan.</text>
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
 * m01-l09 — Door Manufacturing Exploded View (Clickable 6 Parts)
 */
export function DoorExplodedVisual() {
  return (
    <VisualFrame
      title="Exploded View Pintu Kulkas (6 Komponen Utama)"
      subtitle="Gunakan tombol terurai/terpasang dan klik setiap lapisan pintu untuk membaca detail fungsinya."
      visualType="Exploded View · Interactive SVG"
      relationshipNote="Door Panel, PU Foam, dan Door Liner membentuk struktur kaku, sedangkan Door Cap, Handle, dan Door Gasket memastikan ergonomi, poros engsel, serta kerapatan udara."
    >
      <InteractiveComponentDiagram
        components={DOOR_COMPONENT_SPECS}
        renderGraphic={(selectedId, onSelect) => (
          <ExplodedView
            views={[{ id: 'door', label: 'Tampilan Pintu' }]}
            showExplodeControl
            defaultExploded
            renderView={(_, exploded) => {
              const gap = exploded ? 26 : 0;
              const startX = exploded ? 30 : 148;
              const layers = [
                { id: 'door-handle', w: 62, label: 'Handle', sub: 'Pegangan', cls: 'fill-blue-200 dark:fill-blue-900' },
                { id: 'door-panel', w: 72, label: 'Door Panel', sub: 'Sheet Metal', cls: 'fill-slate-300 dark:fill-slate-600' },
                { id: 'door-foam', w: 70, label: 'PU Foam', sub: 'Insulasi', cls: 'fill-amber-200/80 dark:fill-amber-900/55' },
                { id: 'door-liner', w: 72, label: 'Door Liner', sub: 'Inner Door', cls: 'fill-cyan-100 dark:fill-cyan-950' },
                { id: 'door-gasket', w: 58, label: 'Gasket', sub: 'Magnetik', cls: 'fill-slate-800 dark:fill-slate-950' },
                { id: 'door-cap', w: 70, label: 'Cap/Hinge', sub: 'Penutup', cls: 'fill-emerald-100 dark:fill-emerald-950' },
              ];
              let cursor = startX;
              return (
                <svg viewBox="0 0 700 185" className="h-auto w-full min-w-[520px]" role="img" aria-label="Exploded view pintu kulkas">
                  {layers.map((l, idx) => {
                    const x = cursor;
                    cursor += l.w + gap;
                    const active = selectedId === l.id;
                    const isDark = l.id === 'door-gasket';
                    return (
                      <g key={l.id} onClick={() => onSelect(l.id)} className="cursor-pointer transition-all duration-300">
                        <rect
                          x={x}
                          y={l.id === 'door-handle' ? 54 : l.id === 'door-cap' ? 28 : 34}
                          width={l.w}
                          height={l.id === 'door-handle' ? 68 : l.id === 'door-cap' ? 120 : 108}
                          rx="6"
                          className={`${l.cls} ${active ? 'stroke-blue-600 stroke-[3]' : 'stroke-slate-500 stroke-[1.4]'}`}
                        />
                        <text
                          x={x + l.w / 2}
                          y={84}
                          textAnchor="middle"
                          className={`text-[9.5px] font-semibold ${isDark ? 'fill-white' : 'fill-slate-900 dark:fill-slate-100'}`}
                        >
                          {l.label}
                        </text>
                        <text
                          x={x + l.w / 2}
                          y={99}
                          textAnchor="middle"
                          className={`font-mono text-[8px] ${isDark ? 'fill-slate-300' : 'fill-slate-600 dark:fill-slate-300'}`}
                        >
                          {l.sub}
                        </text>
                        {exploded && idx < layers.length - 1 && (
                          <line x1={x + l.w + 4} y1={88} x2={x + l.w + gap - 4} y2={88} className="stroke-blue-500 anim-flow" strokeWidth="1.4" />
                        )}
                      </g>
                    );
                  })}
                  <text x="350" y="170" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">
                    {exploded
                      ? 'Mode Terurai: klik masing-masing komponen untuk melihat hubungan antarbagian.'
                      : 'Mode Terpasang: seluruh lapisan menyatu rapat membentuk pintu kulkas siap uji.'}
                  </text>
                </svg>
              );
            }}
          />
        )}
      />
    </VisualFrame>
  );
}

/**
 * m01-l10 — Final Assembly Interactive Placement
 */
export function FinalAssemblyInteractiveVisual() {
  return (
    <VisualFrame
      title="Posisi Pemasangan Komponen pada Tahap Final Assembly"
      subtitle="Klik 6 zona perakitan untuk memahami urutan integrasi sub-unit ke kabinet berinsulasi."
      visualType="Interactive Placement Diagram"
      relationshipNote="Final Assembly menyatukan output dari alur plastik, logam, dan sistem pendingin. Satu keterlambatan sub-unit dapat menahan seluruh lini utama."
    >
      <InteractiveComponentDiagram
        components={FINAL_ASSEMBLY_SPECS}
        renderGraphic={(selectedId, onSelect) => {
          const zones = [
            { id: 'fa-cabinet', x: 250, y: 26, w: 220, h: 224, label: '1. Kabinet Berinsulasi' },
            { id: 'fa-evap-fan', x: 274, y: 56, w: 172, h: 52, label: '3. Evap & Fan' },
            { id: 'fa-wiring', x: 432, y: 118, w: 24, h: 98, label: '5' },
            { id: 'fa-door-acc', x: 204, y: 38, w: 38, h: 192, label: '6' },
            { id: 'fa-condenser', x: 478, y: 48, w: 46, h: 162, label: '4' },
            { id: 'fa-cooling', x: 276, y: 212, w: 168, h: 32, label: '2. Kompresor Bay' },
          ];
          return (
            <svg viewBox="0 0 720 278" className="h-auto w-full min-w-[520px]" role="img" aria-label="Posisi perakitan Final Assembly kulkas">
              {zones.map((z) => {
                const active = selectedId === z.id;
                const fill =
                  z.id === 'fa-cabinet'
                    ? 'fill-slate-200 dark:fill-slate-700'
                    : z.id === 'fa-cooling'
                      ? 'fill-amber-200 dark:fill-amber-900/70'
                      : z.id === 'fa-evap-fan'
                        ? 'fill-blue-100 dark:fill-blue-950'
                        : z.id === 'fa-condenser'
                          ? 'fill-amber-100 dark:fill-amber-950/60'
                          : z.id === 'fa-wiring'
                            ? 'fill-blue-500/30 dark:fill-blue-800/60'
                            : 'fill-emerald-100 dark:fill-emerald-950';
                return (
                  <g key={z.id} onClick={() => onSelect(z.id)} className="cursor-pointer">
                    <rect
                      x={z.x}
                      y={z.y}
                      width={z.w}
                      height={z.h}
                      rx="6"
                      className={`${fill} ${active ? 'stroke-blue-600 stroke-[3]' : 'stroke-slate-500 stroke-[1.4]'}`}
                    />
                    <text
                      x={z.x + z.w / 2}
                      y={z.y + (z.id === 'fa-cabinet' ? 16 : z.h / 2 + 4)}
                      textAnchor="middle"
                      className="fill-slate-900 font-mono text-[9.5px] font-semibold dark:fill-slate-100"
                    >
                      {z.label}
                    </text>
                  </g>
                );
              })}
              {/* Quick side legend */}
              <text x="20" y="64" className="fill-slate-700 font-mono text-[9.5px] font-semibold dark:fill-slate-200">URUTAN RAKIT KONSEPTUAL:</text>
              <text x="20" y="88" className="fill-slate-600 text-[10px] dark:fill-slate-300">1. Kabinet masuk conveyor</text>
              <text x="20" y="108" className="fill-slate-600 text-[10px] dark:fill-slate-300">2. Pasang kompresor (bawah)</text>
              <text x="20" y="128" className="fill-slate-600 text-[10px] dark:fill-slate-300">3. Pasang evap &amp; fan</text>
              <text x="20" y="148" className="fill-slate-600 text-[10px] dark:fill-slate-300">4. Sambung kondensor &amp; pipa</text>
              <text x="20" y="168" className="fill-slate-600 text-[10px] dark:fill-slate-300">5. Wiring harness &amp; sensor</text>
              <text x="20" y="188" className="fill-slate-600 text-[10px] dark:fill-slate-300">6. Pintu, gasket, &amp; rak</text>

              <text x="550" y="90" className="fill-emerald-700 font-mono text-[9.5px] font-semibold dark:fill-emerald-300">LANJUT KE QC:</text>
              <text x="550" y="110" className="fill-slate-600 text-[10px] dark:fill-slate-300">→ Uji Kebocoran</text>
              <text x="550" y="128" className="fill-slate-600 text-[10px] dark:fill-slate-300">→ Vakum &amp; Charging</text>
              <text x="550" y="146" className="fill-slate-600 text-[10px] dark:fill-slate-300">→ Uji Listrik &amp; Dingin</text>
            </svg>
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
              {QC_PROCESS_STEPS.map((st, idx) => {
                const x = 18 + idx * 144;
                const active = idx === step;
                const done = idx < step;
                return (
                  <g key={st.label}>
                    <rect
                      x={x}
                      y={38}
                      width={126}
                      height={84}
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
                      <line x1={x + 126} y1={80} x2={x + 144} y2={80} className={done || active ? 'stroke-blue-600 anim-flow' : 'stroke-slate-300'} strokeWidth="2" />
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
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
            Referensi Panasonic Global — 5 Pengujian Kualitas Terpublikasi
          </p>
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
          {
            id: 'clean',
            code: '01',
            title: 'Cleaning',
            shortDesc: 'Bersih luar & dalam',
            detail: 'Debu, sisa tape, dan bekas tangan dibersihkan sebelum rak dikunci pita pelindung kirim.',
            tone: 'gray',
          },
          {
            id: 'cushion',
            code: '02',
            title: 'Cushion & Guard',
            shortDesc: 'Pelindung sudut',
            detail: 'Styrofoam/cushion atas-bawah dan pelindung sudut menjaga unit dari benturan saat pemindahan forklift/truk.',
            tone: 'blue',
          },
          {
            id: 'label',
            code: '03',
            title: 'Label & Seri',
            shortDesc: 'Model & barcode',
            detail: 'Identitas model, kode produksi, serta panduan penanganan dipasang untuk akurasi stok & traceability.',
            tone: 'blue',
          },
          {
            id: 'box',
            code: '04',
            title: 'Carton & Strap',
            shortDesc: 'Kemas & ikat rapi',
            detail: 'Karton luar ditutup rapat, diikat strap agar stabil saat ditumpuk sesuai batas tumpukan aman.',
            tone: 'amber',
          },
          {
            id: 'wh',
            code: '05',
            title: 'Warehouse',
            shortDesc: 'FIFO & distribusi',
            detail: 'Disimpan berdasarkan zona model dengan prinsip FIFO/FEFO agar tidak terjadi kerusakan penyimpanan atau salah kirim.',
            tone: 'green',
          },
        ]}
      />
    </VisualFrame>
  );
}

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
  RealisticHotspotViewer,
  VisualFrame,
  type HotspotPin,
} from './index';
import { SheetMetalCycleSimulator, type SheetOpId } from './SheetMetalCycleSimulator';

const SHEET_OPS: {
  id: SheetOpId;
  group: 'prep' | 'forming';
  code: string;
  label: string;
  stageRole: string;
  targetPart: string;
  machineName: string;
  summary: string;
  assetSrc: string;
  assetBadge: string;
  hotspots: HotspotPin[];
  phaseHotspotIds: string[]; // maps cycle phase 0..3 -> active hotspot id
  keyParts: { id: string; num: number; name: string; desc: string }[];
}[] = [
  {
    id: 'cutting',
    group: 'prep',
    code: 'A1',
    label: 'A1. Cutting / Shearing',
    stageRole: 'Persiapan · Potong Blank',
    targetPart: 'Semua komponen logam kulkas',
    machineName: 'Mesin Shearing / Guillotine Sheet Metal Cutting',
    summary:
      'Langkah persiapan pertama untuk semua komponen logam: memotong gulungan/lembaran baja datar menjadi blank persegi sesuai ukuran tiap komponen (kabinet, wadah/pintu, atau pelat belakang).',
    assetSrc: INDUSTRIAL_ASSETS.guillotineShear3d,
    assetBadge: 'A1 · Guillotine Shear',
    hotspots: [
      { id: 'blade', label: 'Upper Blade', shortCode: '1', xPct: 51, yPct: 39, tone: 'blue', labelAlign: 'right' },
      { id: 'clamps', label: 'Hold-Down', shortCode: '2', xPct: 38, yPct: 46, tone: 'amber', labelAlign: 'left' },
      { id: 'backgauge', label: 'Backgauge', shortCode: '3', xPct: 60, yPct: 29, tone: 'amber', labelAlign: 'top' },
      { id: 'bed', label: 'Support Bed', shortCode: '4', xPct: 44, yPct: 67, tone: 'slate', labelAlign: 'bottom' },
      { id: 'hpu', label: 'Unit Hidrolik', shortCode: '5', xPct: 81, yPct: 52, tone: 'slate', labelAlign: 'bottom' },
    ],
    phaseHotspotIds: ['backgauge', 'clamps', 'blade', 'bed'],
    keyParts: [
      { id: 'blade', num: 1, name: 'Upper Shear Blade', desc: 'Pisau baja tajam bersudut miring untuk potong halus.' },
      { id: 'clamps', num: 2, name: 'Hold-Down Clamps', desc: 'Silinder penjepit mencegah pelat bergeser saat dipotong.' },
      { id: 'backgauge', num: 3, name: 'Backgauge', desc: 'Pembatas belakang otomatis penentu panjang potongan.' },
      { id: 'bed', num: 4, name: 'Lower Blade & Bed', desc: 'Landasan pisau bawah; clearance menentukan bebas burr.' },
      { id: 'hpu', num: 5, name: 'Hydraulic Motor Unit', desc: 'Penggerak hidrolik untuk tenaga potong dan penjepitan stabil.' },
    ],
  },
  {
    id: 'mechanical-press',
    group: 'prep',
    code: 'A2',
    label: 'A2. Punching / Notching',
    stageRole: 'Persiapan · Lubangi & Coak',
    targetPart: 'Blank kabinet & rangka siap tekuk',
    machineName: 'Mesin Power Press Mekanis (C-Frame / Eccentric Flywheel)',
    summary:
      'Langkah persiapan kedua sebelum pelat dilipat: melubangi posisi baut/engsel (piercing) dan mencoak sudut (notching) memakai hentakan cepat flywheel agar sudut tidak bertumpuk saat ditekuk.',
    assetSrc: INDUSTRIAL_ASSETS.mechanicalPress3d,
    assetBadge: 'A2 · Mechanical Power Press',
    hotspots: [
      { id: 'flywheel', label: 'Flywheel', shortCode: '1', xPct: 59, yPct: 19, tone: 'amber', labelAlign: 'left' },
      { id: 'ram', label: 'Ram / Slide', shortCode: '2', xPct: 50, yPct: 39, tone: 'blue', labelAlign: 'left' },
      { id: 'die', label: 'Die & Blank', shortCode: '3', xPct: 50, yPct: 55, tone: 'blue', labelAlign: 'left' },
      { id: 'bolster', label: 'Bolster T-Slot', shortCode: '4', xPct: 49, yPct: 68, tone: 'slate', labelAlign: 'bottom' },
      { id: 'curtain', label: 'Light Curtain', shortCode: '5', xPct: 61.7, yPct: 49, tone: 'green', labelAlign: 'right' },
      { id: 'console', label: 'Panel Kontrol', shortCode: '6', xPct: 69, yPct: 61, tone: 'slate', labelAlign: 'bottom' },
    ],
    phaseHotspotIds: ['curtain', 'flywheel', 'die', 'ram'],
    keyParts: [
      { id: 'flywheel', num: 1, name: 'Flywheel & Motor', desc: 'Menyimpan energi kinetik putar untuk torsi hentakan tekan.' },
      { id: 'ram', num: 2, name: 'Ram / Slide', desc: 'Bergerak vertikal turun-naik membawa upper die.' },
      { id: 'die', num: 3, name: 'Upper & Lower Die', desc: 'Cetakan baja keras sesuai geometri panel/lubang.' },
      { id: 'bolster', num: 4, name: 'Bolster Plate', desc: 'Meja baja tebal ber-T-slot penahan lower die.' },
      { id: 'curtain', num: 5, name: 'Light Curtain & Guard', desc: 'Sensor pengaman optik menghentikan ram jika tangan melintas.' },
      { id: 'console', num: 6, name: 'Panel Kontrol Operator', desc: 'Tombol start dua tangan & emergency stop terintegrasi.' },
    ],
  },
  {
    id: 'bending',
    group: 'forming',
    code: 'B1',
    label: 'B1. Bending · Bodi Kabinet',
    stageRole: 'Jalur Komponen 1 · Outer Cabinet',
    targetPart: 'Rangka U bodi luar kulkas (ke 01.04)',
    machineName: 'Mesin CNC Press Brake Bending',
    summary:
      'Jalur pembentukan bodi luar kulkas: V-punch menekan pelat berlubang dari A2 ke V-die untuk melipat dinding kiri–atas–kanan 90° (dengan kompensasi springback).',
    assetSrc: INDUSTRIAL_ASSETS.cncPressBrake3d,
    assetBadge: 'B1 · CNC Press Brake',
    hotspots: [
      { id: 'ram', label: 'Ram Beam', shortCode: '1', xPct: 50, yPct: 38, tone: 'blue', labelAlign: 'left' },
      { id: 'punch', label: 'V-Punch', shortCode: '2', xPct: 42, yPct: 48, tone: 'slate', labelAlign: 'left' },
      { id: 'vdie', label: 'Multi-V Die', shortCode: '3', xPct: 51, yPct: 60, tone: 'blue', labelAlign: 'right' },
      { id: 'arms', label: 'Support Arm', shortCode: '4', xPct: 62, yPct: 69, tone: 'slate', labelAlign: 'bottom' },
      { id: 'pendant', label: 'CNC Pendant', shortCode: '5', xPct: 79, yPct: 43, tone: 'green', labelAlign: 'bottom' },
    ],
    phaseHotspotIds: ['arms', 'punch', 'vdie', 'ram'],
    keyParts: [
      { id: 'ram', num: 1, name: 'Ram Beam', desc: 'Balok penekan atas yang dikendalikan silinder kiri-kanan.' },
      { id: 'punch', num: 2, name: 'Segmented V-Punch', desc: 'Pisau tekuk modular sesuai lebar kabinet.' },
      { id: 'vdie', num: 3, name: 'Multi-V Lower Die', desc: 'Alur V penentu radius tekuk dan sudut springback.' },
      { id: 'arms', num: 4, name: 'Sheet Support Arms', desc: 'Penopang lembaran depan agar pelat panjang tetap rata.' },
      { id: 'pendant', num: 5, name: 'CNC Control Pendant', desc: 'Panel lengan ayun untuk pengaturan sudut & urutan tekuk.' },
    ],
  },
  {
    id: 'hydraulic-press',
    group: 'forming',
    code: 'B2',
    label: 'B2. Deep Drawing · Wadah / Cangkang',
    stageRole: 'Jalur Komponen 2 · Tarik Dalam 3D',
    targetPart: 'Bak penampung (drain pan) / cangkang komponen & door forming',
    machineName: 'Mesin Press Hidrolik (H-Frame / Twin Cylinder)',
    summary:
      'Jalur pembentukan komponen cekung 3D (berbeda komponen dengan B1): oli bertekanan tinggi mendorong blank polos secara halus agar tertarik dalam menjadi wadah/cangkang mulus tanpa retak.',
    assetSrc: INDUSTRIAL_ASSETS.hydraulicPress3d,
    assetBadge: 'B2 · Hydraulic Press',
    hotspots: [
      { id: 'cylinders', label: 'Silinder Hidrolik', shortCode: '1', xPct: 44, yPct: 13, tone: 'amber', labelAlign: 'left' },
      { id: 'tierod', label: 'Guide Tie-Rod', shortCode: '2', xPct: 35, yPct: 40, tone: 'slate', labelAlign: 'left' },
      { id: 'die', label: 'Deep-Draw Die', shortCode: '3', xPct: 50, yPct: 57, tone: 'blue', labelAlign: 'left' },
      { id: 'hpu', label: 'HPU & Gauge', shortCode: '4', xPct: 77, yPct: 68, tone: 'amber', labelAlign: 'top' },
      { id: 'console', label: 'Two-Hand Console', shortCode: '5', xPct: 25.5, yPct: 64, tone: 'green', labelAlign: 'bottom' },
    ],
    phaseHotspotIds: ['console', 'cylinders', 'die', 'hpu'],
    keyParts: [
      { id: 'cylinders', num: 1, name: 'Hydraulic Cylinder', desc: 'Silinder oli bertekanan tinggi mendorong ram secara halus.' },
      { id: 'tierod', num: 2, name: 'Guide Tie-Rods', desc: 'Empat kolom pemandu menjaga keselarasan vertikal.' },
      { id: 'die', num: 3, name: 'Upper & Lower Die', desc: 'Cetakan penarik kontur cekung tanpa sobek.' },
      { id: 'hpu', num: 4, name: 'HPU & Gauge', desc: 'Tangki, pompa, relief valve, dan pengukur tekanan kerja.' },
      { id: 'console', num: 5, name: 'Two-Hand Console', desc: 'Tombol tekan dua tangan agar tangan operator di luar zona jepit.' },
    ],
  },
  {
    id: 'stamping',
    group: 'forming',
    code: 'B3',
    label: 'B3. Stamping · Pelat Belakang',
    stageRole: 'Jalur Komponen 3 · Pelat Pengaku & Bracket',
    targetPart: 'Pelat belakang / dudukan mesin berusuk pengaku (ke 01.06)',
    machineName: 'Stamping Die & Embossing Kontur (Progressive Die)',
    summary:
      'Jalur pembentukan pelat belakang & bracket: progressive die mencetak rusuk timbul pengaku (emboss), lubang baut, dan kisi ventilasi sekaligus pada blank tipis hasil A1.',
    assetSrc: INDUSTRIAL_ASSETS.stampingDieSet3d,
    assetBadge: 'B3 · Progressive Die Set',
    hotspots: [
      { id: 'pins', label: 'Guide Pin', shortCode: '1', xPct: 31.5, yPct: 59, tone: 'slate', labelAlign: 'bottom' },
      { id: 'emboss', label: 'Emboss Insert', shortCode: '2', xPct: 51, yPct: 41, tone: 'amber', labelAlign: 'right' },
      { id: 'punches', label: 'Piercing Punch', shortCode: '3', xPct: 39, yPct: 45, tone: 'blue', labelAlign: 'left' },
      { id: 'stripper', label: 'Stripper & Springs', shortCode: '4', xPct: 68, yPct: 32, tone: 'blue', labelAlign: 'top' },
      { id: 'strip', label: 'Metal Strip', shortCode: '5', xPct: 66, yPct: 55, tone: 'green', labelAlign: 'bottom' },
    ],
    phaseHotspotIds: ['strip', 'stripper', 'emboss', 'pins'],
    keyParts: [
      { id: 'pins', num: 1, name: 'Die Set Guide Pins', desc: 'Pin pemandu memastikan posisi upper/lower die presisi.' },
      { id: 'emboss', num: 2, name: 'Embossing Rib Insert', desc: 'Membentuk rusuk pengaku agar panel tipis tidak melendut.' },
      { id: 'punches', num: 3, name: 'Piercing Punches', desc: 'Membuat lubang baut engsel dan slot kabel presisi.' },
      { id: 'stripper', num: 4, name: 'Stripper Plate & Springs', desc: 'Melepaskan panel logam rata setelah langkah tekan selesai.' },
      { id: 'strip', num: 5, name: 'Progressive Strip', desc: 'Lembaran yang bergerak bertahap dari lubang ke kontur emboss.' },
    ],
  },
];

type SheetViewMode = 'split' | '3d' | 'animation';

/**
 * m01-l03 — Photorealistic 3D Sheet Metal Machines + Live Mechanical Cycle Animation + Before/After
 * Ordered chronologically by production flow: 1. Cutting -> 2. Punching -> 3. Bending -> 4. Deep Drawing -> 5. Stamping/Emboss
 */
export function SheetMetalExpandedVisual() {
  const [op, setOp] = useState<SheetOpId>('cutting');
  const [viewMode, setViewMode] = useState<SheetViewMode>('split');
  const [selectedPartId, setSelectedPartId] = useState<string>('blade');
  const [activePhase, setActivePhase] = useState<number>(0);

  const currentOp = SHEET_OPS.find((o) => o.id === op) ?? SHEET_OPS[0];
  const activeHotspotId =
    currentOp.hotspots.find((h) => h.id === selectedPartId)?.id ??
    currentOp.phaseHotspotIds[activePhase] ??
    currentOp.hotspots[0]?.id;
  const activePhasePin = currentOp.hotspots.find(
    (h) => h.id === currentOp.phaseHotspotIds[activePhase],
  );

  const handleSelectOp = (nextOp: SheetOpId) => {
    setOp(nextOp);
    const meta = SHEET_OPS.find((o) => o.id === nextOp);
    if (meta?.keyParts[0]) {
      setSelectedPartId(meta.keyParts[0].id);
    }
    setActivePhase(0);
  };

  return (
    <VisualFrame
      title="Bengkel Sheet Metal: Persiapan Pelat (A1–A2) & 3 Jalur Komponen Berbeda (B1–B3)"
      subtitle="Satu gulungan baja dipotong menjadi berbagai komponen kulkas. Grup A menyiapkan pelat datar, lalu Grup B membentuk 3 jenis komponen logam yang berbeda sesuai fungsinya."
      visualType="Grup A (Persiapan) → Grup B (3 Komponen Berbeda)"
      conceptualBadge="Visual Realistis & Animasi Live"
      relationshipNote="Tidak semua komponen lewat ke-5 mesin. Bodi luar kulkas lewat A1 → A2 → B1 (Bending); komponen wadah/cangkang dalam lewat A1 → B2 (Deep Drawing); pelat belakang/bracket lewat A1 → B3 (Stamping Emboss)."
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-surface-muted px-2 py-1 font-mono text-xs font-bold text-heading">
                Grup A · Persiapan Pelat
              </span>
              {SHEET_OPS.filter((i) => i.group === 'prep').map((item, idx) => (
                <div key={item.id} className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectOp(item.id)}
                    aria-pressed={op === item.id}
                    className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      op === item.id
                        ? 'border-brand-solid bg-brand-solid text-white shadow-xs'
                        : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:bg-surface-hover hover:text-heading'
                    }`}
                  >
                    {item.label}
                  </button>
                  {idx === 0 && (
                    <span aria-hidden="true" className="text-sm font-bold text-muted">→</span>
                  )}
                </div>
              ))}
            </div>

            <div
              className="inline-flex w-fit items-center rounded-lg border border-border-subtle bg-surface-muted/70 p-0.5 text-xs"
              role="group"
              aria-label="Pilih mode tampilan visual mesin"
            >
              {(
                [
                  { id: 'split', label: 'Berdampingan' },
                  { id: '3d', label: '3D Realistis' },
                  { id: 'animation', label: 'Animasi Live' },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  aria-pressed={viewMode === mode.id}
                  className={`min-h-[32px] rounded-md px-2.5 py-1 font-semibold transition-colors ${
                    viewMode === mode.id
                      ? 'bg-surface text-heading shadow-xs'
                      : 'text-muted hover:text-heading'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 border-t border-border-subtle/70 pt-2.5"
            role="group"
            aria-label="Pilih jalur pembentukan komponen logam"
          >
            <span className="rounded-md bg-brand-soft px-2 py-1 font-mono text-xs font-bold text-brand">
              Grup B · 3 Komponen Berbeda
            </span>
            {SHEET_OPS.filter((i) => i.group === 'forming').map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectOp(item.id)}
                aria-pressed={op === item.id}
                className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  op === item.id
                    ? 'border-brand-solid bg-brand-solid text-white shadow-xs'
                    : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:bg-surface-hover hover:text-heading'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <div className="@container space-y-4">
        <div
          className={
            viewMode === 'split'
              ? 'grid gap-4 @[980px]:grid-cols-2 @[980px]:items-start'
              : 'space-y-4'
          }
        >
          {viewMode !== 'animation' && (
            <div className="min-w-0 space-y-2">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
                  Tampilan 3D Realistis (Klik Hotspot / Zoom)
                </span>
                <span className="font-mono text-xs font-medium text-brand">
                  {currentOp.stageRole}
                </span>
              </div>
              <RealisticHotspotViewer
                src={currentOp.assetSrc}
                alt={currentOp.machineName}
                title={currentOp.machineName}
                assetBadge={currentOp.assetBadge}
                aspectRatio="16 / 9"
                objectFit="cover"
                hotspots={currentOp.hotspots}
                selectedId={activeHotspotId}
                onSelect={(id) => setSelectedPartId(id)}
                svgOverlay={
                  activePhasePin ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-400/90 bg-amber-400/15 shadow-[0_0_20px_rgba(251,191,36,0.45)] transition-all duration-300"
                      style={{
                        left: `${activePhasePin.xPct}%`,
                        top: `${activePhasePin.yPct}%`,
                      }}
                    />
                  ) : undefined
                }
              />
            </div>
          )}

          {viewMode !== '3d' && (
            <div className="min-w-0 space-y-2">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wide text-muted">
                  Simulasi Animasi Cara Kerja Mesin
                </span>
                <span className="font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  60 FPS · Interaktif
                </span>
              </div>
              <SheetMetalCycleSimulator op={op} onPhaseChange={setActivePhase} />
            </div>
          )}
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-base font-bold text-heading sm:text-lg">{currentOp.machineName}</p>
            <span className="text-xs font-medium text-muted">
              Klik kartu komponen untuk menyorot lokasi pada gambar 3D
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-body sm:text-[15px]">
            {currentOp.summary}
          </p>
          <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2 @[900px]:grid-cols-3">
            {currentOp.keyParts.map((p) => {
              const selected = p.id === activeHotspotId;
              const isPhaseActive = currentOp.phaseHotspotIds[activePhase] === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPartId(p.id);
                    if (viewMode === 'animation') setViewMode('split');
                  }}
                  aria-pressed={selected}
                  className={`flex items-start gap-2.5 rounded-lg border p-3 text-left transition-colors ${
                    selected
                      ? 'border-brand bg-brand-soft'
                      : isPhaseActive
                        ? 'border-amber-400/70 bg-amber-50/40 dark:border-amber-600/60 dark:bg-amber-950/25'
                        : 'border-border-subtle bg-surface hover:bg-surface-hover'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold text-white ${
                      selected
                        ? 'bg-brand-solid'
                        : isPhaseActive
                          ? 'bg-amber-500'
                          : 'bg-slate-600'
                    }`}
                  >
                    {p.num}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-heading">{p.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-body sm:text-sm">
                      {p.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clear Component-Branching Map showing why different blanks go to different forming machines */}
        <div className="rounded-xl border border-border-subtle bg-surface-muted/35 p-4 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-heading">
              Beda Komponen, Beda Jalur Mesin:
            </span>
            <span className="rounded-md border border-border-subtle bg-surface px-2.5 py-0.5 text-xs font-medium text-brand">
              Output aktif: {currentOp.targetPart}
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectOp('cutting')}
              className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                op === 'cutting'
                  ? 'border-brand bg-brand-soft font-bold text-brand'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:text-heading'
              }`}
            >
              A1. Potong Blank
            </button>
            <span aria-hidden="true" className="font-bold text-muted">→</span>
            <button
              type="button"
              onClick={() => handleSelectOp('mechanical-press')}
              className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                op === 'mechanical-press'
                  ? 'border-brand bg-brand-soft font-bold text-brand'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:text-heading'
              }`}
            >
              A2. Lubangi &amp; Coak
            </button>
            <span aria-hidden="true" className="font-bold text-muted">⇢</span>
            <button
              type="button"
              onClick={() => handleSelectOp('bending')}
              className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                op === 'bending'
                  ? 'border-brand bg-brand-soft font-bold text-brand'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:text-heading'
              }`}
            >
              B1. Bodi Kabinet (Bending 90°)
            </button>
            <button
              type="button"
              onClick={() => handleSelectOp('hydraulic-press')}
              className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                op === 'hydraulic-press'
                  ? 'border-brand bg-brand-soft font-bold text-brand'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:text-heading'
              }`}
            >
              B2. Wadah / Cangkang (Deep Drawing)
            </button>
            <button
              type="button"
              onClick={() => handleSelectOp('stamping')}
              className={`rounded-md border px-2.5 py-1 font-medium transition-colors ${
                op === 'stamping'
                  ? 'border-brand bg-brand-soft font-bold text-brand'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:text-heading'
              }`}
            >
              B3. Pelat Belakang (Stamping Emboss)
            </button>
          </div>
        </div>

        <BeforeAfterComparison
          beforeTitle={
            op === 'cutting'
              ? 'Sebelum A1: Lembaran Baja Utuh (Coil)'
              : op === 'mechanical-press'
                ? 'Sebelum A2: Blank Polos Hasil A1'
                : op === 'bending'
                  ? 'Sebelum B1: Blank Berlubang Hasil A2'
                  : op === 'hydraulic-press'
                    ? 'Sebelum B2: Blank Polos Hasil A1 (Tanpa Lubang)'
                    : 'Sebelum B3: Blank Tipis Polos Hasil A1'
          }
          afterTitle={
            op === 'cutting'
              ? 'Sesudah A1: Blank Persegi Presisi'
              : op === 'mechanical-press'
                ? 'Sesudah A2: Blank Berlubang Siap Tekuk'
                : op === 'bending'
                  ? 'Sesudah B1: Rangka U Bodi Luar (90°)'
                  : op === 'hydraulic-press'
                    ? 'Sesudah B2: Wadah / Cangkang 3D Cekung Mulus'
                    : 'Sesudah B3: Pelat Berusuk Pengaku (Emboss)'
          }
          beforeContent={
            op === 'cutting' ? (
              <div className="space-y-2">
                <div className="overflow-hidden rounded-lg border border-border-subtle bg-[#eceff3]">
                  <img
                    src={INDUSTRIAL_ASSETS.sheetBeforeFlat}
                    alt="Lembaran baja mentah sebelum dipotong"
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <p className="text-center text-xs font-medium text-body sm:text-sm">
                  Lembaran baja galvanis utuh dari gulungan (coil) sebelum dipotong sesuai ukuran panel
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="overflow-hidden rounded-lg border border-border-subtle bg-[#eceff3]">
                  <svg
                    viewBox="0 0 480 270"
                    className="aspect-video w-full"
                    role="img"
                    aria-label={`Kondisi pelat logam sebelum ${currentOp.label}`}
                  >
                    <defs>
                      <linearGradient id="st-pre-bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f8fafc" />
                        <stop offset="100%" stopColor="#e8edf3" />
                      </linearGradient>
                      <linearGradient id="st-pre-metal" x1="0.1" y1="0" x2="0.9" y2="1">
                        <stop offset="0%" stopColor="#cfd6df" />
                        <stop offset="35%" stopColor="#e7ecf2" />
                        <stop offset="68%" stopColor="#b9c2ce" />
                        <stop offset="100%" stopColor="#d8dfe7" />
                      </linearGradient>
                      <filter id="st-pre-shadow" x="-15%" y="-15%" width="130%" height="140%">
                        <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.2" />
                      </filter>
                    </defs>

                    <rect width="480" height="270" fill="url(#st-pre-bg)" />

                    {/* Before Stage 2 (Punching): Cut blank from Stage 1 with target punch outlines */}
                    {op === 'mechanical-press' && (
                      <g>
                        <g filter="url(#st-pre-shadow)">
                          <polygon points="48,144 252,54 416,120 212,216" fill="url(#st-pre-metal)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="48,144 212,216 212,226 48,154" fill="#64748b" />
                          <polygon points="212,216 416,120 416,130 212,226" fill="#475569" />
                        </g>
                        {/* Dashed targets showing where holes & slot will be punched */}
                        {[
                          { cx: 146, cy: 132 },
                          { cx: 244, cy: 90 },
                          { cx: 228, cy: 168 },
                          { cx: 326, cy: 124 },
                        ].map((h, i) => (
                          <ellipse
                            key={i}
                            cx={h.cx}
                            cy={h.cy}
                            rx="14"
                            ry="7.5"
                            fill="rgba(217, 119, 6, 0.14)"
                            stroke="#d97706"
                            strokeWidth="1.8"
                            strokeDasharray="4 3"
                          />
                        ))}
                        <polygon
                          points="196,124 254,99 286,113 228,139"
                          fill="rgba(217, 119, 6, 0.14)"
                          stroke="#d97706"
                          strokeWidth="1.8"
                          strokeDasharray="4 3"
                        />
                        <rect x="24" y="20" width="214" height="24" rx="6" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.2" />
                        <text x="131" y="36" textAnchor="middle" fill="#92400e" fontSize="10" fontFamily="monospace" fontWeight="700">
                          BLANK TAHAP 1 · TARGET LUBANG
                        </text>
                      </g>
                    )}

                    {/* Before Stage 3 (Bending): Already punched flat blank from Stage 2 with 90-deg fold lines */}
                    {op === 'bending' && (
                      <g>
                        <g filter="url(#st-pre-shadow)">
                          <polygon points="44,152 254,54 434,122 224,224" fill="url(#st-pre-metal)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="44,152 224,224 224,234 44,162" fill="#64748b" />
                          <polygon points="224,224 434,122 434,132 224,234" fill="#475569" />
                          {/* Existing punched holes from Stage 2 */}
                          {[
                            { cx: 112, cy: 146 },
                            { cx: 238, cy: 88 },
                            { cx: 224, cy: 186 },
                            { cx: 356, cy: 124 },
                          ].map((h, i) => (
                            <g key={i}>
                              <ellipse cx={h.cx} cy={h.cy} rx="10" ry="5.5" fill="#334155" />
                              <ellipse cx={h.cx} cy={h.cy + 1.8} rx="8.5" ry="4" fill="#dfe4eb" />
                            </g>
                          ))}
                          {/* Existing cable slot from Stage 2 */}
                          <polygon points="204,132 252,110 278,121 230,144" fill="#334155" />
                          <polygon points="208,134 252,114 274,123 230,143" fill="#dfe4eb" />
                        </g>
                        {/* Crisp teal dashed bend lines showing where wings fold up 90 deg */}
                        <line x1="110" y1="178" x2="320" y2="80" stroke="#0f766e" strokeWidth="2.4" strokeDasharray="7 5" />
                        <line x1="166" y1="200" x2="376" y2="100" stroke="#0f766e" strokeWidth="2.4" strokeDasharray="7 5" />
                        {/* Upward fold arrows */}
                        <path d="M 88 124 Q 98 96 122 92" fill="none" stroke="#0f766e" strokeWidth="2.2" />
                        <polygon points="118,86 128,92 119,98" fill="#0f766e" />
                        <path d="M 382 162 Q 368 188 342 192" fill="none" stroke="#0f766e" strokeWidth="2.2" />
                        <polygon points="346,186 336,192 346,198" fill="#0f766e" />
                        <rect x="22" y="20" width="234" height="24" rx="6" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.2" />
                        <text x="139" y="36" textAnchor="middle" fill="#0f766e" fontSize="10" fontFamily="monospace" fontWeight="700">
                          HASIL TAHAP 2 · GARIS TEKUK 90°
                        </text>
                      </g>
                    )}

                    {/* Before Stage 4 (Hydraulic Deep Drawing): Flat door/cavity blank with dashed draw zone */}
                    {op === 'hydraulic-press' && (
                      <g>
                        <g filter="url(#st-pre-shadow)">
                          <polygon points="40,136 246,56 432,124 226,210" fill="url(#st-pre-metal)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="40,136 226,210 226,218 40,144" fill="#64748b" />
                          <polygon points="226,210 432,124 432,132 226,218" fill="#475569" />
                        </g>
                        {/* Dashed amber draw-zone perimeter */}
                        <polygon
                          points="98,136 246,78 374,126 226,184"
                          fill="rgba(217, 119, 6, 0.14)"
                          stroke="#d97706"
                          strokeWidth="2.2"
                          strokeDasharray="7 4"
                        />
                        {/* Downward press arrow */}
                        <line x1="236" y1="68" x2="236" y2="122" stroke="#d97706" strokeWidth="3" />
                        <polygon points="228,118 244,118 236,132" fill="#d97706" />
                        <rect x="22" y="20" width="224" height="24" rx="6" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.2" />
                        <text x="134" y="36" textAnchor="middle" fill="#92400e" fontSize="10" fontFamily="monospace" fontWeight="700">
                          BLANK DATAR · AREA TARIK DALAM
                        </text>
                      </g>
                    )}

                    {/* Before Stage 5 (Stamping / Emboss): Thin flat blank with dashed rib & hole guides */}
                    {op === 'stamping' && (
                      <g>
                        <g filter="url(#st-pre-shadow)">
                          <polygon points="44,148 256,52 436,122 224,224" fill="url(#st-pre-metal)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="44,148 224,224 224,233 44,157" fill="#64748b" />
                          <polygon points="224,224 436,122 436,131 224,233" fill="#475569" />
                        </g>
                        {/* Dashed guide lines where the 4 stiffening ribs will be embossed */}
                        {[
                          { x1: 132, y1: 134, x2: 266, y2: 74 },
                          { x1: 162, y1: 147, x2: 296, y2: 87 },
                          { x1: 192, y1: 160, x2: 326, y2: 100 },
                          { x1: 222, y1: 173, x2: 356, y2: 113 },
                        ].map((r, i) => (
                          <line
                            key={i}
                            x1={r.x1}
                            y1={r.y1}
                            x2={r.x2}
                            y2={r.y2}
                            stroke="#0f766e"
                            strokeWidth="2.4"
                            strokeDasharray="6 4"
                            opacity="0.8"
                          />
                        ))}
                        {[
                          { cx: 88, cy: 148 },
                          { cx: 254, cy: 74 },
                          { cx: 224, cy: 204 },
                          { cx: 390, cy: 126 },
                        ].map((h, i) => (
                          <ellipse
                            key={i}
                            cx={h.cx}
                            cy={h.cy}
                            rx="7.5"
                            ry="4"
                            fill="rgba(15, 118, 110, 0.14)"
                            stroke="#0f766e"
                            strokeWidth="1.5"
                            strokeDasharray="3 2"
                          />
                        ))}
                        {/* Dashed targets for the 3 ventilation louvers */}
                        {[0, 1, 2].map((i) => (
                          <line
                            key={i}
                            x1={116 + i * 14}
                            y1={164 + i * 6}
                            x2={148 + i * 14}
                            y2={150 + i * 6}
                            stroke="#0f766e"
                            strokeWidth="2.2"
                            strokeDasharray="4 3"
                            opacity="0.8"
                          />
                        ))}
                        <rect x="22" y="20" width="234" height="24" rx="6" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.2" />
                        <text x="139" y="36" textAnchor="middle" fill="#0f766e" fontSize="10" fontFamily="monospace" fontWeight="700">
                          BLANK TIPIS POLOS · TARGET EMBOSS
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
                <p className="text-center text-xs font-medium text-body sm:text-sm">
                  {op === 'mechanical-press' &&
                    'Blank persegi hasil A1 (Cutting) — ukuran sudah pas, belum ada lubang & slot'}
                  {op === 'bending' &&
                    'Pelat datar hasil A2 yang sudah berlubang — garis putus-putus adalah jalur tekukan 90°'}
                  {op === 'hydraulic-press' &&
                    'Blank polos langsung dari A1 (belum dilubangi supaya tidak sobek saat ditarik dalam)'}
                  {op === 'stamping' &&
                    'Blank pelat tipis polos hasil A1 (cabang pelat belakang/bracket) sebelum dicetak rusuk & ventilasi'}
                </p>
              </div>
            )
          }
          afterContent={
            op === 'cutting' ? (
              <div className="space-y-2">
                <div className="overflow-hidden rounded-lg border border-border-subtle bg-[#eceff3]">
                  <img
                    src={INDUSTRIAL_ASSETS.sheetAfterCutting}
                    alt="Pelat baja setelah dipotong lurus mesin shearing"
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <p className="text-center text-xs font-semibold text-emerald-700 sm:text-sm dark:text-emerald-300">
                  Terpotong lurus sesuai ukuran tiap komponen (blank) → diteruskan ke A2, B2, atau B3
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="overflow-hidden rounded-lg border border-border-subtle bg-[#eceff3]">
                  <svg
                    viewBox="0 0 480 270"
                    className="aspect-video w-full"
                    role="img"
                    aria-label={`Hasil 3D sheet metal setelah ${currentOp.label}`}
                  >
                    <defs>
                      <linearGradient id="st-bg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f3f5f8" />
                        <stop offset="100%" stopColor="#e5e9ef" />
                      </linearGradient>
                      <linearGradient id="st-metal-top" x1="0.1" y1="0" x2="0.9" y2="1">
                        <stop offset="0%" stopColor="#cfd6df" />
                        <stop offset="35%" stopColor="#e7ecf2" />
                        <stop offset="68%" stopColor="#b9c2ce" />
                        <stop offset="100%" stopColor="#d8dfe7" />
                      </linearGradient>
                      <linearGradient id="st-metal-wall-l" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7c8796" />
                        <stop offset="100%" stopColor="#525d6b" />
                      </linearGradient>
                      <linearGradient id="st-metal-wall-r" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#adb7c4" />
                        <stop offset="100%" stopColor="#7d8897" />
                      </linearGradient>
                      <linearGradient id="st-cavity-floor" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#9aa5b4" />
                        <stop offset="55%" stopColor="#cdd5df" />
                        <stop offset="100%" stopColor="#aeb8c5" />
                      </linearGradient>
                      <linearGradient id="st-rib-top" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f8fafc" />
                        <stop offset="50%" stopColor="#cbd5e1" />
                        <stop offset="100%" stopColor="#64748b" />
                      </linearGradient>
                      <filter id="st-floor-shadow" x="-15%" y="-15%" width="130%" height="140%">
                        <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#1e293b" floodOpacity="0.22" />
                      </filter>
                    </defs>

                    <rect width="480" height="270" fill="url(#st-bg)" />

                    {/* Mechanical Power Press: Punched holes + rectangular slot + slugs */}
                    {op === 'mechanical-press' && (
                      <g>
                        <g filter="url(#st-floor-shadow)">
                          {/* Main punched flat plate */}
                          <polygon points="48,144 252,54 416,120 212,216" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="48,144 212,216 212,226 48,154" fill="#64748b" />
                          <polygon points="212,216 416,120 416,130 212,226" fill="#475569" />

                          {/* Crisp punched bolt holes showing floor + inner metal rim */}
                          {[
                            { cx: 146, cy: 132, rx: 14, ry: 7.5 },
                            { cx: 244, cy: 90, rx: 14, ry: 7.5 },
                            { cx: 228, cy: 168, rx: 14, ry: 7.5 },
                            { cx: 326, cy: 124, rx: 14, ry: 7.5 },
                          ].map((h, i) => (
                            <g key={i}>
                              <ellipse cx={h.cx} cy={h.cy} rx={h.rx} ry={h.ry} fill="#334155" />
                              <ellipse cx={h.cx} cy={h.cy + 2.4} rx={h.rx - 1.5} ry={h.ry - 1.6} fill="#dfe4eb" />
                            </g>
                          ))}

                          {/* Rectangular cable slot */}
                          <polygon points="196,124 254,99 286,113 228,139" fill="#334155" />
                          <polygon points="200,127 254,103 282,115 228,138" fill="#dfe4eb" />
                        </g>

                        {/* Punched-out scrap slugs lying beside the plate */}
                        <g filter="url(#st-floor-shadow)">
                          <ellipse cx="386" cy="196" rx="13" ry="6.5" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1" />
                          <ellipse cx="418" cy="182" rx="13" ry="6.5" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1" />
                          <polygon points="334,212 372,196 392,205 354,221" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1" />
                        </g>
                      </g>
                    )}

                    {/* Hydraulic Press: Deep Drawn 3D Seamless Recessed Basin / Shell */}
                    {op === 'hydraulic-press' && (
                      <g>
                        <defs>
                          <clipPath id="st-hydraulic-cavity-clip">
                            <polygon points="98,114 246,56 374,104 226,162" />
                          </clipPath>
                        </defs>
                        <g filter="url(#st-floor-shadow)">
                          {/* Outer deep bottom body visible below front flange (parallel isometric skirt) */}
                          <polygon points="82,136 82,191 226,248 226,193" fill="url(#st-metal-wall-l)" stroke="#475569" strokeWidth="1" />
                          <polygon points="226,193 226,248 388,180 388,125" fill="url(#st-metal-wall-r)" stroke="#475569" strokeWidth="1" />

                          {/* Outer flat flange rim around the top */}
                          <polygon points="40,114 246,34 432,102 226,188" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="40,114 226,188 226,195 40,121" fill="#7c8796" />
                          <polygon points="226,188 432,102 432,109 226,195" fill="#525d6b" />

                          {/* Deep recessed inner cavity (strictly clipped to opening parallelogram) */}
                          <g clipPath="url(#st-hydraulic-cavity-clip)">
                            {/* Cavity bottom floor dropped 46px vertically */}
                            <polygon points="98,160 246,102 374,150 226,208" fill="url(#st-cavity-floor)" />
                            {/* Inner back-left vertical wall (shaded) */}
                            <polygon points="98,114 246,56 246,102 98,160" fill="url(#st-metal-wall-l)" />
                            {/* Inner back-right vertical wall (lit) */}
                            <polygon points="246,56 374,104 374,150 246,102" fill="url(#st-metal-wall-r)" />
                            {/* Soft vertical & floor crease highlights */}
                            <line x1="246" y1="56" x2="246" y2="102" stroke="#475569" strokeWidth="1" opacity="0.65" />
                            <polyline points="98,160 246,102 374,150" fill="none" stroke="#64748b" strokeWidth="1" opacity="0.55" />
                          </g>

                          {/* Clean metallic draw-radius bevel along cavity opening */}
                          <polygon
                            points="98,114 246,56 374,104 226,162"
                            fill="none"
                            stroke="#475569"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                          />
                          <polygon
                            points="98,114 246,56 374,104 226,162"
                            fill="none"
                            stroke="#f8fafc"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                            opacity="0.7"
                          />
                        </g>

                        {/* Clean depth cue on right */}
                        <line x1="402" y1="125" x2="402" y2="180" stroke="#d97706" strokeWidth="2.2" />
                        <line x1="395" y1="125" x2="409" y2="125" stroke="#d97706" strokeWidth="2" />
                        <line x1="395" y1="180" x2="409" y2="180" stroke="#d97706" strokeWidth="2" />
                        <rect x="406" y="141" width="70" height="22" rx="5" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1" />
                        <text x="441" y="155" textAnchor="middle" fill="#b45309" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                          TARIK DALAM
                        </text>
                      </g>
                    )}

                    {/* Bending (Press Brake): Crisp 90-degree U-Channel Cabinet Shell with Stage 2 holes carried over */}
                    {op === 'bending' && (
                      <g>
                        <g filter="url(#st-floor-shadow)">
                          {/* Left vertical bent wall (inner face) */}
                          <polygon points="88,46 218,16 218,118 88,154" fill="url(#st-metal-wall-r)" stroke="#64748b" strokeWidth="1.2" />
                          {/* Flat bottom base */}
                          <polygon points="88,154 218,118 392,168 262,216" fill="url(#st-cavity-floor)" stroke="#64748b" strokeWidth="1.2" />
                          {/* Right vertical bent wall (outer & inner faces) */}
                          <polygon points="262,102 392,62 392,168 262,216" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1.2" />
                          {/* Left wall outer thickness & crisp 90-deg front edge */}
                          <polygon points="80,48 88,46 88,154 262,216 262,102 270,100 270,224 80,160" fill="#525d6b" />
                          {/* Top inward flanges */}
                          <polygon points="80,48 210,18 228,23 98,53" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
                          <polygon points="252,99 382,59 396,63 266,104" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
                          {/* Punched bolt holes & cable slot carried over from Stage 2 */}
                          <ellipse cx="144" cy="78" rx="5" ry="7.5" fill="#334155" />
                          <ellipse cx="192" cy="66" rx="5" ry="7.5" fill="#334155" />
                          <ellipse cx="308" cy="144" rx="5" ry="7.5" fill="#334155" />
                          <ellipse cx="358" cy="128" rx="5" ry="7.5" fill="#334155" />
                          <polygon points="204,162 246,149 270,157 228,171" fill="#334155" />
                        </g>
                        {/* 90-deg angle marker */}
                        <path d="M 108 148 L 108 134 L 122 130" fill="none" stroke="#0f766e" strokeWidth="2.2" />
                        <rect x="114" y="108" width="38" height="20" rx="5" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.2" />
                        <text x="133" y="122" textAnchor="middle" fill="#0f766e" fontSize="10" fontFamily="monospace" fontWeight="700">
                          90°
                        </text>
                      </g>
                    )}

                    {/* Stamping / Emboss: Flat appliance plate with raised 3D stiffening ribs + bolt holes + vents */}
                    {op === 'stamping' && (
                      <g>
                        <g filter="url(#st-floor-shadow)">
                          {/* Flat plate (NOT a deep tray!) */}
                          <polygon points="44,148 256,52 436,122 224,224" fill="url(#st-metal-top)" stroke="#64748b" strokeWidth="1.2" />
                          <polygon points="44,148 224,224 224,233 44,157" fill="#64748b" />
                          <polygon points="224,224 436,122 436,131 224,233" fill="#475569" />

                          {/* 4 Raised 3D Embossed Stiffening Ribs (clearly protruding upward!) */}
                          {[
                            { x1: 132, y1: 134, x2: 266, y2: 74 },
                            { x1: 162, y1: 147, x2: 296, y2: 87 },
                            { x1: 192, y1: 160, x2: 326, y2: 100 },
                            { x1: 222, y1: 173, x2: 356, y2: 113 },
                          ].map((r, i) => (
                            <g key={i}>
                              {/* Rib cast shadow */}
                              <line x1={r.x1 + 3} y1={r.y1 + 5} x2={r.x2 + 3} y2={r.y2 + 5} stroke="#475569" strokeWidth="11" strokeLinecap="round" opacity="0.45" />
                              {/* Rib dark metallic side wall */}
                              <line x1={r.x1} y1={r.y1 + 1.5} x2={r.x2} y2={r.y2 + 1.5} stroke="#64748b" strokeWidth="11" strokeLinecap="round" />
                              {/* Rib raised top ridge */}
                              <line x1={r.x1} y1={r.y1 - 1.5} x2={r.x2} y2={r.y2 - 1.5} stroke="url(#st-rib-top)" strokeWidth="8.5" strokeLinecap="round" />
                              {/* Specular top highlight */}
                              <line x1={r.x1 + 2} y1={r.y1 - 3.5} x2={r.x2 - 2} y2={r.y2 - 3.5} stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
                            </g>
                          ))}

                          {/* Corner mounting bolt holes */}
                          {[
                            { cx: 88, cy: 148 },
                            { cx: 254, cy: 74 },
                            { cx: 224, cy: 204 },
                            { cx: 390, cy: 126 },
                          ].map((h, i) => (
                            <g key={i}>
                              <ellipse cx={h.cx} cy={h.cy} rx="7.5" ry="4" fill="#334155" />
                              <ellipse cx={h.cx} cy={h.cy + 1.2} rx="6" ry="2.8" fill="#dfe4eb" />
                            </g>
                          ))}

                          {/* Neat stamped ventilation louvers on lower-left */}
                          {[0, 1, 2].map((i) => (
                            <line
                              key={i}
                              x1={116 + i * 14}
                              y1={164 + i * 6}
                              x2={148 + i * 14}
                              y2={150 + i * 6}
                              stroke="#334155"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                            />
                          ))}
                        </g>

                        {/* Callout badge pointing to raised emboss ribs */}
                        <rect x="304" y="42" width="142" height="22" rx="5" fill="#f0fdfa" stroke="#0f766e" strokeWidth="1.2" />
                        <text x="375" y="56" textAnchor="middle" fill="#0f766e" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                          RUSUK TIMBUL (EMBOSS)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
                <p className="text-center text-xs font-semibold text-emerald-700 sm:text-sm dark:text-emerald-300">
                  {op === 'mechanical-press' &&
                    'Lubang baut, slot kabel & sisa potongan (slug) selesai → dioper ke B1 (Bending Bodi Kabinet)'}
                  {op === 'hydraulic-press' &&
                    'Blank polos tertarik dalam jadi wadah/cangkang 3D mulus (misal drain pan / cangkang komponen)'}
                  {op === 'bending' &&
                    'Pelat berlubang dari A2 terlipat tajam 90° jadi rangka U bodi luar → siap ke Perakitan Kabinet (01.04)'}
                  {op === 'stamping' &&
                    'Muncul rusuk pengaku timbul (Emboss) + lubang baut & ventilasi sekaligus → siap ke Final Assembly (01.06)'}
                </p>
              </div>
            )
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

type DoorVisualMode = 'exploded-3d' | 'station-3d' | 'schematic';

const DOOR_EXPLODED_HOTSPOTS: HotspotPin[] = [
  { id: 'door-handle', label: 'Handle Pintu', shortCode: '1', xPct: 20.5, yPct: 52, tone: 'blue', labelAlign: 'left' },
  { id: 'door-cap', label: 'Door Cap & Engsel', shortCode: '2', xPct: 31.5, yPct: 11, tone: 'green', labelAlign: 'right' },
  { id: 'door-panel', label: 'Door Panel (Logam)', shortCode: '3', xPct: 31.5, yPct: 48, tone: 'slate', labelAlign: 'bottom' },
  { id: 'door-foam', label: 'Busa Insulasi PU', shortCode: '4', xPct: 48, yPct: 50, tone: 'amber', labelAlign: 'top' },
  { id: 'door-liner', label: 'Door Liner (Plastik)', shortCode: '5', xPct: 64, yPct: 50, tone: 'blue', labelAlign: 'bottom' },
  { id: 'door-gasket', label: 'Door Gasket Magnet', shortCode: '6', xPct: 79, yPct: 23, tone: 'slate', labelAlign: 'top' },
];

const DOOR_STATION_HOTSPOTS: HotspotPin[] = [
  { id: 'door-panel', label: 'Panel di Jig Foaming', shortCode: '1', xPct: 26, yPct: 32, tone: 'slate', labelAlign: 'top' },
  { id: 'door-foam', label: 'Injeksi Busa PU', shortCode: '2', xPct: 39, yPct: 46, tone: 'amber', labelAlign: 'bottom' },
  { id: 'door-cap', label: 'Door Cap & Pin Engsel', shortCode: '3', xPct: 57, yPct: 47, tone: 'green', labelAlign: 'bottom' },
  { id: 'door-liner', label: 'Inner Door (Menghadap Atas)', shortCode: '4', xPct: 71, yPct: 34, tone: 'blue', labelAlign: 'top' },
  { id: 'door-gasket', label: 'Pasang Gasket + Roller', shortCode: '5', xPct: 77, yPct: 42, tone: 'slate', labelAlign: 'bottom' },
];

/**
 * m01-l05 — Realistic 3D Studio Door Exploded View + Foaming/Gasket Station + Interactive Schematic
 */
export function DoorExplodedVisual() {
  const [viewMode, setViewMode] = useState<DoorVisualMode>('exploded-3d');

  return (
    <VisualFrame
      title="Visual 3D Realistis Pembuatan & Perakitan Pintu Kulkas (6 Komponen Utama)"
      subtitle="Amati susunan 6 lapisan pintu dalam 3D realistis, lihat langsung stasiun Jig Foaming & pemasangan gasket, dan klik setiap pin komponen untuk penjelasan detail."
      visualType="3D Studio Render · Foaming & Gasket Station · Interactive"
      conceptualBadge="Visual 3D Realistis"
      relationshipNote="Door Panel, Insulation Foam, dan Door Liner membentuk struktur pintu yang kaku dan kedap panas, sedangkan Cap & Hinge, Handle, serta Door Gasket memastikan engsel sejajar dan pintu menutup rapat tanpa celah."
      controls={
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Pilih sudut tampilan visual pintu kulkas"
        >
          {(
            [
              { id: 'exploded-3d', label: '1. Exploded 3D Realistis' },
              { id: 'station-3d', label: '2. Stasiun Foaming & Gasket 3D' },
              { id: 'schematic', label: '3. Skematik Terurai / Terpasang' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setViewMode(tab.id)}
              aria-pressed={viewMode === tab.id}
              className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                viewMode === tab.id
                  ? 'border-brand-solid bg-brand-solid text-white shadow-xs'
                  : 'border-border-subtle bg-surface text-body hover:border-brand/50 hover:bg-surface-hover hover:text-heading'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      <InteractiveComponentDiagram
        components={DOOR_COMPONENT_SPECS}
        renderGraphic={(selectedId, onSelect) => {
          if (viewMode === 'exploded-3d') {
            return (
              <RealisticHotspotViewer
                src={INDUSTRIAL_ASSETS.doorExploded3d}
                alt="Exploded view 3D realistis 6 komponen penyusun pintu kulkas"
                title="Exploded View 3D Pintu Kulkas (Urutan Luar → Dalam)"
                assetBadge="3D Studio · Exploded View Pintu"
                aspectRatio="16 / 9"
                objectFit="contain"
                hotspots={DOOR_EXPLODED_HOTSPOTS}
                selectedId={selectedId}
                onSelect={onSelect}
              />
            );
          }

          if (viewMode === 'station-3d') {
            return (
              <div className="space-y-2.5">
                <RealisticHotspotViewer
                  src={INDUSTRIAL_ASSETS.doorAssemblyStation3d}
                  alt="Stasiun 3D jig foaming pintu kulkas dan meja pemasangan karet gasket magnet"
                  title="Stasiun Foaming Pintu (Kiri) & Pemasangan Gasket + Engsel (Kanan)"
                  assetBadge="3D Studio · Jig Foaming & Meja Gasket"
                  aspectRatio="16 / 9"
                  objectFit="contain"
                  hotspots={DOOR_STATION_HOTSPOTS}
                  selectedId={selectedId}
                  onSelect={onSelect}
                />
                <div className="grid gap-2.5 text-xs sm:grid-cols-2 sm:text-sm">
                  <div className="rounded-lg border border-border-subtle bg-surface-muted/45 px-3.5 py-2.5">
                    <p className="font-bold text-heading">Kiri · Jig Foaming Pintu Datar</p>
                    <p className="mt-0.5 leading-relaxed text-body">
                      Panel logam + inner door dikunci klem cepat pada pelat jig datar, lalu cairan busa PU disuntikkan lewat mix head agar wajah pintu rata sempurna.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border-subtle bg-surface-muted/45 px-3.5 py-2.5">
                    <p className="font-bold text-heading">Kanan · Meja Pasang Gasket &amp; Engsel</p>
                    <p className="mt-0.5 leading-relaxed text-body">
                      Pintu diletakkan di atas alas kain pelindung (anti-gores), karet gasket magnet ditekan rata pakai roller, dan bracket engsel dipasang pada door cap.
                    </p>
                  </div>
                </div>
              </div>
            );
          }

          return (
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
          );
        }}
      />
    </VisualFrame>
  );
}

/**
 * m01-l06 — Realistic 3D Final Assembly Workstation on Roller Conveyor
 */
const FINAL_ASSEMBLY_HOTSPOTS: HotspotPin[] = [
  { id: 'fa-door-acc', shortCode: '6', label: 'Troli Pintu & Gasket', xPct: 18, yPct: 44, tone: 'green', labelAlign: 'top' },
  { id: 'fa-cabinet', shortCode: '1', label: 'Kabinet di Konveyor', xPct: 49, yPct: 62, tone: 'slate', labelAlign: 'left' },
  { id: 'fa-evap-fan', shortCode: '3', label: 'Evaporator & Fan', xPct: 51, yPct: 28, tone: 'blue', labelAlign: 'left' },
  { id: 'fa-wiring', shortCode: '5', label: 'Controller & Wiring', xPct: 67, yPct: 22, tone: 'blue', labelAlign: 'right' },
  { id: 'fa-condenser', shortCode: '4', label: 'Kondensor & Pipa', xPct: 64, yPct: 47, tone: 'amber', labelAlign: 'right' },
  { id: 'fa-cooling', shortCode: '2', label: 'Kompresor (Bawah)', xPct: 63, yPct: 74, tone: 'amber', labelAlign: 'right' },
  { id: 'fa-vacuum-charge', shortCode: '7', label: 'Stasiun Vakum & Charging', xPct: 86, yPct: 49, tone: 'green', labelAlign: 'top' },
];

export function FinalAssemblyInteractiveVisual() {
  const [viewMode, setViewMode] = useState<'realistic' | 'schematic'>('realistic');

  return (
    <VisualFrame
      title="Stasiun Kerja Final Assembly Kulkas (Konveyor & Posisi Komponen)"
      subtitle="Klik pin 1–7 langsung pada gambar 3D stasiun kerja untuk melihat letak nyata kabinet, kompresor, evaporator, kondensor, wiring, troli pintu, dan stasiun vakum/charging."
      visualType="3D Studio · Interactive Hotspot"
      conceptualBadge="Visual 3D Realistis"
      relationshipNote="Di stasiun inilah jalur plastik (inner liner), jalur logam (kabinet & pintu), sistem pendingin, dan kelistrikan bertemu di atas roller conveyor."
    >
      <InteractiveComponentDiagram
        components={FINAL_ASSEMBLY_SPECS}
        renderGraphic={(selectedId, onSelect) => {
          const hl = (id: string) =>
            selectedId === id
              ? { stroke: '#0f766e', strokeWidth: 3 }
              : { stroke: '#475569', strokeWidth: 1.4 };

          return (
            <div className="space-y-3">
              {/* View mode toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-lg border border-border-subtle bg-surface-muted/70 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('realistic')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      viewMode === 'realistic'
                        ? 'bg-brand-solid text-white'
                        : 'text-body hover:text-heading'
                    }`}
                  >
                    Tampilan 3D Realistis
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('schematic')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      viewMode === 'schematic'
                        ? 'bg-brand-solid text-white'
                        : 'text-body hover:text-heading'
                    }`}
                  >
                    Skema Alur 6 Langkah
                  </button>
                </div>
                <span className="text-[11px] text-muted">
                  Tips: gunakan zoom (+/−) atau klik pin bernomor 1–7
                </span>
              </div>

              {viewMode === 'realistic' ? (
                <RealisticHotspotViewer
                  src={INDUSTRIAL_ASSETS.finalAssemblyStation3d}
                  alt="Ilustrasi 3D realistis stasiun kerja Final Assembly kulkas di atas roller conveyor"
                  title="Stasiun Kerja Final Assembly 3D"
                  assetBadge="3D Workstation · Roller Conveyor"
                  aspectRatio="16 / 9"
                  objectFit="cover"
                  hotspots={FINAL_ASSEMBLY_HOTSPOTS}
                  selectedId={selectedId}
                  onSelect={onSelect}
                  showLabelsDefault
                  enable3dTilt
                  fallbackDescription="Ilustrasi 3D stasiun kerja Final Assembly kulkas di atas roller conveyor."
                />
              ) : (
                <InteractiveVisualViewport
                  title="Skema Final Assembly Workstation"
                  hasLabelToggle={false}
                  enable3dTilt
                  surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
                >
                  {() => (
                    <svg viewBox="0 0 760 310" className="h-auto w-full p-1" role="img" aria-label="Skema stasiun kerja Final Assembly kulkas">
                      <IndustrialSvgDefs prefix="fa" />
                      {/* Overhead Aluminum Tool Balancer Rail */}
                      <rect x="60" y="18" width="640" height="12" rx="3" fill="url(#fa-steel)" stroke="#475569" strokeWidth="1.2" />
                      <line x1="252" y1="30" x2="252" y2="96" stroke="#334155" strokeWidth="2.5" strokeDasharray="3 2" />
                      <rect x="242" y="96" width="20" height="24" rx="3" fill="#0f766e" />
                      <text x="252" y="132" textAnchor="middle" className="fill-slate-600 font-mono text-[7.5px] dark:fill-slate-300">Torque Driver</text>

                      {/* Powered Roller Conveyor */}
                      <rect x="76" y="256" width="608" height="24" rx="4" fill="url(#fa-cast-dark)" stroke="#0f172a" strokeWidth="1.5" />
                      {Array.from({ length: 18 }).map((_, i) => (
                        <rect key={i} x={90 + i * 32} y={258} width="18" height="14" rx="7" fill="url(#fa-chrome)" stroke="#334155" strokeWidth="0.8" />
                      ))}
                      <rect x="110" y="280" width="16" height="24" fill="#334155" />
                      <rect x="634" y="280" width="16" height="24" fill="#334155" />

                      {/* Assembly Pallet */}
                      <rect x="278" y="244" width="204" height="14" rx="2" fill="#b45309" stroke="#78350f" strokeWidth="1.2" />

                      {/* Zone 1: Insulated Refrigerator Cabinet */}
                      <g onClick={() => onSelect('fa-cabinet')} className="cursor-pointer" filter="url(#fa-shadow)">
                        <rect x="300" y="42" width="154" height="202" rx="8" fill="url(#fa-steel)" {...hl('fa-cabinet')} />
                        <rect x="310" y="52" width="134" height="146" rx="4" fill="url(#fa-pu-foam)" stroke="#ca8a04" strokeWidth="1" />
                        <rect x="318" y="60" width="118" height="130" rx="3" fill="url(#fa-plastic-white)" stroke="#0284c7" strokeWidth="1.4" />
                      </g>

                      {/* Zone 3: Evaporator & Fan */}
                      <g onClick={() => onSelect('fa-evap-fan')} className="cursor-pointer">
                        <rect x="330" y="68" width="94" height="42" rx="3" fill="#dbeafe" {...hl('fa-evap-fan')} />
                        {[76, 86, 96, 104].map((y) => (
                          <line key={y} x1="336" y1={y} x2="394" y2={y} stroke="#0284c7" strokeWidth="2.4" />
                        ))}
                        <circle cx="410" cy="89" r="11" fill="#1e293b" stroke="#22c55e" strokeWidth="1.8" />
                        <text x="377" y="124" textAnchor="middle" className="fill-teal-800 font-mono text-[7.5px] font-bold">3. Evap &amp; Fan</text>
                      </g>

                      {/* Zone 2: Compressor Bay */}
                      <g onClick={() => onSelect('fa-cooling')} className="cursor-pointer">
                        <rect x="312" y="200" width="130" height="42" rx="3" fill="#1e293b" {...hl('fa-cooling')} />
                        <rect x="338" y="206" width="52" height="32" rx="12" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.4" />
                        <text x="364" y="225" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="monospace" fontWeight="700">COMP</text>
                        <circle cx="414" cy="222" r="10" fill="#334155" stroke="#22c55e" strokeWidth="1.4" />
                      </g>

                      {/* Zone 4: Condenser & Copper Piping */}
                      <g onClick={() => onSelect('fa-condenser')} className="cursor-pointer">
                        <rect x="454" y="54" width="38" height="148" rx="4" fill="#fef3c7" opacity="0.7" {...hl('fa-condenser')} />
                        <path d="M462 64 h22 v16 h-22 v16 h22 v16 h-22 v16 h22 v16 h-22 v16 h22 v16 h-22 v24 h-26" fill="none" stroke="url(#fa-copper)" strokeWidth="3.2" />
                      </g>

                      {/* Zone 5: Electrical Wiring Harness & Controller */}
                      <g onClick={() => onSelect('fa-wiring')} className="cursor-pointer">
                        <rect x="430" y="128" width="18" height="72" rx="3" fill="#ccfbf1" {...hl('fa-wiring')} />
                        <path d="M439 128 V198" stroke="#0f766e" strokeWidth="2.5" className="anim-flow" />
                        <rect x="394" y="42" width="46" height="14" rx="2" fill="#0f172a" stroke="#2dd4bf" strokeWidth="1.2" />
                      </g>

                      {/* Zone 6: Door Rack */}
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
                          <circle cx={p.x} cy={p.y} r="10" className={selectedId === p.id ? 'fill-teal-700 stroke-white' : 'fill-slate-800 stroke-white'} strokeWidth="2" />
                          <text x={p.x} y={p.y + 3.5} textAnchor="middle" fill="#ffffff" fontSize="9.5" fontFamily="monospace" fontWeight="700">{p.n}</text>
                        </g>
                      ))}

                      {/* Right side sequence guide */}
                      <rect x="524" y="64" width="194" height="156" rx="8" className="fill-white/90 stroke-slate-300 dark:fill-slate-800/90 dark:stroke-slate-600" strokeWidth="1.2" />
                      <text x="538" y="84" className="fill-teal-700 font-mono text-[8.5px] font-bold dark:fill-teal-300">ALUR RAKIT KONSEPTUAL:</text>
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
              )}

              {/* Quick real cutaway reference thumbnail */}
              <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-muted/40 p-3 text-xs sm:flex-row sm:items-center">
                <img
                  src={INDUSTRIAL_ASSETS.fridgeCutaway}
                  alt="Penampang nyata posisi komponen kulkas"
                  loading="lazy"
                  decoding="async"
                  className="h-20 w-16 shrink-0 self-start rounded-lg border border-border-subtle bg-[#f4f6f9] object-contain sm:h-16 sm:w-12 sm:self-center"
                />
                <p className="min-w-0 flex-1 leading-relaxed text-body">
                  <strong className="text-heading">Cara membacanya:</strong> Kabinet berjalan di atas konveyor (1), kompresor dipasang di kolong bawah (2), evaporator &amp; kipas di freezer atas (3), pipa &amp; kondensor disambung di belakang (4), kabel dihubungkan ke kontrol atas (5), pintu diambil dari troli kiri (6), lalu pipa divakum &amp; diisi refrigeran dari troli kanan (7).
                </p>
                <a
                  href={MANUFACTURER_REFS.panasonicFridge.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono text-[11px] font-semibold text-brand hover:underline"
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

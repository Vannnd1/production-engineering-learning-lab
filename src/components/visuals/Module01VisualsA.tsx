import { useState } from 'react';
import {
  Rotate3D,
  SlidersHorizontal,
} from 'lucide-react';
import { FRIDGE_COMPONENT_SPECS } from '../../data/visuals/module01Specs';
import { INDUSTRIAL_ASSETS } from '../../data/visuals/industrialAssets';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import {
  ComponentInfoPanel,
  InteractiveVisualViewport,
  MachineAnimation,
  ProcessFlowDiagram,
  RealisticHotspotViewer,
  VisualFrame,
  type HotspotPin,
} from './index';

type FridgeViewId = 'front' | 'rear' | 'cutaway' | 'exploded' | 'schematic';

const FRIDGE_VIEW_OPTIONS: { id: FridgeViewId; label: string; angleLabel: string }[] = [
  { id: 'front', label: 'Tampak Depan', angleLabel: '0° Depan' },
  { id: 'cutaway', label: 'Side Cutaway', angleLabel: '90° Potongan' },
  { id: 'rear', label: 'Tampak Belakang', angleLabel: '180° Belakang' },
  { id: 'exploded', label: 'Exploded 3D', angleLabel: 'Isometrik Terurai' },
  { id: 'schematic', label: 'Skematik Aliran', angleLabel: 'Diagram Teknis' },
];

const FRIDGE_HOTSPOTS: Record<Exclude<FridgeViewId, 'schematic'>, HotspotPin[]> = {
  front: [
    { id: 'evaporator', label: 'Evaporator (dalam)', shortCode: 'E', xPct: 58, yPct: 24, tone: 'blue', labelAlign: 'right' },
    { id: 'gasket', label: 'Door Gasket (balik pintu)', shortCode: 'G', xPct: 30, yPct: 40, tone: 'slate', labelAlign: 'left' },
    { id: 'thermostat', label: 'Thermostat / Sensor', shortCode: 'T', xPct: 59, yPct: 47, tone: 'blue', labelAlign: 'right' },
    { id: 'inner-liner', label: 'Inner Liner (interior)', shortCode: 'L', xPct: 44, yPct: 56, tone: 'blue', labelAlign: 'left' },
    { id: 'insulation-foam', label: 'PU Foam (dalam dinding)', shortCode: 'P', xPct: 68, yPct: 68, tone: 'amber', labelAlign: 'right' },
    { id: 'compressor', label: 'Compressor (ruang bawah)', shortCode: 'C', xPct: 52, yPct: 87, tone: 'slate', labelAlign: 'right' },
  ],
  rear: [
    { id: 'insulation-foam', label: 'PU Foam (balik pelat)', shortCode: 'P', xPct: 72, yPct: 22, tone: 'amber', labelAlign: 'right' },
    { id: 'condenser', label: 'Condenser Coil', shortCode: 'K', xPct: 50, yPct: 42, tone: 'amber', labelAlign: 'right' },
    { id: 'piping', label: 'Refrigerant Piping', shortCode: 'R', xPct: 44, yPct: 75, tone: 'blue', labelAlign: 'top' },
    { id: 'capillary', label: 'Capillary Tube', shortCode: 'X', xPct: 32, yPct: 79, tone: 'amber', labelAlign: 'left' },
    { id: 'compressor', label: 'Compressor', shortCode: 'C', xPct: 44, yPct: 85, tone: 'slate', labelAlign: 'bottom' },
    { id: 'fan', label: 'Condenser Fan', shortCode: 'F', xPct: 61, yPct: 85, tone: 'green', labelAlign: 'right' },
  ],
  cutaway: [
    { id: 'insulation-foam', label: 'PU Foam Insulation', shortCode: 'P', xPct: 46, yPct: 12, tone: 'amber', labelAlign: 'top' },
    { id: 'fan', label: 'Evaporator Fan', shortCode: 'F', xPct: 62, yPct: 19, tone: 'green', labelAlign: 'left' },
    { id: 'evaporator', label: 'Evaporator Coil', shortCode: 'E', xPct: 65, yPct: 30, tone: 'blue', labelAlign: 'left' },
    { id: 'thermostat', label: 'Thermostat', shortCode: 'T', xPct: 65, yPct: 45, tone: 'blue', labelAlign: 'left' },
    { id: 'condenser', label: 'Condenser', shortCode: 'K', xPct: 78, yPct: 50, tone: 'amber', labelAlign: 'left' },
    { id: 'gasket', label: 'Door Gasket', shortCode: 'G', xPct: 29, yPct: 50, tone: 'slate', labelAlign: 'left' },
    { id: 'inner-liner', label: 'Inner Liner', shortCode: 'L', xPct: 46, yPct: 58, tone: 'blue', labelAlign: 'bottom' },
    { id: 'piping', label: 'Piping', shortCode: 'R', xPct: 77, yPct: 74, tone: 'blue', labelAlign: 'left' },
    { id: 'compressor', label: 'Compressor', shortCode: 'C', xPct: 66, yPct: 82, tone: 'slate', labelAlign: 'left' },
    { id: 'capillary', label: 'Capillary', shortCode: 'X', xPct: 73, yPct: 87, tone: 'amber', labelAlign: 'bottom' },
  ],
  exploded: [
    { id: 'gasket', label: 'Door Gasket', shortCode: 'G', xPct: 21, yPct: 42, tone: 'slate', labelAlign: 'top' },
    { id: 'inner-liner', label: 'Inner Liner', shortCode: 'L', xPct: 32, yPct: 49, tone: 'blue', labelAlign: 'bottom' },
    { id: 'insulation-foam', label: 'PU Foam', shortCode: 'P', xPct: 46, yPct: 45, tone: 'amber', labelAlign: 'top' },
    { id: 'thermostat', label: 'Sensor', shortCode: 'T', xPct: 70, yPct: 14, tone: 'blue', labelAlign: 'left' },
    { id: 'fan', label: 'Evap Fan', shortCode: 'F', xPct: 77, yPct: 18, tone: 'green', labelAlign: 'top' },
    { id: 'evaporator', label: 'Evaporator', shortCode: 'E', xPct: 75, yPct: 31, tone: 'blue', labelAlign: 'left' },
    { id: 'condenser', label: 'Condenser', shortCode: 'K', xPct: 88, yPct: 34, tone: 'amber', labelAlign: 'top' },
    { id: 'capillary', label: 'Capillary', shortCode: 'X', xPct: 78, yPct: 59, tone: 'amber', labelAlign: 'left' },
    { id: 'compressor', label: 'Compressor', shortCode: 'C', xPct: 84, yPct: 64, tone: 'slate', labelAlign: 'bottom' },
    { id: 'piping', label: 'Piping', shortCode: 'R', xPct: 90, yPct: 52, tone: 'blue', labelAlign: 'left' },
  ],
};

/**
 * m01-l02 — Realistic Refrigerator Components Explorer (5 Views + 10 Interactive Hotspots + Zoom/Pan/Cutaway)
 */
export function RefrigeratorExplorerVisual() {
  const [viewId, setViewId] = useState<FridgeViewId>('cutaway');
  const [selectedId, setSelectedId] = useState<string>('compressor');

  const selected =
    FRIDGE_COMPONENT_SPECS.find((c) => c.id === selectedId) ?? FRIDGE_COMPONENT_SPECS[0];

  const turntableOrder: FridgeViewId[] = ['front', 'cutaway', 'rear', 'exploded'];
  const currentTurntableIdx = Math.max(0, turntableOrder.indexOf(viewId));

  const assetSrc =
    viewId === 'front'
      ? INDUSTRIAL_ASSETS.fridgeFront
      : viewId === 'rear'
        ? INDUSTRIAL_ASSETS.fridgeRear
        : viewId === 'cutaway'
          ? INDUSTRIAL_ASSETS.fridgeCutaway
          : INDUSTRIAL_ASSETS.fridgeExploded;

  const assetAspect =
    viewId === 'exploded'
      ? '16 / 9'
      : viewId === 'rear'
        ? '2 / 3'
        : '3 / 4';

  const assetBadge =
    viewId === 'front'
      ? '3D Studio · Tampak Depan'
      : viewId === 'rear'
        ? '3D Studio · Tampak Belakang'
        : viewId === 'cutaway'
          ? 'Technical Cutaway · Penampang Samping'
          : 'Exploded 3D View · Susunan Komponen';

  return (
    <VisualFrame
      title="Anatomi Komponen Kulkas — 3D Studio, Cutaway & Exploded View Interaktif"
      subtitle="Gunakan tab sudut pandang, slider putar 3D, zoom/pan, dan klik pin komponen untuk mengenali bentuk fisik serta letak 10 komponen utama kulkas."
      visualType="3D Studio · Cutaway · Exploded · Interactive"
      conceptualBadge="Visual 3D Edukatif"
      relationshipNote="Siklus refrigerasi (Compressor → Condenser → Capillary → Evaporator → Compressor) bekerja di dalam struktur kedap panas yang dibentuk Outer Cabinet, PU Foam, Inner Liner, dan Door Gasket."
    >
      <div className="space-y-3.5">
        {/* Component Quick-Select Pills */}
        <div className="flex flex-wrap gap-1.5">
          {FRIDGE_COMPONENT_SPECS.map((comp) => {
            const active = comp.id === selected.id;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedId(comp.id)}
                aria-pressed={active}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-brand-solid bg-brand-solid text-white'
                    : 'border-border-subtle bg-surface text-body hover:bg-surface-hover hover:text-heading'
                }`}
              >
                {comp.shortLabel ?? comp.name}
              </button>
            );
          })}
        </div>

        {/* View Switcher + Conceptual 3D Turntable Slider */}
        <div className="flex flex-col gap-2.5 rounded-lg border border-border-subtle bg-surface-muted/40 p-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Pilih sudut pandang kulkas">
            {FRIDGE_VIEW_OPTIONS.map((v) => {
              const active = v.id === viewId;
              return (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewId(v.id)}
                  className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium transition-colors ${
                    active
                      ? 'border-brand-solid bg-brand-solid text-white'
                      : 'border-border-subtle bg-surface text-body hover:bg-surface-hover hover:text-heading'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-2 text-[10.5px] font-medium text-muted">
            <Rotate3D className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
            <span className="whitespace-nowrap font-mono">Putar Sudut:</span>
            <input
              type="range"
              min={0}
              max={turntableOrder.length - 1}
              step={1}
              value={viewId === 'schematic' ? 1 : currentTurntableIdx}
              onChange={(e) => setViewId(turntableOrder[Number(e.target.value)])}
              aria-label="Putar sudut pandang kulkas"
              className="w-24 accent-blue-600"
            />
          </label>
        </div>

        {/* Main Realistic Interactive Viewport */}
        {viewId !== 'schematic' ? (
          <div className="mx-auto w-full" style={{ maxWidth: viewId === 'exploded' ? '100%' : '540px' }}>
            <RealisticHotspotViewer
              src={assetSrc}
              alt={`Visual kulkas realistis tampilan ${viewId}`}
              title={`Anatomi Kulkas — ${FRIDGE_VIEW_OPTIONS.find((v) => v.id === viewId)?.label}`}
              assetBadge={assetBadge}
              aspectRatio={assetAspect}
              hotspots={FRIDGE_HOTSPOTS[viewId]}
              selectedId={selectedId}
              onSelect={setSelectedId}
              enable3dTilt
              svgOverlay={
                viewId === 'cutaway' ? (
                  <svg viewBox="0 0 300 400" className="h-full w-full" aria-hidden="true">
                    {/* Subtle animated refrigerant circulation arrows along rear condenser & compressor */}
                    <path
                      d="M234 298 V105"
                      fill="none"
                      stroke="rgba(245, 158, 11, 0.72)"
                      strokeWidth="2.4"
                      className="anim-flow-fast"
                    />
                    <path
                      d="M234 316 Q216 330 202 325"
                      fill="none"
                      stroke="rgba(37, 99, 235, 0.75)"
                      strokeWidth="2.2"
                      className="anim-flow-fast"
                    />
                    {/* Gentle cold air arrows inside freezer */}
                    <path
                      d="M180 86 Q155 82 140 94"
                      fill="none"
                      stroke="rgba(6, 182, 212, 0.72)"
                      strokeWidth="2"
                      className="anim-flow"
                    />
                  </svg>
                ) : undefined
              }
            />
          </div>
        ) : (
          <InteractiveVisualViewport
            title="Diagram Skematik Sirkuit Refrigerasi Kulkas"
            hasLabelToggle={false}
            surfaceClassName="bg-slate-50 dark:bg-slate-900"
          >
            {() => (
              <div className="p-3">
                <svg
                  viewBox="0 0 760 280"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Diagram skematik sirkuit aliran refrigeran kulkas"
                >
                  <rect x="0" y="0" width="760" height="280" rx="8" className="fill-transparent" />
                  <text x="20" y="24" className="fill-slate-500 font-mono text-[9.5px] font-semibold uppercase dark:fill-slate-400">
                    ALIRAN TERTUTUP REFRIGERAN &amp; LAPISAN STRUKTUR KABINET
                  </text>

                  {/* High pressure warm side */}
                  <path d="M185 170 V78 H545 V120" fill="none" className="stroke-amber-500 anim-flow-fast" strokeWidth="3.5" />
                  {/* Low pressure cold side */}
                  <path d="M545 186 V238 H185 V208" fill="none" className="stroke-cyan-500 anim-flow-fast" strokeWidth="3.5" />

                  {[
                    { id: 'compressor', x: 100, y: 158, w: 170, h: 52, t: 'Compressor', s: 'Tekan gas panas ↑ P, ↑ T', cls: 'fill-slate-800 text-white' },
                    { id: 'condenser', x: 295, y: 52, w: 170, h: 52, t: 'Condenser', s: 'Buang panas → mengembun', cls: 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60' },
                    { id: 'capillary', x: 470, y: 120, w: 156, h: 66, t: 'Capillary Tube', s: 'Turunkan tekanan drastis', cls: 'fill-white stroke-slate-500 dark:fill-slate-800' },
                    { id: 'evaporator', x: 295, y: 212, w: 170, h: 52, t: 'Evaporator + Fan', s: 'Serap panas ruang dalam', cls: 'fill-cyan-100 stroke-cyan-600 dark:fill-cyan-950/60' },
                  ].map((n) => {
                    const active = selectedId === n.id;
                    return (
                      <g key={n.id} onClick={() => setSelectedId(n.id)} className="cursor-pointer">
                        <rect
                          x={n.x}
                          y={n.y}
                          width={n.w}
                          height={n.h}
                          rx="8"
                          className={`${n.cls} ${active ? 'stroke-blue-600 stroke-[3]' : 'stroke-[1.6]'}`}
                        />
                        <text
                          x={n.x + n.w / 2}
                          y={n.y + 22}
                          textAnchor="middle"
                          className={`text-[11px] font-bold ${n.id === 'compressor' ? 'fill-white' : 'fill-slate-900 dark:fill-slate-100'}`}
                        >
                          {n.t}
                        </text>
                        <text
                          x={n.x + n.w / 2}
                          y={n.y + 39}
                          textAnchor="middle"
                          className={`font-mono text-[8.5px] ${n.id === 'compressor' ? 'fill-slate-300' : 'fill-slate-600 dark:fill-slate-300'}`}
                        >
                          {n.s}
                        </text>
                      </g>
                    );
                  })}

                  {/* Quick insulation structure strip */}
                  <g onClick={() => setSelectedId('insulation-foam')} className="cursor-pointer">
                    <rect x="646" y="64" width="96" height="156" rx="8" className="fill-amber-200/75 stroke-amber-500 dark:fill-amber-900/50" strokeWidth="1.5" />
                    <text x="694" y="132" textAnchor="middle" className="fill-amber-950 font-mono text-[8.5px] font-bold dark:fill-amber-100">DINDING</text>
                    <text x="694" y="146" textAnchor="middle" className="fill-amber-950 font-mono text-[8.5px] font-bold dark:fill-amber-100">INSULASI</text>
                    <text x="694" y="160" textAnchor="middle" className="fill-amber-900 text-[8px] dark:fill-amber-200">Steel·PU·Liner</text>
                  </g>
                </svg>
              </div>
            )}
          </InteractiveVisualViewport>
        )}

        <p className="flex items-center gap-1.5 text-[11px] text-muted">
          <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          <span>Tip: Gunakan tombol <strong>+ / −</strong> atau pinch untuk memperbesar detail pipa/kompresor, <strong>Label ON/OFF</strong> untuk mengamati bentuk fisik murni, dan klik <strong>Layar Penuh</strong> untuk inspeksi besar.</span>
        </p>

        {/* 7-Point Detail + Close-up Reference Cutaway + Official Manufacturer Link */}
        <ComponentInfoPanel component={selected} />
      </div>
    </VisualFrame>
  );
}

/**
 * m01-l03 — Inner Liner & Inner Door Manufacturing Flow
 */
export function InnerLinerThermoformingVisual() {
  return (
    <VisualFrame
      title="Alur Manufaktur Inner Liner & Inner Door (Lembaran → Komponen Siap Rakit)"
      subtitle="Visualisasi transformasi lembaran termoplastik (umumnya HIPS/ABS) menjadi komponen ruang dalam dan pintu kulkas."
      visualType="Process Flow · Material Transformation"
      relationshipNote="Inner Liner dan Inner Door dibuat dari alur plastik yang sama lalu berpisah: Inner Liner menuju Perakitan Liner & Kabinet, sedangkan Inner Door menuju Perakitan Pintu (alur historis PMI)."
    >
      <ProcessFlowDiagram
        steps={[
          {
            id: 'sheet',
            code: '01',
            title: 'Sheet Prep',
            shortDesc: 'Lembaran HIPS/ABS datar',
            detail: 'Pemeriksaan permukaan lembaran dari goresan, retak, dan kesesuaian ketebalan/dimensi sebelum naik mesin.',
            ioNote: 'Input: Roll/Sheet plastik → Output: Blank siap jepit',
            tone: 'gray',
          },
          {
            id: 'heat',
            code: '02',
            title: 'Heating',
            shortDesc: 'Pemanasan merata',
            detail: 'Heater melunakkan lembaran plastik hingga elastis agar mudah ditarik mengikuti detail sudut cetakan.',
            ioNote: 'Fokus QC: suhu merata agar tidak gosong atau tipis sepihak',
            tone: 'amber',
          },
          {
            id: 'form',
            code: '03',
            title: 'Forming',
            shortDesc: 'Vacuum forming mold',
            detail: 'Tekanan vakum membentuk plastik melunak menjadi rongga freezer/chiller atau cetakan rak pintu.',
            ioNote: 'Output: Cangkang liner belum dipotong tepi',
            tone: 'blue',
          },
          {
            id: 'trim',
            code: '04',
            title: 'Trimming',
            shortDesc: 'Potong tepi & lubang',
            detail: 'Kelebihan plastik di sekeliling flensa dipotong rapi; lubang jalur pipa atau kabel dibuat sesuai gambar kerja.',
            ioNote: 'Scrap pinggiran dipisahkan sesuai kategori daur ulang',
            tone: 'blue',
          },
          {
            id: 'qc',
            code: '05',
            title: 'QC & Split',
            shortDesc: 'Cek visual & dimensi',
            detail: 'Pemeriksaan retak sudut, penipisan berlebih, warna, dan kerataan sebelum dibagi ke Tahap 2 (Liner) atau Tahap 4 (Door).',
            ioNote: 'Lulus → Inner Liner Assy / Door Assy',
            tone: 'green',
          },
        ]}
      />
    </VisualFrame>
  );
}

/**
 * m01-l04 — Realistic 3D Industrial Vacuum Forming Machine + 6-Step Cutaway Animation
 */
const VF6_STEPS = [
  { label: '1. Sheet Masuk', description: 'Lembaran plastik datar dimasukkan ke clamping frame dan dijepit rapat agar kedap udara.' },
  { label: '2. Heating', description: 'Heating element memanaskan sheet secara merata hingga melunak dan mulai sedikit melengkung (sagging).' },
  { label: '3. Mold Membentuk', description: 'Mold (cetakan) bergerak naik mendekati lembaran lunak untuk memulai pembentukan kontur awal (pre-stretch).' },
  { label: '4. Vacuum Draw', description: 'Sistem vakum menghisap udara dari lubang-lubang kecil mold sehingga lembaran menempel rapat mengikuti bentuk cetakan.' },
  { label: '5. Cooling', description: 'Pendinginan mempertahankan bentuk geometris inner liner hingga plastik kembali kaku dan stabil secara dimensi.' },
  { label: '6. Demold Liner', description: 'Clamping frame dibuka, inner liner hasil bentuk dilepas dari mold, lalu masuk proses trimming pinggiran.' },
];

const VF_HOTSPOTS: HotspotPin[] = [
  { id: 'heater', label: 'Heating System', shortCode: '1', xPct: 48, yPct: 24, tone: 'amber', labelAlign: 'top' },
  { id: 'clamp', label: 'Clamping Frame', shortCode: '2', xPct: 33, yPct: 40, tone: 'slate', labelAlign: 'left' },
  { id: 'sheet', label: 'Plastic Sheet', shortCode: '3', xPct: 50, yPct: 41, tone: 'blue', labelAlign: 'right' },
  { id: 'mold', label: 'Aluminum Mold', shortCode: '4', xPct: 48, yPct: 56, tone: 'slate', labelAlign: 'right' },
  { id: 'vacuum', label: 'Vacuum Pump & Line', shortCode: '5', xPct: 46, yPct: 79, tone: 'blue', labelAlign: 'bottom' },
  { id: 'frame', label: 'Machine Frame', shortCode: '6', xPct: 26, yPct: 68, tone: 'slate', labelAlign: 'left' },
  { id: 'panel', label: 'Control Panel / HMI', shortCode: '7', xPct: 81, yPct: 54, tone: 'green', labelAlign: 'right' },
];

const VF_PART_INFO: Record<string, { title: string; desc: string }> = {
  heater: { title: 'Heating System (Ceramic / Quartz Infrared)', desc: 'Bank pemanas di bagian atas yang dapat maju-mundur untuk melunakkan lembaran plastik secara merata tanpa membakar permukaan.' },
  clamp: { title: 'Clamping Frame', desc: 'Rangka penjepit pneumatik aluminium yang mengunci keempat sisi lembaran plastik agar kedap udara saat vakum bekerja.' },
  sheet: { title: 'Plastic Sheet (HIPS / ABS)', desc: 'Lembaran termoplastik yang melunak saat dipanaskan lalu ditarik mengikuti geometri cetakan inner liner.' },
  mold: { title: 'Mold (Cetakan Aluminium / Resin)', desc: 'Cetakan presisi dengan lubang ventilasi mikro (vacuum holes) tempat udara diisap agar kontur sudut tercetak tajam.' },
  vacuum: { title: 'Vacuum Pump & Manifold', desc: 'Pompa vakum, tangki penyimpan vakum, dan pipa fleksibel di bawah dek untuk menghasilkan perbedaan tekanan isap cepat.' },
  frame: { title: 'Machine Frame (Rangka Baja Las)', desc: 'Struktur penopang kaku yang menahan berat platen lift, heater bank, dan tekanan gaya vakum saat produksi berulang.' },
  panel: { title: 'Control Panel & HMI', desc: 'Konsol operator untuk memantau zona suhu pemanas, timer siklus vakum/pendinginan, dan tombol Emergency Stop.' },
};

export function VacuumFormingAnimatedVisual() {
  const [selectedPart, setSelectedPart] = useState('heater');
  const [viewMode, setViewMode] = useState<'3d' | 'animation'>('3d');

  return (
    <VisualFrame
      title="Mesin Vacuum Forming Industri — Visual 3D-Shaded & Animasi 6 Tahap"
      subtitle="Eksplorasi 7 bagian fisik mesin thermoforming industri (frame, heater, sheet, clamping frame, mold, vacuum line, control panel) lalu jalankan animasi prosesnya."
      visualType="3D-Shaded Machine · Animated Cutaway"
      conceptualBadge="Ilustrasi Teknis 3D-Shaded"
      relationshipNote="Koordinasi antara panas heater, gerakan lift mold, dan kecepatan isap vakum menentukan apakah sudut inner liner tetap tebal merata atau menipis/retak."
      controls={
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            aria-pressed={viewMode === '3d'}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${
              viewMode === '3d' ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'
            }`}
          >
            Anatomi Mesin
          </button>
          <button
            type="button"
            onClick={() => setViewMode('animation')}
            aria-pressed={viewMode === 'animation'}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-medium ${
              viewMode === 'animation' ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'
            }`}
          >
            Animasi 6 Tahap
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {viewMode === '3d' && (
          <div className="space-y-3">
            <InteractiveVisualViewport
              title="Anatomi Mesin Vacuum Forming Industri"
              enable3dTilt
              surfaceClassName="bg-[#f4f6f9] dark:bg-slate-900"
            >
              {({ showLabels }) => (
                <svg viewBox="0 0 760 320" className="h-auto w-full p-1 sm:p-2" role="img" aria-label="Ilustrasi 3D-shaded mesin vacuum forming industri dengan 7 bagian berlabel">
                  <IndustrialSvgDefs prefix="vf3d" />
                  <ellipse cx="340" cy="292" rx="260" ry="14" className="fill-slate-900/14 dark:fill-black/40" />

                  {/* Welded steel machine cabinet frame */}
                  <g filter="url(#vf3d-shadow)">
                    <rect x="116" y="196" width="420" height="90" rx="4" fill="url(#vf3d-machine-blue)" stroke="#10253a" strokeWidth="2" />
                    {/* Vent louvers */}
                    {[144, 158, 172, 186].map((y) => (
                      <line key={y} x1="138" y1={y + 62} x2="214" y2={y + 62} stroke="#0f172a" strokeWidth="2" opacity="0.5" />
                    ))}
                    {/* Structural vertical columns */}
                    <rect x="122" y="28" width="22" height="168" fill="url(#vf3d-steel)" stroke="#334155" strokeWidth="1.5" />
                    <rect x="508" y="28" width="22" height="168" fill="url(#vf3d-steel)" stroke="#334155" strokeWidth="1.5" />
                    <rect x="114" y="20" width="424" height="16" rx="2" fill="url(#vf3d-cast-dark)" stroke="#0f172a" strokeWidth="1.4" />
                  </g>

                  {/* Overhead ceramic infrared heating bank */}
                  <g onClick={() => setSelectedPart('heater')} className="cursor-pointer">
                    <rect x="158" y="42" width="336" height="32" rx="4" fill="url(#vf3d-cast-dark)" stroke={selectedPart === 'heater' ? '#2563eb' : '#0f172a'} strokeWidth={selectedPart === 'heater' ? 3 : 1.5} />
                    {[176, 224, 272, 320, 368, 416].map((x) => (
                      <rect key={x} x={x} y="62" width="38" height="10" rx="2" fill="#fb923c" stroke="#c2410c" strokeWidth="0.9" className="anim-pulse-soft" />
                    ))}
                  </g>

                  {/* Brushed aluminum clamping frame + sagging plastic sheet */}
                  <g onClick={() => setSelectedPart('clamp')} className="cursor-pointer">
                    <rect x="148" y="108" width="356" height="14" rx="2" fill="url(#vf3d-steel)" stroke={selectedPart === 'clamp' ? '#2563eb' : '#334155'} strokeWidth={selectedPart === 'clamp' ? 2.5 : 1.4} />
                    <rect x="140" y="96" width="14" height="34" rx="2" fill="url(#vf3d-brass)" />
                    <rect x="498" y="96" width="14" height="34" rx="2" fill="url(#vf3d-brass)" />
                  </g>
                  <g onClick={() => setSelectedPart('sheet')} className="cursor-pointer">
                    <path d="M164 114 Q326 138 488 114" fill="none" stroke={selectedPart === 'sheet' ? '#2563eb' : '#e0f2fe'} strokeWidth="8" strokeLinecap="round" />
                    <path d="M164 114 Q326 138 488 114" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="6 3" />
                  </g>

                  {/* Aluminum Mold on hydraulic platen + chrome guide rods */}
                  <g onClick={() => setSelectedPart('mold')} className="cursor-pointer">
                    <rect x="198" y="160" width="12" height="36" fill="url(#vf3d-chrome)" />
                    <rect x="442" y="160" width="12" height="36" fill="url(#vf3d-chrome)" />
                    <path d="M214 148 H234 L250 182 H402 L418 148 H438 V192 H214 Z" fill="url(#vf3d-steel-v)" stroke={selectedPart === 'mold' ? '#2563eb' : '#334155'} strokeWidth={selectedPart === 'mold' ? 3 : 1.6} />
                    {[270, 300, 326, 352, 382].map((x) => (
                      <circle key={x} cx={x} cy="186" r="2.2" fill="#0f172a" />
                    ))}
                  </g>

                  {/* Rotary vacuum pump + tank + manifold visible through cutaway bay */}
                  <g onClick={() => setSelectedPart('vacuum')} className="cursor-pointer">
                    <rect x="242" y="212" width="184" height="58" rx="4" fill="#0f172a" stroke={selectedPart === 'vacuum' ? '#2563eb' : '#475569'} strokeWidth={selectedPart === 'vacuum' ? 2.5 : 1.4} />
                    <rect x="260" y="226" width="66" height="32" rx="14" fill="url(#vf3d-steel)" />
                    <rect x="348" y="224" width="62" height="36" rx="4" fill="url(#vf3d-cast-dark)" stroke="#94a3b8" strokeWidth="1" />
                    <path d="M326 226 V196" stroke="#38bdf8" strokeWidth="4.5" className="anim-flow-fast" />
                    <circle cx="404" cy="242" r="10" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
                    <line x1="404" y1="242" x2="399" y2="236" stroke="#dc2626" strokeWidth="1.8" />
                  </g>

                  {/* Freestanding HMI operator pedestal */}
                  <g onClick={() => setSelectedPart('panel')} className="cursor-pointer" filter="url(#vf3d-shadow)">
                    <rect x="614" y="186" width="18" height="100" fill="url(#vf3d-cast-dark)" />
                    <rect x="592" y="280" width="62" height="10" rx="2" fill="#1e293b" />
                    <rect x="574" y="106" width="98" height="84" rx="6" fill="url(#vf3d-steel)" stroke={selectedPart === 'panel' ? '#2563eb' : '#334155'} strokeWidth={selectedPart === 'panel' ? 3 : 1.8} />
                    <rect x="584" y="116" width="78" height="44" rx="3" fill="#0f172a" />
                    <rect x="590" y="122" width="32" height="12" rx="2" fill="#0ea5e9" opacity="0.7" />
                    <rect x="626" y="122" width="30" height="12" rx="2" fill="#22c55e" opacity="0.7" />
                    <circle cx="596" cy="174" r="5" fill="#22c55e" />
                    <circle cx="614" cy="174" r="5" fill="#f59e0b" />
                    <circle cx="648" cy="174" r="7" fill="#dc2626" stroke="#facc15" strokeWidth="2" />
                  </g>

                  {/* Interactive pins */}
                  {showLabels &&
                    VF_HOTSPOTS.map((p, i) => {
                      const active = selectedPart === p.id;
                      const posMap: Record<string, [number, number, string, 'start' | 'end']> = {
                        heater: [326, 56, '1. Heating System', 'start'],
                        clamp: [148, 114, '2. Clamping Frame', 'end'],
                        sheet: [326, 126, '3. Plastic Sheet', 'start'],
                        mold: [326, 174, '4. Aluminum Mold', 'start'],
                        vacuum: [290, 244, '5. Vacuum Pump & Gauge', 'end'],
                        frame: [122, 242, '6. Machine Frame', 'end'],
                        panel: [622, 136, '7. Control Panel / HMI', 'end'],
                      };
                      const [px, py, lbl, align] = posMap[p.id] ?? [300, 150, p.label, 'start'];
                      const pillW = lbl.length * 5.2 + 10;
                      const pillX = align === 'start' ? px + 13 : px - 13 - pillW;
                      return (
                        <g key={p.id} onClick={() => setSelectedPart(p.id)} className="cursor-pointer">
                          <circle cx={px} cy={py} r="10" className={active ? 'fill-blue-600 stroke-white' : 'fill-slate-800 stroke-white'} strokeWidth="2" />
                          <text x={px} y={py + 3.5} textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="700">{i + 1}</text>
                          <rect x={pillX} y={py - 8} width={pillW} height="16" rx="4" className="fill-white/95 stroke-slate-300 dark:fill-slate-900/95 dark:stroke-slate-600" strokeWidth="0.9" />
                          <text x={align === 'start' ? px + 18 : px - 18} y={py + 3} textAnchor={align} className="fill-slate-900 font-mono text-[8px] font-bold dark:fill-slate-100">{lbl}</text>
                        </g>
                      );
                    })}
                </svg>
              )}
            </InteractiveVisualViewport>

            <div className="flex flex-wrap gap-1.5">
              {Object.entries(VF_PART_INFO).map(([id, info], idx) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedPart(id)}
                  aria-pressed={selectedPart === id}
                  className={`rounded-md border px-2 py-1 text-[10.5px] font-medium ${selectedPart === id ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'}`}
                >
                  {idx + 1}. {info.title.split(' (')[0]}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 text-xs dark:border-blue-900/60 dark:bg-blue-950/25">
              <strong className="text-heading">{VF_PART_INFO[selectedPart]?.title}:</strong>{' '}
              <span className="text-body">{VF_PART_INFO[selectedPart]?.desc}</span>
            </div>
          </div>
        )}

        <MachineAnimation
          steps={VF6_STEPS}
          renderStage={(step) => {
            const moldY = step >= 2 && step <= 4 ? 104 : 138;
            const sheetPath =
              step === 0
                ? 'M140 84 L500 84'
                : step === 1
                  ? 'M140 84 Q320 108 500 84'
                  : step === 2
                    ? 'M140 84 L196 108 Q320 122 444 108 L500 84'
                    : step === 3 || step === 4
                      ? 'M140 84 L182 84 L204 166 L436 166 L458 84 L500 84'
                      : 'M186 58 L208 134 L432 134 L454 58';

            return (
              <svg
                viewBox="0 0 640 245"
                className="h-auto w-full min-w-[520px]"
                role="img"
                aria-label={`Mesin vacuum forming tahap ${VF6_STEPS[step].label}`}
              >
                <defs>
                  <linearGradient id="vfMetal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="50%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  <linearGradient id="vfHeat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb923c" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                </defs>
                {/* Structural machine frame */}
                <rect x="86" y="14" width="468" height="216" rx="8" fill="none" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="4" />
                <rect x="86" y="14" width="14" height="216" fill="url(#vfMetal)" />
                <rect x="540" y="14" width="14" height="216" fill="url(#vfMetal)" />

                {/* Heating Bank */}
                <rect
                  x="146"
                  y="24"
                  width="348"
                  height="22"
                  rx="4"
                  fill={step === 1 ? 'url(#vfHeat)' : '#cbd5e1'}
                  className={step === 1 ? 'stroke-amber-600 anim-pulse-soft' : 'stroke-slate-500'}
                  strokeWidth="1.5"
                />
                <text x="320" y="39" textAnchor="middle" className={`font-mono text-[9px] font-bold ${step === 1 ? 'fill-white' : 'fill-slate-800'}`}>
                  {step === 1 ? 'CERAMIC HEATER BANK (AKTIF)' : 'HEATING ELEMENT BANK'}
                </text>

                {step === 1 &&
                  [195, 255, 320, 385, 445].map((x) => (
                    <path key={x} d={`M${x} 48 q-5 7 0 14 t0 14`} fill="none" className="stroke-orange-500 anim-pulse-soft" strokeWidth="2.2" />
                  ))}

                {/* Clamping Frame */}
                <rect x="114" y="75" width="28" height="18" rx="3" fill="url(#vfMetal)" />
                <rect x="498" y="75" width="28" height="18" rx="3" fill="url(#vfMetal)" />
                <text x="108" y="87" textAnchor="end" className="fill-slate-600 font-mono text-[8px] font-semibold dark:fill-slate-300">Clamp</text>
                <text x="532" y="87" className="fill-slate-600 font-mono text-[8px] font-semibold dark:fill-slate-300">Clamp</text>

                {/* Plastic Sheet */}
                <path
                  d={sheetPath}
                  fill="none"
                  strokeLinejoin="round"
                  className={`transition-all duration-500 ${
                    step === 1
                      ? 'stroke-orange-500'
                      : step === 4
                        ? 'stroke-blue-600'
                        : step === 5
                          ? 'stroke-emerald-600'
                          : 'stroke-cyan-500'
                  }`}
                  strokeWidth="6"
                />
                <text x="320" y={step === 5 ? 124 : 73} textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-bold dark:fill-slate-100">
                  {step === 5 ? 'FORMED INNER LINER (DEMOLD ↑)' : 'THERMOPLASTIC SHEET'}
                </text>

                {/* Aluminum Mold on Platen */}
                <g className="transition-transform duration-500" style={{ transform: `translateY(${moldY - 104}px)` }}>
                  <path
                    d="M172 108 L190 108 L212 172 L428 172 L450 108 L468 108 L468 190 L172 190 Z"
                    fill="url(#vfMetal)"
                    className="stroke-slate-700"
                    strokeWidth="1.5"
                  />
                  {[240, 280, 320, 360, 400].map((x) => (
                    <line key={x} x1={x} y1={172} x2={x} y2={190} stroke="#0f172a" strokeWidth="1.6" strokeDasharray="2 2" />
                  ))}
                  <text x="320" y="184" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">
                    ALUMINUM MOLD + VACUUM PORTS
                  </text>
                </g>

                {/* Vacuum Pump & Ports */}
                <rect x="236" y="198" width="168" height="24" rx="4" className={step === 3 ? 'fill-blue-600 stroke-blue-300' : 'fill-slate-700 stroke-slate-500'} strokeWidth="1.4" />
                <text x="320" y="214" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">
                  {step === 3 ? 'VACUUM PUMP (HISAP UDARA ↓)' : 'VACUUM SYSTEM & MANIFOLD'}
                </text>
                {step === 3 &&
                  [256, 320, 384].map((x) => (
                    <line key={x} x1={x} y1="168" x2={x} y2="198" className="stroke-cyan-500 anim-flow-fast" strokeWidth="2.6" />
                  ))}
                {step === 4 && (
                  <text x="320" y="148" textAnchor="middle" className="fill-blue-700 font-mono text-[9.5px] font-bold dark:fill-blue-300">
                    ❄ Kipas Pendingin → Bentuk Mengunci Kaku
                  </text>
                )}
                {step === 5 && (
                  <text x="320" y="195" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-bold dark:fill-emerald-300">
                    ✓ Siap Trimming &amp; Inspeksi Ketebalan Sudut
                  </text>
                )}
              </svg>
            );
          }}
        />
      </div>
    </VisualFrame>
  );
}

/**
 * m01-l05 — Inner Liner Assembly Visual
 */
export function LinerAssemblyVisual() {
  return (
    <VisualFrame
      title="Perakitan Sub-Komponen pada Inner Liner"
      subtitle="Integrasi mullion, bracket, tape/seal, dan inspeksi pra-kabinet sebelum digabung dengan sheet metal luar."
      visualType="Technical Diagram · Process Flow"
      relationshipNote="Posisi mullion dan kerapatan seal pada tahap ini memengaruhi kelancaran pemasangan Inner Liner ke kabinet dan mencegah kebocoran busa saat foaming."
    >
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-3 dark:bg-slate-900/70">
        <svg viewBox="0 0 740 220" className="h-auto w-full min-w-[560px]" role="img" aria-label="Diagram perakitan Inner Liner dengan mullion, bracket, dan seal">
          <defs>
            <marker id="la-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 z" className="fill-blue-600" />
            </marker>
          </defs>
          <rect x="20" y="34" width="136" height="148" rx="8" className="fill-white stroke-blue-500 dark:fill-slate-900" strokeWidth="2" />
          <text x="88" y="96" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Inner Liner</text>
          <text x="88" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">Hasil Vacuum Form</text>
          <text x="88" y="128" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">Sudah Trimmed</text>

          {[
            { y: 34, t: 'Mullion / Pembatas', s: 'Memisahkan freezer & chiller' },
            { y: 90, t: 'Bracket & Dudukan', s: 'Tumpuan rak, evap, & sensor' },
            { y: 146, t: 'Tape / Seal Busa', s: 'Mencegah bocor PU foam' },
          ].map((item) => (
            <g key={item.t}>
              <rect x="204" y={item.y} width="160" height="44" rx="6" className="fill-blue-50 stroke-blue-500 dark:fill-blue-950/50" strokeWidth="1.4" />
              <text x="284" y={item.y + 19} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold dark:fill-slate-100">{item.t}</text>
              <text x="284" y={item.y + 34} textAnchor="middle" className="fill-slate-500 text-[9px] dark:fill-slate-300">{item.s}</text>
              <line x1="156" y1="108" x2="201" y2={item.y + 22} className="stroke-blue-600/70 anim-flow" strokeWidth="1.6" markerEnd="url(#la-arr)" />
              <line x1="364" y1={item.y + 22} x2="408" y2="108" className="stroke-blue-600/70 anim-flow" strokeWidth="1.6" markerEnd="url(#la-arr)" />
            </g>
          ))}

          <rect x="412" y="34" width="150" height="148" rx="8" className="fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
          <line x1="412" y1="92" x2="562" y2="92" className="stroke-blue-600" strokeWidth="4" />
          <rect x="424" y="102" width="126" height="6" rx="2" className="fill-amber-400" />
          <circle cx="430" cy="70" r="4" className="fill-slate-600" />
          <circle cx="544" cy="70" r="4" className="fill-slate-600" />
          <text x="487" y="60" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">RUANG ATAS</text>
          <text x="487" y="132" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Aligned Sub-Assy</text>
          <text x="487" y="148" textAnchor="middle" className="fill-slate-500 text-[9px]">Fastened &amp; Sealed</text>

          <line x1="562" y1="108" x2="594" y2="108" className="stroke-emerald-600" strokeWidth="2" markerEnd="url(#la-arr)" />

          <rect x="598" y="54" width="122" height="108" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.6" />
          <text x="659" y="92" textAnchor="middle" className="fill-emerald-800 text-[11px] font-semibold dark:fill-emerald-300">Pre-Check QC</text>
          <text x="659" y="110" textAnchor="middle" className="fill-emerald-700 text-[9px] dark:fill-emerald-400">Alignment &amp; Seal</text>
          <text x="659" y="128" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] dark:fill-emerald-300">→ Kabinet (Tahap 3)</text>
        </svg>
      </div>
    </VisualFrame>
  );
}

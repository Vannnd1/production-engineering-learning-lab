import { FRIDGE_COMPONENT_SPECS } from '../../data/visuals/module01Specs';
import {
  ExplodedView,
  InteractiveComponentDiagram,
  MachineAnimation,
  ProcessFlowDiagram,
  VisualFrame,
} from './index';

/**
 * m01-l02 — Refrigerator Components Explorer (5 Views + 10 Clickable Components)
 */
export function RefrigeratorExplorerVisual() {
  const views = [
    { id: 'front', label: 'Tampak Depan' },
    { id: 'rear', label: 'Tampak Belakang' },
    { id: 'side', label: 'Tampak Samping' },
    { id: 'exploded', label: 'Exploded View' },
    { id: 'section', label: 'Cross-Section' },
  ];

  const renderBadge = (
    id: string,
    x: number,
    y: number,
    label: string,
    selectedId: string,
    onSelect: (id: string) => void,
    align: 'start' | 'middle' | 'end' = 'middle',
  ) => {
    const active = selectedId === id;
    const width = Math.max(66, label.length * 6.2 + 16);
    const rx = align === 'start' ? x : align === 'end' ? x - width : x - width / 2;
    return (
      <g
        key={`${id}-${label}-${x}-${y}`}
        onClick={() => onSelect(id)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={`Pilih komponen ${label}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(id);
          }
        }}
      >
        <rect
          x={rx}
          y={y - 11}
          width={width}
          height={20}
          rx={10}
          className={
            active
              ? 'fill-blue-600 stroke-blue-300'
              : 'fill-white stroke-slate-400 hover:stroke-blue-500 dark:fill-slate-800 dark:stroke-slate-500'
          }
          strokeWidth={active ? 2 : 1.2}
        />
        <text
          x={rx + width / 2}
          y={y + 2.5}
          textAnchor="middle"
          className={`font-mono text-[9px] font-semibold ${
            active ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'
          }`}
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <VisualFrame
      title="Anatomi Komponen Kulkas — 5 Sudut Pandang Interaktif"
      subtitle="Pilih sudut pandang lalu klik 10 komponen utama untuk mempelajari lokasi, fungsi, cara kerja, dan relevansi PE."
      visualType="Interactive SVG · Exploded · Cross-Section"
      relationshipNote="Siklus refrigerasi (Compressor → Condenser → Capillary → Evaporator → Compressor) bekerja di dalam struktur kedap panas yang dibentuk Outer Cabinet, Insulation Foam, Inner Liner, dan Door Gasket."
    >
      <InteractiveComponentDiagram
        components={FRIDGE_COMPONENT_SPECS}
        renderGraphic={(selectedId, onSelect) => (
          <ExplodedView
            views={views}
            initialViewId="section"
            renderView={(viewId) => {
              const hl = (id: string, base: string) =>
                selectedId === id
                  ? 'stroke-blue-600 dark:stroke-blue-400 stroke-[3]'
                  : base;

              return (
                <svg
                  viewBox="0 0 760 320"
                  className="h-auto w-full min-w-[560px]"
                  role="img"
                  aria-label={`Diagram kulkas tampilan ${viewId}`}
                >
                  {/* Background panel */}
                  <rect x="0" y="0" width="760" height="320" rx="8" className="fill-transparent" />
                  <text x="16" y="22" className="fill-slate-500 font-mono text-[9.5px] font-semibold uppercase dark:fill-slate-400">
                    {viewId === 'front' && 'TAMPAK DEPAN (TERLIHAT DARI LUAR)'}
                    {viewId === 'rear' && 'TAMPAK BELAKANG (SISTEM PENDINGIN & RUANG MESIN)'}
                    {viewId === 'side' && 'TAMPAK SAMPING (POTONGAN KEDALAMAN)'}
                    {viewId === 'exploded' && 'EXPLODED VIEW (SUSUNAN LAPISAN & SUB-UNIT)'}
                    {viewId === 'section' && 'CROSS-SECTION KABINET & SISTEM PENDINGIN'}
                  </text>

                  {/* FRONT VIEW */}
                  {viewId === 'front' && (
                    <g>
                      <rect x="290" y="34" width="180" height="252" rx="10" className="fill-slate-200 stroke-slate-500 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="2" />
                      {/* Upper freezer door */}
                      <rect x="296" y="40" width="168" height="84" rx="5" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.5" />
                      {/* Lower fridge door */}
                      <rect x="296" y="130" width="168" height="148" rx="5" className="fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-500" strokeWidth="1.5" />
                      {/* Recessed handles */}
                      <rect x="308" y="92" width="10" height="24" rx="3" className="fill-slate-400 dark:fill-slate-500" />
                      <rect x="308" y="142" width="10" height="36" rx="3" className="fill-slate-400 dark:fill-slate-500" />
                      {/* Gasket shadow line */}
                      <rect
                        x="293"
                        y="37"
                        width="174"
                        height="244"
                        rx="7"
                        fill="none"
                        className={hl('gasket', 'stroke-slate-700/40 stroke-[2] stroke-dasharray-[4_3]')}
                        onClick={() => onSelect('gasket')}
                        style={{ cursor: 'pointer' }}
                      />
                      {/* Feet */}
                      <rect x="304" y="286" width="24" height="10" rx="2" className="fill-slate-600" />
                      <rect x="432" y="286" width="24" height="10" rx="2" className="fill-slate-600" />

                      {/* Callouts */}
                      <line x1="296" y1="82" x2="210" y2="82" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('gasket', 206, 82, 'Door Gasket', selectedId, onSelect, 'end')}
                      <line x1="380" y1="185" x2="210" y2="185" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('inner-liner', 206, 185, 'Inner Liner (di balik pintu)', selectedId, onSelect, 'end')}
                      <line x1="464" y1="100" x2="532" y2="100" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('evaporator', 536, 100, 'Evaporator (dalam)', selectedId, onSelect, 'start')}
                      <line x1="464" y1="158" x2="532" y2="158" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('thermostat', 536, 158, 'Thermostat', selectedId, onSelect, 'start')}
                      <line x1="464" y1="220" x2="532" y2="220" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('insulation-foam', 536, 220, 'Insulation Foam', selectedId, onSelect, 'start')}
                      <line x1="450" y1="274" x2="532" y2="274" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('compressor', 536, 274, 'Compressor (bawah)', selectedId, onSelect, 'start')}
                    </g>
                  )}

                  {/* REAR VIEW */}
                  {viewId === 'rear' && (
                    <g>
                      <rect x="280" y="34" width="200" height="252" rx="8" className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-400" strokeWidth="2" />
                      {/* Condenser serpentine */}
                      <path
                        d="M312 58 H448 V78 H312 V98 H448 V118 H312 V138 H448 V158 H312 V178 H448 V198 H330"
                        fill="none"
                        className={`${hl('condenser', 'stroke-amber-500 stroke-[3.5]')} cursor-pointer`}
                        onClick={() => onSelect('condenser')}
                      />
                      {/* Refrigerant piping down */}
                      <path
                        d="M330 198 V252 H360 M430 198 V252 H404"
                        fill="none"
                        className={`${hl('piping', 'stroke-blue-500 stroke-[3]')} cursor-pointer anim-flow`}
                        onClick={() => onSelect('piping')}
                      />
                      {/* Capillary coil */}
                      <circle
                        cx="434"
                        cy="226"
                        r="14"
                        fill="none"
                        className={`${hl('capillary', 'stroke-amber-600 stroke-[2.5]')} cursor-pointer`}
                        onClick={() => onSelect('capillary')}
                      />
                      {/* Machine bay */}
                      <rect x="292" y="232" width="176" height="46" rx="4" className="fill-slate-900/15 stroke-slate-500 dark:fill-slate-950/60" strokeWidth="1.2" />
                      {/* Compressor */}
                      <rect
                        x="348"
                        y="238"
                        width="64"
                        height="36"
                        rx="12"
                        className={`fill-slate-800 ${hl('compressor', 'stroke-slate-600 stroke-[2]')} cursor-pointer`}
                        onClick={() => onSelect('compressor')}
                      />
                      <text x="380" y="260" textAnchor="middle" className="fill-white font-mono text-[8.5px]">COMP</text>
                      {/* Rear fan */}
                      <circle
                        cx="318"
                        cy="256"
                        r="14"
                        className={`fill-emerald-100 ${hl('fan', 'stroke-emerald-600 stroke-[1.8]')} cursor-pointer dark:fill-emerald-950/70`}
                        onClick={() => onSelect('fan')}
                      />
                      <path d="M312 250 L324 262 M324 250 L312 262" className="stroke-emerald-700 dark:stroke-emerald-300" strokeWidth="2" />

                      {/* Callouts */}
                      <line x1="312" y1="108" x2="215" y2="108" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('condenser', 210, 108, 'Condenser Coil', selectedId, onSelect, 'end')}
                      <line x1="330" y1="210" x2="215" y2="210" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('piping', 210, 210, 'Refrigerant Piping', selectedId, onSelect, 'end')}
                      <line x1="304" y1="256" x2="215" y2="256" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('fan', 210, 256, 'Condenser Fan', selectedId, onSelect, 'end')}
                      <line x1="448" y1="226" x2="532" y2="210" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('capillary', 536, 210, 'Capillary Tube', selectedId, onSelect, 'start')}
                      <line x1="412" y1="258" x2="532" y2="258" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('compressor', 536, 258, 'Compressor', selectedId, onSelect, 'start')}
                      <line x1="480" y1="88" x2="532" y2="88" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('insulation-foam', 536, 88, 'Insulation Foam', selectedId, onSelect, 'start')}
                    </g>
                  )}

                  {/* SIDE VIEW */}
                  {viewId === 'side' && (
                    <g>
                      {/* Door */}
                      <rect x="242" y="42" width="26" height="232" rx="4" className="fill-slate-300 stroke-slate-600 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="1.6" />
                      {/* Gasket */}
                      <rect
                        x="268"
                        y="46"
                        width="8"
                        height="224"
                        rx="2"
                        className={`fill-slate-700 ${hl('gasket', 'stroke-slate-900 stroke-[1]')} cursor-pointer`}
                        onClick={() => onSelect('gasket')}
                      />
                      {/* Outer Cabinet */}
                      <rect x="278" y="38" width="184" height="242" rx="6" className="fill-slate-200 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300" strokeWidth="2" />
                      {/* Insulation Foam */}
                      <rect
                        x="286"
                        y="46"
                        width="168"
                        height="186"
                        rx="4"
                        className={`fill-amber-200/80 dark:fill-amber-900/50 ${hl('insulation-foam', 'stroke-amber-500 stroke-[1.2]')} cursor-pointer`}
                        onClick={() => onSelect('insulation-foam')}
                      />
                      {/* Inner Liner */}
                      <rect
                        x="294"
                        y="64"
                        width="132"
                        height="150"
                        rx="4"
                        className={`fill-white dark:fill-slate-900 ${hl('inner-liner', 'stroke-blue-500 stroke-[1.8]')} cursor-pointer`}
                        onClick={() => onSelect('inner-liner')}
                      />
                      {/* Divider */}
                      <line x1="294" y1="126" x2="426" y2="126" className="stroke-amber-500" strokeWidth="8" />
                      {/* Evaporator */}
                      <rect
                        x="390"
                        y="76"
                        width="24"
                        height="38"
                        rx="3"
                        className={`fill-blue-100 dark:fill-blue-950 ${hl('evaporator', 'stroke-blue-600 stroke-[1.6]')} cursor-pointer`}
                        onClick={() => onSelect('evaporator')}
                      />
                      {/* Fan */}
                      <circle
                        cx="374"
                        cy="94"
                        r="11"
                        className={`fill-emerald-100 dark:fill-emerald-950 ${hl('fan', 'stroke-emerald-600 stroke-[1.5]')} cursor-pointer`}
                        onClick={() => onSelect('fan')}
                      />
                      {/* Thermostat */}
                      <rect
                        x="322"
                        y="144"
                        width="24"
                        height="16"
                        rx="3"
                        className={`fill-blue-600/20 ${hl('thermostat', 'stroke-blue-600 stroke-[1.5]')} cursor-pointer`}
                        onClick={() => onSelect('thermostat')}
                      />
                      {/* Compressor Bay */}
                      <rect x="404" y="236" width="52" height="38" rx="4" className="fill-slate-900/15" />
                      <rect
                        x="412"
                        y="242"
                        width="38"
                        height="28"
                        rx="8"
                        className={`fill-slate-800 ${hl('compressor', 'stroke-slate-500 stroke-[1.5]')} cursor-pointer`}
                        onClick={() => onSelect('compressor')}
                      />
                      {/* Rear condenser */}
                      <line
                        x1="468"
                        y1="60"
                        x2="468"
                        y2="218"
                        className={`${hl('condenser', 'stroke-amber-500 stroke-[3.5]')} cursor-pointer`}
                        onClick={() => onSelect('condenser')}
                      />
                      {/* Labels */}
                      {renderBadge('gasket', 210, 126, 'Door Gasket', selectedId, onSelect, 'end')}
                      <line x1="210" y1="126" x2="268" y2="126" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('thermostat', 210, 168, 'Thermostat', selectedId, onSelect, 'end')}
                      <line x1="210" y1="168" x2="322" y2="152" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('inner-liner', 210, 212, 'Inner Liner', selectedId, onSelect, 'end')}
                      <line x1="210" y1="212" x2="294" y2="196" className="stroke-slate-400" strokeDasharray="3 2" />

                      {renderBadge('fan', 526, 74, 'Fan Sirkulasi', selectedId, onSelect, 'start')}
                      <line x1="385" y1="90" x2="522" y2="74" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('evaporator', 526, 112, 'Evaporator', selectedId, onSelect, 'start')}
                      <line x1="414" y1="100" x2="522" y2="112" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('condenser', 526, 152, 'Condenser', selectedId, onSelect, 'start')}
                      <line x1="470" y1="152" x2="522" y2="152" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('insulation-foam', 526, 198, 'PU Foam', selectedId, onSelect, 'start')}
                      <line x1="446" y1="198" x2="522" y2="198" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('compressor', 526, 256, 'Compressor', selectedId, onSelect, 'start')}
                      <line x1="450" y1="256" x2="522" y2="256" className="stroke-slate-400" strokeDasharray="3 2" />
                    </g>
                  )}

                  {/* EXPLODED VIEW */}
                  {viewId === 'exploded' && (
                    <g>
                      {[
                        { x: 46, w: 60, h: 174, y: 66, label: 'Door', sub: '+ Gasket', id: 'gasket', cls: 'fill-slate-300 dark:fill-slate-600' },
                        { x: 148, w: 72, h: 170, y: 68, label: 'Inner Liner', sub: 'HIPS / ABS', id: 'inner-liner', cls: 'fill-blue-100 dark:fill-blue-950' },
                        { x: 262, w: 74, h: 178, y: 64, label: 'PU Foam', sub: 'Insulasi', id: 'insulation-foam', cls: 'fill-amber-200/80 dark:fill-amber-900/55' },
                        { x: 378, w: 80, h: 188, y: 58, label: 'Outer Kabinet', sub: 'Sheet Metal', id: 'insulation-foam', cls: 'fill-slate-200 dark:fill-slate-700' },
                        { x: 500, w: 88, h: 120, y: 64, label: 'Evap & Fan', sub: '+ Sensor', id: 'evaporator', cls: 'fill-cyan-100 dark:fill-cyan-950' },
                        { x: 630, w: 94, h: 120, y: 64, label: 'Condenser', sub: '+ Piping', id: 'condenser', cls: 'fill-amber-100 dark:fill-amber-950' },
                      ].map((box, idx) => (
                        <g key={`${box.label}-${idx}`} onClick={() => onSelect(box.id)} className="cursor-pointer">
                          <rect
                            x={box.x}
                            y={box.y}
                            width={box.w}
                            height={box.h}
                            rx="6"
                            className={`${box.cls} ${hl(box.id, 'stroke-slate-500 stroke-[1.4]')}`}
                          />
                          <text x={box.x + box.w / 2} y={box.y + box.h / 2 - 4} textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">
                            {box.label}
                          </text>
                          <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 10} textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">
                            {box.sub}
                          </text>
                          {idx < 5 && (
                            <line
                              x1={box.x + box.w + 4}
                              y1={150}
                              x2={box.x + box.w + 38}
                              y2={150}
                              className="stroke-blue-500 anim-flow"
                              strokeWidth="1.5"
                            />
                          )}
                        </g>
                      ))}
                      {/* Bottom machine bay unit */}
                      <rect
                        x="500"
                        y="206"
                        width="112"
                        height="44"
                        rx="8"
                        className={`fill-slate-800 ${hl('compressor', 'stroke-slate-500 stroke-[1.5]')} cursor-pointer`}
                        onClick={() => onSelect('compressor')}
                      />
                      <text x="556" y="232" textAnchor="middle" className="fill-white text-[10px] font-semibold">Compressor</text>

                      <rect
                        x="630"
                        y="206"
                        width="94"
                        height="44"
                        rx="8"
                        className={`fill-white dark:fill-slate-800 ${hl('capillary', 'stroke-amber-500 stroke-[1.5]')} cursor-pointer`}
                        onClick={() => onSelect('capillary')}
                      />
                      <text x="677" y="232" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">Capillary</text>

                      <text x="380" y="294" textAnchor="middle" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">
                        Klik blok mana saja atau gunakan tombol komponen di atas untuk inspeksi detail 7 poin.
                      </text>
                    </g>
                  )}

                  {/* CROSS-SECTION VIEW */}
                  {viewId === 'section' && (
                    <g>
                      {/* Outer cabinet */}
                      <rect x="278" y="34" width="190" height="252" rx="10" className="fill-slate-300 stroke-slate-600 dark:fill-slate-600 dark:stroke-slate-300" strokeWidth="2" />
                      {/* PU Foam */}
                      <rect
                        x="287"
                        y="43"
                        width="172"
                        height="200"
                        rx="6"
                        className={`fill-amber-200/80 dark:fill-amber-900/55 ${hl('insulation-foam', 'stroke-amber-500 stroke-[1.4]')} cursor-pointer`}
                        onClick={() => onSelect('insulation-foam')}
                      />
                      {/* Inner liner */}
                      <rect
                        x="306"
                        y="59"
                        width="134"
                        height="168"
                        rx="4"
                        className={`fill-white dark:fill-slate-900 ${hl('inner-liner', 'stroke-blue-600 stroke-[1.8]')} cursor-pointer`}
                        onClick={() => onSelect('inner-liner')}
                      />
                      {/* Freezer divider */}
                      <line x1="306" y1="118" x2="440" y2="118" className="stroke-slate-500" strokeWidth="3" />
                      {/* Evaporator coils */}
                      <path
                        d="M324 74h86M324 88h86M324 102h86"
                        className={`${hl('evaporator', 'stroke-blue-600 dark:stroke-blue-400 stroke-[3]')} cursor-pointer`}
                        strokeLinecap="round"
                        onClick={() => onSelect('evaporator')}
                      />
                      {/* Fan */}
                      <circle
                        cx="422"
                        cy="88"
                        r="11"
                        className={`fill-emerald-100 dark:fill-emerald-950 ${hl('fan', 'stroke-emerald-600 stroke-[1.8]')} cursor-pointer`}
                        onClick={() => onSelect('fan')}
                      />
                      {/* Shelves */}
                      <line x1="312" y1="162" x2="434" y2="162" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
                      <line x1="312" y1="196" x2="434" y2="196" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="2" />
                      {/* Thermostat */}
                      <rect
                        x="398"
                        y="128"
                        width="32"
                        height="18"
                        rx="3"
                        className={`fill-blue-600/20 ${hl('thermostat', 'stroke-blue-600 stroke-[1.6]')} cursor-pointer`}
                        onClick={() => onSelect('thermostat')}
                      />
                      {/* Door + Gasket */}
                      <rect x="252" y="42" width="16" height="202" rx="3" className="fill-slate-400 stroke-slate-600" strokeWidth="1.4" />
                      <rect
                        x="268"
                        y="46"
                        width="7"
                        height="194"
                        rx="2"
                        className={`fill-slate-800 ${hl('gasket', 'stroke-slate-900 stroke-[1]')} cursor-pointer`}
                        onClick={() => onSelect('gasket')}
                      />
                      {/* Compressor */}
                      <rect
                        x="332"
                        y="252"
                        width="56"
                        height="26"
                        rx="8"
                        className={`fill-slate-800 ${hl('compressor', 'stroke-slate-500 stroke-[1.6]')} cursor-pointer`}
                        onClick={() => onSelect('compressor')}
                      />
                      {/* Condenser pipe right */}
                      <path
                        d="M468 62 h14 v16 h-14 v16 h14 v16 h-14 v16 h14 v16 h-14 v16 h14 v16 h-14"
                        fill="none"
                        className={`${hl('condenser', 'stroke-amber-500 stroke-[2.5]')} cursor-pointer`}
                        onClick={() => onSelect('condenser')}
                      />
                      {/* Piping + Capillary */}
                      <path
                        d="M468 174 V264 H388"
                        fill="none"
                        className={`${hl('piping', 'stroke-blue-500 stroke-[2.5]')} anim-flow cursor-pointer`}
                        onClick={() => onSelect('piping')}
                      />
                      <circle
                        cx="434"
                        cy="264"
                        r="8"
                        fill="none"
                        className={`${hl('capillary', 'stroke-amber-600 stroke-[2.2]')} cursor-pointer`}
                        onClick={() => onSelect('capillary')}
                      />

                      {/* Left badges */}
                      <line x1="208" y1="68" x2="270" y2="68" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('gasket', 204, 68, 'Door Gasket', selectedId, onSelect, 'end')}
                      <line x1="208" y1="128" x2="294" y2="128" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('insulation-foam', 204, 128, 'Insulation Foam', selectedId, onSelect, 'end')}
                      <line x1="208" y1="190" x2="306" y2="190" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('inner-liner', 204, 190, 'Inner Liner', selectedId, onSelect, 'end')}
                      <line x1="208" y1="264" x2="332" y2="264" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('compressor', 204, 264, 'Compressor', selectedId, onSelect, 'end')}

                      {/* Right badges */}
                      <line x1="410" y1="74" x2="536" y2="56" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('evaporator', 540, 56, 'Evaporator', selectedId, onSelect, 'start')}
                      <line x1="433" y1="88" x2="536" y2="94" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('fan', 540, 94, 'Fan Sirkulasi', selectedId, onSelect, 'start')}
                      <line x1="430" y1="137" x2="536" y2="134" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('thermostat', 540, 134, 'Thermostat', selectedId, onSelect, 'start')}
                      <line x1="482" y1="146" x2="536" y2="176" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('condenser', 540, 176, 'Condenser', selectedId, onSelect, 'start')}
                      <line x1="468" y1="220" x2="536" y2="220" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('piping', 540, 220, 'Piping', selectedId, onSelect, 'start')}
                      <line x1="442" y1="264" x2="536" y2="264" className="stroke-slate-400" strokeDasharray="3 2" />
                      {renderBadge('capillary', 540, 264, 'Capillary Tube', selectedId, onSelect, 'start')}
                    </g>
                  )}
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
 * m01-l04 — 6-Step Animated Vacuum Forming Machine
 */
const VF6_STEPS = [
  { label: '1. Sheet Masuk', description: 'Lembaran plastik datar dimasukkan ke clamping frame dan dijepit rapat agar kedap udara.' },
  { label: '2. Heating', description: 'Heating element memanaskan sheet secara merata hingga melunak dan mulai sedikit melengkung (sagging).' },
  { label: '3. Mold Membentuk', description: 'Mold (cetakan) bergerak naik mendekati lembaran lunak untuk memulai pembentukan kontur awal (pre-stretch).' },
  { label: '4. Vacuum Draw', description: 'Sistem vakum menghisap udara dari lubang-lubang kecil mold sehingga lembaran menempel rapat mengikuti bentuk cetakan.' },
  { label: '5. Cooling', description: 'Pendinginan mempertahankan bentuk geometris inner liner hingga plastik kembali kaku dan stabil secara dimensi.' },
  { label: '6. Demold Liner', description: 'Clamping frame dibuka, inner liner hasil bentuk dilepas dari mold, lalu masuk proses trimming pinggiran.' },
];

export function VacuumFormingAnimatedVisual() {
  return (
    <VisualFrame
      title="Simulasi 6 Tahap Mesin Vacuum Forming"
      subtitle="Menunjukkan posisi heating element, clamping frame, plastic sheet, mold, sistem vakum, dan formed inner liner."
      visualType="Interactive Machine Animation"
      relationshipNote="Koordinasi antara panas heater, gerakan mold, dan kecepatan isap vakum menentukan apakah sudut inner liner tetap tebal merata atau menipis/retak."
    >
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
              {/* Machine frame */}
              <rect x="96" y="14" width="448" height="214" rx="8" fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" strokeDasharray="5 3" />

              {/* Heating Element */}
              <rect
                x="148"
                y="24"
                width="344"
                height="20"
                rx="4"
                className={
                  step === 1
                    ? 'fill-amber-400/50 stroke-amber-500 anim-pulse-soft'
                    : 'fill-slate-200 stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600'
                }
                strokeWidth="1.5"
              />
              <text x="320" y="38" textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-semibold dark:fill-slate-100">
                {step === 1 ? 'HEATING ELEMENT (AKTIF)' : 'HEATING ELEMENT'}
              </text>

              {step === 1 &&
                [195, 255, 320, 385, 445].map((x) => (
                  <path key={x} d={`M${x} 48 q-5 7 0 14 t0 14`} fill="none" className="stroke-amber-500 anim-pulse-soft" strokeWidth="2" />
                ))}

              {/* Clamping Frame */}
              <rect x="114" y="76" width="26" height="16" rx="3" className="fill-slate-700 dark:fill-slate-300" />
              <rect x="500" y="76" width="26" height="16" rx="3" className="fill-slate-700 dark:fill-slate-300" />
              <text x="108" y="88" textAnchor="end" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">Clamp</text>
              <text x="532" y="88" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">Clamp</text>

              {/* Plastic Sheet */}
              <path
                d={sheetPath}
                fill="none"
                strokeLinejoin="round"
                className={`transition-all duration-500 ${
                  step === 1
                    ? 'stroke-amber-500'
                    : step === 4
                      ? 'stroke-blue-600'
                      : step === 5
                        ? 'stroke-emerald-600'
                        : 'stroke-cyan-500'
                }`}
                strokeWidth="5.5"
              />
              <text x="320" y={step === 5 ? 124 : 74} textAnchor="middle" className="fill-slate-700 font-mono text-[8.5px] font-semibold dark:fill-slate-200">
                {step === 5 ? 'FORMED INNER LINER (DILEPAS ↑)' : 'PLASTIC SHEET'}
              </text>

              {/* Mold Block */}
              <g className="transition-transform duration-500" style={{ transform: `translateY(${moldY - 104}px)` }}>
                <path
                  d="M172 108 L190 108 L212 172 L428 172 L450 108 L468 108 L468 190 L172 190 Z"
                  className="fill-slate-300/80 stroke-slate-600 dark:fill-slate-700 dark:stroke-slate-300"
                  strokeWidth="1.6"
                />
                <text x="320" y="184" textAnchor="middle" className="fill-slate-800 font-mono text-[9px] font-semibold dark:fill-slate-100">
                  MOLD (CETAKAN)
                </text>
              </g>

              {/* Vacuum Pump & Ports */}
              <rect x="242" y="198" width="156" height="22" rx="4" className={step === 3 ? 'fill-blue-600 stroke-blue-300' : 'fill-slate-700 stroke-slate-500'} strokeWidth="1.2" />
              <text x="320" y="213" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-semibold">
                {step === 3 ? 'VACUUM SYSTEM (HISAP!)' : 'VACUUM SYSTEM'}
              </text>
              {step === 3 &&
                [256, 320, 384].map((x) => (
                  <line key={x} x1={x} y1="168" x2={x} y2="198" className="stroke-blue-600 anim-flow-fast" strokeWidth="2.4" />
                ))}
              {step === 4 && (
                <text x="320" y="148" textAnchor="middle" className="fill-blue-700 font-mono text-[9.5px] font-semibold dark:fill-blue-300">
                  ❄ Udara Pendingin → Bentuk Mengunci Kaku
                </text>
              )}
              {step === 5 && (
                <text x="320" y="196" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] font-semibold dark:fill-emerald-300">
                  ✓ Siap Trimming &amp; Inspeksi
                </text>
              )}
            </svg>
          );
        }}
      />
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
          {/* Formed Liner */}
          <rect x="20" y="34" width="136" height="148" rx="8" className="fill-white stroke-blue-500 dark:fill-slate-900" strokeWidth="2" />
          <text x="88" y="96" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Inner Liner</text>
          <text x="88" y="114" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">Hasil Vacuum Form</text>
          <text x="88" y="128" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px]">Sudah Trimmed</text>

          {/* Sub-parts */}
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

          {/* Sub-assembly */}
          <rect x="412" y="34" width="150" height="148" rx="8" className="fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
          <line x1="412" y1="92" x2="562" y2="92" className="stroke-blue-600" strokeWidth="4" />
          <rect x="424" y="102" width="126" height="6" rx="2" className="fill-amber-400" />
          <circle cx="430" cy="70" r="4" className="fill-slate-600" />
          <circle cx="544" cy="70" r="4" className="fill-slate-600" />
          <text x="487" y="60" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">RUANG ATAS</text>
          <text x="487" y="132" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Aligned Sub-Assy</text>
          <text x="487" y="148" textAnchor="middle" className="fill-slate-500 text-[9px]">Fastened &amp; Sealed</text>

          <line x1="562" y1="108" x2="594" y2="108" className="stroke-emerald-600" strokeWidth="2" markerEnd="url(#la-arr)" />

          {/* Pre-check */}
          <rect x="598" y="54" width="122" height="108" rx="8" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50 dark:stroke-emerald-400" strokeWidth="1.6" />
          <text x="659" y="92" textAnchor="middle" className="fill-emerald-800 text-[11px] font-semibold dark:fill-emerald-300">Pre-Check QC</text>
          <text x="659" y="110" textAnchor="middle" className="fill-emerald-700 text-[9px] dark:fill-emerald-400">Alignment &amp; Seal</text>
          <text x="659" y="128" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] dark:fill-emerald-300">→ Kabinet (Tahap 3)</text>
        </svg>
      </div>
    </VisualFrame>
  );
}

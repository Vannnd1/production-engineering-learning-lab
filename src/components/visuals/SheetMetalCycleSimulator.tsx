import { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Tag } from 'lucide-react';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';

export type SheetOpId =
  | 'mechanical-press'
  | 'hydraulic-press'
  | 'cutting'
  | 'bending'
  | 'stamping';

interface SheetMetalCycleSimulatorProps {
  op: SheetOpId;
  onPhaseChange?: (phaseIndex: number) => void;
}

interface PhaseMeta {
  label: string;
  range: [number, number];
  desc: string;
}

const CYCLE_PHASES: Record<SheetOpId, PhaseMeta[]> = {
  'mechanical-press': [
    {
      label: '1. Feed Blank',
      range: [0, 0.22],
      desc: 'Lembaran baja datar masuk ke celah die. Flywheel terus berputar menyimpan energi kinetik; light curtain aktif menjaga zona bahaya.',
    },
    {
      label: '2. Downstroke',
      range: [0.22, 0.48],
      desc: 'Clutch terhubung ke poros eksentrik — gerak putar flywheel diubah connecting rod menjadi langkah turun lurus pada ram/slide.',
    },
    {
      label: '3. Punch & Shear',
      range: [0.48, 0.58],
      desc: 'Punch menembus blank pada Titik Mati Bawah (BDC). Potongan scrap (slug) jatuh ke saluran pembuangan bawah tanpa menyangkut.',
    },
    {
      label: '4. Return & Eject',
      range: [0.58, 1],
      desc: 'Crank mengangkat ram kembali ke Titik Mati Atas (TDC), sementara panel berlubang keluar dan blank baru siap masuk.',
    },
  ],
  'hydraulic-press': [
    {
      label: '1. Feed & Idle',
      range: [0, 0.2],
      desc: 'Panel datar berada di atas die bawah. Pompa hidrolik mengalirkan oli bertekanan rendah saat ram menunggu di posisi atas.',
    },
    {
      label: '2. Clamp Turun',
      range: [0.2, 0.45],
      desc: 'Katup arah mengalirkan oli ke ruang atas silinder. Dua batang piston krom turun perlahan dan menjepit tepi pelat.',
    },
    {
      label: '3. Deep Drawing',
      range: [0.45, 0.72],
      desc: 'Tekanan oli naik stabil (jarum pressure gauge bergerak naik) sehingga die atas menekan pelat menjadi kontur panel 3D secara halus.',
    },
    {
      label: '4. Retract & Lift',
      range: [0.72, 1],
      desc: 'Arah oli dibalik untuk menarik ram naik kembali; pin ejector mengangkat sedikit panel hasil bentuk agar mudah dikeluarkan.',
    },
  ],
  cutting: [
    {
      label: '1. Feed Backgauge',
      range: [0, 0.22],
      desc: 'Lembaran baja didorong ke depan hingga tepi belakang menyentuh backgauge kuning sebagai batas panjang potong presisi.',
    },
    {
      label: '2. Hold-Down Clamp',
      range: [0.22, 0.38],
      desc: 'Deretan kaki penjepit (hold-down clamps) menekan kuat lembaran agar pelat tidak bergeser atau melenting saat dipotong.',
    },
    {
      label: '3. Shear Progresif',
      range: [0.38, 0.68],
      desc: 'Pisau atas miring memotong bertahap dari kiri ke kanan (efek gunting) sehingga beban potong lebih merata dan tepi lebih rapi.',
    },
    {
      label: '4. Release & Drop',
      range: [0.68, 1],
      desc: 'Potongan blank meluncur keluar di belakang pisau bawah, pisau atas naik, dan clamp terangkat untuk siklus berikutnya.',
    },
  ],
  bending: [
    {
      label: '1. Posisi Blank',
      range: [0, 0.2],
      desc: 'Lembaran datar diletakkan rata di atas bahu Multi-V lower die dan disandarkan pada jari backgauge.',
    },
    {
      label: '2. Bend (Overbend)',
      range: [0.2, 0.56],
      desc: 'V-punch menekan tengah pelat ke alur V. Kedua sayap logam terlipat naik melewati 90° (contoh konseptual: 94°) untuk mengompensasi springback.',
    },
    {
      label: '3. Springback!',
      range: [0.56, 0.8],
      desc: 'Saat tekanan punch dilepas, elastisitas logam membuat sudut sedikit membalik (-4°) hingga berhenti presisi di 90° (springback).',
    },
    {
      label: '4. Retract & Unload',
      range: [0.8, 1],
      desc: 'Ram naik penuh meninggalkan celah aman; panel berflensa 90° siap diperiksa kesikuannya (first-piece check).',
    },
  ],
  stamping: [
    {
      label: '1. Strip Feed',
      range: [0, 0.22],
      desc: 'Strip lembaran logam bergeser satu langkah (pitch) melintasi die bawah di antara empat guide pin pemandu.',
    },
    {
      label: '2. Close & Stripper',
      range: [0.22, 0.46],
      desc: 'Upper die shoe turun sejajar mengikuti guide pin. Stripper plate menyentuh pelat lebih dulu dan pegas mulai tertekan.',
    },
    {
      label: '3. Pierce & Emboss',
      range: [0.46, 0.64],
      desc: 'Punch menembus lubang baut (slug jatuh ke bawah) bersamaan dengan sisipan brass membentuk rusuk penguat (emboss) pada panel.',
    },
    {
      label: '4. Strip & Index',
      range: [0.64, 1],
      desc: 'Pegas mendorong stripper plate menahan pelat rata saat punch ditarik keluar, lalu panel berlubang dan berusuk bergeser maju.',
    },
  ],
};

const CYCLE_DURATION_MS: Record<SheetOpId, number> = {
  'mechanical-press': 4200,
  'hydraulic-press': 5600,
  cutting: 4800,
  bending: 5600,
  stamping: 4800,
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * clamp01(p);
const smooth = (p: number) => {
  const x = clamp01(p);
  return x * x * (3 - 2 * x);
};
const seg = (t: number, start: number, end: number) => clamp01((t - start) / (end - start));

/** Build a clean zig-zag vertical coil spring SVG path between yTop and yBottom */
function buildSpringPath(cx: number, yTop: number, yBottom: number, coils = 6, halfW = 7) {
  const h = yBottom - yTop;
  const pts: string[] = [`M ${cx} ${yTop.toFixed(1)}`];
  const step = h / (coils * 2);
  for (let i = 0; i < coils * 2; i++) {
    const x = i % 2 === 0 ? cx + halfW : cx - halfW;
    const y = yTop + step * (i + 0.5);
    pts.push(`L ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  pts.push(`L ${cx} ${yBottom.toFixed(1)}`);
  return pts.join(' ');
}

export function SheetMetalCycleSimulator({ op, onPhaseChange }: SheetMetalCycleSimulatorProps) {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.5 | 1 | 2>(1);
  const [t, setT] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const lastTsRef = useRef<number | null>(null);
  const prevOpRef = useRef<SheetOpId>(op);

  // Respect user reduced-motion preference on mount
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setPlaying(false);
    }
  }, []);

  // Reset cycle cleanly when switching machine
  useEffect(() => {
    if (prevOpRef.current !== op) {
      prevOpRef.current = op;
      setT(0.18);
      lastTsRef.current = null;
    }
  }, [op]);

  // Smooth 60fps cycle timer
  useEffect(() => {
    if (!playing) {
      lastTsRef.current = null;
      return;
    }
    let rafId = 0;
    const dur = CYCLE_DURATION_MS[op];
    const tick = (now: number) => {
      if (lastTsRef.current === null) {
        lastTsRef.current = now;
      }
      const dt = Math.min(80, now - lastTsRef.current);
      lastTsRef.current = now;
      setT((prev) => (prev + (dt * speed) / dur) % 1);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing, speed, op]);

  const phases = CYCLE_PHASES[op];
  const phaseIndex = useMemo(() => {
    const idx = phases.findIndex((p) => t >= p.range[0] && t < p.range[1]);
    return idx === -1 ? phases.length - 1 : idx;
  }, [phases, t]);

  useEffect(() => {
    onPhaseChange?.(phaseIndex);
  }, [phaseIndex, onPhaseChange]);

  const currentPhase = phases[phaseIndex];

  const jumpToPhase = (idx: number) => {
    const p = phases[idx];
    if (!p) return;
    setT((p.range[0] + p.range[1]) / 2);
  };

  // Callout label helper inside SVG
  const callout = (
    x: number,
    y: number,
    label: string,
    tx: number,
    ty: number,
    align: 'start' | 'end' = 'start',
  ) =>
    showLabels ? (
      <g className="pointer-events-none">
        <line
          x1={x}
          y1={y}
          x2={tx}
          y2={ty}
          className="stroke-slate-500/80 dark:stroke-slate-400/80"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <circle cx={x} cy={y} r="3" className="fill-blue-600 stroke-white" strokeWidth="1.2" />
        <rect
          x={align === 'start' ? tx : tx - (label.length * 5.3 + 12)}
          y={ty - 8.5}
          width={label.length * 5.3 + 12}
          height="17"
          rx="4"
          className="fill-white/95 stroke-slate-300 dark:fill-slate-900/95 dark:stroke-slate-600"
          strokeWidth="0.9"
        />
        <text
          x={align === 'start' ? tx + 6 : tx - 6}
          y={ty + 3}
          textAnchor={align}
          className="fill-slate-800 font-mono text-[8px] font-semibold dark:fill-slate-100"
        >
          {label}
        </text>
      </g>
    ) : null;

  // Derived kinematics & telemetry per machine
  const renderScene = () => {
    // ────────────────────────────────────────────────────────────────────────
    // 1. MECHANICAL POWER PRESS (Eccentric flywheel -> crank -> ram -> punch)
    // ────────────────────────────────────────────────────────────────────────
    if (op === 'mechanical-press') {
      const flywheelAngle = t * 720; // continuous flywheel spin
      // Active stroke window 0.22..0.80 -> crank turns 0° (TDC) -> 180° (BDC) -> 360° (TDC)
      const strokeActive = t >= 0.22 && t <= 0.8;
      const crankPhase = strokeActive ? (t - 0.22) / (0.8 - 0.22) : 0;
      const crankRad = crankPhase * Math.PI * 2;
      const crankDeg = Math.round((crankRad * 180) / Math.PI) % 360;
      const crankCx = 330;
      const crankCy = 86;
      const crankR = 18;
      const pinX = crankCx + Math.sin(crankRad) * crankR;
      const pinY = crankCy - Math.cos(crankRad) * crankR;
      // Ram displacement 0 (TDC) -> 36px (BDC)
      const ramStroke = (1 - Math.cos(crankRad)) * 18;
      const ramTopY = 122 + ramStroke; // bottom of ram = ramTopY + 26
      const punchBottomY = ramTopY + 42; // meets sheet at y = 188 when ramStroke ~ 24, max BDC = 200
      const punched = t >= 0.5 && t < 0.98;
      const impactFlash = t >= 0.49 && t <= 0.55 ? 1 - Math.abs(t - 0.52) / 0.03 : 0;

      // Sheet blank feed & eject
      const blankX =
        t < 0.22
          ? lerp(120, 266, smooth(seg(t, 0, 0.22)))
          : t > 0.8
            ? lerp(266, 460, smooth(seg(t, 0.8, 1)))
            : 266;
      const blankOpacity =
        t < 0.06 ? seg(t, 0, 0.06) : t > 0.94 ? 1 - seg(t, 0.94, 1) : 1;

      // Falling slug
      const slugActive = t >= 0.51 && t <= 0.78;
      const slugP = seg(t, 0.51, 0.78);
      const slugY = 198 + slugP * slugP * 76;

      return {
        telemetry: [
          { label: 'Sudut Crank', value: `${crankDeg}°` },
          { label: 'Langkah Ram', value: `${Math.round(ramStroke * 2.5)} mm` },
          { label: 'Clutch', value: strokeActive ? 'ENGAGED' : 'READY', accent: strokeActive },
          { label: 'Light Curtain', value: 'AMAN ✓', green: true },
        ],
        svg: (
          <svg
            viewBox="0 0 680 300"
            className="h-auto w-full"
            role="img"
            aria-label="Animasi cara kerja mesin Mechanical Power Press C-Frame"
          >
            <IndustrialSvgDefs prefix="sim-mp" />
            {/* Studio background subtle floor */}
            <rect x="0" y="270" width="680" height="30" className="fill-slate-200/45 dark:fill-slate-800/40" />
            <ellipse cx="325" cy="272" rx="225" ry="11" className="fill-slate-900/12 dark:fill-black/40" />

            {/* Conveyor rollers in & out */}
            {[170, 198, 226, 254, 412, 440, 468, 496].map((rx) => (
              <circle
                key={rx}
                cx={rx}
                cy="195"
                r="5.5"
                fill="url(#sim-mp-steel)"
                stroke="#475569"
                strokeWidth="1"
              />
            ))}
            <line x1="150" y1="201" x2="266" y2="201" stroke="#64748b" strokeWidth="3" />
            <line x1="400" y1="201" x2="516" y2="201" stroke="#64748b" strokeWidth="3" />

            {/* Rotating rear flywheel */}
            <g transform={`translate(222 86) rotate(${flywheelAngle.toFixed(1)})`}>
              <circle r="44" fill="url(#sim-mp-cast-dark)" stroke="#94a3b8" strokeWidth="3.5" />
              <circle r="34" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="8 6" />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <line
                  key={a}
                  x1="0"
                  y1="0"
                  x2={Math.cos((a * Math.PI) / 180) * 32}
                  y2={Math.sin((a * Math.PI) / 180) * 32}
                  stroke="#64748b"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              ))}
              {/* Rotating index marker */}
              <circle cx="28" cy="0" r="4.5" fill="#f59e0b" />
              <circle r="13" fill="url(#sim-mp-steel)" stroke="#1e293b" strokeWidth="1.5" />
            </g>

            {/* C-Frame industrial body */}
            <path
              d="M230 264 L230 34 L396 34 L396 122 L288 122 L288 206 L402 206 L402 264 Z"
              fill="url(#sim-mp-machine-blue)"
              stroke="#0f2336"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Beveled side depth */}
            <path d="M396 34 L424 44 L424 130 L396 122 Z" fill="#173047" />
            <path d="M402 206 L430 214 L430 264 L402 264 Z" fill="#173047" />
            {/* Inspection cutaway window showing Eccentric Crank + Connecting Rod */}
            <rect
              x="290"
              y="50"
              width="82"
              height="76"
              rx="6"
              fill="#0f172a"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            {/* Crank wheel inside window */}
            <circle cx={crankCx} cy={crankCy} r="25" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            <circle
              cx={crankCx}
              cy={crankCy}
              r="21"
              fill="none"
              stroke={strokeActive ? '#38bdf8' : '#475569'}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Eccentric arm */}
            <line
              x1={crankCx}
              y1={crankCy}
              x2={pinX}
              y2={pinY}
              stroke="#e2e8f0"
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Connecting rod linking crank pin to top of ram */}
            <line
              x1={pinX}
              y1={pinY}
              x2={crankCx}
              y2={ramTopY + 8}
              stroke="url(#sim-mp-chrome)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <circle cx={crankCx} cy={crankCy} r="5" fill="#f59e0b" />
            <circle cx={pinX} cy={pinY} r="4.5" fill="#0ea5e9" stroke="#f8fafc" strokeWidth="1" />

            {/* Die chute opening inside lower frame */}
            <path d="M312 206 L348 206 L364 256 L304 256 Z" fill="#0f172a" opacity="0.72" />
            {/* Scrap bin hint */}
            <rect x="302" y="250" width="58" height="20" rx="2" fill="#334155" stroke="#64748b" />
            {/* Falling punched slug */}
            {slugActive && (
              <ellipse
                cx="330"
                cy={slugY}
                rx="9"
                ry="3"
                fill="#38bdf8"
                stroke="#0369a1"
                strokeWidth="1"
                transform={`rotate(${(slugP * 140).toFixed(0)} 330 ${slugY.toFixed(1)})`}
              />
            )}

            {/* Gib guides (brass) */}
            <rect x="292" y="122" width="7" height="58" fill="url(#sim-mp-brass)" />
            <rect x="361" y="122" width="7" height="58" fill="url(#sim-mp-brass)" />

            {/* Bolster T-slot plate + Lower die with punch hole */}
            <rect x="282" y="200" width="112" height="10" fill="url(#sim-mp-steel)" stroke="#334155" strokeWidth="1" />
            <rect x="298" y="188" width="22" height="12" fill="url(#sim-mp-cast-dark)" stroke="#0f172a" strokeWidth="1" />
            <rect x="340" y="188" width="22" height="12" fill="url(#sim-mp-cast-dark)" stroke="#0f172a" strokeWidth="1" />

            {/* Sheet metal blank moving through die */}
            <g opacity={blankOpacity}>
              <rect
                x={blankX}
                y="182"
                width="128"
                height="5.5"
                rx="1"
                fill="#38bdf8"
                stroke="#0369a1"
                strokeWidth="1"
              />
              {punched && (
                <rect
                  x={blankX + 55}
                  y="181.5"
                  width="18"
                  height="6.5"
                  fill="#0f172a"
                />
              )}
            </g>

            {/* Moving Ram + Upper punch */}
            <g>
              <rect
                x="299"
                y={ramTopY}
                width="62"
                height="26"
                rx="2"
                fill="url(#sim-mp-steel)"
                stroke="#1e293b"
                strokeWidth="1.4"
              />
              <circle cx={crankCx} cy={ramTopY + 8} r="4" fill="#0ea5e9" stroke="#1e293b" />
              {/* Punch holder */}
              <rect
                x="306"
                y={ramTopY + 26}
                width="48"
                height="8"
                fill="url(#sim-mp-cast-dark)"
              />
              {/* Hardened punch blade */}
              <rect
                x="321"
                y={ramTopY + 34}
                width="18"
                height={punchBottomY - (ramTopY + 34)}
                fill="#1e293b"
                stroke="#94a3b8"
                strokeWidth="1"
              />
            </g>

            {/* Impact shear flash ring */}
            {impactFlash > 0 && (
              <g opacity={impactFlash}>
                <ellipse
                  cx="330"
                  cy="185"
                  rx={16 + (1 - impactFlash) * 24}
                  ry={5 + (1 - impactFlash) * 6}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                />
                <circle cx="318" cy="182" r="2.2" fill="#fde68a" />
                <circle cx="342" cy="182" r="2.2" fill="#fde68a" />
              </g>
            )}

            {/* Safety yellow light curtain column & beams */}
            <rect
              x="426"
              y="124"
              width="9"
              height="74"
              rx="2"
              fill="#eab308"
              stroke="#854d0e"
              strokeWidth="1.2"
            />
            {[134, 148, 162, 176, 190].map((ly) => (
              <line
                key={ly}
                x1="426"
                y1={ly}
                x2="372"
                y2={ly}
                stroke={strokeActive ? '#22c55e' : '#ef4444'}
                strokeWidth="1"
                strokeDasharray="3 3"
                opacity="0.7"
              />
            ))}

            {/* Force direction arrow when descending */}
            {t >= 0.28 && t <= 0.52 && (
              <g opacity="0.85">
                <line x1="378" y1="126" x2="378" y2="162" stroke="#f59e0b" strokeWidth="3" />
                <polygon points="372,160 384,160 378,170" fill="#f59e0b" />
              </g>
            )}

            {/* Labels */}
            {callout(194, 58, 'Flywheel (Energi Putar)', 165, 42, 'end')}
            {callout(330, 72, 'Eccentric Crank & Conrod', 432, 62, 'start')}
            {callout(354, ramTopY + 12, 'Ram / Slide (Gibs)', 442, 108, 'start')}
            {callout(430, 142, 'Light Curtain Pengaman', 452, 144, 'start')}
            {callout(350, 194, 'Lower Die & Bolster', 452, 224, 'start')}
            {callout(330, 258, 'Saluran Scrap (Slug)', 202, 246, 'end')}
          </svg>
        ),
      };
    }

    // ────────────────────────────────────────────────────────────────────────
    // 2. HYDRAULIC PRESS (Oil flow -> twin pistons -> deep draw panel -> gauge)
    // ────────────────────────────────────────────────────────────────────────
    if (op === 'hydraulic-press') {
      const stroke =
        t < 0.2
          ? 0
          : t < 0.45
            ? lerp(0, 0.48, smooth(seg(t, 0.2, 0.45)))
            : t < 0.72
              ? lerp(0.48, 1, smooth(seg(t, 0.45, 0.72)))
              : t < 0.9
                ? lerp(1, 0, smooth(seg(t, 0.72, 0.9)))
                : 0;
      const drawDepth = t >= 0.45 && t <= 0.9 ? Math.max(0, (stroke - 0.45) / 0.55) : 0;
      const panelFormed =
        t >= 0.45 ? (t < 0.72 ? drawDepth : 1) : 0;
      const liftY = t >= 0.9 ? Math.sin(seg(t, 0.9, 1) * Math.PI) * 14 : 0;

      const platenY = 104 + stroke * 44;
      const pressureBar =
        t < 0.2
          ? 25
          : t < 0.45
            ? Math.round(lerp(25, 95, seg(t, 0.2, 0.45)))
            : t < 0.72
              ? Math.round(lerp(95, 195, smooth(seg(t, 0.45, 0.72))))
              : t < 0.85
                ? Math.round(lerp(195, 30, seg(t, 0.72, 0.85)))
                : 25;
      const gaugeDeg = lerp(-125, 125, (pressureBar - 20) / 190);
      const oilDown = t >= 0.2 && t < 0.72;
      const oilUp = t >= 0.72 && t < 0.9;
      const oilChamberH = 12 + stroke * 30;
      const d = panelFormed * 22;

      return {
        telemetry: [
          { label: 'Tekanan Oli', value: `${pressureBar} bar`, accent: pressureBar > 120 },
          { label: 'Arah Katup', value: oilDown ? 'PUSH DOWN' : oilUp ? 'RETRACT' : 'NEUTRAL' },
          { label: 'Kedalaman Draw', value: `${Math.round(d * 2.2)} mm` },
          { label: 'Status', value: t >= 0.45 && t < 0.72 ? 'FORMING' : 'CYCLE' },
        ],
        svg: (
          <svg
            viewBox="0 0 680 300"
            className="h-auto w-full"
            role="img"
            aria-label="Animasi cara kerja mesin Hydraulic Press Deep Drawing"
          >
            <IndustrialSvgDefs prefix="sim-hp" />
            <rect x="0" y="270" width="680" height="30" className="fill-slate-200/45 dark:fill-slate-800/40" />
            <ellipse cx="320" cy="272" rx="235" ry="11" className="fill-slate-900/12 dark:fill-black/40" />

            {/* Hydraulic Hoses (Crown <-> HPU) */}
            <path
              d="M490 156 V32 H374"
              fill="none"
              stroke="#1e293b"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M490 156 V32 H374"
              fill="none"
              stroke={oilDown ? '#f59e0b' : oilUp ? '#38bdf8' : '#64748b'}
              strokeWidth="2.5"
              strokeDasharray="7 5"
              className={oilDown ? 'anim-flow-fast' : oilUp ? 'anim-flow-reverse' : undefined}
            />
            <path d="M294 32 H374" fill="none" stroke="#1e293b" strokeWidth="5" />
            <path
              d="M294 32 H374"
              fill="none"
              stroke={oilDown ? '#f59e0b' : oilUp ? '#38bdf8' : '#64748b'}
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* H-Frame Crown + Base */}
            <rect x="174" y="48" width="268" height="36" rx="4" fill="url(#sim-hp-machine-blue)" stroke="#0f2336" strokeWidth="2" />
            <rect x="174" y="220" width="268" height="46" rx="4" fill="url(#sim-hp-machine-blue)" stroke="#0f2336" strokeWidth="2" />

            {/* Guide Tie-Rods */}
            <rect x="190" y="84" width="16" height="136" fill="url(#sim-hp-chrome)" stroke="#475569" strokeWidth="1" />
            <rect x="410" y="84" width="16" height="136" fill="url(#sim-hp-chrome)" stroke="#475569" strokeWidth="1" />

            {/* Twin Cutaway Hydraulic Cylinders */}
            {[258, 326].map((cx) => (
              <g key={cx}>
                <rect x={cx} y="14" width="40" height="50" rx="3" fill="#1e293b" stroke="#64748b" strokeWidth="1.6" />
                {/* Oil inside upper chamber */}
                <rect
                  x={cx + 3}
                  y="17"
                  width="34"
                  height={oilChamberH}
                  rx="1"
                  fill="url(#sim-hp-oil)"
                />
                {/* Moving Piston head */}
                <rect
                  x={cx + 3}
                  y={17 + oilChamberH}
                  width="34"
                  height="7"
                  fill="#94a3b8"
                  stroke="#334155"
                />
                {/* Chrome rod connected to moving platen */}
                <rect
                  x={cx + 13}
                  y={24 + oilChamberH}
                  width="14"
                  height={platenY - (24 + oilChamberH)}
                  fill="url(#sim-hp-chrome)"
                  stroke="#475569"
                  strokeWidth="0.8"
                />
              </g>
            ))}

            {/* Lower Deep-Draw Die Cavity */}
            <path
              d="M226 196 H266 V220 H350 V196 H390 V222 H226 Z"
              fill="url(#sim-hp-cast-dark)"
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            {/* Ejector pin lifting formed part */}
            <rect x="303" y={214 - liftY} width="10" height={12 + liftY} fill="url(#sim-hp-brass)" />

            {/* Sheet Metal Blank -> 3D Deep-Drawn Panel */}
            <path
              d={`M ${222} ${194 - liftY} L ${266} ${194 - liftY} L ${270} ${194 + d - liftY} L ${346} ${194 + d - liftY} L ${350} ${194 - liftY} L ${394} ${194 - liftY}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />

            {/* Moving Platen + Upper Deep-Draw Punch */}
            <g>
              <rect
                x="212"
                y={platenY}
                width="192"
                height="20"
                rx="2"
                fill="url(#sim-hp-steel)"
                stroke="#334155"
                strokeWidth="1.4"
              />
              {/* Side blankholder clamp blocks */}
              <rect x="226" y={platenY + 20} width="34" height="22" fill="url(#sim-hp-brass)" stroke="#78350f" />
              <rect x="356" y={platenY + 20} width="34" height="22" fill="url(#sim-hp-brass)" stroke="#78350f" />
              {/* Center draw punch */}
              <rect
                x="273"
                y={platenY + 20}
                width="70"
                height="28"
                rx="3"
                fill="url(#sim-hp-cast-dark)"
                stroke="#0f172a"
                strokeWidth="1.4"
              />
            </g>

            {/* HPU Tank + Oil Sight Glass + Animated Pressure Gauge */}
            <rect x="468" y="156" width="96" height="110" rx="5" fill="url(#sim-hp-cast-dark)" stroke="#1e293b" strokeWidth="1.6" />
            {/* Oil sight glass */}
            <rect x="484" y="190" width="12" height="50" rx="2" fill="#0f172a" stroke="#64748b" />
            <rect x="486" y={206 + (oilDown ? 6 : 0)} width="8" height={32 - (oilDown ? 6 : 0)} rx="1" fill="url(#sim-hp-oil)" />
            {/* Spinning pump motor emblem */}
            <circle cx="534" cy="184" r="15" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
            <g transform={`translate(534 184) rotate(${(t * 1440).toFixed(0)})`}>
              <line x1="-9" y1="0" x2="9" y2="0" stroke="#38bdf8" strokeWidth="2.5" />
              <line x1="0" y1="-9" x2="0" y2="9" stroke="#38bdf8" strokeWidth="2.5" />
            </g>
            <text x="516" y="256" textAnchor="middle" className="fill-slate-300 font-mono text-[8px]">HPU</text>

            {/* Analog Pressure Gauge */}
            <circle cx="516" cy="126" r="20" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
            <path d="M503 136 A16 16 0 1 1 529 136" fill="none" stroke="#cbd5e1" strokeWidth="3" />
            <path d="M522 112 A16 16 0 0 1 529 136" fill="none" stroke="#ef4444" strokeWidth="3" />
            <g transform={`translate(516 126) rotate(${gaugeDeg.toFixed(1)})`}>
              <line x1="0" y1="4" x2="0" y2="-13" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <circle cx="516" cy="126" r="3" fill="#0f172a" />
            <text x="516" y="143" textAnchor="middle" className="fill-slate-700 font-mono text-[6.5px] font-bold">BAR</text>

            {/* Two-Hand Operator Console */}
            <rect x="96" y="188" width="44" height="78" fill="url(#sim-hp-steel)" stroke="#475569" strokeWidth="1.2" />
            <rect x="86" y="178" width="64" height="16" rx="3" fill="url(#sim-hp-cast-dark)" />
            <circle cx="100" cy="186" r="4" fill={stroke > 0.05 ? '#22c55e' : '#64748b'} />
            <circle cx="136" cy="186" r="4" fill={stroke > 0.05 ? '#22c55e' : '#64748b'} />

            {/* Labels */}
            {callout(278, 36, 'Silinder Oli', 148, 34, 'end')}
            {callout(198, 128, 'Guide Tie-Rod', 148, 102, 'end')}
            {callout(244, platenY + 30, 'Blankholder Clamp', 148, 152, 'end')}
            {callout(516, 106, 'Pressure Gauge', 540, 72, 'start')}
            {callout(490, 214, 'Sight Glass', 662, 214, 'end')}
            {callout(308, 212, 'Ejector Pin', 444, 246, 'start')}
          </svg>
        ),
      };
    }

    // ────────────────────────────────────────────────────────────────────────
    // 3. CUTTING / SHEARING (Progressive angled guillotine blade + hold-downs)
    // ────────────────────────────────────────────────────────────────────────
    if (op === 'cutting') {
      const feedP = t < 0.22 ? smooth(seg(t, 0, 0.22)) : 1;
      const clampDown =
        t < 0.22
          ? 0
          : t < 0.36
            ? smooth(seg(t, 0.22, 0.36))
            : t < 0.8
              ? 1
              : 1 - smooth(seg(t, 0.8, 0.94));
      const bladeP =
        t < 0.38
          ? 0
          : t < 0.68
            ? smooth(seg(t, 0.38, 0.68))
            : t < 0.82
              ? 1 - smooth(seg(t, 0.68, 0.82))
              : 0;
      const cutActive = t >= 0.42 && t <= 0.66;
      const cutProgress = clamp01((t - 0.42) / 0.24); // 0 -> 1 left to right!
      const dropP = t >= 0.66 && t <= 0.88 ? smooth(seg(t, 0.66, 0.88)) : 0;

      // Angled upper blade tilts lower on the left side (rake angle!)
      const bladeOffsetY = bladeP * 56;
      const bladeLeftY = 114 + bladeOffsetY;
      const bladeRightY = 90 + bladeOffsetY;
      const shearPtX = lerp(218, 434, cutProgress);
      const shearPtY = 166;

      return {
        telemetry: [
          { label: 'Feed Pelat', value: `${Math.round(feedP * 100)}%` },
          { label: 'Hold-Down', value: clampDown > 0.8 ? 'TERJEPIT' : 'TERBUKA', green: clampDown > 0.8 },
          { label: 'Progres Potong', value: `${Math.round(cutProgress * 100)}%`, accent: cutActive },
          { label: 'Rake Angle', value: '~1.5° (Halus)' },
        ],
        svg: (
          <svg
            viewBox="0 0 680 300"
            className="h-auto w-full"
            role="img"
            aria-label="Animasi cara kerja mesin Guillotine Shearing Cutting"
          >
            <IndustrialSvgDefs prefix="sim-cut" />
            <rect x="0" y="270" width="680" height="30" className="fill-slate-200/45 dark:fill-slate-800/40" />
            <ellipse cx="330" cy="272" rx="230" ry="11" className="fill-slate-900/12 dark:fill-black/40" />

            {/* Main housing frame behind cutting zone */}
            <rect x="172" y="42" width="310" height="220" rx="6" fill="url(#sim-cut-machine-blue)" stroke="#0f2336" strokeWidth="2" />
            <rect x="196" y="102" width="262" height="74" rx="2" fill="#0f172a" opacity="0.6" />

            {/* Yellow Backgauge stop behind blade */}
            <rect x="206" y="175" width="242" height="9" rx="2" fill="#eab308" stroke="#854d0e" strokeWidth="1" />
            <text x="327" y="182.5" textAnchor="middle" className="fill-slate-900 font-mono text-[6.5px] font-bold">BACKGAUGE</text>

            {/* Support Bed & Fixed Lower Hardened Blade */}
            <path d="M156 172 L498 172 L478 214 L176 214 Z" fill="url(#sim-cut-steel)" stroke="#334155" strokeWidth="1.4" />
            <rect x="204" y="168" width="246" height="6" fill="#334155" stroke="#0f172a" strokeWidth="1" />

            {/* Sheet Metal Blank feeding + separating cleanly */}
            {t < 0.88 && (
              <g>
                {/* Main sheet held flat on left side of cut */}
                <rect
                  x={lerp(116, 210, feedP)}
                  y="163"
                  width="228"
                  height="5.5"
                  fill="#38bdf8"
                  stroke="#0369a1"
                  strokeWidth="1"
                  opacity={t > 0.8 ? 0.35 : 1}
                />
                {/* Cut-off strip dropping off the bed after progressive cut completes */}
                {cutProgress > 0 && (
                  <g
                    transform={`translate(${(dropP * 14).toFixed(1)} ${(dropP * dropP * 68).toFixed(1)}) rotate(${(dropP * 18).toFixed(1)} 324 196)`}
                    opacity={1 - dropP * 0.75}
                  >
                    <path
                      d={`M ${214} 190 L ${214 + cutProgress * 222} 190 L ${214 + cutProgress * 222} 198 L 214 198 Z`}
                      fill="#0ea5e9"
                      stroke="#0369a1"
                      strokeWidth="1"
                    />
                  </g>
                )}
              </g>
            )}

            {/* Moving Angled Upper Guillotine Shear Blade */}
            <g>
              <path
                d={`M 206 ${bladeLeftY} L 448 ${bladeRightY} L 448 ${bladeRightY - 22} L 206 ${bladeLeftY - 22} Z`}
                fill="url(#sim-cut-chrome)"
                stroke="#1e293b"
                strokeWidth="1.5"
              />
              {/* Hardened cutting edge highlight */}
              <line
                x1="206"
                y1={bladeLeftY}
                x2="448"
                y2={bladeRightY}
                stroke="#f8fafc"
                strokeWidth="2.5"
              />
            </g>

            {/* Scissor intersection spark glint */}
            {cutActive && (
              <g>
                <circle cx={shearPtX} cy={shearPtY} r="7" fill="#fbbf24" opacity="0.45" />
                <circle cx={shearPtX} cy={shearPtY} r="3" fill="#fffbeb" />
                <line
                  x1={shearPtX}
                  y1={shearPtY}
                  x2={shearPtX + 8}
                  y2={shearPtY + 11}
                  stroke="#fbbf24"
                  strokeWidth="1.8"
                />
                <line
                  x1={shearPtX}
                  y1={shearPtY}
                  x2={shearPtX - 7}
                  y2={shearPtY + 9}
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {/* Row of 5 Hydraulic Hold-Down Clamp Feet */}
            {[232, 280, 328, 376, 424].map((cx) => (
              <g key={cx} transform={`translate(0 ${(clampDown * 18).toFixed(1)})`}>
                <rect x={cx - 6} y="120" width="12" height="23" rx="1.5" fill="url(#sim-cut-brass)" stroke="#78350f" strokeWidth="1" />
                <rect x={cx - 10} y="141" width="20" height="4.5" rx="1" fill="#1e293b" />
              </g>
            ))}

            {/* Subtle Safety Guard Bar */}
            <rect x="200" y="150" width="256" height="5" fill="url(#sim-cut-hazard)" opacity="0.7" />

            {/* Drop-off ramp tray */}
            <path d="M210 214 L442 214 L468 258 L184 258 Z" fill="#1e293b" opacity="0.7" />

            {/* Callouts */}
            {callout(320, bladeLeftY - 12, 'Upper Shear Blade (Miring)', 470, 74, 'start')}
            {callout(232, 134 + clampDown * 18, 'Hold-Down Clamps', 148, 128, 'end')}
            {callout(438, 178, 'Backgauge Stop', 494, 178, 'start')}
            {callout(210, 170, 'Lower Fixed Blade', 148, 210, 'end')}
            {callout(327, 238, 'Saluran Keluar Blank', 492, 238, 'start')}
          </svg>
        ),
      };
    }

    // ────────────────────────────────────────────────────────────────────────
    // 4. BENDING (CNC Press Brake with REAL 0° -> 94° -> 90° SPRINGBACK!)
    // ────────────────────────────────────────────────────────────────────────
    if (op === 'bending') {
      // Side cross-section enlarged so angle & springback are crystal clear!
      const punchProgress =
        t < 0.2
          ? 0
          : t < 0.56
            ? smooth(seg(t, 0.2, 0.56))
            : t < 0.66
              ? 1
              : t < 0.84
                ? 1 - smooth(seg(t, 0.66, 0.84))
                : 0;
      // Wing fold angle (degrees from flat horizontal): 0° -> 47° per wing (included = 86° -> overbend 94°!) -> relaxes to 45° per wing (90° true!)
      let wingDeg = 0;
      let springbackActive = false;
      if (t < 0.2) {
        wingDeg = 0;
      } else if (t < 0.56) {
        wingDeg = lerp(0, 47, smooth(seg(t, 0.2, 0.56)));
      } else if (t < 0.66) {
        wingDeg = 47;
      } else if (t < 0.78) {
        wingDeg = lerp(47, 45, smooth(seg(t, 0.66, 0.78)));
        springbackActive = true;
      } else if (t < 0.96) {
        wingDeg = 45;
      } else {
        wingDeg = 45;
      }

      const bendAngle = Math.round(wingDeg * 2); // 0° -> 94° -> 90°!
      const includedAngle = Math.max(86, 180 - bendAngle);
      const liftOut = t >= 0.84 ? Math.sin(seg(t, 0.84, 1) * Math.PI) * 18 : 0;

      const cx = 330;
      const apexY = 186 + Math.min(1, punchProgress) * 18 - liftOut; // pivot center inside V groove
      const rad = (wingDeg * Math.PI) / 180;
      const wingLen = 112;
      const lx = cx - Math.cos(rad) * wingLen;
      const ly = apexY - Math.sin(rad) * wingLen;
      const rx = cx + Math.cos(rad) * wingLen;
      const ry = apexY - Math.sin(rad) * wingLen;

      const punchTipY = 104 + punchProgress * 92; // meets sheet apex at ~196

      return {
        telemetry: [
          { label: 'Sudut Tekuk', value: `${bendAngle}°`, accent: bendAngle > 90 },
          { label: 'Sudut Dalam', value: `${includedAngle}°` },
          {
            label: 'Springback',
            value: springbackActive ? '-4° → 90°' : bendAngle > 90 ? 'Overbend +4°' : 'Siap',
            green: bendAngle === 90 && t >= 0.76,
            accent: bendAngle > 90,
          },
          { label: 'Ram Position', value: `${Math.round(punchProgress * 100)}%` },
        ],
        svg: (
          <svg
            viewBox="0 0 680 300"
            className="h-auto w-full"
            role="img"
            aria-label="Animasi cara kerja CNC Press Brake Bending dengan efek springback"
          >
            <IndustrialSvgDefs prefix="sim-bd" />
            <rect x="0" y="270" width="680" height="30" className="fill-slate-200/45 dark:fill-slate-800/40" />

            {/* Side Machine Throat Frame (Left silhouette) */}
            <path d="M84 268 V36 H220 V90 H156 V218 H248 V268 Z" fill="url(#sim-bd-machine-blue)" opacity="0.28" stroke="#334155" strokeDasharray="4 3" />

            {/* Multi-V Lower Die (Side Cutaway) */}
            <path
              d="M238 186 H288 L330 228 L372 186 H422 V246 H238 Z"
              fill="url(#sim-bd-cast-dark)"
              stroke="#0f172a"
              strokeWidth="2"
            />
            {/* Heavy Lower Die Bed */}
            <rect x="196" y="246" width="268" height="24" rx="3" fill="url(#sim-bd-steel)" stroke="#334155" strokeWidth="1.6" />

            {/* Backgauge finger behind die */}
            <rect x="444" y="176" width="14" height="10" rx="1" fill="#eab308" stroke="#854d0e" />
            <line x1="458" y1="181" x2="504" y2="181" stroke="#64748b" strokeWidth="4" />

            {/* Bent Sheet Metal Panel (pivoting symmetrically!) */}
            <path
              d={`M ${lx.toFixed(1)} ${ly.toFixed(1)} L ${cx} ${apexY.toFixed(1)} L ${rx.toFixed(1)} ${ry.toFixed(1)}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={`M ${lx.toFixed(1)} ${ly.toFixed(1)} L ${cx} ${apexY.toFixed(1)} L ${rx.toFixed(1)} ${ry.toFixed(1)}`}
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Moving Upper Hydraulic Ram Beam + Segmented V-Punch */}
            <g>
              <rect
                x="230"
                y={punchTipY - 122}
                width="200"
                height="48"
                rx="3"
                fill="url(#sim-bd-steel-v)"
                stroke="#334155"
                strokeWidth="1.6"
              />
              {/* Chrome drive rod */}
              <rect x="314" y="0" width="32" height={Math.max(4, punchTipY - 122)} fill="url(#sim-bd-chrome)" stroke="#475569" />
              {/* V-Punch tapered blade */}
              <path
                d={`M 304 ${punchTipY - 74} H 356 L 348 ${punchTipY - 30} L 330 ${punchTipY} L 312 ${punchTipY - 30} Z`}
                fill="url(#sim-bd-cast-dark)"
                stroke="#0f172a"
                strokeWidth="1.6"
              />
            </g>

            {/* Target 90° dotted reference lines */}
            {wingDeg > 2 && (
              <g opacity="0.55">
                <line x1={cx} y1={apexY} x2={cx - 84} y2={apexY - 84} stroke="#16a34a" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1={cx} y1={apexY} x2={cx + 84} y2={apexY - 84} stroke="#16a34a" strokeWidth="1.2" strokeDasharray="4 3" />
              </g>
            )}

            {/* Dynamic Angle Badge */}
            {wingDeg > 4 && (
              <g>
                <rect
                  x="472"
                  y="74"
                  width="136"
                  height="52"
                  rx="8"
                  className={
                    bendAngle > 90
                      ? 'fill-amber-50 stroke-amber-400 dark:fill-amber-950/70 dark:stroke-amber-600'
                      : bendAngle === 90 && t >= 0.76
                        ? 'fill-emerald-50 stroke-emerald-400 dark:fill-emerald-950/70 dark:stroke-emerald-600'
                        : 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600'
                  }
                  strokeWidth="1.5"
                />
                <text x="540" y="92" textAnchor="middle" className="fill-slate-500 font-mono text-[8px] font-semibold uppercase dark:fill-slate-400">
                  {bendAngle > 90 ? 'Overbend Kompensasi' : springbackActive ? 'Relaksasi Elastis' : 'Sudut Tekuk Aktual'}
                </text>
                <text
                  x="540"
                  y="114"
                  textAnchor="middle"
                  className={
                    bendAngle > 90
                      ? 'fill-amber-700 font-mono text-[15px] font-bold dark:fill-amber-300'
                      : bendAngle === 90 && t >= 0.76
                        ? 'fill-emerald-700 font-mono text-[15px] font-bold dark:fill-emerald-300'
                        : 'fill-slate-900 font-mono text-[15px] font-bold dark:fill-slate-100'
                  }
                >
                  {bendAngle}° {bendAngle > 90 ? '(+4°)' : bendAngle === 90 && t >= 0.76 ? 'OK ✓' : ''}
                </text>
              </g>
            )}

            {/* Labels */}
            {callout(330, punchTipY - 96, 'Upper Ram Beam', 194, 52, 'end')}
            {callout(342, punchTipY - 36, 'V-Punch Blade', 470, 148, 'start')}
            {callout(451, 181, 'Backgauge', 506, 184, 'start')}
            {callout(386, 224, 'Multi-V Lower Die', 470, 226, 'start')}
            {callout(lx + 18, ly + 4, 'Panel Logam', 152, 130, 'end')}
          </svg>
        ),
      };
    }

    // ────────────────────────────────────────────────────────────────────────
    // 5. STAMPING / EMBOSS (4-Post Progressive Die + Compressing Coil Springs)
    // ────────────────────────────────────────────────────────────────────────
    const closeP =
      t < 0.22
        ? 0
        : t < 0.5
          ? smooth(seg(t, 0.22, 0.5))
          : t < 0.62
            ? 1
            : t < 0.84
              ? 1 - smooth(seg(t, 0.62, 0.84))
              : 0;
    const upperShoeY = 44 + closeP * 54; // bottom = upperShoeY + 22
    const punchBottomY = upperShoeY + 22 + 54;
    // Stripper plate contacts sheet at upperShoeY + 22 + 44 <= 168
    const stripperY = Math.min(162, upperShoeY + 58);
    const springTopY = upperShoeY + 22;
    const springBottomY = stripperY;
    const springRatio = Math.max(0.35, (springBottomY - springTopY) / 36);

    const embossed = t >= 0.52 && t < 0.98;
    const stripOffsetX =
      t < 0.22
        ? lerp(-92, 0, smooth(seg(t, 0, 0.22)))
        : t > 0.84
          ? lerp(0, 96, smooth(seg(t, 0.84, 1)))
          : 0;
    const slugDropP = t >= 0.52 && t <= 0.78 ? seg(t, 0.52, 0.78) : 0;

    return {
      telemetry: [
        { label: 'Langkah Die', value: `${Math.round(closeP * 100)}%` },
        { label: 'Kompresi Pegas', value: `${Math.round((1 - springRatio) * 100)}%` },
        { label: 'Emboss & Pierce', value: embossed ? 'SELESAI ✓' : 'STANDBY', green: embossed },
        { label: 'Guide Alignment', value: '4 POST' },
      ],
      svg: (
        <svg
          viewBox="0 0 680 300"
          className="h-auto w-full"
          role="img"
          aria-label="Animasi cara kerja Progressive Stamping & Embossing Die Set"
        >
          <IndustrialSvgDefs prefix="sim-st" />
          <rect x="0" y="270" width="680" height="30" className="fill-slate-200/45 dark:fill-slate-800/40" />
          <ellipse cx="340" cy="272" rx="235" ry="11" className="fill-slate-900/12 dark:fill-black/40" />

          {/* Lower Bolster + Die Shoe + Cavity */}
          <rect x="150" y="232" width="380" height="32" rx="4" fill="url(#sim-st-machine-blue)" stroke="#0f2336" strokeWidth="2" />
          <path
            d="M190 176 H244 V206 H258 V176 H274 L290 189 H390 L406 176 H422 V206 H436 V176 H490 V232 H190 Z"
            fill="url(#sim-st-cast-dark)"
            stroke="#0f172a"
            strokeWidth="1.8"
          />

          {/* Falling punched slugs left & right */}
          {slugDropP > 0 && (
            <>
              <rect x="246" y={182 + slugDropP * 38} width="10" height="4" fill="#38bdf8" />
              <rect x="424" y={182 + slugDropP * 38} width="10" height="4" fill="#38bdf8" />
            </>
          )}

          {/* Chrome Guide Pins (fixed vertically to lower shoe) */}
          <rect x="198" y="48" width="14" height="140" fill="url(#sim-st-chrome)" stroke="#475569" strokeWidth="1" />
          <rect x="468" y="48" width="14" height="140" fill="url(#sim-st-chrome)" stroke="#475569" strokeWidth="1" />

          {/* Moving Galvanized Sheet Strip */}
          <g transform={`translate(${stripOffsetX.toFixed(1)} 0)`}>
            {!embossed ? (
              <rect x="148" y="168" width="384" height="6" rx="1" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
            ) : (
              <g>
                <path
                  d="M 148 171 H 244 M 258 171 H 276 L 292 183 H 388 L 404 171 H 422 M 436 171 H 532"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                {/* Show punched mounting holes cleanly */}
                <rect x="244" y="168" width="14" height="6" fill="#0f172a" />
                <rect x="422" y="168" width="14" height="6" fill="#0f172a" />
              </g>
            )}
          </g>

          {/* Moving Upper Die Shoe + Punches + Brass Emboss Insert */}
          <g>
            <rect
              x="184"
              y={upperShoeY}
              width="312"
              height="22"
              rx="3"
              fill="url(#sim-st-steel)"
              stroke="#334155"
              strokeWidth="1.6"
            />
            {/* Bronze guide bushings sliding on pins */}
            <rect x="194" y={upperShoeY + 22} width="22" height="16" fill="url(#sim-st-brass)" stroke="#78350f" />
            <rect x="464" y={upperShoeY + 22} width="22" height="16" fill="url(#sim-st-brass)" stroke="#78350f" />
            {/* Drive shank */}
            <rect x="318" y={Math.max(4, upperShoeY - 34)} width="44" height="34" fill="url(#sim-st-cast-dark)" stroke="#0f172a" />
            {/* Center Brass Embossing Insert */}
            <path
              d={`M 278 ${upperShoeY + 22} H 402 V ${upperShoeY + 52} L 386 ${upperShoeY + 64} H 294 L 278 ${upperShoeY + 52} Z`}
              fill="url(#sim-st-brass)"
              stroke="#78350f"
              strokeWidth="1.4"
            />
            {/* Left & Right Hardened Piercing Punches */}
            <rect x="245" y={upperShoeY + 22} width="12" height={punchBottomY - (upperShoeY + 22)} fill="#1e293b" stroke="#94a3b8" />
            <rect x="423" y={upperShoeY + 22} width="12" height={punchBottomY - (upperShoeY + 22)} fill="#1e293b" stroke="#94a3b8" />
          </g>

          {/* Compressing Industrial Die Springs (Blue/Yellow) */}
          <path
            d={buildSpringPath(226, springTopY, springBottomY, 5, 7)}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={buildSpringPath(454, springTopY, springBottomY, 5, 7)}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Spring-loaded Stripper Plate */}
          <g>
            <rect x="218" y={stripperY} width="26" height="8" rx="1" fill="url(#sim-st-steel)" stroke="#334155" />
            <rect x="260" y={stripperY} width="160" height="8" rx="1" fill="url(#sim-st-steel)" stroke="#334155" opacity="0.25" />
            <rect x="436" y={stripperY} width="26" height="8" rx="1" fill="url(#sim-st-steel)" stroke="#334155" />
          </g>

          {/* Labels */}
          {callout(205, 70, 'Guide Pin (4 Post)', 148, 62, 'end')}
          {callout(340, upperShoeY + 42, 'Emboss Insert', 506, 86, 'start')}
          {callout(429, upperShoeY + 46, 'Piercing Punch', 506, 122, 'start')}
          {callout(454, (springTopY + springBottomY) / 2, 'Die Spring', 506, 158, 'start')}
          {callout(340, 206, 'Lower Die', 506, 206, 'start')}
          {callout(250, 212, 'Lubang Slug', 148, 224, 'end')}
        </svg>
      ),
    };
  };

  const scene = renderScene();

  return (
    <div className="space-y-3">
      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Jeda animasi' : 'Jalankan animasi'}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              playing
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'bg-brand-solid text-white hover:bg-brand-solid-hover'
            }`}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Jeda' : 'Putar Animasi'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setT(0);
              setPlaying(true);
            }}
            aria-label="Ulang siklus"
            title="Ulang dari awal siklus"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-body hover:bg-surface-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <div className="ml-1 inline-flex items-center rounded-lg border border-border-subtle bg-surface-muted/60 p-0.5 text-xs">
            {([0.5, 1, 2] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeed(spd)}
                aria-pressed={speed === spd}
                className={`rounded-md px-2.5 py-1 font-mono font-semibold transition-colors ${
                  speed === spd
                    ? 'bg-surface text-heading shadow-xs'
                    : 'text-muted hover:text-heading'
                }`}
              >
                {spd}×
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            aria-pressed={showLabels}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showLabels
                ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-border-subtle bg-surface text-muted hover:text-heading'
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            <span>{showLabels ? 'Label: ON' : 'Label: OFF'}</span>
          </button>
        </div>
      </div>

      {/* Live Animated Cutaway Stage */}
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-[#f4f6f9] dark:bg-slate-900">
        {/* Live Telemetry Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface/90 px-3.5 py-2">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wide text-heading">
            <span
              className={`h-2 w-2 rounded-full ${
                playing ? 'bg-emerald-500 anim-pulse-soft' : 'bg-slate-400'
              }`}
            />
            {playing ? 'Siklus Berjalan' : 'Dijeda'} · {currentPhase.label}
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tabular-nums">
            {scene.telemetry.map((m) => (
              <span key={m.label} className="text-muted">
                {m.label}:{' '}
                <strong
                  className={
                    m.green
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : m.accent
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-heading'
                  }
                >
                  {m.value}
                </strong>
              </span>
            ))}
          </div>
        </div>

        {/* Animated SVG Viewport */}
        <div className="overflow-x-auto px-2 py-2">{scene.svg}</div>

        {/* Cycle Scrubber */}
        <div className="flex items-center gap-3 border-t border-border-subtle bg-surface/70 px-3.5 py-2.5">
          <span className="shrink-0 font-mono text-xs font-medium text-muted tabular-nums">
            Siklus {Math.round(t * 100)}%
          </span>
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(t * 1000)}
            onChange={(e) => {
              setPlaying(false);
              setT(Number(e.target.value) / 1000);
            }}
            aria-label="Geser posisi siklus mesin"
            className="h-2 w-full cursor-pointer accent-blue-600"
          />
          <span className="hidden shrink-0 font-mono text-xs text-muted sm:inline">
            Konseptual · Edukatif
          </span>
        </div>
      </div>

      {/* Phase Chips + Live Explanation */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {phases.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => jumpToPhase(idx)}
              aria-pressed={idx === phaseIndex}
              className={`min-h-[38px] rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                idx === phaseIndex
                  ? 'border-brand-solid bg-brand-solid text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="rounded-xl border border-border-subtle bg-surface-muted/50 px-4 py-3 text-sm leading-relaxed text-body sm:text-[15px]">
          <strong className="font-semibold text-heading">
            {currentPhase.label}:
          </strong>{' '}
          {currentPhase.desc}
        </p>
      </div>
    </div>
  );
}

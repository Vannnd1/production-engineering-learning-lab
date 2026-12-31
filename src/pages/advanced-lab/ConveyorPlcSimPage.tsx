import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  OctagonAlert,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useAdvancedLabState } from '../../utils/advancedLabStorage';
import { INDUSTRIAL_ASSETS } from '../../data/visuals/industrialAssets';
import { IndustrialSvgDefs } from '../../components/visuals/IndustrialSvgDefs';

type PlcMode = 'normal' | 'sensor_fail' | 'estop';

export function ConveyorPlcSimPage() {
  useDocumentTitle('LAB-06 · Advanced Conveyor & PLC Simulator');
  const { markLabVisited, markLabCompleted } = useAdvancedLabState();

  const [mode, setMode] = useState<PlcMode>('normal');
  const [startLatched, setStartLatched] = useState(false);
  const [stopPressed, setStopPressed] = useState(false);
  const [eStopActive, setEStopActive] = useState(false);
  const [materialPos, setMaterialPos] = useState<number>(10); // 10..88 %
  const [hasMaterial, setHasMaterial] = useState(true);
  const [sensorFault, setSensorFault] = useState(false);
  const [scanPhase, setScanPhase] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    markLabVisited('lab06');
  }, [markLabVisited]);

  const proximityTriggered =
    hasMaterial && !sensorFault && materialPos >= 22 && materialPos <= 36;
  const photoelectricTriggered =
    hasMaterial && !sensorFault && materialPos >= 64 && materialPos <= 80;

  const safetyPermissive = !eStopActive;
  const motorRunning = startLatched && !stopPressed && safetyPermissive && !photoelectricTriggered;
  const alarmActive = eStopActive || (mode === 'sensor_fail' && sensorFault && hasMaterial);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!motorRunning || prefersReduced) return;

    const timer = window.setInterval(() => {
      setScanPhase((p) => (((p + 1) % 3) as 0 | 1 | 2));
      setMaterialPos((prev) => {
        if (!hasMaterial) return prev;
        if (prev >= 86) return 86;
        return Math.min(86, prev + 4);
      });
    }, 280);
    return () => window.clearInterval(timer);
  }, [motorRunning, hasMaterial]);

  const selectMode = (next: PlcMode) => {
    setMode(next);
    setStopPressed(false);
    if (next === 'normal') {
      setSensorFault(false);
      setEStopActive(false);
      setStartLatched(true);
      setHasMaterial(true);
      setMaterialPos(12);
    } else if (next === 'sensor_fail') {
      setSensorFault(true);
      setEStopActive(false);
      setStartLatched(true);
      setHasMaterial(true);
      setMaterialPos(30);
    } else {
      setEStopActive(true);
      setStartLatched(false);
    }
    markLabCompleted('lab06');
  };

  const handleStart = () => {
    if (eStopActive) return;
    setStopPressed(false);
    setStartLatched(true);
    markLabCompleted('lab06');
  };

  const handleStop = () => {
    setStopPressed(true);
    setStartLatched(false);
  };

  const handleToggleEStop = () => {
    setEStopActive((prev) => {
      const next = !prev;
      if (next) setStartLatched(false);
      return next;
    });
    markLabCompleted('lab06');
  };

  const handleReset = () => {
    setMode('normal');
    setStartLatched(false);
    setStopPressed(false);
    setEStopActive(false);
    setSensorFault(false);
    setHasMaterial(true);
    setMaterialPos(10);
    setScanPhase(0);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/lab"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Lab Interaktif
        </Link>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
          LAB-06 · Stage 8
        </span>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Advanced Conveyor &amp; PLC Simulator
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-body">
          Simulasi edukatif hubungan sensor, logika PLC, motor listrik, lampu indikator,
          dan conveyor. Logika ini murni konseptual — <strong>bukan</strong> program PLC
          internal PMI dan tidak mengendalikan perangkat fisik.
        </p>

        {/* Mode Buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'normal' as const, label: 'MODE A — Normal Operation' },
            { id: 'sensor_fail' as const, label: 'MODE B — Sensor Failure' },
            { id: 'estop' as const, label: 'MODE C — Emergency Stop' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => selectMode(m.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                mode === m.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={handleStart}
            disabled={eStopActive}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" /> Start PB
          </button>
          <button
            type="button"
            onClick={handleStop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
          >
            <Square className="h-3.5 w-3.5" /> Stop PB
          </button>
          <button
            type="button"
            onClick={handleToggleEStop}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-white ${
              eStopActive ? 'bg-red-800 ring-2 ring-red-400' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            <OctagonAlert className="h-3.5 w-3.5" />
            {eStopActive ? 'Lepas E-Stop' : 'Emergency Stop'}
          </button>
          <button
            type="button"
            onClick={() => setSensorFault((v) => !v)}
            className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200"
          >
            Sensor: {sensorFault ? 'FAULT' : 'Normal'}
          </button>
          <button
            type="button"
            onClick={() => {
              setHasMaterial(true);
              setMaterialPos(10);
            }}
            className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
          >
            Masukkan Material
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-muted hover:text-heading"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </section>

      {/* Interactive Conveyor SVG */}
      <section className="min-w-0 overflow-hidden rounded-xl border border-border-subtle bg-surface p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap gap-2">
            {['1. Baca Input', '2. Eksekusi Logika', '3. Update Output'].map((lbl, idx) => (
              <span
                key={lbl}
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                  scanPhase === idx && motorRunning
                    ? 'border-[#06B6D4] bg-cyan-50 text-cyan-900 dark:bg-cyan-950/60 dark:text-cyan-200'
                    : 'border-border-subtle bg-surface-muted text-muted'
                }`}
              >
                Scan: {lbl}
              </span>
            ))}
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
              motorRunning
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : alarmActive
                  ? 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {motorRunning ? 'CONVEYOR BERJALAN' : alarmActive ? 'ALARM / E-STOP' : 'BERHENTI'}
          </span>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A] p-3">
          <svg
            viewBox="0 0 760 220"
            className="h-auto w-full min-w-[600px]"
            role="img"
            aria-label="Simulasi conveyor, motor listrik, sensor proximity, sensor photoelectric, dan lampu indikator"
          >
            <IndustrialSvgDefs prefix="lab6" />
            <rect x="0" y="0" width="760" height="220" fill="#0F172A" />
            <text x="16" y="22" fill="#94A3B8" fontSize="10" fontFamily="monospace">
              CONVEYOR &amp; PLC SIMULATOR (EDUKATIF · NON-FISIK)
            </text>

            {/* Conveyor belt frame with textured PVC belt & steel rollers */}
            <rect x="60" y="132" width="620" height="28" rx="14" fill="url(#lab6-belt-tex)" stroke="#475569" strokeWidth="2" />
            {motorRunning && (
              <line x1="88" y1="146" x2="652" y2="146" stroke="#86efac" strokeWidth="2" className="anim-flow-fast" />
            )}
            <circle cx="80" cy="146" r="11" fill="url(#lab6-chrome)" stroke={motorRunning ? '#06B6D4' : '#334155'} strokeWidth="2.5" />
            <circle cx="660" cy="146" r="11" fill="url(#lab6-chrome)" stroke={motorRunning ? '#06B6D4' : '#334155'} strokeWidth="2.5" />

            {/* Electric Motor */}
            <rect x="44" y="168" width="72" height="32" rx="6" fill={motorRunning ? '#166534' : '#1E293B'} stroke={motorRunning ? '#22C55E' : '#475569'} strokeWidth="1.5" />
            <text x="80" y="188" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700">
              MOTOR {motorRunning ? 'ON' : 'OFF'}
            </text>

            {/* Proximity Sensor */}
            <rect x="210" y="64" width="64" height="28" rx="5" fill={proximityTriggered ? '#0284C7' : '#1E293B'} stroke={sensorFault ? '#EF4444' : '#38BDF8'} strokeWidth="1.5" />
            <text x="242" y="82" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
              PROX I0.3
            </text>
            <line x1="242" y1="92" x2="242" y2="128" stroke={proximityTriggered ? '#38BDF8' : '#334155'} strokeDasharray="3 3" strokeWidth="2" />

            {/* Photoelectric Sensor */}
            <rect x="520" y="64" width="76" height="28" rx="5" fill={photoelectricTriggered ? '#D97706' : '#1E293B'} stroke={sensorFault ? '#EF4444' : '#F59E0B'} strokeWidth="1.5" />
            <text x="558" y="82" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
              PHOTO I0.4
            </text>
            <line x1="558" y1="92" x2="558" y2="128" stroke={photoelectricTriggered ? '#F59E0B' : '#334155'} strokeDasharray="3 3" strokeWidth="2" />

            {/* PLC Box */}
            <rect x="340" y="166" width="120" height="36" rx="6" fill="#132036" stroke="#2563EB" strokeWidth="1.5" />
            <text x="400" y="188" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="monospace" fontWeight="700">
              PLC CONTROLLER
            </text>

            {/* Indicator Lamp */}
            <circle cx="696" cy="78" r="14" fill={alarmActive ? '#DC2626' : motorRunning ? '#16A34A' : '#475569'} stroke="#E2E8F0" strokeWidth="1.5" />
            <text x="696" y="106" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="monospace">
              {alarmActive ? 'ALARM' : motorRunning ? 'RUN' : 'IDLE'}
            </text>

            {/* Workpiece / Material */}
            {hasMaterial && (
              <g>
                <rect
                  x={60 + (materialPos / 100) * 560}
                  y={96}
                  width="46"
                  height="34"
                  rx="4"
                  fill="#06B6D4"
                  stroke="#E0F2FE"
                  strokeWidth="1.5"
                />
                <text
                  x={83 + (materialPos / 100) * 560}
                  y={117}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="9"
                  fontWeight="700"
                >
                  UNIT
                </text>
              </g>
            )}
          </svg>
        </div>
      </section>

      {/* PLC I/O & Ladder Logic */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">Status Input &amp; Output PLC</h3>
          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs">
            {[
              { label: 'I0.0 Start PB (NO)', on: startLatched },
              { label: 'I0.1 Stop PB (NC)', on: !stopPressed },
              { label: 'I0.2 E-Stop (NC)', on: !eStopActive },
              { label: 'I0.3 Proximity', on: proximityTriggered },
              { label: 'I0.4 Photoelectric', on: photoelectricTriggered },
              { label: 'Q0.0 Motor Output', on: motorRunning },
              { label: 'Q0.1 Lamp Run', on: motorRunning },
              { label: 'Q0.2 Alarm Red', on: alarmActive },
            ].map((io) => (
              <div
                key={io.label}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-2 ${
                  io.on
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border-border-subtle bg-surface-muted/40 text-muted'
                }`}
              >
                <span className="truncate">{io.label}</span>
                <span className="font-bold">{io.on ? '1' : '0'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">Ladder Logic Sederhana (Konseptual)</h3>
          <p className="mt-1 text-xs text-muted">
            Logika: Start PB AND NOT Stop AND Safety Permissive (NOT E-Stop) AND NOT Photo End → Motor Output
          </p>
          <div className="mt-3 overflow-x-auto rounded-lg bg-[#0F172A]">
            <pre className="p-4 font-mono text-xs leading-relaxed text-slate-200 whitespace-pre">
{`|--[ I0.0 Start ]--[/ I0.1 Stop ]--[/ I0.2 E-Stop ]--[/ I0.4 End ]--( Q0.0 Motor )--|
|                                                                                  |
|   Status Rung: ${motorRunning ? 'TRUE  -> Q0.0 AKTIF (Conveyor Jalan)' : 'FALSE -> Q0.0 NONAKTIF (Conveyor Berhenti)'}`}
            </pre>
          </div>
          {alarmActive && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              <AlertTriangle className="h-3.5 w-3.5" />
              {eStopActive
                ? 'Emergency Stop aktif — lepas E-Stop sebelum menyalakan kembali.'
                : 'Simulasi sensor gagal mendeteksi material — perlu verifikasi teknisi.'}
            </p>
          )}
        </div>
      </section>

      {/* Related Links */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-3.5 text-xs">
          <img
            src={INDUSTRIAL_ASSETS.industrialConveyor3d}
            alt="Bentuk fisik 3D conveyor industri"
            loading="lazy"
            decoding="async"
            className="h-20 w-28 shrink-0 rounded-lg border border-border-subtle bg-[#f4f6f9] object-contain"
          />
          <div>
            <p className="font-mono text-[9.5px] font-semibold uppercase text-blue-700 dark:text-blue-400">
              Wujud Fisik Conveyor
            </p>
            <p className="mt-0.5 font-semibold text-heading">Conveyor Sabuk PVC + Gearmotor + Sensor</p>
            <p className="mt-0.5 text-[11px] text-muted">Menghubungkan simulasi di atas dengan posisi fisik roller, E-Stop, dan sensor bracket di pabrik.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-3.5 text-xs">
          <img
            src={INDUSTRIAL_ASSETS.plcPanel3d}
            alt="Bentuk fisik 3D panel PLC modular industri"
            loading="lazy"
            decoding="async"
            className="h-20 w-28 shrink-0 rounded-lg border border-border-subtle bg-[#f4f6f9] object-contain"
          />
          <div>
            <p className="font-mono text-[9.5px] font-semibold uppercase text-blue-700 dark:text-blue-400">
              Wujud Fisik Panel PLC (Generik)
            </p>
            <p className="mt-0.5 font-semibold text-heading">DIN Rail: PSU · CPU · DI · DO · Analog</p>
            <p className="mt-0.5 text-[11px] text-muted">Alamat I0.0–Q0.2 di atas dalam panel nyata terhubung lewat terminal block dan kabel berferrule.</p>
          </div>
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-5 text-xs">
        <p className="text-body">
          Ingin memperdalam teori <strong>NO/NC</strong>, <strong>Interlock</strong>, dan{' '}
          <strong>PLC Scan Cycle</strong>?
        </p>
        <div className="flex flex-wrap gap-2">
          <Link to="/modules/industrial-machines-and-automation/m02-l07" className="font-medium text-[#2563EB] hover:underline dark:text-blue-400">
            02.07 Sensor &amp; Aktuator →
          </Link>
          <Link to="/modules/industrial-machines-and-automation/m02-l08" className="font-medium text-[#2563EB] hover:underline dark:text-blue-400">
            02.08 Dasar PLC →
          </Link>
          <Link to="/interactive-lab/refrigerator-process" className="font-medium text-[#2563EB] hover:underline dark:text-blue-400">
            Simulasi Proses Kulkas →
          </Link>
        </div>
      </section>
    </div>
  );
}

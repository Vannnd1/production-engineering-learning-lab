import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SENSOR_ACTUATOR_DEVICES } from '../../data/visuals/module02Specs';
import {
  BeforeAfterComparison,
  MachineAnimation,
  VisualFrame,
} from './index';

/**
 * m02-l07 — Physical Illustrations & Interactive Demos for 8 Sensors & Actuators
 */
export function SensorsActuatorsCatalogVisual() {
  const [selectedId, setSelectedId] = useState('proximity');
  const [activeSignal, setActiveSignal] = useState(true);
  const dev = SENSOR_ACTUATOR_DEVICES.find((d) => d.id === selectedId) ?? SENSOR_ACTUATOR_DEVICES[0];

  const renderIconSvg = (id: string, on: boolean) => {
    const sigCls = on ? 'fill-emerald-500 stroke-emerald-700' : 'fill-slate-300 stroke-slate-500';
    return (
      <svg viewBox="0 0 240 120" className="h-auto w-full" role="img" aria-label={`Ilustrasi ${id}`}>
        {id === 'proximity' && (
          <g>
            <rect x="24" y="46" width="84" height="28" rx="4" className="fill-slate-700 stroke-slate-500" strokeWidth="1.5" />
            <rect x="108" y="49" width="14" height="22" rx="2" className={sigCls} strokeWidth="1.2" />
            {on && <path d="M128 42 Q144 60 128 78 M136 36 Q158 60 136 84" fill="none" className="stroke-blue-500 anim-pulse-soft" strokeWidth="2" />}
            <rect x={on ? 154 : 186} y="34" width="38" height="52" rx="3" className="fill-slate-400 stroke-slate-600 transition-all duration-300" strokeWidth="1.5" />
            <text x="173" y="64" textAnchor="middle" className="fill-slate-900 font-mono text-[8px] font-bold">METAL</text>
          </g>
        )}
        {id === 'photoelectric' && (
          <g>
            <rect x="26" y="40" width="44" height="40" rx="5" className="fill-blue-700" />
            <rect x="170" y="40" width="44" height="40" rx="5" className="fill-slate-700" />
            <line x1="70" y1="60" x2={on ? 120 : 170} y2="60" className={on ? 'stroke-red-500 anim-flow-fast' : 'stroke-emerald-500 anim-flow'} strokeWidth="2.8" />
            {on && <rect x="114" y="34" width="24" height="52" rx="3" className="fill-amber-400 stroke-amber-600" strokeWidth="1.5" />}
            <text x="48" y="96" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">TX</text>
            <text x="192" y="96" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">RX</text>
          </g>
        )}
        {id === 'limit-switch' && (
          <g>
            <rect x="52" y="54" width="52" height="46" rx="5" className="fill-slate-700" />
            <line x1="78" y1="54" x2={on ? 106 : 92} y2={on ? 38 : 26} className="stroke-amber-500 transition-all duration-200" strokeWidth="4" />
            <circle cx={on ? 108 : 94} cy={on ? 36 : 24} r="6" className={sigCls} strokeWidth="1.5" />
            <rect x={on ? 114 : 156} y="22" width="48" height="32" rx="3" className="fill-blue-200 stroke-blue-600 transition-all duration-300" strokeWidth="1.5" />
            <text x="138" y="42" textAnchor="middle" className="fill-blue-950 font-mono text-[8px] font-bold">CAM</text>
          </g>
        )}
        {id === 'pressure' && (
          <g>
            <rect x="30" y="76" width="180" height="18" rx="4" className="fill-slate-400 stroke-slate-600" strokeWidth="1.2" />
            <rect x="108" y="56" width="24" height="22" className="fill-slate-700" />
            <circle cx="120" cy="40" r="26" className="fill-white stroke-blue-600 dark:fill-slate-800" strokeWidth="2.2" />
            <line x1="120" y1="40" x2={on ? 136 : 104} y2={on ? 28 : 30} className={`transition-all duration-300 ${on ? 'stroke-emerald-600' : 'stroke-red-500'}`} strokeWidth="2.5" />
            <text x="120" y="54" textAnchor="middle" className="fill-slate-700 font-mono text-[7px] dark:fill-slate-200">{on ? '6.0 bar*' : '2.0 bar*'}</text>
          </g>
        )}
        {id === 'temperature' && (
          <g>
            <rect x="104" y="16" width="32" height="72" rx="16" className="fill-slate-200 stroke-slate-600" strokeWidth="1.8" />
            <circle cx="120" cy="84" r="18" className={on ? 'fill-red-500' : 'fill-blue-500'} />
            <rect x="115" y={on ? 28 : 54} width="10" height={on ? 52 : 26} rx="5" className={`transition-all duration-300 ${on ? 'fill-red-500' : 'fill-blue-500'}`} />
            <text x="168" y="54" className="fill-slate-700 font-mono text-[9.5px] font-bold dark:fill-slate-200">{on ? 'TINGGI*' : 'NORMAL*'}</text>
          </g>
        )}
        {id === 'cylinder' && (
          <g>
            <rect x="34" y="34" width="110" height="52" rx="5" className="fill-white stroke-slate-600 dark:fill-slate-800" strokeWidth="1.8" />
            <rect x={on ? 114 : 46} y="36" width="14" height="48" className="fill-slate-700 transition-all duration-300" />
            <rect x={on ? 128 : 60} y="53" width="84" height="14" className="fill-slate-400 transition-all duration-300" />
            <rect x="36" y="36" width={on ? 78 : 10} height="48" className="fill-blue-500/25 transition-all duration-300" />
          </g>
        )}
        {id === 'motor' && (
          <g>
            <rect x="52" y="34" width="108" height="54" rx="8" className="fill-slate-700 stroke-slate-500" strokeWidth="1.8" />
            <rect x="160" y="54" width="42" height="14" className="fill-slate-400" />
            <circle cx="106" cy="61" r="18" className={`${on ? 'fill-emerald-500/35 stroke-emerald-400 anim-pulse-soft' : 'fill-slate-600 stroke-slate-400'}`} strokeWidth="2.5" strokeDasharray="5 3" />
            <text x="106" y="65" textAnchor="middle" className="fill-white font-mono text-[8px]">{on ? 'RUN' : 'STOP'}</text>
          </g>
        )}
        {id === 'solenoid' && (
          <g>
            <rect x="38" y="34" width="42" height="46" rx="4" className={on ? 'fill-blue-600' : 'fill-slate-500'} />
            <text x="59" y="61" textAnchor="middle" className="fill-white font-mono text-[8px] font-bold">COIL</text>
            <rect x="80" y="42" width="114" height="32" rx="4" className="fill-white stroke-slate-600 dark:fill-slate-800" strokeWidth="1.8" />
            <rect x={on ? 124 : 92} y="48" width="44" height="20" rx="2" className="fill-amber-400/75 stroke-amber-600 transition-all duration-300" strokeWidth="1.2" />
            <text x="137" y="96" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">{on ? 'Spool Geser → Port A' : 'Pegas Kembali → Port B'}</text>
          </g>
        )}
        <text x="120" y="112" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">*Nilai contoh konseptual</text>
      </svg>
    );
  };

  return (
    <VisualFrame
      title="Katalog Interaktif 5 Sensor & 3 Aktuator Industri"
      subtitle="Pilih komponen untuk melihat ilustrasi fisik, prinsip kerja, dan uji simulasi kondisi aktif/nonaktif."
      visualType="Interactive Component Demo"
      relationshipNote="Sensor (input) hanya membaca fakta fisik dan mengirim sinyal ke PLC; aktuator (output) mengubah perintah kontrol menjadi kerja mekanis."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {SENSOR_ACTUATOR_DEVICES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={item.id === dev.id}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                item.id === dev.id
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-[260px_1fr]">
          <div className="rounded-xl border border-border-subtle bg-slate-50/80 p-3 dark:bg-slate-900/70">
            {renderIconSvg(dev.id, activeSignal)}
            <button
              type="button"
              onClick={() => setActiveSignal((v) => !v)}
              className={`mt-2 w-full rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                activeSignal
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100'
              }`}
            >
              Simulasi Status: {activeSignal ? 'AKTIF (ON / 1)' : 'STANDBY (OFF / 0)'}
            </button>
          </div>

          <div className="space-y-2 rounded-xl border border-border-subtle bg-surface-muted/40 p-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-blue-600 px-2 py-0.5 font-mono text-[9.5px] font-bold text-white">
                {dev.group}
              </span>
              <h5 className="text-sm font-semibold text-heading">{dev.name}</h5>
            </div>
            <p className="leading-relaxed text-body">
              <strong className="text-heading">Prinsip Kerja:</strong> {dev.principle}
            </p>
            <p className="leading-relaxed text-body">
              <strong className="text-heading">Contoh di Pabrik Kulkas:</strong> {dev.exampleUse}
            </p>
            <p className="rounded-lg border border-blue-200 bg-blue-50/50 p-2.5 leading-relaxed text-body dark:border-blue-900/60 dark:bg-blue-950/25">
              <strong className="text-blue-900 dark:text-blue-300">Fokus Observasi PE:</strong> {dev.peCheck}
            </p>
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l08 — PLC Hardware Architecture + Animated Scan Cycle
 */
const SCAN_STEPS = [
  { label: '1. Input Scan', description: 'CPU membaca kondisi tegangan dari seluruh modul Digital Input (tombol, sensor) dan Analog Input ke memori input.' },
  { label: '2. Program Execution', description: 'CPU mengeksekusi logika program (mis. Ladder Logic) menggunakan nilai memori input terbaru.' },
  { label: '3. Output Update', description: 'Hasil logika ditulis ke modul Digital/Analog Output untuk menyalakan solenoid valve, motor contactor, atau lampu.' },
];

export function PlcArchitectureScanVisual() {
  const [startBtn, setStartBtn] = useState(true);
  const [sensorOn, setSensorOn] = useState(true);
  const [eStopOk, setEStopOk] = useState(true);
  const outOn = startBtn && sensorOn && eStopOk;

  return (
    <VisualFrame
      title="Arsitektur Modul PLC & Animasi PLC Scan Cycle"
      subtitle="Menunjukkan Power Supply, CPU, DI, DO, AI/AO, koneksi sensor/aktuator, dan siklus Input → Program → Output."
      visualType="Interactive Architecture · Scan Animation"
      relationshipNote="PLC bekerja dalam siklus berulang cepat (milidetik). Gangguan pada salah satu syarat interlock (seperti E-Stop) langsung mematikan output pada akhir siklus."
      controls={
        <div className="flex flex-wrap gap-1.5 text-[10.5px]">
          <button type="button" onClick={() => setStartBtn((v) => !v)} className={`rounded border px-2 py-1 font-mono ${startBtn ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-border-subtle bg-surface text-muted'}`}>Start: {startBtn ? '1' : '0'}</button>
          <button type="button" onClick={() => setSensorOn((v) => !v)} className={`rounded border px-2 py-1 font-mono ${sensorOn ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-border-subtle bg-surface text-muted'}`}>Sensor: {sensorOn ? '1' : '0'}</button>
          <button type="button" onClick={() => setEStopOk((v) => !v)} className={`rounded border px-2 py-1 font-mono ${eStopOk ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-200'}`}>E-Stop: {eStopOk ? 'AMAN' : 'STOP'}</button>
        </div>
      }
    >
      <MachineAnimation
        steps={SCAN_STEPS}
        renderStage={(step) => (
          <svg viewBox="0 0 760 220" className="h-auto w-full min-w-[580px]" role="img" aria-label={`Arsitektur PLC scan tahap ${SCAN_STEPS[step].label}`}>
            {/* External Inputs */}
            <rect x="16" y="42" width="110" height="58" rx="6" className="fill-white stroke-slate-500 dark:fill-slate-800" strokeWidth="1.4" />
            <text x="71" y="66" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold dark:fill-slate-100">Sensor / Tombol</text>
            <text x="71" y="82" textAnchor="middle" className="fill-slate-500 font-mono text-[8px]">24VDC / Digital</text>
            <rect x="16" y="114" width="110" height="58" rx="6" className="fill-white stroke-slate-500 dark:fill-slate-800" strokeWidth="1.4" />
            <text x="71" y="138" textAnchor="middle" className="fill-slate-900 text-[9.5px] font-semibold dark:fill-slate-100">Sensor Analog</text>
            <text x="71" y="154" textAnchor="middle" className="fill-slate-500 font-mono text-[8px]">Suhu / Tekanan</text>

            {/* PLC Rack */}
            <rect x="166" y="24" width="428" height="162" rx="10" className="fill-slate-800 stroke-slate-600" strokeWidth="2" />
            <text x="380" y="42" textAnchor="middle" className="fill-slate-300 font-mono text-[9px] font-semibold">PLC RACK (KONSEPTUAL · VENDOR-NEUTRAL)</text>

            {[
              { x: 182, w: 68, t: 'PSU', s: '24V', hi: false },
              { x: 258, w: 96, t: 'CPU', s: 'Scan Logic', hi: step === 1 },
              { x: 362, w: 68, t: 'DI', s: 'Input', hi: step === 0 },
              { x: 438, w: 68, t: 'DO', s: 'Output', hi: step === 2 },
              { x: 514, w: 64, t: 'AI/AO', s: 'Analog', hi: step === 0 || step === 2 },
            ].map((m) => (
              <g key={m.t}>
                <rect
                  x={m.x}
                  y="56"
                  width={m.w}
                  height="112"
                  rx="6"
                  className={m.hi ? 'fill-blue-600 stroke-blue-300' : 'fill-slate-700 stroke-slate-500'}
                  strokeWidth={m.hi ? 2.5 : 1.2}
                />
                <text x={m.x + m.w / 2} y="106" textAnchor="middle" className="fill-white font-mono text-[11px] font-bold">{m.t}</text>
                <text x={m.x + m.w / 2} y="122" textAnchor="middle" className="fill-blue-100 font-mono text-[8px]">{m.s}</text>
              </g>
            ))}

            {/* External Actuator */}
            <rect
              x="634"
              y="62"
              width="110"
              height="92"
              rx="8"
              className={outOn ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60' : 'fill-white stroke-slate-400 dark:fill-slate-800'}
              strokeWidth="2"
            />
            <text x="689" y="96" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">Aktuator</text>
            <text x="689" y="112" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">Motor / Valve</text>
            <text x="689" y="132" textAnchor="middle" className={`font-mono text-[9.5px] font-bold ${outOn ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-red-600 dark:fill-red-400'}`}>
              {outOn ? 'OUT = ON' : 'OUT = OFF'}
            </text>

            {/* Wiring arrows */}
            <line x1="126" y1="71" x2="166" y2="96" className={step === 0 ? 'stroke-blue-400 anim-flow-fast' : 'stroke-slate-400'} strokeWidth="2.2" />
            <line x1="126" y1="143" x2="166" y2="128" className={step === 0 ? 'stroke-blue-400 anim-flow-fast' : 'stroke-slate-400'} strokeWidth="2.2" />
            <line x1="594" y1="108" x2="634" y2="108" className={step === 2 && outOn ? 'stroke-emerald-500 anim-flow-fast' : 'stroke-slate-400'} strokeWidth="2.5" />

            <text x="380" y="206" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-300">
              Logika AND: Start ({startBtn ? 1 : 0}) ∧ Sensor ({sensorOn ? 1 : 0}) ∧ E-Stop ({eStopOk ? 1 : 0}) → Output = {outOn ? 'ON (1)' : 'OFF (0)'}
            </text>
          </svg>
        )}
      />
    </VisualFrame>
  );
}

/**
 * m02-l09 — Realistic Industrial HMI Mockup
 */
export function HmiIndustrialPanelVisual() {
  const [mode, setMode] = useState<'run' | 'warn' | 'stop'>('run');
  const [acked, setAcked] = useState(false);

  const v = {
    run: { status: 'RUNNING', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50', counter: '312 / 400', ct: '42 dtk', alarm: 'Tidak ada alarm aktif', s1: 'ON', s2: 'ON', s3: 'OK' },
    warn: { status: 'WARNING', cls: 'bg-amber-500/20 text-amber-300 border-amber-500/50', counter: '268 / 400', ct: '54 dtk', alarm: 'W-104: Cycle time naik +12 dtk', s1: 'ON', s2: 'LAMBAT', s3: 'OK' },
    stop: { status: 'STOPPED · ALARM', cls: 'bg-red-500/20 text-red-300 border-red-500/50', counter: '214 / 400', ct: '0 dtk', alarm: 'F-208: Sensor part tidak merespons', s1: 'OFF', s2: 'FAULT', s3: 'OPEN' },
  }[mode];

  return (
    <VisualFrame
      title="Simulasi Layar HMI Industri (Data Sintetis)"
      subtitle="Menampilkan status mesin, alarm, production counter, cycle time, dan status sensor secara ringkas untuk operator & PE."
      visualType="Interactive HMI Mockup"
      relationshipNote="HMI tidak mengeksekusi kendali waktu-nyata seperti PLC, melainkan menerjemahkan tag PLC menjadi tampilan status & catatan alarm."
      controls={
        <div className="flex flex-wrap gap-1">
          {([
            ['run', 'Running'],
            ['warn', 'Warning'],
            ['stop', 'Stopped / Alarm'],
          ] as const).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setMode(id);
                setAcked(false);
              }}
              aria-pressed={mode === id}
              className={`rounded-md border px-2 py-1 text-[10.5px] font-medium ${mode === id ? 'border-blue-600 bg-blue-600 text-white' : 'border-border-subtle bg-surface text-body'}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] p-4 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-3">
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
              DEMO HMI EDUKATIF · BUKAN SISTEM AKTUAL PMI
            </p>
            <p className="text-sm font-semibold">Line A — Stasiun Conveyor Transfer</p>
          </div>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${v.cls}`}>
            {v.status}
          </span>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[9.5px] text-slate-400">PRODUCTION COUNTER</p>
            <p className="mt-1 font-mono text-base font-bold text-white tabular-nums">{v.counter}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[9.5px] text-slate-400">CYCLE TIME</p>
            <p className="mt-1 font-mono text-base font-bold text-white tabular-nums">{v.ct}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[9.5px] text-slate-400">SENSOR STATUS</p>
            <p className="mt-1 font-mono text-[11px] font-semibold text-cyan-300">
              Prox: {v.s1} · Photo: {v.s2}
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[9.5px] text-slate-400">SAFETY GUARD</p>
            <p className={`mt-1 font-mono text-sm font-bold ${v.s3 === 'OK' ? 'text-emerald-400' : 'text-red-400'}`}>
              {v.s3 === 'OK' ? 'CLOSED (OK)' : 'INTERLOCK OPEN'}
            </p>
          </div>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-slate-700 bg-slate-900/90 p-3 text-xs sm:flex-row sm:items-center">
          <span className="flex items-center gap-2">
            {mode === 'run' ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <AlertTriangle className={`h-4 w-4 ${mode === 'stop' ? 'text-red-400' : 'text-amber-400'}`} />}
            <span>
              {v.alarm}
              {acked && mode !== 'run' ? ' (Acknowledged)' : ''}
            </span>
          </span>
          {mode !== 'run' && (
            <button
              type="button"
              onClick={() => setAcked(true)}
              className="rounded border border-slate-600 bg-slate-800 px-2.5 py-1 font-mono text-[10px] hover:bg-slate-700"
            >
              {acked ? 'Tercatat ✓' : 'Acknowledge Alarm'}
            </button>
          )}
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l10 — 3-Layer Automation Architecture & Open/Closed-Loop
 */
export function AutomationLayersVisual() {
  const [closedLoop, setClosedLoop] = useState(true);
  return (
    <VisualFrame
      title="Arsitektur 3 Lapisan Otomasi & Open-Loop vs Closed-Loop"
      subtitle="Integrasi Field Layer, Control Layer, dan Monitoring Layer beserta perbandingan sistem tanpa dan dengan umpan balik (feedback)."
      visualType="System Architecture · Control Toggle"
      relationshipNote="Closed-loop mengoreksi deviasi secara otomatis menggunakan feedback sensor; open-loop bekerja berdasarkan waktu/urutan tetap tanpa verifikasi hasil."
      controls={
        <div className="flex gap-1">
          <button type="button" onClick={() => setClosedLoop(false)} aria-pressed={!closedLoop} className={`rounded border px-2 py-1 text-[10.5px] font-medium ${!closedLoop ? 'border-amber-500 bg-amber-500 text-white' : 'border-border-subtle bg-surface text-body'}`}>Open-Loop</button>
          <button type="button" onClick={() => setClosedLoop(true)} aria-pressed={closedLoop} className={`rounded border px-2 py-1 text-[10.5px] font-medium ${closedLoop ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-border-subtle bg-surface text-body'}`}>Closed-Loop</button>
        </div>
      }
    >
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-3 dark:bg-slate-900/70">
        <svg viewBox="0 0 740 205" className="h-auto w-full min-w-[560px]" role="img" aria-label="Arsitektur 3 lapisan otomasi">
          {/* Layer stack left */}
          <rect x="20" y="20" width="210" height="44" rx="6" className="fill-blue-600" />
          <text x="125" y="40" textAnchor="middle" className="fill-white text-[10px] font-bold">MONITORING LAYER</text>
          <text x="125" y="54" textAnchor="middle" className="fill-blue-100 font-mono text-[8px]">HMI · Dashboard · Alarm Log</text>

          <rect x="20" y="80" width="210" height="44" rx="6" className="fill-slate-700" />
          <text x="125" y="100" textAnchor="middle" className="fill-white text-[10px] font-bold">CONTROL LAYER</text>
          <text x="125" y="114" textAnchor="middle" className="fill-slate-300 font-mono text-[8px]">PLC · Safety Relay · VFD</text>

          <rect x="20" y="140" width="210" height="44" rx="6" className="fill-emerald-600" />
          <text x="125" y="160" textAnchor="middle" className="fill-white text-[10px] font-bold">FIELD LAYER</text>
          <text x="125" y="174" textAnchor="middle" className="fill-emerald-100 font-mono text-[8px]">Sensor · Motor · Valve · Cylinder</text>

          <line x1="125" y1="64" x2="125" y2="80" className="stroke-blue-400 anim-flow" strokeWidth="2.5" />
          <line x1="125" y1="124" x2="125" y2="140" className="stroke-blue-400 anim-flow" strokeWidth="2.5" />

          {/* Right control loop */}
          <text x="495" y="34" textAnchor="middle" className="fill-slate-800 font-mono text-[10px] font-bold dark:fill-slate-100">
            {closedLoop ? 'CLOSED-LOOP (DENGAN FEEDBACK SENSOR)' : 'OPEN-LOOP (TANPA FEEDBACK)'}
          </text>
          <rect x="290" y="68" width="110" height="48" rx="6" className="fill-white stroke-blue-600 dark:fill-slate-800" strokeWidth="1.6" />
          <text x="345" y="96" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">Controller</text>
          <rect x="444" y="68" width="110" height="48" rx="6" className="fill-white stroke-amber-500 dark:fill-slate-800" strokeWidth="1.6" />
          <text x="499" y="96" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold dark:fill-slate-100">Aktuator</text>
          <rect x="598" y="68" width="116" height="48" rx="6" className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/60" strokeWidth="1.6" />
          <text x="656" y="96" textAnchor="middle" className="fill-emerald-900 text-[10px] font-semibold dark:fill-emerald-200">Proses / Hasil</text>

          <line x1="400" y1="92" x2="444" y2="92" className="stroke-blue-600 anim-flow" strokeWidth="2.5" />
          <line x1="554" y1="92" x2="598" y2="92" className="stroke-amber-500 anim-flow" strokeWidth="2.5" />

          {closedLoop ? (
            <g>
              <path d="M656 116 V160 H345 V116" fill="none" className="stroke-emerald-600 anim-flow" strokeWidth="2.5" />
              <rect x="444" y="145" width="116" height="28" rx="14" className="fill-emerald-600" />
              <text x="502" y="163" textAnchor="middle" className="fill-white font-mono text-[8.5px] font-bold">FEEDBACK SENSOR</text>
            </g>
          ) : (
            <text x="499" y="162" textAnchor="middle" className="fill-amber-700 font-mono text-[9px] dark:fill-amber-300">
              Tidak ada verifikasi hasil otomatis — deviasi tidak terkoreksi sendiri
            </text>
          )}
        </svg>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l11 — Machine Safety Full Visual (E-Stop, Guard, Interlock, Light Curtain, Safety Relay)
 */
export function MachineSafetyFullVisual() {
  const [guardOk, setGuardOk] = useState(true);
  const [curtainOk, setCurtainOk] = useState(true);
  const [eStopOk, setEStopOk] = useState(true);
  const safe = guardOk && curtainOk && eStopOk;

  return (
    <VisualFrame
      title="Sistem Safety Interlock — Guard, Light Curtain, E-Stop & Safety Relay"
      subtitle="Uji setiap pengaman untuk melihat bagaimana Safety Relay langsung memutus energi berbahaya saat salah satu pengaman terpicu."
      visualType="Interactive Safety Interlock"
      relationshipNote="Keempat perangkat keselamatan dirangkai seri ke Safety Relay sebelum contactor daya motor. Prinsip wajib: Zero Bypass."
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setGuardOk((v) => !v)} className={`rounded-md border px-2.5 py-1.5 text-xs font-medium ${guardOk ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-200'}`}>
            Safety Guard &amp; Interlock: <strong>{guardOk ? 'Tertutup' : 'TERBUKA'}</strong>
          </button>
          <button type="button" onClick={() => setCurtainOk((v) => !v)} className={`rounded-md border px-2.5 py-1.5 text-xs font-medium ${curtainOk ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-200'}`}>
            Light Curtain: <strong>{curtainOk ? 'Bebas' : 'TERHALANG'}</strong>
          </button>
          <button type="button" onClick={() => setEStopOk((v) => !v)} className={`rounded-md border px-2.5 py-1.5 text-xs font-medium ${eStopOk ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-red-500 bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-200'}`}>
            Emergency Stop: <strong>{eStopOk ? 'Rilis' : 'DITEKAN'}</strong>
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-slate-50/80 p-2 dark:bg-slate-900/70">
          <svg viewBox="0 0 740 155" className="h-auto w-full min-w-[560px]" role="img" aria-label="Rangkaian pengaman mesin">
            {[
              { x: 20, w: 120, t: 'Safety Guard', ok: guardOk, sub: 'Interlock Switch' },
              { x: 170, w: 120, t: 'Light Curtain', ok: curtainOk, sub: 'Sinar Pengaman' },
              { x: 320, w: 120, t: 'E-Stop', ok: eStopOk, sub: 'Kontak NC' },
              { x: 470, w: 120, t: 'Safety Relay', ok: safe, sub: safe ? 'Energi Diteruskan' : 'TERPUTUS AMAN' },
            ].map((b, i) => (
              <g key={b.t}>
                <rect x={b.x} y="40" width={b.w} height="68" rx="8" className={b.ok ? 'fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950/50' : 'fill-red-50 stroke-red-600 dark:fill-red-950/60'} strokeWidth="2" />
                <text x={b.x + b.w / 2} y="70" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold dark:fill-slate-100">{b.t}</text>
                <text x={b.x + b.w / 2} y="88" textAnchor="middle" className={`font-mono text-[8.5px] font-semibold ${b.ok ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-red-700 dark:fill-red-300'}`}>{b.sub}</text>
                {i < 3 && (
                  <line x1={b.x + b.w} y1="74" x2={b.x + b.w + 30} y2="74" className={b.ok ? 'stroke-emerald-600 anim-flow-fast' : 'stroke-red-500'} strokeWidth="3" strokeDasharray={b.ok ? undefined : '4 4'} />
                )}
              </g>
            ))}

            <line x1="590" y1="74" x2="620" y2="74" className={safe ? 'stroke-emerald-600 anim-flow-fast' : 'stroke-red-500'} strokeWidth="3" />
            <rect x="620" y="34" width="102" height="80" rx="8" className={safe ? 'fill-emerald-600' : 'fill-red-600'} />
            <text x="671" y="68" textAnchor="middle" className="fill-white text-[10px] font-bold">{safe ? 'MESIN SIAP' : 'STOP AMAN'}</text>
            <text x="671" y="86" textAnchor="middle" className="fill-white/90 font-mono text-[8.5px]">{safe ? 'Contactor ON' : 'Daya Putus'}</text>

            <text x="370" y="138" textAnchor="middle" className="fill-slate-600 font-mono text-[8.5px] dark:fill-slate-300">
              Catatan: E-Stop menghentikan gerak cepat, namun pekerjaan maintenance tetap memerlukan isolasi energi fisik LOTO oleh personel berwenang.
            </text>
          </svg>
        </div>

        <p className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Jangan pernah melakukan bypass pada guard, interlock, atau light curtain dalam kondisi apa pun.</span>
        </p>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l12 — Normal vs Faulty Machine Comparison (Troubleshooting)
 */
export function TroubleshootingCompareVisual() {
  return (
    <VisualFrame
      title="Perbandingan Visual: Mesin Normal vs Mesin Bermasalah"
      subtitle="Gunakan penanda gangguan untuk melatih observasi berbasis bukti sebelum berkoordinasi dengan teknisi."
      visualType="Before/After · Fault Diagnosis"
      relationshipNote="Intern PE hanya mengamati, mencatat gejala, waktu, dan kode alarm dari zona aman — pembongkaran atau penyetelan dilakukan teknisi berwenang."
    >
      <BeforeAfterComparison
        beforeTitle="Kondisi Normal (Stabil)"
        afterTitle="Kondisi Bermasalah (3 Penanda Gejala)"
        beforeContent={
          <svg viewBox="0 0 320 145" className="h-auto w-full min-w-[260px]" role="img" aria-label="Mesin conveyor kondisi normal">
            <rect x="20" y="54" width="280" height="24" rx="12" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700" strokeWidth="1.6" />
            <rect x="64" y="34" width="38" height="20" rx="3" className="fill-emerald-500/80" />
            <rect x="172" y="34" width="38" height="20" rx="3" className="fill-emerald-500/80" />
            <circle cx="132" cy="96" r="14" className="fill-emerald-100 stroke-emerald-600" strokeWidth="2" />
            <text x="132" y="100" textAnchor="middle" className="fill-emerald-800 font-mono text-[7px] font-bold">MTR</text>
            <rect x="220" y="28" width="20" height="18" rx="3" className="fill-emerald-500" />
            <text x="160" y="128" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">
              CT stabil · Sensor tepat · Suhu normal
            </text>
          </svg>
        }
        afterContent={
          <svg viewBox="0 0 320 145" className="h-auto w-full min-w-[260px]" role="img" aria-label="Mesin conveyor kondisi bermasalah">
            <rect x="20" y="54" width="280" height="24" rx="12" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700" strokeWidth="1.6" />
            <rect x="52" y="34" width="38" height="20" rx="3" className="fill-amber-400" />
            <rect x="94" y="34" width="38" height="20" rx="3" className="fill-amber-400" />
            {/* Fault markers */}
            <circle cx="132" cy="96" r="16" className="fill-red-100 stroke-red-600 anim-pulse-soft" strokeWidth="2.5" />
            <text x="132" y="100" textAnchor="middle" className="fill-red-700 font-mono text-[7px] font-bold">PANAS</text>
            <circle cx="230" cy="36" r="12" className="fill-red-500/80 anim-pulse-soft" />
            <text x="230" y="40" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">!</text>
            <text x="230" y="18" textAnchor="middle" className="fill-red-600 font-mono text-[7.5px] font-bold dark:fill-red-400">Sensor Gagal Baca</text>
            <text x="160" y="128" textAnchor="middle" className="fill-red-700 font-mono text-[8.5px] font-semibold dark:fill-red-400">
              1) Antrean unit  2) Motor overheat  3) Alarm sensor
            </text>
          </svg>
        }
        tradeOffNote="Jangan langsung menebak penyebab tunggal dari gejala luar; catat kronologi alarm, durasi henti, dan kondisi sekitar untuk analisis 5 Whys / Pareto."
      />
    </VisualFrame>
  );
}

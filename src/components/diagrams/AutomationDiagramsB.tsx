import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

/**
 * E. PLC Fundamentals — Input -> Logic -> Output Scan Cycle Visualization
 */
export function PlcScanCycleDiagram() {
  const [startBtn, setStartBtn] = useState(true);
  const [partSensor, setPartSensor] = useState(true);
  const [eStopSafe, setEStopSafe] = useState(true);
  const [scanStep, setScanStep] = useState<0 | 1 | 2>(1);

  const outputCoil = startBtn && partSensor && eStopSafe;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 0 as const, label: '1. Baca Input' },
            { id: 1 as const, label: '2. Eksekusi Logika' },
            { id: 2 as const, label: '3. Perbarui Output' },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScanStep(s.id)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                scanStep === s.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <span
          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
            outputCoil
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-slate-300 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          COIL Q0.0: {outputCoil ? 'ON (1)' : 'OFF (0)'}
        </span>
      </div>

      {/* Interactive Inputs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStartBtn((v) => !v)}
          className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
            startBtn
              ? 'border-cyan-400 bg-cyan-50 text-cyan-900 dark:border-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-200'
              : 'border-border-subtle bg-surface text-muted'
          }`}
        >
          I0.0 Tombol Start: <strong>{startBtn ? 'ON' : 'OFF'}</strong>
        </button>
        <button
          type="button"
          onClick={() => setPartSensor((v) => !v)}
          className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
            partSensor
              ? 'border-cyan-400 bg-cyan-50 text-cyan-900 dark:border-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-200'
              : 'border-border-subtle bg-surface text-muted'
          }`}
        >
          I0.1 Sensor Part: <strong>{partSensor ? 'ADA' : 'KOSONG'}</strong>
        </button>
        <button
          type="button"
          onClick={() => setEStopSafe((v) => !v)}
          className={`rounded-md border px-3 py-1.5 text-xs font-medium ${
            eStopSafe
              ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
              : 'border-red-400 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200'
          }`}
        >
          I0.2 E-Stop: <strong>{eStopSafe ? 'AMAN (NC)' : 'DITEKAN!'}</strong>
        </button>
      </div>

      {/* Ladder Rung Visual */}
      <div className="overflow-x-auto rounded-lg border border-border-subtle bg-[#0F172A]">
        <svg
          viewBox="0 0 720 130"
          className="h-auto w-full min-w-[540px]"
          role="img"
          aria-label="Diagram ladder logic sederhana Input ke Logic ke Output PLC"
        >
        {/* Power rails */}
        <line x1="36" y1="20" x2="36" y2="108" className="stroke-slate-400" strokeWidth="3" />
        <line x1="684" y1="20" x2="684" y2="108" className="stroke-slate-400" strokeWidth="3" />

        {/* Rung wire segments */}
        <line x1="36" y1="64" x2="112" y2="64" className="stroke-emerald-400" strokeWidth="2.5" />
        <line x1="146" y1="64" x2="262" y2="64" className={startBtn ? 'stroke-emerald-400' : 'stroke-slate-600'} strokeWidth="2.5" />
        <line x1="296" y1="64" x2="412" y2="64" className={startBtn && partSensor ? 'stroke-emerald-400' : 'stroke-slate-600'} strokeWidth="2.5" />
        <line x1="446" y1="64" x2="574" y2="64" className={outputCoil ? 'stroke-emerald-400' : 'stroke-slate-600'} strokeWidth="2.5" />
        <line x1="612" y1="64" x2="684" y2="64" className={outputCoil ? 'stroke-emerald-400' : 'stroke-slate-600'} strokeWidth="2.5" />

        {/* Contacts */}
        {[
          { x: 112, label: 'I0.0 START', on: startBtn },
          { x: 262, label: 'I0.1 PART', on: partSensor },
          { x: 412, label: 'I0.2 E-STOP', on: eStopSafe },
        ].map((c) => (
          <g key={c.label}>
            <line x1={c.x} y1="48" x2={c.x} y2="80" className={c.on ? 'stroke-emerald-400' : 'stroke-slate-500'} strokeWidth="2.5" />
            <line x1={c.x + 34} y1="48" x2={c.x + 34} y2="80" className={c.on ? 'stroke-emerald-400' : 'stroke-slate-500'} strokeWidth="2.5" />
            <text x={c.x + 17} y="38" textAnchor="middle" className="fill-slate-300 font-mono text-[9px]">{c.label}</text>
            <text x={c.x + 17} y="98" textAnchor="middle" className={c.on ? 'fill-emerald-400 font-mono text-[8.5px]' : 'fill-slate-500 font-mono text-[8.5px]'}>
              {c.on ? 'TRUE' : 'FALSE'}
            </text>
          </g>
        ))}

        {/* Output Coil */}
        <circle
          cx="593"
          cy="64"
          r="19"
          className={outputCoil ? 'fill-emerald-500/25 stroke-emerald-400' : 'fill-slate-900 stroke-slate-500'}
          strokeWidth="2.5"
        />
        <text x="593" y="38" textAnchor="middle" className="fill-slate-200 font-mono text-[9px]">Q0.0 KONVEYOR</text>
        <text x="593" y="68" textAnchor="middle" className={outputCoil ? 'fill-emerald-300 font-mono text-[9px] font-bold' : 'fill-slate-500 font-mono text-[9px]'}>
          {outputCoil ? 'ON' : 'OFF'}
        </text>
        </svg>
      </div>

      <p className="text-xs text-muted">
        <strong>Tahap Scan Aktif:</strong>{' '}
        {scanStep === 0 && 'PLC menyalin kondisi fisik semua tombol/sensor ke tabel memori input.'}
        {scanStep === 1 && 'PLC mengevaluasi logika AND seri: Start ∧ Sensor Part ∧ E-Stop Aman.'}
        {scanStep === 2 && 'Hasil evaluasi dikirim ke modul output untuk mengaktifkan atau mematikan konveyor.'}
      </p>
    </div>
  );
}

/**
 * F. HMI Industrial Monitoring Mockup (Educational Example)
 */
export function HmiMonitoringDiagram() {
  const [mode, setMode] = useState<'normal' | 'warning' | 'fault'>('normal');
  const [acked, setAcked] = useState(false);

  const selectMode = (next: 'normal' | 'warning' | 'fault') => {
    setMode(next);
    setAcked(false);
  };

  const view = {
    normal: {
      badge: 'RUNNING',
      badgeCls: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      cycle: '42 dtk',
      output: '84 / 85 unit/jam',
      alarm: 'Tidak ada alarm aktif.',
    },
    warning: {
      badge: 'WARNING',
      badgeCls: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      cycle: '54 dtk (+12 dtk)',
      output: '68 / 85 unit/jam',
      alarm: 'W-104: Cycle Time stasiun transfer melambat dibanding standar (contoh).',
    },
    fault: {
      badge: 'FAULT STOP',
      badgeCls: 'bg-red-500/20 text-red-300 border-red-500/40',
      cycle: '0 dtk (Henti)',
      output: '52 / 85 unit/jam',
      alarm: 'F-208: Sensor part tidak terdeteksi melebihi batas waktu tunggu (contoh).',
    },
  }[mode];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {([
          { id: 'normal', label: 'Mode Normal' },
          { id: 'warning', label: 'Peringatan Cycle Time' },
          { id: 'fault', label: 'Gangguan Sensor (Fault)' },
        ] as const).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => selectMode(m.id)}
            aria-pressed={mode === m.id}
            className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              mode === m.id
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* HMI Screen Frame */}
      <div className="overflow-hidden rounded-xl border border-slate-700 bg-[#0F172A] p-4 text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              CONTOH LAYAR HMI EDUKATIF · BUKAN DATA PABRIK NYATA
            </p>
            <p className="text-sm font-semibold">Stasiun Konveyor Transfer — Ringkasan</p>
          </div>
          <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${view.badgeCls}`}>
            {view.badge}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[10px] text-slate-400">CYCLE TIME CONTOH</p>
            <p className="mt-1 font-mono text-base font-bold text-white tabular-nums">{view.cycle}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[10px] text-slate-400">OUTPUT / JAM</p>
            <p className="mt-1 font-mono text-base font-bold text-white tabular-nums">{view.output}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <p className="font-mono text-[10px] text-slate-400">MODE KENDALI</p>
            <p className="mt-1 font-mono text-base font-bold text-cyan-300">SIMULASI</p>
          </div>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-slate-700 bg-slate-900/90 p-3 text-xs sm:flex-row sm:items-center">
          <span className="flex items-center gap-2">
            {mode === 'normal' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <AlertTriangle className={`h-4 w-4 shrink-0 ${mode === 'fault' ? 'text-red-400' : 'text-amber-400'}`} />
            )}
            <span>
              {view.alarm}
              {acked && mode !== 'normal' && ' (Sudah dicatat/Ack oleh operator)'}
            </span>
          </span>
          {mode !== 'normal' && (
            <button
              type="button"
              onClick={() => setAcked(true)}
              className="shrink-0 rounded border border-slate-600 bg-slate-800 px-2.5 py-1 font-mono text-[10px] font-medium text-white hover:bg-slate-700"
            >
              {acked ? 'Tercatat ✓' : 'Acknowledge Alarm'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * G. Machine Safety Interlock Educational Simulation
 */
export function MachineSafetyDiagram() {
  const [guardClosed, setGuardClosed] = useState(true);
  const [curtainClear, setCurtainClear] = useState(true);
  const [eStopReleased, setEStopReleased] = useState(true);

  const safeToRun = guardClosed && curtainClear && eStopReleased;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-[1.2fr_1fr]">
        <div className="space-y-2 rounded-lg border border-border-subtle bg-surface-muted/40 p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            Kondisi Pengaman (Interlock Chain)
          </p>
          {[
            {
              label: 'Pintu Guard Pelindung',
              ok: guardClosed,
              okTxt: 'Tertutup & Terkunci',
              badTxt: 'TERBUKA',
              toggle: () => setGuardClosed((v) => !v),
            },
            {
              label: 'Light Curtain Area Bahaya',
              ok: curtainClear,
              okTxt: 'Area Bebas',
              badTxt: 'TERHALANG',
              toggle: () => setCurtainClear((v) => !v),
            },
            {
              label: 'Tombol Emergency Stop',
              ok: eStopReleased,
              okTxt: 'Normal (Rilis)',
              badTxt: 'DITEKAN',
              toggle: () => setEStopReleased((v) => !v),
            },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.toggle}
              className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                item.ok
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200'
              }`}
            >
              <span>{item.label}</span>
              <span className="font-mono text-[10px] font-semibold">
                {item.ok ? item.okTxt : item.badTxt}
              </span>
            </button>
          ))}
        </div>

        <div
          className={`flex flex-col items-center justify-center rounded-lg border p-5 text-center transition-colors ${
            safeToRun
              ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/40'
              : 'border-red-300 bg-red-50/70 dark:border-red-800 dark:bg-red-950/40'
          }`}
        >
          {safeToRun ? (
            <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <ShieldAlert className="h-9 w-9 text-red-600 dark:text-red-400" />
          )}
          <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-heading">
            {safeToRun ? 'MESIN DIIZINKAN BERJALAN' : 'TERKUNCI AMAN (STOP)'}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-body">
            {safeToRun
              ? 'Seluruh syarat pengaman terpenuhi.'
              : 'Satu atau lebih pengaman terbuka/terpicu sehingga sistem interlock langsung memutus gerak berbahaya.'}
          </p>
        </div>
      </div>

      <p className="rounded-lg border border-amber-200 bg-amber-50/60 px-3.5 py-2 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
        <strong>Prinsip Keselamatan:</strong> Perangkat safety interlock tidak pernah
        boleh di-bypass, diikat, atau dimodifikasi demi mempercepat produksi.
      </p>
    </div>
  );
}

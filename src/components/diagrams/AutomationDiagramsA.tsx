import { useState } from 'react';

/**
 * A. Mechanical Power Transmission — Motor -> Gearbox -> Belt/Pulley -> Conveyor Load
 */
export function PowerTransmissionDiagram() {
  const [ratio, setRatio] = useState<'1:1' | '1:4' | '1:10'>('1:4');
  const [running, setRunning] = useState(true);

  const info = {
    '1:1': { speed: 'Cepat (100%)', torque: 'Rendah (1×)', use: 'Beban sangat ringan / kipas' },
    '1:4': { speed: 'Sedang (25%)', torque: 'Tinggi (4×)', use: 'Konveyor sub-assembly umum' },
    '1:10': { speed: 'Lambat (10%)', torque: 'Sangat Tinggi (10×)', use: 'Beban kabinet berat / indexing' },
  }[ratio];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['1:1', '1:4', '1:10'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRatio(r)}
              aria-pressed={ratio === r}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                ratio === r
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              Rasio {r}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
          className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
            running
              ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'border-border-subtle bg-surface text-muted hover:text-heading'
          }`}
        >
          {running ? '● Aliran Daya: ON' : '○ Aliran Daya: OFF'}
        </button>
      </div>

      <svg
        viewBox="0 0 720 170"
        className="h-auto w-full rounded-lg border border-border-subtle bg-slate-50/70 dark:bg-slate-900/70"
        role="img"
        aria-label={`Visualisasi transmisi daya mekanis rasio ${ratio}`}
      >
        {/* Shaft / Belt lines */}
        <line
          x1="154"
          y1="76"
          x2="210"
          y2="76"
          className={running ? 'stroke-blue-600 dark:stroke-blue-400' : 'stroke-slate-400'}
          strokeWidth="6"
        />
        <line
          x1="340"
          y1="76"
          x2="394"
          y2="76"
          className={running ? 'stroke-cyan-600 dark:stroke-cyan-400' : 'stroke-slate-400'}
          strokeWidth="6"
        />
        {/* Belt loop */}
        <path
          d="M446 58 L544 52 L544 100 L446 94 Z"
          fill="none"
          className={running ? 'stroke-amber-500' : 'stroke-slate-400'}
          strokeWidth="3"
          strokeDasharray={running ? '6 4' : undefined}
        />

        {/* Motor */}
        <rect x="26" y="42" width="128" height="68" rx="8" className="fill-slate-900 stroke-slate-700 dark:fill-slate-800 dark:stroke-blue-400" strokeWidth="1.8" />
        <text x="90" y="72" textAnchor="middle" className="fill-white text-[11px] font-semibold">Motor Listrik</text>
        <text x="90" y="88" textAnchor="middle" className="fill-cyan-300 font-mono text-[9px]">{running ? 'RPM Konstan' : 'Berhenti'}</text>

        {/* Gearbox */}
        <rect x="210" y="42" width="130" height="68" rx="8" className="fill-white stroke-blue-600 dark:fill-slate-900 dark:stroke-blue-400" strokeWidth="1.8" />
        <text x="275" y="70" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Gearbox</text>
        <text x="275" y="88" textAnchor="middle" className="fill-blue-700 font-mono text-[10px] font-semibold dark:fill-blue-300">Reduksi {ratio}</text>

        {/* Pulley / Belt */}
        <circle cx="420" cy="76" r="24" className="fill-white stroke-cyan-600 dark:fill-slate-900 dark:stroke-cyan-400" strokeWidth="2" />
        <text x="420" y="80" textAnchor="middle" className="fill-slate-800 font-mono text-[8.5px] font-semibold dark:fill-slate-100">PULLEY</text>

        {/* Conveyor Load */}
        <rect x="544" y="44" width="150" height="64" rx="8" className="fill-white stroke-emerald-600 dark:fill-slate-900 dark:stroke-emerald-400" strokeWidth="1.8" />
        <text x="619" y="70" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Beban Konveyor</text>
        <text x="619" y="88" textAnchor="middle" className="fill-emerald-700 font-mono text-[9px] dark:fill-emerald-300">
          {running ? info.speed : '0 RPM'}
        </text>

        {/* Caption bar inside SVG */}
        <text x="360" y="144" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
          Torsi Keluaran (Konsep): {running ? info.torque : '—'}  |  Contoh Aplikasi: {info.use}
        </text>
      </svg>
      <p className="text-xs text-muted">
        Prinsip umum: memperbesar rasio reduksi menurunkan kecepatan putar (RPM) namun
        memperbesar torsi untuk menggerakkan beban lebih berat. Simulasi bersifat edukatif.
      </p>
    </div>
  );
}

/**
 * B. Pneumatic System — FRL -> 5/2 Solenoid Valve -> Double-Acting Cylinder
 */
export function PneumaticSystemDiagram() {
  const [extended, setExtended] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setExtended(false)}
          aria-pressed={!extended}
          className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
            !extended
              ? 'border-[#2563EB] bg-[#2563EB] text-white'
              : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
          }`}
        >
          1. Posisi Retract (Masuk)
        </button>
        <button
          type="button"
          onClick={() => setExtended(true)}
          aria-pressed={extended}
          className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
            extended
              ? 'border-[#2563EB] bg-[#2563EB] text-white'
              : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
          }`}
        >
          2. Aktifkan Katup → Extend (Dorong)
        </button>
      </div>

      <svg
        viewBox="0 0 720 190"
        className="h-auto w-full rounded-lg border border-border-subtle bg-slate-50/70 dark:bg-slate-900/70"
        role="img"
        aria-label={`Diagram sistem pneumatik: posisi ${extended ? 'extend' : 'retract'}`}
      >
        {/* Supply line to FRL */}
        <line x1="24" y1="106" x2="72" y2="106" className="stroke-cyan-500" strokeWidth="3.5" />
        {/* FRL -> Valve */}
        <line x1="176" y1="106" x2="232" y2="106" className="stroke-cyan-500" strokeWidth="3.5" />

        {/* Valve port A (left chamber) */}
        <path
          d="M286 78 L286 52 L422 52 L422 70"
          fill="none"
          className={extended ? 'stroke-cyan-500' : 'stroke-slate-300 dark:stroke-slate-700'}
          strokeWidth={extended ? 3.5 : 2}
        />
        {/* Valve port B (right chamber) */}
        <path
          d="M326 78 L326 34 L558 34 L558 70"
          fill="none"
          className={!extended ? 'stroke-cyan-500' : 'stroke-slate-300 dark:stroke-slate-700'}
          strokeWidth={!extended ? 3.5 : 2}
        />

        {/* FRL Unit */}
        <rect x="72" y="76" width="104" height="60" rx="6" className="fill-white stroke-cyan-600 dark:fill-slate-900 dark:stroke-cyan-400" strokeWidth="1.8" />
        <text x="124" y="101" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">FRL Unit</text>
        <text x="124" y="117" textAnchor="middle" className="fill-slate-500 font-mono text-[8.5px] dark:fill-slate-400">Filter · Reg · Lube</text>

        {/* 5/2 Directional Valve */}
        <rect x="232" y="76" width="144" height="60" rx="6" className={extended ? 'fill-blue-50 stroke-blue-600 dark:fill-blue-950/60' : 'fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-400'} strokeWidth="1.8" />
        <text x="304" y="100" textAnchor="middle" className="fill-slate-900 text-[11px] font-semibold dark:fill-slate-100">Katup 5/2 Solenoid</text>
        <text x="304" y="117" textAnchor="middle" className="fill-blue-700 font-mono text-[8.5px] dark:fill-blue-300">
          {extended ? 'Coil ON → Port A' : 'Coil OFF → Port B'}
        </text>

        {/* Cylinder body */}
        <rect x="410" y="70" width="166" height="68" rx="6" className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
        {/* Pressurized air fill inside active chamber */}
        {extended ? (
          <rect x="412" y="72" width="110" height="64" className="fill-cyan-500/25 transition-all duration-300" />
        ) : (
          <rect x="458" y="72" width="116" height="64" className="fill-cyan-500/25 transition-all duration-300" />
        )}
        {/* Piston */}
        <rect
          x={extended ? 522 : 438}
          y="74"
          width="18"
          height="60"
          rx="2"
          className="fill-slate-700 transition-all duration-300 dark:fill-slate-200"
        />
        {/* Rod */}
        <rect
          x={extended ? 540 : 456}
          y="96"
          width="130"
          height="16"
          rx="2"
          className="fill-slate-400 transition-all duration-300 dark:fill-slate-500"
        />
        {/* Workpiece stop indicator */}
        <rect x="676" y="78" width="24" height="52" rx="3" className={extended ? 'fill-emerald-500/30 stroke-emerald-600' : 'fill-slate-200 stroke-slate-400 dark:fill-slate-800'} strokeWidth="1.4" />

        <text x="360" y="168" textAnchor="middle" className="fill-slate-600 font-mono text-[9.5px] dark:fill-slate-300">
          {extended ? 'PORT A BERTEKANAN → SILINDER EXTEND' : 'PORT B BERTEKANAN → SILINDER RETRACT'}
        </text>
      </svg>
      <p className="text-xs leading-relaxed text-muted">
        {extended
          ? 'Udara bertekanan mendorong ruang kiri (Port A) sehingga silinder memanjang (Extend), sementara udara di ruang kanan dibuang keluar (Exhaust).'
          : 'Udara bertekanan mendorong ruang kanan (Port B) sehingga silinder memendek (Retract), sementara udara di ruang kiri dibuang keluar (Exhaust).'}
      </p>
    </div>
  );
}

/**
 * C. Hydraulic System — Pascal Principle & Load Relief Concept
 */
export function HydraulicSystemDiagram() {
  const [load, setLoad] = useState<'ringan' | 'normal' | 'overload'>('normal');
  const isOverload = load === 'overload';

  const statusText = {
    ringan: 'Tekanan kerja rendah — fluida mengalir lancar ke aktuator.',
    normal: 'Tekanan kerja stabil — aktuator mengangkat/menekan beban sesuai rancangan.',
    overload: 'Beban berlebih! Relief valve membuka jalur bypass kembali ke tangki untuk mencegah kerusakan.',
  }[load];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {([
          { id: 'ringan', label: 'Beban Ringan' },
          { id: 'normal', label: 'Beban Normal' },
          { id: 'overload', label: 'Beban Berlebih (Relief Aktif)' },
        ] as const).map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLoad(opt.id)}
            aria-pressed={load === opt.id}
            className={`rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
              load === opt.id
                ? opt.id === 'overload'
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 720 185"
        className="h-auto w-full rounded-lg border border-border-subtle bg-slate-50/70 dark:bg-slate-900/70"
        role="img"
        aria-label={`Visualisasi sistem hidrolik kondisi ${load}`}
      >
        {/* Main pressure line */}
        <line
          x1="150"
          y1="86"
          x2="454"
          y2="86"
          className={isOverload ? 'stroke-amber-500' : 'stroke-blue-600 dark:stroke-blue-400'}
          strokeWidth={load === 'ringan' ? 2.5 : 4.5}
        />
        {/* Relief bypass path */}
        <path
          d="M312 86 L312 138 L94 138 L94 120"
          fill="none"
          className={isOverload ? 'stroke-amber-500' : 'stroke-slate-300 dark:stroke-slate-700'}
          strokeWidth={isOverload ? 3.5 : 1.5}
          strokeDasharray={isOverload ? '5 3' : undefined}
        />

        {/* Tank + Pump */}
        <rect x="44" y="56" width="106" height="64" rx="6" className="fill-slate-900 stroke-slate-700 dark:fill-slate-800 dark:stroke-blue-400" strokeWidth="1.8" />
        <text x="97" y="84" textAnchor="middle" className="fill-white text-[11px] font-semibold">Tangki &amp; Pompa</text>
        <text x="97" y="101" textAnchor="middle" className="fill-cyan-300 font-mono text-[8.5px]">Oli Hidrolik</text>

        {/* Relief Valve */}
        <rect
          x="246"
          y="58"
          width="132"
          height="52"
          rx="6"
          className={
            isOverload
              ? 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/60'
              : 'fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-400'
          }
          strokeWidth="1.8"
        />
        <text x="312" y="81" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-semibold dark:fill-slate-100">Relief Valve</text>
        <text x="312" y="97" textAnchor="middle" className={isOverload ? 'fill-amber-700 font-mono text-[8.5px] font-semibold dark:fill-amber-300' : 'fill-slate-500 font-mono text-[8.5px]'}>
          {isOverload ? 'BYPASS AKTIF!' : 'Tertutup (Aman)'}
        </text>

        {/* Hydraulic Actuator */}
        <rect x="454" y="48" width="142" height="76" rx="6" className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300" strokeWidth="2" />
        <rect
          x="456"
          y="50"
          width={load === 'ringan' ? 68 : load === 'normal' ? 92 : 96}
          height="72"
          className={isOverload ? 'fill-amber-500/25 transition-all' : 'fill-blue-600/20 transition-all'}
        />
        <rect
          x={load === 'ringan' ? 524 : load === 'normal' ? 548 : 552}
          y="54"
          width="18"
          height="64"
          className="fill-slate-700 transition-all dark:fill-slate-200"
        />
        <rect x="606" y="64" width="68" height="44" rx="4" className={isOverload ? 'fill-amber-500/20 stroke-amber-500' : 'fill-slate-200 stroke-slate-500 dark:fill-slate-800'} strokeWidth="1.6" />
        <text x="640" y="90" textAnchor="middle" className="fill-slate-800 font-mono text-[9.5px] font-semibold dark:fill-slate-100">
          {load === 'ringan' ? 'RINGAN' : load === 'normal' ? 'NORMAL' : 'OVERLOAD'}
        </text>

        <text x="360" y="166" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-300">
          {statusText}
        </text>
      </svg>
    </div>
  );
}

/**
 * D. Sensors and Actuators — Interactive Input -> Output Relationship
 */
export function SensorsActuatorsDiagram() {
  const [proximityOn, setProximityOn] = useState(true);
  const [photoOn, setPhotoOn] = useState(false);
  const [limitOn, setLimitOn] = useState(false);

  const conveyorActive = photoOn && !limitOn;
  const clampActive = proximityOn && limitOn;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        {/* Inputs */}
        <div className="space-y-2 rounded-lg border border-border-subtle bg-surface-muted/40 p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
            Input — Sensor Lapangan (Klik untuk Uji)
          </p>
          {[
            { label: 'Proximity Sensor (Part Logam)', val: proximityOn, set: setProximityOn },
            { label: 'Photoelektrik (Unit Masuk)', val: photoOn, set: setPhotoOn },
            { label: 'Limit Switch (Posisi Stopper)', val: limitOn, set: setLimitOn },
          ].map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => s.set((v) => !v)}
              aria-pressed={s.val}
              className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                s.val
                  ? 'border-cyan-400 bg-cyan-50 text-cyan-900 dark:border-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-200'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              <span>{s.label}</span>
              <span className="font-mono text-[10px] font-semibold">
                {s.val ? 'ON (1)' : 'OFF (0)'}
              </span>
            </button>
          ))}
        </div>

        {/* Outputs */}
        <div className="space-y-2 rounded-lg border border-border-subtle bg-surface-muted/40 p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
            Output — Aktuator &amp; Indikator
          </p>
          {[
            {
              label: 'Motor Konveyor',
              active: conveyorActive,
              rule: 'ON jika Unit Masuk & belum menyentuh Stopper',
            },
            {
              label: 'Silinder Penjepit (Clamp)',
              active: clampActive,
              rule: 'ON jika Part Logam terdeteksi & sudah di Stopper',
            },
            {
              label: 'Lampu Status Siap Proses',
              active: clampActive,
              rule: 'Menyala hijau saat penjepitan aman terkonfirmasi',
            },
          ].map((out) => (
            <div
              key={out.label}
              className={`rounded-md border px-3 py-2 text-xs transition-colors ${
                out.active
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-border-subtle bg-surface text-muted'
              }`}
            >
              <div className="flex items-center justify-between font-semibold">
                <span>{out.label}</span>
                <span className="font-mono text-[10px]">
                  {out.active ? 'AKTIF' : 'STANDBY'}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] opacity-80">{out.rule}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-xs text-muted">
        Simulasi edukasi sederhana: menunjukkan bagaimana kombinasi sinyal biner sensor
        (0/1) mengendalikan keputusan aktuator secara terprediksi.
      </p>
    </div>
  );
}

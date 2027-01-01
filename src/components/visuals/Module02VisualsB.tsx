import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, ShieldAlert } from 'lucide-react';
import { SENSOR_ACTUATOR_DEVICES } from '../../data/visuals/module02Specs';
import { INDUSTRIAL_ASSETS, MANUFACTURER_REFS } from '../../data/visuals/industrialAssets';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import {
  BeforeAfterComparison,
  InteractiveVisualViewport,
  MachineAnimation,
  RealisticHotspotViewer,
  VisualFrame,
  type HotspotPin,
} from './index';

/**
 * m02-l07 — Realistic Physical Illustrations & Interactive Demos for 8 Sensors & Actuators
 */
export function SensorsActuatorsCatalogVisual() {
  const [selectedId, setSelectedId] = useState('proximity');
  const [activeSignal, setActiveSignal] = useState(true);
  const dev = SENSOR_ACTUATOR_DEVICES.find((d) => d.id === selectedId) ?? SENSOR_ACTUATOR_DEVICES[0];

  const renderDeviceGraphic = (id: string, on: boolean) => {
    const sigHex = on ? '#22c55e' : '#64748b';
    return (
      <svg viewBox="0 0 260 135" className="h-auto w-full" role="img" aria-label={`Ilustrasi fisik ${id}`}>
        <IndustrialSvgDefs prefix={`sa-${id}`} />
        {id === 'proximity' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            {/* Threaded brass M18 inductive body */}
            <rect x="26" y="52" width="76" height="28" rx="3" fill={`url(#sa-${id}-brass)`} stroke="#78350f" strokeWidth="1.2" />
            {[36, 46, 56, 66, 76, 86, 94].map((x) => (
              <line key={x} x1={x} y1="52" x2={x} y2="80" stroke="#92400e" strokeWidth="1" opacity="0.6" />
            ))}
            <rect x="102" y="54" width="14" height="24" rx="2" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1" />
            <circle cx="36" cy="66" r="4" fill={on ? '#f59e0b' : '#334155'} />
            <path d="M12 66 H26" stroke="#1e293b" strokeWidth="5" />
            {on && <path d="M122 44 Q142 66 122 88 M132 36 Q156 66 132 96" fill="none" stroke="#38bdf8" strokeWidth="2.2" className="anim-pulse-soft" />}
            <rect x={on ? 150 : 196} y="34" width="44" height="64" rx="3" fill={`url(#sa-${id}-steel)`} stroke="#334155" strokeWidth="1.5" className="transition-all duration-300" />
            <text x={on ? 172 : 218} y="70" textAnchor="middle" fontSize="8" fontFamily="monospace" fontWeight="700" fill="#0f172a">METAL</text>
          </g>
        )}
        {id === 'photoelectric' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            {/* Industrial TX / RX rectangular housings with lenses */}
            <rect x="24" y="34" width="46" height="58" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <circle cx="70" cy="54" r="6" fill="#0ea5e9" />
            <circle cx="46" cy="44" r="3.5" fill={sigHex} />
            <rect x="190" y="34" width="46" height="58" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <circle cx="190" cy="54" r="6" fill="#ef4444" />
            <line x1="76" y1="54" x2={on ? 124 : 184} y2="54" stroke={on ? '#ef4444' : '#22c55e'} strokeWidth="3" className="anim-flow-fast" />
            {on && <rect x="118" y="30" width="28" height="64" rx="3" fill={`url(#sa-${id}-steel)`} stroke="#d97706" strokeWidth="2" />}
            <text x="47" y="108" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">EMITTER (TX)</text>
            <text x="213" y="108" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">RECEIVER (RX)</text>
          </g>
        )}
        {id === 'limit-switch' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            <rect x="54" y="56" width="56" height="54" rx="5" fill={`url(#sa-${id}-machine-blue)`} stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="82" cy="70" r="6" fill={sigHex} />
            <line x1="82" y1="56" x2={on ? 114 : 96} y2={on ? 38 : 24} stroke="#cbd5e1" strokeWidth="5" className="transition-all duration-200" />
            <circle cx={on ? 116 : 98} cy={on ? 36 : 22} r="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" className="transition-all duration-200" />
            <rect x={on ? 126 : 168} y="18" width="56" height="36" rx="4" fill={`url(#sa-${id}-steel)`} stroke="#334155" strokeWidth="1.5" className="transition-all duration-300" />
            <text x={on ? 154 : 196} y="40" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">CAM</text>
          </g>
        )}
        {id === 'pressure' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            <rect x="24" y="88" width="212" height="18" rx="4" fill={`url(#sa-${id}-steel)`} stroke="#475569" strokeWidth="1.2" />
            <rect x="118" y="66" width="24" height="22" fill={`url(#sa-${id}-brass)`} stroke="#78350f" />
            <circle cx="130" cy="44" r="30" fill="#ffffff" stroke="#334155" strokeWidth="4" />
            <circle cx="130" cy="44" r="25" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <line x1="130" y1="44" x2={on ? 148 : 112} y2={on ? 30 : 32} stroke={on ? '#16a34a' : '#dc2626'} strokeWidth="2.8" className="transition-all duration-300" />
            <circle cx="130" cy="44" r="3.5" fill="#1e293b" />
            <text x="130" y="60" textAnchor="middle" fontSize="7.5" fontFamily="monospace" fontWeight="700" fill="#0f172a">{on ? '6.0 bar*' : '2.0 bar*'}</text>
          </g>
        )}
        {id === 'temperature' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            <rect x="44" y="54" width="128" height="16" rx="4" fill={`url(#sa-${id}-chrome)`} stroke="#475569" strokeWidth="1.2" />
            <rect x="168" y="46" width="20" height="32" rx="3" fill={`url(#sa-${id}-brass)`} stroke="#78350f" />
            <rect x="188" y="34" width="42" height="56" rx="6" fill={`url(#sa-${id}-cast-dark)`} stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="209" cy="62" r="9" fill={on ? '#ef4444' : '#38bdf8'} className={on ? 'anim-pulse-soft' : ''} />
            <text x="108" y="40" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              {on ? 'SUHU TINGGI*' : 'SUHU NORMAL*'}
            </text>
          </g>
        )}
        {id === 'cylinder' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            <rect x="26" y="38" width="16" height="56" rx="2" fill={`url(#sa-${id}-steel)`} stroke="#334155" />
            <rect x="42" y="42" width="108" height="48" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
            <rect x="43" y="43" width={on ? 82 : 14} height="46" fill={`url(#sa-${id}-air)`} className="transition-all duration-300" />
            <rect x={on ? 125 : 57} y="43" width="16" height="46" fill={`url(#sa-${id}-cast-dark)`} className="transition-all duration-300" />
            <rect x={on ? 141 : 73} y="58" width="96" height="16" rx="2" fill={`url(#sa-${id}-chrome)`} stroke="#475569" className="transition-all duration-300" />
            <rect x="150" y="38" width="16" height="56" rx="2" fill={`url(#sa-${id}-steel)`} stroke="#334155" />
          </g>
        )}
        {id === 'motor' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            <rect x="34" y="34" width="144" height="66" rx="8" fill={`url(#sa-${id}-machine-blue)`} stroke="#0f172a" strokeWidth="1.6" />
            <rect x="178" y="59" width="52" height="16" rx="2" fill={`url(#sa-${id}-chrome)`} stroke="#475569" />
            <circle cx="106" cy="67" r="20" fill={on ? '#16a34a' : '#475569'} fillOpacity="0.4" stroke={on ? '#4ade80' : '#94a3b8'} strokeWidth="2.5" strokeDasharray="5 3" className={on ? 'anim-pulse-soft' : ''} />
            <text x="106" y="71" textAnchor="middle" fontSize="9" fontFamily="monospace" fontWeight="700" fill="#ffffff">{on ? 'RUN' : 'STOP'}</text>
          </g>
        )}
        {id === 'solenoid' && (
          <g filter={`url(#sa-${id}-shadow)`}>
            <rect x="34" y="36" width="44" height="52" rx="4" fill={on ? '#2563eb' : '#1e293b'} stroke="#0f172a" strokeWidth="1.4" />
            <text x="56" y="65" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#ffffff">COIL</text>
            <rect x="78" y="42" width="136" height="40" rx="4" fill={`url(#sa-${id}-steel)`} stroke="#334155" strokeWidth="1.6" />
            <rect x={on ? 132 : 94} y="50" width="54" height="24" rx="2" fill={`url(#sa-${id}-brass)`} stroke="#78350f" className="transition-all duration-300" />
            <rect x="104" y="82" width="14" height="18" rx="3" fill={`url(#sa-${id}-brass)`} />
            <rect x="174" y="82" width="14" height="18" rx="3" fill={`url(#sa-${id}-brass)`} />
          </g>
        )}
        <text x="130" y="128" textAnchor="middle" className="fill-slate-400 font-mono text-[7.5px]">*Nilai contoh konseptual</text>
      </svg>
    );
  };

  return (
    <VisualFrame
      title="Katalog Interaktif 5 Sensor & 3 Aktuator Industri"
      subtitle="Pilih komponen untuk mengenali bentuk fisik, prinsip kerja, contoh referensi industri, serta simulasi kondisi aktif/standby."
      visualType="Interactive Industrial Catalog"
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
                item.id === dev.id ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-[280px_1fr]">
          <div className="rounded-xl border border-border-subtle bg-[#f4f6f9] p-3 dark:bg-slate-900">
            {renderDeviceGraphic(dev.id, activeSignal)}
            <button
              type="button"
              onClick={() => setActiveSignal((v) => !v)}
              className={`mt-2 w-full rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                activeSignal ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100'
              }`}
            >
              Simulasi Status: {activeSignal ? 'AKTIF (ON / 1)' : 'STANDBY (OFF / 0)'}
            </button>
          </div>

          <div className="space-y-2.5 rounded-xl border border-border-subtle bg-surface-muted/40 p-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-blue-600 px-2 py-0.5 font-mono text-[9.5px] font-bold text-white">{dev.group}</span>
              <h5 className="text-sm font-semibold text-heading">{dev.name}</h5>
            </div>
            <p className="leading-relaxed text-body"><strong className="text-heading">Prinsip Kerja:</strong> {dev.principle}</p>
            <p className="leading-relaxed text-body"><strong className="text-heading">Contoh di Pabrik Kulkas:</strong> {dev.exampleUse}</p>
            <p className="rounded-lg border border-blue-200 bg-blue-50/50 p-2.5 leading-relaxed text-body dark:border-blue-900/60 dark:bg-blue-950/25">
              <strong className="text-blue-900 dark:text-blue-300">Fokus Observasi PE:</strong> {dev.peCheck}
            </p>
            {(dev.id === 'motor' || dev.officialReference) && (
              <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-2.5">
                {dev.id === 'motor' && (
                  <img src={INDUSTRIAL_ASSETS.electricMotorCutaway} alt="Cutaway motor listrik 3D" loading="lazy" className="h-14 w-20 rounded border border-border-subtle object-contain bg-[#f4f6f9]" />
                )}
                {dev.officialReference && (
                  <a
                    href={dev.officialReference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-blue-700 hover:underline dark:text-blue-400"
                  >
                    Ref. Resmi {dev.officialReference.org} <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l08 — REALISTIC 3D PLC Control Panel Enclosure + Interactive Modules + Scan Cycle
 */
const SCAN_STEPS = [
  { label: '1. Input Scan', description: 'CPU membaca kondisi tegangan dari seluruh modul Digital Input (tombol, sensor) dan Analog Input ke memori input.' },
  { label: '2. Program Execution', description: 'CPU mengeksekusi logika program (mis. Ladder Logic) menggunakan nilai memori input terbaru.' },
  { label: '3. Output Update', description: 'Hasil logika ditulis ke modul Digital/Analog Output untuk menyalakan solenoid valve, motor contactor, atau lampu.' },
];

const PLC_PARTS: Record<string, { name: string; desc: string }> = {
  psu: { name: 'Power Supply (24V DC)', desc: 'Mengubah tegangan sumber AC menjadi daya DC teregulasi untuk CPU, modul I/O, dan sensor lapangan.' },
  cpu: { name: 'CPU Module (Central Processing Unit)', desc: 'Otak pengendali yang menjalankan scan cycle, menyimpan program logika, dilengkapi LED status dan port komunikasi Ethernet.' },
  di: { name: 'Digital Input (DI) Module', desc: 'Menerima sinyal biner ON/OFF (24V DC) dari push button, proximity, photoelectric, dan limit switch.' },
  do: { name: 'Digital Output (DO) Module', desc: 'Mengirim sinyal perintah ON/OFF menuju contactor motor, relay, solenoid valve, atau lampu Andon.' },
  analog: { name: 'Analog I/O Module', desc: 'Membaca atau mengirim sinyal kontinu (mis. 4–20 mA / 0–10 V) untuk sensor suhu, tekanan, dan kendali VFD.' },
  terminals: { name: 'DIN-Rail Terminal Blocks', desc: 'Deretan konektor sekrup/pegas yang merapikan sambungan antara modul PLC di dalam panel dengan kabel lapangan.' },
  wiring: { name: 'Wire Trunking & Ferrule Wiring', desc: 'Kanal kabel berlubang dan kabel berkode warna dengan ferrule agar panel aman, rapi, dan mudah ditelusuri teknisi.' },
};

const PLC_HOTSPOTS: HotspotPin[] = [
  { id: 'psu', label: 'PSU 24V', shortCode: '1', xPct: 33, yPct: 36, tone: 'amber', labelAlign: 'left' },
  { id: 'cpu', label: 'CPU', shortCode: '2', xPct: 43, yPct: 39, tone: 'blue', labelAlign: 'bottom' },
  { id: 'di', label: 'DI', shortCode: '3', xPct: 54, yPct: 33, tone: 'green', labelAlign: 'top' },
  { id: 'do', label: 'DO', shortCode: '4', xPct: 60, yPct: 42, tone: 'blue', labelAlign: 'bottom' },
  { id: 'analog', label: 'Analog I/O', shortCode: '5', xPct: 68, yPct: 35, tone: 'amber', labelAlign: 'right' },
  { id: 'wiring', label: 'Wire Duct & Wiring', shortCode: '6', xPct: 35, yPct: 53, tone: 'slate', labelAlign: 'left' },
  { id: 'terminals', label: 'Terminal Blocks', shortCode: '7', xPct: 50, yPct: 68, tone: 'slate', labelAlign: 'bottom' },
];

export function PlcArchitectureScanVisual() {
  const [selectedPart, setSelectedPart] = useState('cpu');
  const [startBtn, setStartBtn] = useState(true);
  const [sensorOn, setSensorOn] = useState(true);
  const [eStopOk, setEStopOk] = useState(true);
  const outOn = startBtn && sensorOn && eStopOk;

  const part = PLC_PARTS[selectedPart] ?? PLC_PARTS.cpu;

  return (
    <VisualFrame
      title="Panel PLC Industri Modular (Generik) & Animasi PLC Scan Cycle"
      subtitle="Ilustrasi fisik panel PLC di atas DIN rail (bukan merek tertentu). Klik 7 komponen panel dan uji simulasi logika scan cycle di bawahnya."
      visualType="3D Panel Enclosure · Scan Animation"
      conceptualBadge="Modular Generik · Bukan Merek Spesifik"
      relationshipNote="PLC bekerja dalam siklus berulang cepat (milidetik). Gangguan pada salah satu syarat interlock (seperti E-Stop) langsung mematikan output pada akhir siklus."
      controls={
        <div className="flex flex-wrap gap-1.5 text-[10.5px]">
          <button type="button" onClick={() => setStartBtn((v) => !v)} className={`rounded border px-2 py-1 font-mono ${startBtn ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-border-subtle bg-surface text-muted'}`}>Start: {startBtn ? '1' : '0'}</button>
          <button type="button" onClick={() => setSensorOn((v) => !v)} className={`rounded border px-2 py-1 font-mono ${sensorOn ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-border-subtle bg-surface text-muted'}`}>Sensor: {sensorOn ? '1' : '0'}</button>
          <button type="button" onClick={() => setEStopOk((v) => !v)} className={`rounded border px-2 py-1 font-mono ${eStopOk ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200' : 'border-red-500 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-200'}`}>E-Stop: {eStopOk ? 'AMAN' : 'STOP'}</button>
        </div>
      }
    >
      <div className="space-y-4">
        <RealisticHotspotViewer
          src={INDUSTRIAL_ASSETS.plcPanel3d}
          alt="Panel kontrol PLC modular industri dengan PSU, CPU, modul DI/DO/Analog, terminal block, dan kabel ferrule"
          title="Panel Kontrol PLC Modular (DIN Rail)"
          assetBadge="3D Panel Render · Generik"
          aspectRatio="4 / 3"
          hotspots={PLC_HOTSPOTS}
          selectedId={selectedPart}
          onSelect={setSelectedPart}
          enable3dTilt
        />

        <div className="rounded-lg border border-blue-200 bg-blue-50/50 px-3.5 py-2.5 text-xs dark:border-blue-900/60 dark:bg-blue-950/25">
          <strong className="text-heading">{part.name}:</strong>{' '}
          <span className="text-body">{part.desc}</span>
        </div>

        {/* Official labeled manufacturer example cards */}
        <div className="grid gap-2.5 sm:grid-cols-2">
          {[MANUFACTURER_REFS.siemensPlc, MANUFACTURER_REFS.rockwellPlc].map((ref) => (
            <a
              key={ref.org}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-2 rounded-lg border border-border-subtle bg-surface-muted/40 px-3 py-2 text-[11px] hover:border-blue-400 hover:bg-surface-hover"
            >
              <div>
                <p className="font-mono text-[9.5px] font-semibold uppercase text-blue-700 dark:text-blue-400">
                  Contoh Produsen · {ref.org}
                </p>
                <p className="font-semibold text-heading">{ref.label}</p>
                <p className="mt-0.5 text-[10px] text-muted">{ref.note}</p>
              </div>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
            </a>
          ))}
        </div>

        {/* Synchronized Scan Cycle Animation */}
        <MachineAnimation
          steps={SCAN_STEPS}
          renderStage={(step) => (
            <svg viewBox="0 0 760 155" className="h-auto w-full min-w-[580px]" role="img" aria-label={`Siklus scan PLC tahap ${SCAN_STEPS[step].label}`}>
              <rect x="14" y="24" width="118" height="82" rx="6" className={step === 0 ? 'fill-blue-50 stroke-blue-600 dark:fill-blue-950/60' : 'fill-white stroke-slate-400 dark:fill-slate-800'} strokeWidth={step === 0 ? 2.5 : 1.4} />
              <text x="73" y="58" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold dark:fill-slate-100">Input Lapangan</text>
              <text x="73" y="74" textAnchor="middle" className="fill-slate-500 font-mono text-[8px]">Start / Sensor / E-Stop</text>

              <rect x="172" y="16" width="416" height="98" rx="8" className="fill-slate-800 stroke-slate-600" strokeWidth="1.8" />
              {[
                { x: 186, w: 68, t: 'PSU', s: '24V', hi: false },
                { x: 262, w: 94, t: 'CPU', s: 'Logic', hi: step === 1 },
                { x: 364, w: 66, t: 'DI', s: 'Scan', hi: step === 0 },
                { x: 438, w: 66, t: 'DO', s: 'Update', hi: step === 2 },
                { x: 512, w: 62, t: 'AI/AO', s: 'Analog', hi: step === 0 || step === 2 },
              ].map((m) => (
                <g key={m.t}>
                  <rect x={m.x} y="30" width={m.w} height="70" rx="5" className={m.hi ? 'fill-blue-600 stroke-blue-300' : 'fill-slate-700 stroke-slate-500'} strokeWidth={m.hi ? 2.5 : 1} />
                  <text x={m.x + m.w / 2} y="62" textAnchor="middle" className="fill-white font-mono text-[10.5px] font-bold">{m.t}</text>
                  <text x={m.x + m.w / 2} y="78" textAnchor="middle" className="fill-blue-100 font-mono text-[8px]">{m.s}</text>
                </g>
              ))}

              <rect x="628" y="24" width="118" height="82" rx="8" className={outOn ? 'fill-emerald-100 stroke-emerald-600 dark:fill-emerald-950/60' : 'fill-white stroke-slate-400 dark:fill-slate-800'} strokeWidth="2" />
              <text x="687" y="58" textAnchor="middle" className="fill-slate-900 text-[10px] font-bold dark:fill-slate-100">Aktuator</text>
              <text x="687" y="76" textAnchor="middle" className={`font-mono text-[9.5px] font-bold ${outOn ? 'fill-emerald-700 dark:fill-emerald-300' : 'fill-red-600 dark:fill-red-400'}`}>
                {outOn ? 'OUT = ON' : 'OUT = OFF'}
              </text>

              <line x1="132" y1="65" x2="172" y2="65" className={step === 0 ? 'stroke-blue-400 anim-flow-fast' : 'stroke-slate-400'} strokeWidth="2.5" />
              <line x1="588" y1="65" x2="628" y2="65" className={step === 2 && outOn ? 'stroke-emerald-500 anim-flow-fast' : 'stroke-slate-400'} strokeWidth="2.5" />

              <text x="380" y="138" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] dark:fill-slate-300">
                Logika AND: Start ({startBtn ? 1 : 0}) ∧ Sensor ({sensorOn ? 1 : 0}) ∧ E-Stop ({eStopOk ? 1 : 0}) → Output = {outOn ? 'ON (1)' : 'OFF (0)'}
              </text>
            </svg>
          )}
        />
      </div>
    </VisualFrame>
  );
}

/**
 * m02-l09 — Realistic Industrial Bezel-Mounted HMI Touchscreen Console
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
      title="Konsol Panel HMI Industri & Simulasi Monitoring (Data Sintetis)"
      subtitle="Desain panel PC industri berbezel dengan tombol fisik Start/Stop/E-Stop serta layar monitoring status mesin secara real-time."
      visualType="Industrial HMI Panel Mockup"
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
              className={`rounded-md border px-2 py-1 text-[10.5px] font-medium ${mode === id ? 'border-brand-solid bg-brand-solid text-white' : 'border-border-subtle bg-surface text-body'}`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      {/* Realistic industrial steel bezel frame */}
      <div className="rounded-2xl border-4 border-slate-500 bg-gradient-to-b from-slate-600 to-slate-700 p-2.5 shadow-xl dark:border-slate-600">
        <div className="overflow-hidden rounded-xl border border-slate-900 bg-[#0F172A] p-4 text-slate-100">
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
        {/* Physical bottom hardware pushbutton strip */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-4 border-t border-slate-500/60 pt-2">
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-slate-200"><span className="h-4 w-4 rounded-full border-2 border-slate-300 bg-emerald-500 shadow-inner" /> START</span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-slate-200"><span className="h-4 w-4 rounded-full border-2 border-slate-300 bg-amber-400 shadow-inner" /> RESET</span>
          <span className="flex items-center gap-1.5 font-mono text-[9px] text-slate-200"><span className="h-5 w-5 rounded-full border-2 border-yellow-300 bg-red-600 shadow-md" /> E-STOP</span>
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
 * m02-l11 — Machine Safety Full Visual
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
 * m02-l12 — Industrial Conveyor Anatomy + Normal vs Faulty Comparison
 */
export function TroubleshootingCompareVisual() {
  const [selectedPart, setSelectedPart] = useState('sensor');
  const partMap: Record<string, string> = {
    frame: 'Frame & Leveling Feet: Periksa baut fondasi kendur atau rangka miring.',
    belt: 'Belt PVC & Produk: Amati belt bergeser (mis-tracking) atau antrean abnormal.',
    roller: 'Head/Tail Roller & Bearing: Dengarkan bunyi gesekan logam atau panas abnormal.',
    motor: 'Electric Motor: Cek suhu housing, getaran, dan alarm overload.',
    gearbox: 'Gearbox: Amati rembesan oli pelumas atau backlash suara kasar.',
    sensor: 'Photoelectric & Proximity Sensor: Cek debu lensa, bracket bergeser, dan indikator LED.',
    estop: 'Emergency Stop Box: Pastikan tombol tidak tertekan atau rusak mekanis.',
    panel: 'Control Panel: Amati lampu indikator RUN/ALARM dan status kontaktor.',
  };

  return (
    <VisualFrame
      title="Conveyor Industri 3D & Perbandingan Kondisi Normal vs Bermasalah"
      subtitle="Kenali 8 komponen fisik conveyor industri (frame, belt, roller, motor, gearbox, sensor, E-stop, control panel) lalu bandingkan gejala abnormalnya."
      visualType="3D Conveyor · Before/After Fault"
      conceptualBadge="Visual 3D & Diagnosa Edukatif"
      relationshipNote="Intern PE hanya mengamati, mencatat gejala, waktu, dan kode alarm dari zona aman — pembongkaran atau penyetelan dilakukan teknisi berwenang."
    >
      <div className="space-y-4">
        <RealisticHotspotViewer
          src={INDUSTRIAL_ASSETS.industrialConveyor3d}
          alt="Conveyor industri 3D lengkap dengan gearmotor, roller, sensor, E-stop, dan control panel"
          title="Anatomi Conveyor Industri 3D"
          assetBadge="3D Industrial Illustration"
          aspectRatio="16 / 9"
          selectedId={selectedPart}
          onSelect={setSelectedPart}
          enable3dTilt
          hotspots={[
            { id: 'roller', label: 'Roller & Bearing', shortCode: '1', xPct: 27, yPct: 58, tone: 'slate', labelAlign: 'left' },
            { id: 'frame', label: 'Frame & Kaki', shortCode: '2', xPct: 33, yPct: 76, tone: 'slate', labelAlign: 'bottom' },
            { id: 'belt', label: 'Belt & Produk', shortCode: '3', xPct: 34, yPct: 39, tone: 'green', labelAlign: 'top' },
            { id: 'estop', label: 'Emergency Stop', shortCode: '4', xPct: 38, yPct: 47, tone: 'red', labelAlign: 'left' },
            { id: 'panel', label: 'Control Panel', shortCode: '5', xPct: 46, yPct: 68, tone: 'blue', labelAlign: 'bottom' },
            { id: 'sensor', label: 'Sensor (Photo/Prox)', shortCode: '6', xPct: 56, yPct: 40, tone: 'amber', labelAlign: 'top' },
            { id: 'motor', label: 'Electric Motor', shortCode: '7', xPct: 79, yPct: 44, tone: 'blue', labelAlign: 'left' },
            { id: 'gearbox', label: 'Gearbox', shortCode: '8', xPct: 86, yPct: 38, tone: 'amber', labelAlign: 'right' },
          ]}
        />
        <p className="rounded-lg border border-blue-200 bg-blue-50/50 px-3 py-2 text-xs text-body dark:border-blue-900/60 dark:bg-blue-950/25">
          <strong className="text-heading">Titik Pemeriksaan Visual:</strong> {partMap[selectedPart]}
        </p>

        <BeforeAfterComparison
          beforeTitle="Kondisi Normal (Stabil)"
          afterTitle="Kondisi Bermasalah (3 Penanda Gejala)"
          beforeContent={
            <InteractiveVisualViewport title="Conveyor Normal" hasLabelToggle={false} surfaceClassName="bg-slate-50 dark:bg-slate-900">
              {() => (
                <svg viewBox="0 0 320 140" className="h-auto w-full min-w-[240px]" role="img" aria-label="Conveyor kondisi normal">
                  <IndustrialSvgDefs prefix="tr-ok" />
                  <rect x="20" y="58" width="280" height="22" rx="11" fill="url(#tr-ok-belt-tex)" stroke="#14532d" strokeWidth="1.6" />
                  <circle cx="32" cy="69" r="8" fill="url(#tr-ok-chrome)" />
                  <circle cx="288" cy="69" r="8" fill="url(#tr-ok-chrome)" />
                  <rect x="64" y="34" width="38" height="24" rx="2" fill="url(#tr-ok-steel)" stroke="#059669" strokeWidth="1.6" />
                  <rect x="172" y="34" width="38" height="24" rx="2" fill="url(#tr-ok-steel)" stroke="#059669" strokeWidth="1.6" />
                  <circle cx="132" cy="98" r="14" className="fill-emerald-100 stroke-emerald-600" strokeWidth="2" />
                  <text x="132" y="101" textAnchor="middle" className="fill-emerald-800 font-mono text-[7px] font-bold">MTR</text>
                  <text x="160" y="128" textAnchor="middle" className="fill-emerald-700 font-mono text-[8.5px] font-semibold dark:fill-emerald-300">
                    CT stabil · Sensor tepat · Suhu normal
                  </text>
                </svg>
              )}
            </InteractiveVisualViewport>
          }
          afterContent={
            <InteractiveVisualViewport title="Conveyor Bermasalah" hasLabelToggle={false} surfaceClassName="bg-slate-50 dark:bg-slate-900">
              {() => (
                <svg viewBox="0 0 320 140" className="h-auto w-full min-w-[240px]" role="img" aria-label="Conveyor kondisi bermasalah">
                  <IndustrialSvgDefs prefix="tr-ng" />
                  <rect x="20" y="58" width="280" height="22" rx="11" fill="url(#tr-ng-belt-tex)" stroke="#14532d" strokeWidth="1.6" />
                  <rect x="46" y="34" width="38" height="24" rx="2" fill="#fcd34d" stroke="#b45309" strokeWidth="1.6" />
                  <rect x="88" y="34" width="38" height="24" rx="2" fill="#fcd34d" stroke="#b45309" strokeWidth="1.6" />
                  <circle cx="132" cy="98" r="16" className="fill-red-100 stroke-red-600 anim-pulse-soft" strokeWidth="2.5" />
                  <text x="132" y="101" textAnchor="middle" className="fill-red-700 font-mono text-[7px] font-bold">PANAS</text>
                  <circle cx="230" cy="36" r="12" className="fill-red-600 anim-pulse-soft" />
                  <text x="230" y="40" textAnchor="middle" className="fill-white font-mono text-[9px] font-bold">!</text>
                  <text x="230" y="18" textAnchor="middle" className="fill-red-600 font-mono text-[7.5px] font-bold dark:fill-red-400">Sensor Gagal Baca</text>
                  <text x="160" y="128" textAnchor="middle" className="fill-red-700 font-mono text-[8.5px] font-semibold dark:fill-red-400">
                    1) Antrean unit  2) Motor overheat  3) Alarm sensor
                  </text>
                </svg>
              )}
            </InteractiveVisualViewport>
          }
          tradeOffNote="Jangan langsung menebak penyebab tunggal dari gejala luar; catat kronologi alarm, durasi henti, dan kondisi sekitar untuk analisis 5 Whys / Pareto."
        />
      </div>
    </VisualFrame>
  );
}

import type { LabPreviewItem, SchematicVariant } from '../../types/learning';

interface ModuleSchematicProps {
  variant: SchematicVariant;
  className?: string;
}

/**
 * Clean, CAD-inspired technical line-art thumbnails representing each module domain.
 */
export function ModuleSchematic({ variant, className = '' }: ModuleSchematicProps) {
  return (
    <div
      className={`engineering-grid relative flex h-32 w-full items-center justify-center overflow-hidden border-b border-border-subtle bg-slate-50/80 dark:bg-slate-900/80 ${className}`}
      aria-hidden="true"
    >
      {variant === 'manufacturing' && (
        <svg viewBox="0 0 320 120" className="h-full w-full max-w-[300px]" fill="none">
          {/* Flow line */}
          <line
            x1="28"
            y1="72"
            x2="292"
            y2="72"
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          {/* Stage 1: Coil / Raw */}
          <circle
            cx="48"
            cy="56"
            r="14"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
          />
          <circle
            cx="48"
            cy="56"
            r="5"
            className="stroke-cyan-500"
            strokeWidth="1.6"
          />
          <text
            x="48"
            y="92"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            RAW
          </text>

          {/* Stage 2: Forming */}
          <rect
            x="88"
            y="38"
            width="36"
            height="34"
            rx="3"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
          />
          <path
            d="M97 50h18M106 43v13M98 63h16"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text
            x="106"
            y="92"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            FORM
          </text>

          {/* Stage 3: Foam / Cabinet */}
          <rect
            x="148"
            y="30"
            width="30"
            height="42"
            rx="3"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
          />
          <rect
            x="153"
            y="35"
            width="20"
            height="32"
            rx="1.5"
            className="fill-cyan-500/15 stroke-cyan-600 dark:fill-cyan-400/15 dark:stroke-cyan-400"
            strokeWidth="1.2"
          />
          <line
            x1="153"
            y1="50"
            x2="173"
            y2="50"
            className="stroke-cyan-600 dark:stroke-cyan-400"
            strokeWidth="1.2"
          />
          <text
            x="163"
            y="92"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            FOAM
          </text>

          {/* Stage 4: QC */}
          <rect
            x="202"
            y="38"
            width="34"
            height="34"
            rx="3"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
          />
          <path
            d="M212 55l5 5 10-10"
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="219"
            y="92"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            QC
          </text>

          {/* Stage 5: Pack */}
          <path
            d="M256 44l16-8 16 8v20l-16 8-16-8V44z"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M256 44l16 8 16-8M272 52v20"
            className="stroke-slate-400 dark:stroke-slate-500"
            strokeWidth="1.2"
          />
          <text
            x="272"
            y="92"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            PACK
          </text>

          {/* Flow chevrons */}
          <path d="M71 53l5 3-5 3" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M132 53l5 3-5 3" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M186 53l5 3-5 3" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M243 53l5 3-5 3" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {variant === 'automation' && (
        <svg viewBox="0 0 320 120" className="h-full w-full max-w-[300px]" fill="none">
          {/* Sensor node */}
          <rect
            x="26"
            y="38"
            width="54"
            height="34"
            rx="4"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
          />
          <circle cx="53" cy="55" r="6" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.6" />
          <path d="M40 55h4M62 55h4" className="stroke-cyan-500" strokeWidth="1.4" strokeLinecap="round" />
          <text
            x="53"
            y="88"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            INPUT
          </text>

          {/* Signal wire 1 */}
          <line x1="80" y1="55" x2="122" y2="55" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.8" />
          <circle cx="101" cy="55" r="3" className="fill-cyan-500" />

          {/* PLC Block */}
          <rect
            x="122"
            y="24"
            width="76"
            height="62"
            rx="5"
            className="fill-slate-900 stroke-slate-900 dark:fill-slate-800 dark:stroke-blue-400"
            strokeWidth="1.6"
          />
          <text
            x="160"
            y="43"
            textAnchor="middle"
            className="fill-white font-mono text-[10px] font-semibold tracking-widest"
          >
            PLC
          </text>
          {/* Status LEDs */}
          <circle cx="144" cy="56" r="2.6" className="fill-emerald-400" />
          <circle cx="154" cy="56" r="2.6" className="fill-emerald-400" />
          <circle cx="164" cy="56" r="2.6" className="fill-cyan-400" />
          <circle cx="174" cy="56" r="2.6" className="fill-slate-600" />
          {/* Mini ladder lines */}
          <path
            d="M138 71h10m6 0h12m6 0h10M148 67v8M154 67v8"
            className="stroke-slate-400"
            strokeWidth="1.2"
          />

          {/* Signal wire 2 */}
          <line x1="198" y1="55" x2="240" y2="55" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.8" />
          <circle cx="219" cy="55" r="3" className="fill-blue-600 dark:fill-blue-400" />

          {/* Actuator / Conveyor node */}
          <rect
            x="240"
            y="38"
            width="54"
            height="34"
            rx="4"
            className="fill-white stroke-slate-700 dark:fill-slate-900 dark:stroke-slate-300"
            strokeWidth="1.6"
          />
          <path
            d="M255 55h24M272 49l7 6-7 6"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="267"
            y="88"
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[8px] tracking-wider dark:fill-slate-400"
          >
            OUTPUT
          </text>

          {/* Feedback loop */}
          <path
            d="M267 72v26H53V72"
            className="stroke-slate-300 dark:stroke-slate-700"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />
          <text
            x="160"
            y="108"
            textAnchor="middle"
            className="fill-slate-400 font-mono text-[7.5px] tracking-widest dark:fill-slate-500"
          >
            FEEDBACK &amp; HMI MONITOR
          </text>
        </svg>
      )}

      {variant === 'metrics' && (
        <svg viewBox="0 0 320 120" className="h-full w-full max-w-[300px]" fill="none">
          {/* Chart card frame */}
          <rect
            x="30"
            y="20"
            width="156"
            height="80"
            rx="5"
            className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.4"
          />
          {/* Baseline */}
          <line x1="46" y1="82" x2="170" y2="82" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          {/* Bars: Cycle Time per Station */}
          <rect x="52" y="54" width="16" height="28" rx="2" className="fill-blue-600/85" />
          <rect x="76" y="42" width="16" height="40" rx="2" className="fill-cyan-500" />
          <rect x="100" y="58" width="16" height="24" rx="2" className="fill-blue-600/85" />
          <rect x="124" y="49" width="16" height="33" rx="2" className="fill-blue-600/85" />
          <rect x="148" y="61" width="16" height="21" rx="2" className="fill-blue-600/85" />
          {/* Takt Time dashed line */}
          <line
            x1="44"
            y1="47"
            x2="172"
            y2="47"
            className="stroke-amber-500"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <text
            x="46"
            y="34"
            className="fill-slate-500 font-mono text-[7.5px] tracking-wider dark:fill-slate-400"
          >
            CYCLE VS. TAKT
          </text>

          {/* OEE Ring Card */}
          <rect
            x="202"
            y="20"
            width="88"
            height="80"
            rx="5"
            className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.4"
          />
          <circle
            cx="246"
            cy="56"
            r="20"
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="5"
          />
          <circle
            cx="246"
            cy="56"
            r="20"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="5"
            strokeDasharray="88 126"
            strokeLinecap="round"
            transform="rotate(-90 246 56)"
          />
          <text
            x="246"
            y="59"
            textAnchor="middle"
            className="fill-slate-800 font-mono text-[9px] font-semibold dark:fill-slate-100"
          >
            OEE
          </text>
          <text
            x="246"
            y="90"
            textAnchor="middle"
            className="fill-slate-400 font-mono text-[7.5px] tracking-wider dark:fill-slate-500"
          >
            A × P × Q
          </text>
        </svg>
      )}

      {variant === 'maintenance' && (
        <svg viewBox="0 0 320 120" className="h-full w-full max-w-[300px]" fill="none">
          {/* Checklist card */}
          <rect
            x="30"
            y="22"
            width="102"
            height="76"
            rx="5"
            className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.4"
          />
          <text
            x="42"
            y="37"
            className="fill-slate-500 font-mono text-[7.5px] tracking-wider dark:fill-slate-400"
          >
            PM CHECK
          </text>
          {[49, 63, 77].map((y, idx) => (
            <g key={y}>
              <rect
                x="42"
                y={y - 5}
                width="9"
                height="9"
                rx="1.5"
                className={
                  idx < 2
                    ? 'fill-emerald-500/15 stroke-emerald-600 dark:stroke-emerald-400'
                    : 'stroke-slate-400 dark:stroke-slate-600'
                }
                strokeWidth="1.3"
              />
              {idx < 2 && (
                <path
                  d={`M44 ${y}l2 2 3.5-4`}
                  className="stroke-emerald-600 dark:stroke-emerald-400"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <line
                x1="58"
                y1={y}
                x2={idx === 1 ? 114 : 104}
                y2={y}
                className="stroke-slate-300 dark:stroke-slate-700"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Ishikawa / Root cause fishbone */}
          <rect
            x="148"
            y="22"
            width="142"
            height="76"
            rx="5"
            className="fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-700"
            strokeWidth="1.4"
          />
          <text
            x="160"
            y="37"
            className="fill-slate-500 font-mono text-[7.5px] tracking-wider dark:fill-slate-400"
          >
            ROOT CAUSE (RCA)
          </text>
          {/* Spine */}
          <line x1="162" y1="66" x2="254" y2="66" className="stroke-slate-700 dark:stroke-slate-300" strokeWidth="1.8" />
          {/* Branches */}
          <line x1="178" y1="66" x2="168" y2="48" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.4" />
          <line x1="208" y1="66" x2="198" y2="48" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.4" />
          <line x1="238" y1="66" x2="228" y2="48" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.4" />
          <line x1="188" y1="66" x2="178" y2="84" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.4" />
          <line x1="222" y1="66" x2="212" y2="84" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.4" />
          {/* Problem box */}
          <rect
            x="254"
            y="56"
            width="26"
            height="20"
            rx="2.5"
            className="fill-amber-500/15 stroke-amber-500"
            strokeWidth="1.4"
          />
          <circle cx="267" cy="66" r="3" className="fill-amber-500" />
        </svg>
      )}
    </div>
  );
}

export function LabPreviewGraphic({ kind }: { kind: LabPreviewItem['kind'] }) {
  return (
    <div
      className="engineering-grid flex h-28 w-full items-center justify-center border-b border-border-subtle bg-slate-50/70 dark:bg-slate-900/70"
      aria-hidden="true"
    >
      {kind === 'conveyor' && (
        <svg viewBox="0 0 240 80" className="h-20 w-full max-w-[220px]" fill="none">
          <rect x="20" y="44" width="200" height="16" rx="8" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="1.6" />
          {[36, 80, 124, 168, 204].map((cx) => (
            <circle key={cx} cx={cx} cy="52" r="3.5" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.4" />
          ))}
          <rect x="44" y="24" width="26" height="18" rx="2" className="fill-blue-600/15 stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.5" />
          <rect x="108" y="24" width="26" height="18" rx="2" className="fill-cyan-500/15 stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.5" />
          <rect x="152" y="24" width="26" height="18" rx="2" className="fill-slate-400/15 stroke-slate-500" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      )}
      {kind === 'plc' && (
        <svg viewBox="0 0 240 80" className="h-20 w-full max-w-[220px]" fill="none">
          <path d="M36 20v40M204 20v40" className="stroke-slate-600 dark:stroke-slate-400" strokeWidth="2" />
          <line x1="36" y1="32" x2="86" y2="32" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.6" />
          <path d="M86 24v16M98 24v16" className="stroke-cyan-600 dark:stroke-cyan-400" strokeWidth="1.8" />
          <line x1="98" y1="32" x2="152" y2="32" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
          <circle cx="164" cy="32" r="10" className="fill-blue-600/10 stroke-blue-600 dark:stroke-blue-400" strokeWidth="1.6" />
          <line x1="174" y1="32" x2="204" y2="32" className="stroke-slate-400 dark:stroke-slate-500" strokeWidth="1.6" />
          <line x1="36" y1="52" x2="152" y2="52" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="164" cy="52" r="6" className="stroke-emerald-500" strokeWidth="1.5" />
          <line x1="170" y1="52" x2="204" y2="52" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.4" strokeDasharray="3 3" />
        </svg>
      )}
      {kind === 'line' && (
        <svg viewBox="0 0 240 80" className="h-20 w-full max-w-[220px]" fill="none">
          {[28, 82, 136, 190].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y={idx === 2 ? 22 : 30}
                width="32"
                height={idx === 2 ? 36 : 28}
                rx="3"
                className={
                  idx === 2
                    ? 'fill-amber-500/15 stroke-amber-500'
                    : 'fill-white stroke-slate-600 dark:fill-slate-900 dark:stroke-slate-400'
                }
                strokeWidth="1.5"
              />
              <text
                x={x + 16}
                y={48}
                textAnchor="middle"
                className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300"
              >
                S{idx + 1}
              </text>
              {idx < 3 && (
                <path
                  d={`M${x + 34} 44h18`}
                  className="stroke-blue-600 dark:stroke-blue-400"
                  strokeWidth="1.5"
                />
              )}
            </g>
          ))}
        </svg>
      )}
      {kind === 'oee' && (
        <svg viewBox="0 0 240 80" className="h-20 w-full max-w-[220px]" fill="none">
          {[
            { x: 40, h: 40, label: 'A', cls: 'fill-blue-600' },
            { x: 88, h: 34, label: 'P', cls: 'fill-cyan-500' },
            { x: 136, h: 46, label: 'Q', cls: 'fill-emerald-500' },
            { x: 184, h: 28, label: 'OEE', cls: 'fill-slate-700 dark:fill-slate-300' },
          ].map((bar) => (
            <g key={bar.label}>
              <rect x={bar.x} y={62 - bar.h} width="24" height={bar.h} rx="2" className={bar.cls} opacity="0.85" />
              <text
                x={bar.x + 12}
                y={74}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[8px] dark:fill-slate-400"
              >
                {bar.label}
              </text>
            </g>
          ))}
          <line x1="30" y1="62" x2="218" y2="62" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.4" />
        </svg>
      )}
    </div>
  );
}

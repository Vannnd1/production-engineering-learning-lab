import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ImpScenarioId } from '../../types/improvementSim';
import type { SimulationOutcome } from '../../utils/improvementSimEngine';
import { IndustrialSvgDefs } from './IndustrialSvgDefs';
import { BeforeAfterComparison, VisualFrame } from './index';

interface ImprovementScenarioVisualProps {
  scenarioId: ImpScenarioId;
  params: Record<string, number>;
  outcome: SimulationOutcome | null;
  phase: 'initial' | 'compare';
  tradeOffLesson: string;
}

export function ImprovementScenarioVisual({
  scenarioId,
  params,
  outcome,
  phase,
  tradeOffLesson,
}: ImprovementScenarioVisualProps) {
  if (scenarioId === 'imp-bottleneck') {
    const before = [42, 58, 40, 44, 36];
    const after = [
      params.st1 ?? 44,
      params.st2 ?? 46,
      params.st3 ?? 44,
      params.st4 ?? 44,
      params.st5 ?? 42,
    ];
    const renderLine = (vals: number[], tag: string) => {
      const maxV = Math.max(...vals);
      const minV = Math.min(...vals);
      const bnIdx = vals.indexOf(maxV);
      return (
        <svg viewBox="0 0 340 126" className="h-auto w-full min-w-[260px]" role="img" aria-label={`Conveyor ${tag}`}>
          <IndustrialSvgDefs prefix={`imp-bn-${tag}`} />
          {/* Textured dark green industrial PVC belt + aluminum side rail */}
          <rect x="8" y="68" width="324" height="16" rx="4" fill={`url(#imp-bn-${tag}-belt-tex)`} stroke="#14532d" strokeWidth="1.2" />
          <rect x="8" y="84" width="324" height="6" fill={`url(#imp-bn-${tag}-steel)`} />
          <line x1="20" y1="76" x2="320" y2="76" stroke="#86efac" strokeWidth="1.6" className="anim-flow" />
          {vals.map((v, i) => {
            const x = 16 + i * 64;
            const isOverTakt = v > 54;
            const isBn = i === bnIdx;
            const hasPile = i === bnIdx - 1 && maxV - minV >= 8;
            return (
              <g key={i}>
                <rect x={x} y="24" width="52" height="38" rx="6" className={isOverTakt ? 'fill-red-50 stroke-red-600 dark:fill-red-950/60' : isBn ? 'fill-amber-50 stroke-amber-500 dark:fill-amber-950/50' : 'fill-white stroke-blue-500 dark:fill-slate-800'} strokeWidth={isOverTakt || isBn ? 2.2 : 1.2} />
                <rect x={x} y="24" width="52" height="7" rx="3" fill={isOverTakt ? '#dc2626' : isBn ? '#f59e0b' : '#2563eb'} />
                <text x={x + 26} y="43" textAnchor="middle" className="fill-slate-800 font-mono text-[8px] font-bold dark:fill-slate-100">ST{i + 1}</text>
                <text x={x + 26} y="55" textAnchor="middle" className={`font-mono text-[9px] font-bold ${isOverTakt ? 'fill-red-600 dark:fill-red-400' : isBn ? 'fill-amber-700 dark:fill-amber-300' : 'fill-blue-700 dark:fill-blue-300'}`}>{v}s</text>
                {hasPile && (
                  <g>
                    <rect x={x + 53} y="52" width="7" height="14" rx="1" fill="#fbbf24" stroke="#92400e" strokeWidth="0.8" />
                    <rect x={x + 53} y="36" width="7" height="14" rx="1" fill="#fbbf24" stroke="#92400e" strokeWidth="0.8" />
                    <text x={x + 56} y="16" textAnchor="middle" className="fill-amber-700 font-mono text-[7px] font-bold dark:fill-amber-300">WIP!</text>
                  </g>
                )}
              </g>
            );
          })}
          <text x="170" y="112" textAnchor="middle" className="fill-slate-600 font-mono text-[8px] dark:fill-slate-300">
            Bottleneck: ST{bnIdx + 1} ({maxV} dtk) · Selisih max-min: {maxV - minV} dtk
          </text>
        </svg>
      );
    };

    return (
      <VisualFrame
        title={phase === 'initial' ? 'Visual Kondisi Awal: Conveyor & Tumpukan WIP' : 'Visual Perubahan Conveyor & WIP: Before vs After'}
        visualType="Interactive Conveyor Visual"
        conceptualBadge="Data Simulasi Sintetis"
      >
        {phase === 'initial' ? (
          renderLine(before, 'sebelum')
        ) : (
          <BeforeAfterComparison
            beforeTitle="Sebelum Balancing (Tumpukan WIP di ST1→ST2)"
            afterTitle="Sesudah Simulasi Balancing"
            beforeContent={renderLine(before, 'sebelum')}
            afterContent={renderLine(after, 'sesudah')}
            tradeOffNote={tradeOffLesson}
          />
        )}
      </VisualFrame>
    );
  }

  if (scenarioId === 'imp-downtime') {
    const repairAfter = params.repairHours ?? 8;
    const renderTl = (dtHrs: number, failures: number, label: string) => {
      const planned = 200;
      const runPct = Math.max(10, Math.min(98, ((planned - dtHrs) / planned) * 100));
      return (
        <div className="space-y-2 rounded-lg border border-border-subtle bg-surface p-3 text-xs">
          <div className="flex justify-between font-mono text-[10px] text-muted">
            <span>{label}</span>
            <span>{failures}× gagal · {dtHrs} jam henti</span>
          </div>
          <div className="flex h-8 w-full overflow-hidden rounded-md border border-border-subtle">
            <div className="flex items-center justify-center bg-emerald-600 font-mono text-[9.5px] font-bold text-white" style={{ width: `${runPct}%` }}>
              Run {runPct.toFixed(1)}%
            </div>
            <div className="flex flex-1 items-center justify-center bg-red-600 font-mono text-[9px] font-bold text-white">
              DT
            </div>
          </div>
        </div>
      );
    };

    return (
      <VisualFrame
        title={phase === 'initial' ? 'Timeline Mesin Awal (Downtime Dominan)' : 'Timeline Mesin: Before vs After Improvement'}
        visualType="Machine Timeline Visual"
        conceptualBadge="Data Simulasi Sintetis"
      >
        {phase === 'initial' ? (
          renderTl(16, 8, 'Baseline (200 jam planned)')
        ) : (
          <BeforeAfterComparison
            beforeTitle="Sebelum (16 jam downtime / 8× gagal)"
            afterTitle={`Sesudah (${repairAfter} jam / ${params.failures ?? 4}× gagal)`}
            beforeContent={renderTl(16, 8, 'Baseline')}
            afterContent={renderTl(repairAfter, params.failures ?? 4, 'Simulasi')}
            tradeOffNote={tradeOffLesson}
          />
        )}
      </VisualFrame>
    );
  }

  if (scenarioId === 'imp-defect') {
    const vol = Math.max(1, params.volume ?? 500);
    const ngAfter = Math.min(vol, Math.max(0, params.defectCount ?? 15));
    const paretoData = [
      { cat: 'Gasket Miring', count: 24, pct: 57.1 },
      { cat: 'Gores Pintu', count: 12, pct: 85.7 },
      { cat: 'Noda Busa PU', count: 6, pct: 100 },
    ];
    const renderOkNg = (ng: number) => {
      const ok = Math.max(0, vol - ng);
      const okSlots = Math.round((ok / vol) * 10);
      return (
        <div className="space-y-2 rounded-lg border border-border-subtle bg-surface p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className={`flex h-7 flex-1 min-w-[24px] items-center justify-center rounded font-mono text-[8.5px] font-bold text-white ${
                  i < okSlots ? 'bg-emerald-600' : 'bg-red-600'
                }`}
              >
                {i < okSlots ? 'OK' : 'NG'}
              </span>
            ))}
          </div>
          <p className="font-mono text-[10px] text-muted">
            OK: {ok} unit · NG: {ng} unit · Defect Rate: {((ng / vol) * 100).toFixed(2)}%
          </p>
        </div>
      );
    };

    return (
      <VisualFrame
        title={phase === 'initial' ? 'Proporsi Produk OK/NG & Pareto Penyebab Defect' : 'Perbandingan OK vs NG: Before vs After'}
        visualType="OK/NG Visual · Pareto Chart"
        conceptualBadge="Data Simulasi Sintetis"
      >
        <div className="space-y-3">
          {phase === 'initial' ? (
            renderOkNg(42)
          ) : (
            <BeforeAfterComparison
              beforeTitle="Sebelum (42 NG dari 500)"
              afterTitle={`Sesudah (${ngAfter} NG dari ${vol})`}
              beforeContent={renderOkNg(42)}
              afterContent={renderOkNg(ngAfter)}
              tradeOffNote={tradeOffLesson}
            />
          )}

          <div className="h-44 w-full rounded-lg border border-border-subtle bg-surface p-2.5">
            <p className="mb-1 font-mono text-[9.5px] font-semibold uppercase text-muted">
              Pareto Defect Awal (42 Unit NG Sintetis)
            </p>
            <ResponsiveContainer width="100%" height="85%">
              <ComposedChart data={paretoData} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="cat" interval={0} tick={{ fontSize: 9 }} />
                <YAxis yAxisId="l" tick={{ fontSize: 9.5 }} />
                <YAxis yAxisId="r" orientation="right" domain={[0, 100]} unit="%" tick={{ fontSize: 9.5 }} />
                <Tooltip />
                <Bar yAxisId="l" dataKey="count" name="Jumlah" fill="#2563EB" radius={[3, 3, 0, 0]} isAnimationActive={false} />
                <Line yAxisId="r" dataKey="pct" name="Kumulatif %" stroke="#F59E0B" strokeWidth={2} isAnimationActive={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (scenarioId === 'imp-wip') {
    const wipAfter = params.wip ?? 32;
    const renderWipFlow = (wipCount: number, isStarved: boolean) => {
      const blocks = Math.max(1, Math.min(12, Math.round(wipCount / 6)));
      return (
        <div className="space-y-2 rounded-lg border border-border-subtle bg-surface p-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded bg-blue-600 px-2 py-1 font-mono text-[9px] font-bold text-white">Hulu</span>
            <div className="flex flex-1 flex-wrap items-center justify-center gap-1">
              {Array.from({ length: blocks }).map((_, i) => (
                <span key={i} className={`h-5 w-4 rounded-xs ${isStarved ? 'bg-red-500' : wipCount > 50 ? 'bg-amber-400' : 'bg-emerald-500'}`} />
              ))}
            </div>
            <span className="rounded bg-slate-700 px-2 py-1 font-mono text-[9px] font-bold text-white">Hilir</span>
          </div>
          <p className="text-center font-mono text-[10px] text-muted">
            WIP: {wipCount} unit {isStarved ? '· ⚠ Risiko Starvation!' : wipCount > 50 ? '· Antrean Panjang' : '· Aliran Lancar'}
          </p>
        </div>
      );
    };

    return (
      <VisualFrame
        title={phase === 'initial' ? 'Visual Antrean WIP Awal' : 'Visual Perpindahan Barang & WIP: Before vs After'}
        visualType="WIP Flow Visual"
        conceptualBadge="Data Simulasi Sintetis"
      >
        {phase === 'initial' ? (
          renderWipFlow(72, false)
        ) : (
          <BeforeAfterComparison
            beforeTitle="Sebelum (WIP = 72 unit · Lead Time 4,0 jam)"
            afterTitle={`Sesudah (WIP = ${wipAfter} unit)`}
            beforeContent={renderWipFlow(72, false)}
            afterContent={renderWipFlow(wipAfter, wipAfter < 16)}
            tradeOffNote={tradeOffLesson}
          />
        )}
      </VisualFrame>
    );
  }

  // Scenario 5 — Production Achievement Improvement mini dashboard
  const renderMiniDash = (kpis: SimulationOutcome['before'] | null, title: string, fallback: { ach: string; good: string; dr: string; oee: string }) => {
    const pick = (k: string, fb: string) => {
      const f = kpis?.find((i) => i.key === k);
      return f && f.value !== null ? `${f.value.toFixed(1)}${f.unit === '%' ? '%' : ` ${f.unit}`}` : fb;
    };
    return (
      <div className="rounded-lg border border-slate-700 bg-[#0F172A] p-3 text-slate-100">
        <p className="font-mono text-[9.5px] uppercase text-slate-400">{title}</p>
        <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
          <div className="rounded bg-slate-900 p-2"><p className="text-[8.5px] text-slate-400">ACHIEVEMENT</p><p className="font-bold text-amber-300">{pick('ach', fallback.ach)}</p></div>
          <div className="rounded bg-slate-900 p-2"><p className="text-[8.5px] text-slate-400">GOOD OUTPUT</p><p className="font-bold text-emerald-300">{pick('good', fallback.good)}</p></div>
          <div className="rounded bg-slate-900 p-2"><p className="text-[8.5px] text-slate-400">DEFECT RATE</p><p className="font-bold text-red-300">{pick('dr', fallback.dr)}</p></div>
          <div className="rounded bg-slate-900 p-2"><p className="text-[8.5px] text-slate-400">OEE</p><p className="font-bold text-cyan-300">{pick('oee', fallback.oee)}</p></div>
        </div>
      </div>
    );
  };

  return (
    <VisualFrame
      title={phase === 'initial' ? 'Mini-Dashboard Produksi Awal (Gap vs Target)' : 'Perbandingan Dashboard: Before vs After'}
      visualType="Mini KPI Dashboard"
      conceptualBadge="Data Simulasi Sintetis"
    >
      {phase === 'initial' ? (
        renderMiniDash(outcome?.valid ? outcome.before : null, 'Baseline Shift (Target 500)', { ach: '84.0%', good: '402 unit', dr: '4.3%', oee: '66.6%' })
      ) : (
        <BeforeAfterComparison
          beforeTitle="Dashboard Sebelum Improvement"
          afterTitle="Dashboard Sesudah Improvement"
          beforeContent={renderMiniDash(outcome?.valid ? outcome.before : null, 'BEFORE', { ach: '84.0%', good: '402 unit', dr: '4.3%', oee: '66.6%' })}
          afterContent={renderMiniDash(outcome?.valid ? outcome.after : null, 'AFTER', { ach: '—', good: '—', dr: '—', oee: '—' })}
          tradeOffNote={tradeOffLesson}
        />
      )}
    </VisualFrame>
  );
}

import { useState } from 'react';
import { Calculator } from 'lucide-react';
import type { InlineCalculatorKind } from '../../../types/learning';
import { calculateProductionMetrics } from '../../../utils/calculations';

interface InlineCalculationWidgetProps {
  kind: InlineCalculatorKind;
}

function NumberField({
  label,
  value,
  onChange,
  unit,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  unit?: string;
}) {
  return (
    <label className="block text-xs font-medium text-muted">
      <span>{label}</span>
      <div className="mt-1 flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 focus-within:border-brand">
        <input
          type="number"
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full min-w-[3.5rem] bg-transparent font-mono text-sm font-semibold text-heading outline-none tabular-nums"
        />
        {unit && <span className="shrink-0 text-[11px] text-muted">{unit}</span>}
      </div>
    </label>
  );
}

function ResultChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border-subtle bg-surface p-3">
      <p className="text-[11px] font-medium text-muted">{label}</p>
      <p className="mt-0.5 font-mono text-base font-bold text-heading tabular-nums">
        {value}
      </p>
    </div>
  );
}

export function InlineCalculationWidget({ kind }: InlineCalculationWidgetProps) {
  // OEE defaults match canonical pocketGuide example: 450 planned, 65 DT, 50s ideal CT, 420 actual, 18 defect
  const [planned, setPlanned] = useState(450);
  const [downtime, setDowntime] = useState(65);
  const [idealCt, setIdealCt] = useState(50);
  const [actual, setActual] = useState(420);
  const [defect, setDefect] = useState(18);
  const [target, setTarget] = useState(500);
  const [operators, setOperators] = useState(14);
  const [demand, setDemand] = useState(300);
  const [wip, setWip] = useState(60);
  const [throughput, setThroughput] = useState(20);
  const [operatingHours, setOperatingHours] = useState(192);
  const [repairHours, setRepairHours] = useState(8);
  const [failures, setFailures] = useState(4);
  const [pmDone, setPmDone] = useState(17);
  const [pmScheduled, setPmScheduled] = useState(20);

  return (
    <div className="rounded-xl border border-brand/30 bg-brand-soft/30 p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-heading">
        <Calculator className="h-4 w-4 text-brand" />
        <span>Kalkulator Interaktif (Coba Ubah Angka)</span>
      </div>

      {kind === 'oee' && (() => {
        const res = calculateProductionMetrics({
          target,
          actual,
          defect,
          downtimeMin: downtime,
          plannedProductionTimeMin: planned,
          idealCycleTimeSec: idealCt,
        });
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <NumberField label="Planned Time" value={planned} onChange={setPlanned} unit="mnt" />
              <NumberField label="Downtime" value={downtime} onChange={setDowntime} unit="mnt" />
              <NumberField label="Ideal CT" value={idealCt} onChange={setIdealCt} unit="dtk" />
              <NumberField label="Actual" value={actual} onChange={setActual} unit="unit" />
              <NumberField label="Defect" value={defect} onChange={setDefect} unit="unit" />
            </div>
            {res.errors.length > 0 ? (
              <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
                {res.errors[0]}
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <ResultChip label="Availability (A)" value={res.availability !== null ? `${res.availability.toFixed(1)}%` : '—'} />
                <ResultChip label="Performance (P)" value={res.performance !== null ? `${res.performance.toFixed(1)}%` : '—'} />
                <ResultChip label="Quality (Q)" value={res.quality !== null ? `${res.quality.toFixed(1)}%` : '—'} />
                <ResultChip label="OEE (A×P×Q)" value={res.oee !== null ? `${res.oee.toFixed(1)}%` : '—'} />
              </div>
            )}
          </div>
        );
      })()}

      {kind === 'productivity' && (() => {
        const prod = operators > 0 ? actual / operators : 0;
        const eff = target > 0 ? (actual / target) * 100 : 0;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <NumberField label="Actual Output" value={actual} onChange={setActual} unit="unit" />
              <NumberField label="Standard Target" value={target} onChange={setTarget} unit="unit" />
              <NumberField label="Jumlah Operator" value={operators} onChange={setOperators} unit="org" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <ResultChip label="Productivity" value={`${prod.toFixed(1)} unit/org`} />
              <ResultChip label="Efficiency" value={`${eff.toFixed(1)}%`} />
            </div>
          </div>
        );
      })()}

      {kind === 'ct-tt-lt' && (() => {
        const ctMin = actual > 0 ? (planned - downtime) / actual : 0;
        const ttMin = demand > 0 ? planned / demand : 0;
        const ltHours = throughput > 0 ? wip / throughput : 0;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <NumberField label="Available Time" value={planned} onChange={setPlanned} unit="mnt" />
              <NumberField label="Downtime" value={downtime} onChange={setDowntime} unit="mnt" />
              <NumberField label="Demand" value={demand} onChange={setDemand} unit="unit" />
              <NumberField label="WIP" value={wip} onChange={setWip} unit="unit" />
              <NumberField label="Throughput" value={throughput} onChange={setThroughput} unit="u/jam" />
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <ResultChip label="Cycle Time (Aktual 420)" value={`${(ctMin * 60).toFixed(0)} dtk/unit`} />
              <ResultChip label="Takt Time" value={`${(ttMin * 60).toFixed(0)} dtk/unit`} />
              <ResultChip label="Lead Time (Little’s Law)" value={`${ltHours.toFixed(1)} jam`} />
            </div>
          </div>
        );
      })()}

      {kind === 'mtbf-mttr' && (() => {
        const mtbf = failures > 0 ? operatingHours / failures : 0;
        const mttr = failures > 0 ? repairHours / failures : 0;
        const totalPlanned = operatingHours + repairHours;
        const dtr = totalPlanned > 0 ? (repairHours / totalPlanned) * 100 : 0;
        const pmc = pmScheduled > 0 ? (pmDone / pmScheduled) * 100 : 0;
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <NumberField label="Operating Time" value={operatingHours} onChange={setOperatingHours} unit="jam" />
              <NumberField label="Repair Time" value={repairHours} onChange={setRepairHours} unit="jam" />
              <NumberField label="Jumlah Gagal" value={failures} onChange={setFailures} unit="kali" />
              <NumberField label="PM Tepat Waktu" value={pmDone} onChange={setPmDone} unit="tiket" />
              <NumberField label="PM Terjadwal" value={pmScheduled} onChange={setPmScheduled} unit="tiket" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <ResultChip label="MTBF" value={`${mtbf.toFixed(1)} jam`} />
              <ResultChip label="MTTR" value={`${mttr.toFixed(1)} jam`} />
              <ResultChip label="Downtime Rate" value={`${dtr.toFixed(1)}%`} />
              <ResultChip label="PM Compliance" value={`${pmc.toFixed(1)}%`} />
            </div>
          </div>
        );
      })()}
    </div>
  );
}

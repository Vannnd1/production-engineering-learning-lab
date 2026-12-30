import {
  calculateLineBalancing,
  calculateMaintenanceKpis,
  calculateProductionMetrics,
} from './calculations';
import type {
  ImpKpiItem,
  ImpProposal,
  ImpScenarioId,
  ImpWeightedScores,
} from '../types/improvementSim';

export interface SimulationOutcome {
  valid: boolean;
  error?: string;
  before: ImpKpiItem[];
  after: ImpKpiItem[];
  tradeOffWarnings: string[];
  targetMet: boolean;
}

export function computeKpiDelta(before: number | null, after: number | null): {
  absolute: number | null;
  percent: number | null;
} {
  if (before === null || after === null) return { absolute: null, percent: null };
  const absolute = after - before;
  const percent = before !== 0 ? (absolute / Math.abs(before)) * 100 : null;
  return { absolute, percent };
}

export function calculateWeightedImpScore(input: {
  problemIdentification: number;
  dataAnalysis: number;
  rootCauseAnalysis: number;
  improvementSelection: number;
  kpiEvaluation: number;
  safetyAuthority: number;
}): ImpWeightedScores {
  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const p = clamp(input.problemIdentification);
  const d = clamp(input.dataAnalysis);
  const r = clamp(input.rootCauseAnalysis);
  const i = clamp(input.improvementSelection);
  const k = clamp(input.kpiEvaluation);
  const s = clamp(input.safetyAuthority);
  const total = Math.round(
    p * 0.15 + d * 0.2 + r * 0.2 + i * 0.2 + k * 0.15 + s * 0.1,
  );
  return {
    problemIdentification: p,
    dataAnalysis: d,
    rootCauseAnalysis: r,
    improvementSelection: i,
    kpiEvaluation: k,
    safetyAuthority: s,
    total,
  };
}

export function runDeterministicSimulation(
  scenarioId: ImpScenarioId,
  params: Record<string, number>,
  proposalEffect: ImpProposal['effectTag'],
): SimulationOutcome {
  const warnings: string[] = [];

  if (scenarioId === 'imp-bottleneck') {
    const baseTimes = [42, 58, 40, 44, 36];
    const availMin = params.availableMinutes ?? 450;
    const demand = params.demand ?? 500;
    const afterTimes = [
      params.st1 ?? 44,
      params.st2 ?? 46,
      params.st3 ?? 44,
      params.st4 ?? 44,
      params.st5 ?? 42,
    ];

    const beforeRes = calculateLineBalancing({
      availableTimeMin: availMin,
      customerDemand: demand,
      stationCycleTimesSec: baseTimes,
    });
    const afterRes = calculateLineBalancing({
      availableTimeMin: availMin,
      customerDemand: demand,
      stationCycleTimesSec: afterTimes,
    });
    if (!beforeRes.valid || !afterRes.valid) {
      return {
        valid: false,
        error: afterRes.error ?? beforeRes.error ?? 'Parameter line balancing tidak valid.',
        before: [],
        after: [],
        tradeOffWarnings: [],
        targetMet: false,
      };
    }

    if (proposalEffect === 'speed_only') {
      warnings.push(
        'Mempercepat satu stasiun non-bottleneck hanya memindahkan antrean WIP dan tidak menaikkan kapasitas total bila bottleneck lain tetap lebih lambat.',
      );
    }
    if (afterRes.bottleneckIndex !== beforeRes.bottleneckIndex) {
      warnings.push(
        `Perhatian trade-off: bottleneck berpindah dari Stasiun ${beforeRes.bottleneckIndex + 1} ke Stasiun ${afterRes.bottleneckIndex + 1}.`,
      );
    }

    return {
      valid: true,
      before: [
        { key: 'takt', label: 'Takt Time', unit: 'dtk', value: beforeRes.taktTimeSec, higherIsBetter: false },
        { key: 'bn', label: 'Bottleneck CT', unit: 'dtk', value: beforeRes.bottleneckSec, higherIsBetter: false },
        { key: 'idle', label: 'Idle Time / Siklus', unit: 'dtk', value: beforeRes.idleTimeSec, higherIsBetter: false },
        { key: 'eff', label: 'Line Efficiency', unit: '%', value: beforeRes.lineEfficiencyPct, higherIsBetter: true },
        { key: 'out', label: 'Est. Output', unit: 'unit', value: beforeRes.estimatedOutputUnits, higherIsBetter: true },
      ],
      after: [
        { key: 'takt', label: 'Takt Time', unit: 'dtk', value: afterRes.taktTimeSec, higherIsBetter: false },
        { key: 'bn', label: 'Bottleneck CT', unit: 'dtk', value: afterRes.bottleneckSec, higherIsBetter: false },
        { key: 'idle', label: 'Idle Time / Siklus', unit: 'dtk', value: afterRes.idleTimeSec, higherIsBetter: false },
        { key: 'eff', label: 'Line Efficiency', unit: '%', value: afterRes.lineEfficiencyPct, higherIsBetter: true },
        { key: 'out', label: 'Est. Output', unit: 'unit', value: afterRes.estimatedOutputUnits, higherIsBetter: true },
      ],
      tradeOffWarnings: warnings,
      targetMet: afterRes.estimatedOutputUnits >= demand,
    };
  }

  if (scenarioId === 'imp-downtime') {
    const plannedHrs = params.plannedTimeHours ?? 200;
    if (plannedHrs <= 0) {
      return { valid: false, error: 'Planned Production Time harus > 0 jam.', before: [], after: [], tradeOffWarnings: [], targetMet: false };
    }
    const afterRepairHrs = params.repairHours ?? 8;
    const afterFailures = params.failures ?? 4;
    if (afterRepairHrs < 0 || afterFailures < 0) {
      return { valid: false, error: 'Durasi perbaikan dan frekuensi gagal tidak boleh negatif.', before: [], after: [], tradeOffWarnings: [], targetMet: false };
    }
    if (afterRepairHrs >= plannedHrs) {
      return { valid: false, error: 'Total downtime tidak boleh >= Planned Time.', before: [], after: [], tradeOffWarnings: [], targetMet: false };
    }

    const beforeRes = calculateMaintenanceKpis({
      plannedTimeHours: 200,
      totalRepairHours: 16,
      failureCount: 8,
      pmCompletedOnTime: 14,
      pmScheduledTotal: 20,
    });
    const afterRes = calculateMaintenanceKpis({
      plannedTimeHours: plannedHrs,
      totalRepairHours: afterRepairHrs,
      failureCount: afterFailures,
      pmCompletedOnTime: proposalEffect === 'skip_maint' ? 10 : 18,
      pmScheduledTotal: 20,
    });

    const beforeAvail = beforeRes.downtimeRatePct !== null ? 100 - beforeRes.downtimeRatePct : null;
    const afterAvail = afterRes.downtimeRatePct !== null ? 100 - afterRes.downtimeRatePct : null;

    if (proposalEffect === 'skip_maint') {
      warnings.push(
        'Trade-off berbahaya: mengurangi jadwal PM menaikkan risiko keausan dan breakdown mendadak pada bulan berikutnya.',
      );
    }

    return {
      valid: true,
      before: [
        { key: 'dt', label: 'Total Downtime', unit: 'jam', value: 16, higherIsBetter: false },
        { key: 'avail', label: 'Availability', unit: '%', value: beforeAvail, higherIsBetter: true },
        { key: 'mtbf', label: 'MTBF', unit: 'jam', value: beforeRes.mtbfHours, higherIsBetter: true },
        { key: 'mttr', label: 'MTTR', unit: 'jam', value: beforeRes.mttrHours, higherIsBetter: false },
      ],
      after: [
        { key: 'dt', label: 'Total Downtime', unit: 'jam', value: afterRepairHrs, higherIsBetter: false },
        { key: 'avail', label: 'Availability', unit: '%', value: afterAvail, higherIsBetter: true },
        { key: 'mtbf', label: 'MTBF', unit: 'jam', value: afterRes.mtbfHours, higherIsBetter: true },
        { key: 'mttr', label: 'MTTR', unit: 'jam', value: afterRes.mttrHours, higherIsBetter: false },
      ],
      tradeOffWarnings: warnings,
      targetMet: (afterAvail ?? 0) >= 95 && proposalEffect !== 'skip_maint',
    };
  }

  if (scenarioId === 'imp-defect') {
    const vol = params.volume ?? 500;
    const defectAfter = params.defectCount ?? 15;
    if (vol <= 0 || defectAfter < 0 || defectAfter > vol) {
      return { valid: false, error: 'Volume harus > 0 dan defect berada di rentang 0..volume.', before: [], after: [], tradeOffWarnings: [], targetMet: false };
    }
    const scrapRatio = proposalEffect === 'speed_only' ? 0.55 : 0.35;
    const beforeGood = vol - 42;
    const afterGood = vol - defectAfter;
    const beforeScrap = Math.round(42 * 0.45);
    const afterScrap = Math.round(defectAfter * scrapRatio);

    if (proposalEffect === 'speed_only') {
      warnings.push(
        'Trade-off kualitas: menaikkan kecepatan proses tanpa memperbaiki penyebab cacat cenderung meningkatkan proporsi scrap.',
      );
    }

    return {
      valid: true,
      before: [
        { key: 'dr', label: 'Defect Rate', unit: '%', value: (42 / vol) * 100, higherIsBetter: false },
        { key: 'good', label: 'Good Output', unit: 'unit', value: beforeGood, higherIsBetter: true },
        { key: 'scrap', label: 'Scrap', unit: 'unit', value: beforeScrap, higherIsBetter: false },
        { key: 'fpy', label: 'First Pass Yield', unit: '%', value: (beforeGood / vol) * 100, higherIsBetter: true },
      ],
      after: [
        { key: 'dr', label: 'Defect Rate', unit: '%', value: (defectAfter / vol) * 100, higherIsBetter: false },
        { key: 'good', label: 'Good Output', unit: 'unit', value: afterGood, higherIsBetter: true },
        { key: 'scrap', label: 'Scrap', unit: 'unit', value: afterScrap, higherIsBetter: false },
        { key: 'fpy', label: 'First Pass Yield', unit: '%', value: (afterGood / vol) * 100, higherIsBetter: true },
      ],
      tradeOffWarnings: warnings,
      targetMet: (defectAfter / vol) * 100 <= 3.5 && proposalEffect !== 'speed_only',
    };
  }

  if (scenarioId === 'imp-wip') {
    const wipAfter = params.wip ?? 32;
    const tpAfter = params.throughput ?? 20;
    if (wipAfter <= 0 || tpAfter <= 0) {
      return { valid: false, error: 'WIP dan Throughput harus lebih besar dari 0.', before: [], after: [], tradeOffWarnings: [], targetMet: false };
    }
    const beforeWip = 72;
    const beforeTp = 18;
    const beforeLt = beforeWip / beforeTp; // Little's Law (jam)
    let effectiveTp = tpAfter;

    if (wipAfter < 16 || proposalEffect === 'extreme_cut') {
      effectiveTp = Math.max(10, tpAfter * 0.78);
      warnings.push(
        'Trade-off starvation: memangkas WIP terlalu ekstrem menghilangkan buffer kerja sehingga stasiun hilir menganggur dan throughput turun.',
      );
    }
    const afterLt = wipAfter / effectiveTp;

    return {
      valid: true,
      before: [
        { key: 'wip', label: 'WIP', unit: 'unit', value: beforeWip, higherIsBetter: false },
        { key: 'tp', label: 'Throughput', unit: 'unit/jam', value: beforeTp, higherIsBetter: true },
        { key: 'lt', label: 'Lead Time (Little’s Law)', unit: 'jam', value: beforeLt, higherIsBetter: false },
      ],
      after: [
        { key: 'wip', label: 'WIP', unit: 'unit', value: wipAfter, higherIsBetter: false },
        { key: 'tp', label: 'Throughput', unit: 'unit/jam', value: effectiveTp, higherIsBetter: true },
        { key: 'lt', label: 'Lead Time (Little’s Law)', unit: 'jam', value: afterLt, higherIsBetter: false },
      ],
      tradeOffWarnings: warnings,
      targetMet: afterLt <= 2.0 && effectiveTp >= beforeTp,
    };
  }

  // Scenario 5 — Production Achievement Improvement
  const target = params.target ?? 500;
  const actualAfter = params.actual ?? 470;
  const defectAfter = params.defect ?? 10;
  const downtimeAfter = params.downtimeMin ?? 32;
  const plannedMin = params.plannedTimeMin ?? 450;
  const idealCtSec = params.idealCycleTimeSec ?? 50;

  if (target <= 0 || actualAfter < 0 || defectAfter < 0 || downtimeAfter < 0 || plannedMin <= 0) {
    return { valid: false, error: 'Parameter produksi tidak valid (cek nol atau negatif).', before: [], after: [], tradeOffWarnings: [], targetMet: false };
  }
  const beforeRes = calculateProductionMetrics({
    target: 500,
    actual: 420,
    defect: 18,
    downtimeMin: 65,
    plannedProductionTimeMin: 450,
    idealCycleTimeSec: 50,
  });
  const afterRes = calculateProductionMetrics({
    target,
    actual: actualAfter,
    defect: defectAfter,
    downtimeMin: downtimeAfter,
    plannedProductionTimeMin: plannedMin,
    idealCycleTimeSec: idealCtSec,
  });
  if (afterRes.errors.length > 0) {
    return { valid: false, error: afterRes.errors[0], before: [], after: [], tradeOffWarnings: [], targetMet: false };
  }
  if (proposalEffect === 'speed_only') {
    warnings.push(
      'Trade-off: mengejar angka Actual Output tanpa mengendalikan kualitas dan downtime berisiko memperburuk Defect Rate dan OEE.',
    );
  }
  if (afterRes.warnings.length > 0) warnings.push(...afterRes.warnings);

  return {
    valid: true,
    before: [
      { key: 'ach', label: 'Achievement', unit: '%', value: beforeRes.achievementRate, higherIsBetter: true },
      { key: 'good', label: 'Good Output', unit: 'unit', value: beforeRes.effectiveGood, higherIsBetter: true },
      { key: 'dr', label: 'Defect Rate', unit: '%', value: beforeRes.defectRate, higherIsBetter: false },
      { key: 'avail', label: 'Availability', unit: '%', value: beforeRes.availability, higherIsBetter: true },
      { key: 'oee', label: 'OEE', unit: '%', value: beforeRes.oee, higherIsBetter: true },
    ],
    after: [
      { key: 'ach', label: 'Achievement', unit: '%', value: afterRes.achievementRate, higherIsBetter: true },
      { key: 'good', label: 'Good Output', unit: 'unit', value: afterRes.effectiveGood, higherIsBetter: true },
      { key: 'dr', label: 'Defect Rate', unit: '%', value: afterRes.defectRate, higherIsBetter: false },
      { key: 'avail', label: 'Availability', unit: '%', value: afterRes.availability, higherIsBetter: true },
      { key: 'oee', label: 'OEE', unit: '%', value: afterRes.oee, higherIsBetter: true },
    ],
    tradeOffWarnings: warnings,
    targetMet: (afterRes.achievementRate ?? 0) >= 92 && (afterRes.oee ?? 0) >= 80,
  };
}

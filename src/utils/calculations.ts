export interface ProductionMetricInput {
  target: number;
  actual: number;
  defect: number;
  downtimeMin: number;
  goodOutput?: number | null;
  plannedProductionTimeMin?: number | null;
  idealCycleTimeSec?: number | null;
}

export interface ProductionMetricResult {
  errors: string[];
  warnings: string[];
  effectiveGood: number;
  achievementRate: number | null;
  variance: number;
  defectRate: number | null;
  operatingTimeMin: number | null;
  availability: number | null;
  performance: number | null;
  quality: number | null;
  oee: number | null;
  canCalculateOee: boolean;
}

export function calculateProductionMetrics(
  input: ProductionMetricInput,
): ProductionMetricResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (
    input.target < 0 ||
    input.actual < 0 ||
    input.defect < 0 ||
    input.downtimeMin < 0
  ) {
    errors.push('Nilai target, actual, defect, dan downtime tidak boleh negatif.');
  }

  const derivedGood = Math.max(0, input.actual - input.defect);
  const effectiveGood =
    input.goodOutput !== undefined && input.goodOutput !== null
      ? input.goodOutput
      : derivedGood;

  if (effectiveGood < 0) {
    errors.push('Good Output tidak boleh negatif.');
  }

  if (
    input.goodOutput !== undefined &&
    input.goodOutput !== null &&
    input.goodOutput + input.defect !== input.actual
  ) {
    warnings.push(
      `Good Output (${input.goodOutput}) + Defect (${input.defect}) = ${input.goodOutput + input.defect}, tidak sama dengan Actual Production (${input.actual}).`,
    );
  }

  const achievementRate =
    input.target > 0 && errors.length === 0
      ? (input.actual / input.target) * 100
      : null;
  const variance = input.actual - input.target;
  const defectRate =
    input.actual > 0 && errors.length === 0
      ? (input.defect / input.actual) * 100
      : null;

  const planned = input.plannedProductionTimeMin ?? null;
  const idealCt = input.idealCycleTimeSec ?? null;
  const operatingTimeMin = planned !== null ? planned - input.downtimeMin : null;

  if (planned !== null && operatingTimeMin !== null && operatingTimeMin <= 0) {
    errors.push(
      'Operating Time bernilai nol atau negatif (Downtime >= Planned Production Time).',
    );
  }

  const canCalculateOee =
    errors.length === 0 &&
    planned !== null &&
    planned > 0 &&
    operatingTimeMin !== null &&
    operatingTimeMin > 0 &&
    idealCt !== null &&
    idealCt > 0 &&
    input.actual > 0;

  let availability: number | null = null;
  let performance: number | null = null;
  let quality: number | null = null;
  let oee: number | null = null;

  if (canCalculateOee && planned && operatingTimeMin && idealCt) {
    availability = (operatingTimeMin / planned) * 100;
    performance = ((idealCt * input.actual) / (operatingTimeMin * 60)) * 100;
    quality = (effectiveGood / input.actual) * 100;
    oee = (availability / 100) * (performance / 100) * (quality / 100) * 100;

    if (performance > 100) {
      warnings.push(
        `Performance tercatat ${performance.toFixed(1)}% (> 100%). Periksa Ideal Cycle Time atau total unit.`,
      );
    }
  }

  return {
    errors,
    warnings,
    effectiveGood,
    achievementRate,
    variance,
    defectRate,
    operatingTimeMin,
    availability,
    performance,
    quality,
    oee,
    canCalculateOee,
  };
}

export interface LineBalancingInput {
  availableTimeMin: number;
  customerDemand: number;
  stationCycleTimesSec: number[];
}

export interface LineBalancingResult {
  valid: boolean;
  error?: string;
  taktTimeSec: number;
  bottleneckSec: number;
  bottleneckIndex: number;
  totalWorkContentSec: number;
  idleTimeSec: number;
  lineEfficiencyPct: number;
  estimatedOutputUnits: number;
}

export function calculateLineBalancing(
  input: LineBalancingInput,
): LineBalancingResult {
  if (
    input.availableTimeMin <= 0 ||
    input.customerDemand <= 0 ||
    input.stationCycleTimesSec.length === 0
  ) {
    return {
      valid: false,
      error: 'Available time, demand, dan jumlah stasiun harus lebih dari nol.',
      taktTimeSec: 0,
      bottleneckSec: 0,
      bottleneckIndex: -1,
      totalWorkContentSec: 0,
      idleTimeSec: 0,
      lineEfficiencyPct: 0,
      estimatedOutputUnits: 0,
    };
  }

  if (input.stationCycleTimesSec.some((ct) => ct <= 0 || !Number.isFinite(ct))) {
    return {
      valid: false,
      error: 'Seluruh Cycle Time stasiun harus lebih dari nol.',
      taktTimeSec: 0,
      bottleneckSec: 0,
      bottleneckIndex: -1,
      totalWorkContentSec: 0,
      idleTimeSec: 0,
      lineEfficiencyPct: 0,
      estimatedOutputUnits: 0,
    };
  }

  const availableSec = input.availableTimeMin * 60;
  const taktTimeSec = availableSec / input.customerDemand;
  const totalWorkContentSec = input.stationCycleTimesSec.reduce((a, b) => a + b, 0);

  let bottleneckSec = -1;
  let bottleneckIndex = 0;
  input.stationCycleTimesSec.forEach((ct, idx) => {
    if (ct > bottleneckSec) {
      bottleneckSec = ct;
      bottleneckIndex = idx;
    }
  });

  const maxLineCapacitySec = bottleneckSec * input.stationCycleTimesSec.length;
  const idleTimeSec = Math.max(0, maxLineCapacitySec - totalWorkContentSec);
  const lineEfficiencyPct = (totalWorkContentSec / maxLineCapacitySec) * 100;
  const estimatedOutputUnits = Math.floor(availableSec / bottleneckSec);

  return {
    valid: true,
    taktTimeSec,
    bottleneckSec,
    bottleneckIndex,
    totalWorkContentSec,
    idleTimeSec,
    lineEfficiencyPct,
    estimatedOutputUnits,
  };
}

export interface ParsedCsvRow {
  shift: string;
  target: number;
  actual: number;
  goodOutput: number;
  defect: number;
  downtimeMin: number;
  plannedTimeMin: number;
  idealCycleTimeSec: number;
}

export const CSV_REQUIRED_HEADERS = [
  'shift',
  'target',
  'actual',
  'good_output',
  'defect',
  'downtime_min',
  'planned_time_min',
  'ideal_cycle_time_sec',
] as const;

export function validateProductionCsv(rawText: string): {
  rows: ParsedCsvRow[];
  errors: string[];
} {
  const text = rawText.trim();
  if (!text) {
    return { rows: [], errors: ['File CSV kosong.'] };
  }

  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    return {
      rows: [],
      errors: ['File CSV harus memiliki baris header dan minimal 1 baris data.'],
    };
  }

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const missingHeaders = CSV_REQUIRED_HEADERS.filter((h) => !headers.includes(h));
  if (missingHeaders.length > 0) {
    return {
      rows: [],
      errors: [`Header wajib tidak ditemukan: ${missingHeaders.join(', ')}.`],
    };
  }

  const idx = (name: string) => headers.indexOf(name);
  const errors: string[] = [];
  const rows: ParsedCsvRow[] = [];

  lines.slice(1).forEach((line, i) => {
    const rowNum = i + 2;
    const cols = line.split(',').map((c) => c.trim());
    if (cols.length < CSV_REQUIRED_HEADERS.length) {
      errors.push(
        `Baris ${rowNum}: jumlah kolom kurang dari ${CSV_REQUIRED_HEADERS.length}.`,
      );
      return;
    }

    const shift = cols[idx('shift')];
    if (!shift) {
      errors.push(`Baris ${rowNum}: kolom shift kosong.`);
      return;
    }

    const fieldMap: [keyof Omit<ParsedCsvRow, 'shift'>, string][] = [
      ['target', 'target'],
      ['actual', 'actual'],
      ['goodOutput', 'good_output'],
      ['defect', 'defect'],
      ['downtimeMin', 'downtime_min'],
      ['plannedTimeMin', 'planned_time_min'],
      ['idealCycleTimeSec', 'ideal_cycle_time_sec'],
    ];

    const numericValues: Partial<Record<keyof Omit<ParsedCsvRow, 'shift'>, number>> = {};
    for (const [prop, colName] of fieldMap) {
      const raw = cols[idx(colName)];
      if (raw === '') {
        errors.push(`Baris ${rowNum}: kolom ${colName} kosong.`);
        return;
      }
      const n = Number(raw);
      if (!Number.isFinite(n)) {
        errors.push(`Baris ${rowNum}: kolom ${colName} bukan angka valid.`);
        return;
      }
      if (n < 0) {
        errors.push(`Baris ${rowNum}: kolom ${colName} tidak boleh negatif (${n}).`);
        return;
      }
      numericValues[prop] = n;
    }

    const parsed: ParsedCsvRow = {
      shift,
      target: numericValues.target!,
      actual: numericValues.actual!,
      goodOutput: numericValues.goodOutput!,
      defect: numericValues.defect!,
      downtimeMin: numericValues.downtimeMin!,
      plannedTimeMin: numericValues.plannedTimeMin!,
      idealCycleTimeSec: numericValues.idealCycleTimeSec!,
    };

    if (parsed.goodOutput + parsed.defect !== parsed.actual) {
      errors.push(
        `Baris ${rowNum}: inkonsisten — good_output (${parsed.goodOutput}) + defect (${parsed.defect}) != actual (${parsed.actual}).`,
      );
    }

    rows.push(parsed);
  });

  return { rows, errors };
}

export interface QuizAttemptSummary {
  wrongQuestionIds?: string[];
}

export function deduplicateWrongQuestionIds(
  attempts: QuizAttemptSummary[],
  validQuestionIds: Set<string>,
): { uniqueWrongIds: string[]; countsById: Record<string, number> } {
  const countsById: Record<string, number> = {};
  for (const attempt of attempts) {
    if (!Array.isArray(attempt.wrongQuestionIds)) continue;
    for (const qid of attempt.wrongQuestionIds) {
      if (typeof qid !== 'string' || !validQuestionIds.has(qid)) continue;
      countsById[qid] = (countsById[qid] ?? 0) + 1;
    }
  }
  return {
    uniqueWrongIds: Object.keys(countsById),
    countsById,
  };
}

// --- Additional Production & Maintenance Pure Helpers (v1.0) ---

export function calculateProductivity(
  output: number | null,
  input: number | null,
): number | null {
  if (output === null || input === null || output < 0 || input <= 0) return null;
  if (!Number.isFinite(output) || !Number.isFinite(input)) return null;
  return output / input;
}

export function calculateEfficiency(
  actualOutput: number | null,
  standardTarget: number | null,
): number | null {
  if (
    actualOutput === null ||
    standardTarget === null ||
    actualOutput < 0 ||
    standardTarget <= 0
  ) {
    return null;
  }
  if (!Number.isFinite(actualOutput) || !Number.isFinite(standardTarget)) return null;
  return (actualOutput / standardTarget) * 100;
}

export function calculateCapacityUtilization(
  actualOutput: number | null,
  theoreticalCapacity: number | null,
): number | null {
  return calculateEfficiency(actualOutput, theoreticalCapacity);
}

export interface MaintenanceKpiInput {
  plannedTimeHours: number | null;
  totalRepairHours: number | null;
  failureCount: number | null;
  pmCompletedOnTime: number | null;
  pmScheduledTotal: number | null;
}

export interface MaintenanceKpiResult {
  operatingTimeHours: number | null;
  mtbfHours: number | null;
  mttrHours: number | null;
  downtimeRatePct: number | null;
  pmCompliancePct: number | null;
}

export function calculateMaintenanceKpis(
  input: MaintenanceKpiInput,
): MaintenanceKpiResult {
  const {
    plannedTimeHours,
    totalRepairHours,
    failureCount,
    pmCompletedOnTime,
    pmScheduledTotal,
  } = input;

  const validTimes =
    plannedTimeHours !== null &&
    totalRepairHours !== null &&
    plannedTimeHours > 0 &&
    totalRepairHours >= 0 &&
    plannedTimeHours >= totalRepairHours;

  const operatingTimeHours = validTimes ? plannedTimeHours! - totalRepairHours! : null;

  const validFailures = failureCount !== null && failureCount > 0;
  const mtbfHours =
    operatingTimeHours !== null && validFailures
      ? operatingTimeHours / failureCount!
      : null;
  const mttrHours =
    totalRepairHours !== null && totalRepairHours >= 0 && validFailures
      ? totalRepairHours / failureCount!
      : null;
  const downtimeRatePct = validTimes
    ? (totalRepairHours! / plannedTimeHours!) * 100
    : null;
  const pmCompliancePct =
    pmCompletedOnTime !== null &&
    pmScheduledTotal !== null &&
    pmCompletedOnTime >= 0 &&
    pmScheduledTotal > 0
      ? (pmCompletedOnTime / pmScheduledTotal) * 100
      : null;

  return {
    operatingTimeHours,
    mtbfHours,
    mttrHours,
    downtimeRatePct,
    pmCompliancePct,
  };
}

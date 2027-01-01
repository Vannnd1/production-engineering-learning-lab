import { describe, expect, it } from 'vitest';
import {
  calculateCapacityUtilization,
  calculateEfficiency,
  calculateLineBalancing,
  calculateMaintenanceKpis,
  calculateProductionMetrics,
  calculateProductivity,
  deduplicateWrongQuestionIds,
  validateProductionCsv,
} from '../calculations';

describe('KPI & OEE calculations', () => {
  it('computes exact metrics for Target 500, Actual 420, Defect 18, Downtime 65', () => {
    const res = calculateProductionMetrics({
      target: 500,
      actual: 420,
      defect: 18,
      downtimeMin: 65,
      plannedProductionTimeMin: 450,
      idealCycleTimeSec: 50,
    });
    expect(res.errors).toHaveLength(0);
    expect(res.effectiveGood).toBe(402);
    expect(res.achievementRate).toBeCloseTo(84.0, 2);
    expect(res.variance).toBe(-80);
    expect(res.defectRate).toBeCloseTo(4.29, 2);
    expect(res.operatingTimeMin).toBe(385);
    expect(res.availability).toBeCloseTo(85.56, 2);
    expect(res.performance).toBeCloseTo(90.91, 2);
    expect(res.quality).toBeCloseTo(95.71, 2);
    expect(res.oee).toBeCloseTo(74.44, 1);
    expect(res.canCalculateOee).toBe(true);
  });

  it('refuses to calculate OEE when Planned Time or Ideal CT is missing', () => {
    const res = calculateProductionMetrics({
      target: 500,
      actual: 420,
      defect: 18,
      downtimeMin: 65,
      plannedProductionTimeMin: null,
      idealCycleTimeSec: null,
    });
    expect(res.canCalculateOee).toBe(false);
    expect(res.oee).toBeNull();
    expect(res.achievementRate).toBeCloseTo(84.0, 2);
  });

  it('warns when Performance exceeds 100%', () => {
    const res = calculateProductionMetrics({
      target: 500,
      actual: 420,
      defect: 0,
      downtimeMin: 50,
      plannedProductionTimeMin: 450,
      idealCycleTimeSec: 120,
    });
    expect(res.performance).toBeGreaterThan(100);
    expect(res.warnings.some((w) => w.includes('100%'))).toBe(true);
  });

  it('warns on inconsistent goodOutput + defect != actual and rejects negatives', () => {
    const bad = calculateProductionMetrics({
      target: 500,
      actual: 420,
      goodOutput: 410,
      defect: 18,
      downtimeMin: 10,
    });
    expect(bad.warnings.some((w) => w.includes('tidak sama'))).toBe(true);

    const neg = calculateProductionMetrics({
      target: 500,
      actual: -10,
      defect: 0,
      downtimeMin: 0,
    });
    expect(neg.errors.length).toBeGreaterThan(0);
    expect(neg.canCalculateOee).toBe(false);
  });
});

describe('Line Balancing calculations', () => {
  it('computes Takt Time, Bottleneck, Idle Time, Line Efficiency, and Output', () => {
    const res = calculateLineBalancing({
      availableTimeMin: 450,
      customerDemand: 300,
      stationCycleTimesSec: [40, 50, 60, 50],
    });
    expect(res.valid).toBe(true);
    expect(res.taktTimeSec).toBeCloseTo(90, 2);
    expect(res.bottleneckSec).toBe(60);
    expect(res.bottleneckIndex).toBe(2);
    expect(res.totalWorkContentSec).toBe(200);
    expect(res.idleTimeSec).toBe(40);
    expect(res.lineEfficiencyPct).toBeCloseTo(83.33, 2);
    expect(res.estimatedOutputUnits).toBe(450);
  });

  it('rejects zero/negative inputs cleanly', () => {
    const res = calculateLineBalancing({
      availableTimeMin: 450,
      customerDemand: 0,
      stationCycleTimesSec: [40, 50],
    });
    expect(res.valid).toBe(false);
  });
});

describe('CSV validation', () => {
  const HEADER =
    'shift,target,actual,good_output,defect,downtime_min,planned_time_min,ideal_cycle_time_sec';

  it('accepts valid CSV rows', () => {
    const csv = `${HEADER}\nShift A,500,485,478,7,20,450,50`;
    const res = validateProductionCsv(csv);
    expect(res.errors).toHaveLength(0);
    expect(res.rows).toHaveLength(1);
    expect(res.rows[0].actual).toBe(485);
  });

  it('rejects empty file, missing header, blank value, negative, and inconsistent rows', () => {
    expect(validateProductionCsv('').errors[0]).toContain('kosong');
    expect(validateProductionCsv('shift,target\nA,100').errors[0]).toContain('Header wajib');
    expect(validateProductionCsv(`${HEADER}\nShift A,500,,478,7,20,450,50`).errors[0]).toContain('kosong');
    expect(validateProductionCsv(`${HEADER}\nShift A,500,485,478,-7,20,450,50`).errors[0]).toContain('negatif');
    expect(validateProductionCsv(`${HEADER}\nShift A,500,485,470,7,20,450,50`).errors[0]).toContain('inkonsisten');
    expect(validateProductionCsv(`${HEADER}\nShift A,abc,485,478,7,20,450,50`).errors[0]).toContain('bukan angka');
  });
});

describe('Wrong answer deduplication', () => {
  it('deduplicates repeated wrongQuestionIds and ignores unknown IDs', () => {
    const validIds = new Set(['q-1', 'q-2', 'q-3']);
    const result = deduplicateWrongQuestionIds(
      [
        { wrongQuestionIds: ['q-1', 'q-2', 'unknown-99'] },
        { wrongQuestionIds: ['q-1'] },
      ],
      validIds,
    );
    expect(result.uniqueWrongIds).toEqual(['q-1', 'q-2']);
    expect(result.countsById['q-1']).toBe(2);
    expect(result.countsById['q-2']).toBe(1);
    expect(result.countsById['unknown-99']).toBeUndefined();
  });
});

describe('Extended Production & Maintenance KPI helpers', () => {
  it('computes productivity, efficiency, and capacity utilization safely', () => {
    expect(calculateProductivity(420, 14)).toBeCloseTo(30, 2);
    expect(calculateProductivity(420, 0)).toBeNull();
    expect(calculateProductivity(null, 14)).toBeNull();
    expect(calculateEfficiency(420, 500)).toBeCloseTo(84.0, 2);
    expect(calculateEfficiency(420, 0)).toBeNull();
    expect(calculateCapacityUtilization(420, 540)).toBeCloseTo(77.78, 2);
  });

  it('computes MTBF, MTTR, Downtime Rate, and PM Compliance accurately', () => {
    const res = calculateMaintenanceKpis({
      plannedTimeHours: 200,
      totalRepairHours: 8,
      failureCount: 4,
      pmCompletedOnTime: 17,
      pmScheduledTotal: 20,
    });
    expect(res.operatingTimeHours).toBe(192);
    expect(res.mtbfHours).toBeCloseTo(48.0, 2);
    expect(res.mttrHours).toBeCloseTo(2.0, 2);
    expect(res.downtimeRatePct).toBeCloseTo(4.0, 2);
    expect(res.pmCompliancePct).toBeCloseTo(85.0, 2);
  });

  it('returns null instead of Infinity or NaN on zero/missing denominators', () => {
    const res = calculateMaintenanceKpis({
      plannedTimeHours: 0,
      totalRepairHours: 8,
      failureCount: 0,
      pmCompletedOnTime: 5,
      pmScheduledTotal: 0,
    });
    expect(res.mtbfHours).toBeNull();
    expect(res.mttrHours).toBeNull();
    expect(res.downtimeRatePct).toBeNull();
    expect(res.pmCompliancePct).toBeNull();
  });
});

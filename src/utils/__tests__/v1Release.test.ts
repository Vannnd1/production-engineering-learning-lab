import { describe, expect, it } from 'vitest';
import { FLASHCARDS } from '../../data/flashcards';
import {
  POCKET_MAINTENANCE_KPIS,
  POCKET_PRODUCTION_KPIS,
} from '../../data/pocketGuide';
import {
  calculateCapacityUtilization,
  calculateEfficiency,
  calculateMaintenanceKpis,
  calculateProductivity,
} from '../calculations';
import {
  buildBaseSearchIndex,
  buildExtendedSearchItems,
  filterSearchItems,
} from '../globalSearchIndex';

describe('Extended Production & Maintenance helpers (v1.0)', () => {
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

describe('Global Search indexing (Ctrl+K)', () => {
  it('indexes real lessons, labs, work simulation, references, flashcards, and pocket guide', () => {
    const base = buildBaseSearchIndex();
    const ext = buildExtendedSearchItems(
      FLASHCARDS,
      POCKET_PRODUCTION_KPIS,
      POCKET_MAINTENANCE_KPIS,
    );
    const all = [...base, ...ext];

    expect(all.filter((i) => i.category === 'Lessons').length).toBe(48);
    expect(all.filter((i) => i.category === 'Flashcards').length).toBe(60);
    expect(all.filter((i) => i.category === 'Interactive Labs').length).toBe(8);
    expect(all.filter((i) => i.category === 'Work Simulation').length).toBe(6);

    const oeeResults = filterSearchItems(all, 'OEE');
    expect(oeeResults.length).toBeGreaterThan(0);
    expect(oeeResults.some((r) => r.route.includes('oee'))).toBe(true);

    const none = filterSearchItems(all, 'zzzz-tidak-ada-xyz');
    expect(none).toHaveLength(0);
  });
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  calculateWeightedImpScore,
  computeKpiDelta,
  runDeterministicSimulation,
} from '../improvementSimEngine';
import {
  clearImprovementSimState,
  IMPROVEMENT_SIM_STORAGE_KEY,
  readImprovementSimState,
  writeImprovementSimState,
} from '../improvementSimStorage';

function mockStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
    removeItem: (k: string) => map.delete(k),
    clear: () => map.clear(),
  };
}

describe('PE Improvement Simulator engine & trade-offs', () => {
  it('computes Bottleneck Reduction consistent with Line Balancing', () => {
    const out = runDeterministicSimulation(
      'imp-bottleneck',
      { availableMinutes: 450, demand: 500, st1: 44, st2: 46, st3: 44, st4: 44, st5: 42 },
      'balanced',
    );
    expect(out.valid).toBe(true);
    expect(out.targetMet).toBe(true);
    const outBefore = out.before.find((k) => k.key === 'out')!.value!;
    const outAfter = out.after.find((k) => k.key === 'out')!.value!;
    expect(outBefore).toBe(465); // floor(27000/58)
    expect(outAfter).toBe(586); // floor(27000/46)
    expect(computeKpiDelta(outBefore, outAfter).absolute).toBe(121);
  });

  it('flags negative trade-off when skipping maintenance in SIM-IMP-02', () => {
    const out = runDeterministicSimulation(
      'imp-downtime',
      { plannedTimeHours: 200, repairHours: 8, failures: 4 },
      'skip_maint',
    );
    expect(out.valid).toBe(true);
    expect(out.targetMet).toBe(false);
    expect(out.tradeOffWarnings.length).toBeGreaterThan(0);
  });

  it('applies Little’s Law and starvation penalty in SIM-IMP-04', () => {
    const balanced = runDeterministicSimulation(
      'imp-wip',
      { wip: 32, throughput: 20 },
      'balanced',
    );
    expect(balanced.after.find((k) => k.key === 'lt')!.value).toBeCloseTo(1.6, 2);

    const cut = runDeterministicSimulation(
      'imp-wip',
      { wip: 10, throughput: 20 },
      'extreme_cut',
    );
    expect(cut.tradeOffWarnings.some((w) => w.includes('starvation'))).toBe(true);
    expect(cut.after.find((k) => k.key === 'tp')!.value!).toBeLessThan(20);
  });

  it('rejects negative and zero-denominator parameters cleanly', () => {
    expect(
      runDeterministicSimulation('imp-downtime', { plannedTimeHours: 0, repairHours: 5, failures: 2 }, 'balanced').valid,
    ).toBe(false);
    expect(
      runDeterministicSimulation('imp-defect', { volume: 500, defectCount: -2 }, 'balanced').valid,
    ).toBe(false);
    expect(
      runDeterministicSimulation('imp-wip', { wip: 0, throughput: 20 }, 'balanced').valid,
    ).toBe(false);
    expect(
      runDeterministicSimulation('imp-achievement', { target: 0, actual: 400, defect: 10, downtimeMin: 20, plannedTimeMin: 450, idealCycleTimeSec: 50 }, 'balanced').valid,
    ).toBe(false);
  });

  it('computes weighted improvement scores accurately (15/20/20/20/15/10)', () => {
    const s = calculateWeightedImpScore({
      problemIdentification: 100,
      dataAnalysis: 100,
      rootCauseAnalysis: 100,
      improvementSelection: 100,
      kpiEvaluation: 100,
      safetyAuthority: 100,
    });
    expect(s.total).toBe(100);

    const partial = calculateWeightedImpScore({
      problemIdentification: 100,
      dataAnalysis: 50,
      rootCauseAnalysis: 50,
      improvementSelection: 50,
      kpiEvaluation: 100,
      safetyAuthority: 0,
    });
    expect(partial.total).toBe(60); // 15 + 10 + 10 + 10 + 15 + 0
  });
});

describe('PE Improvement Simulator persistence & reset isolation', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { localStorage: mockStorage() });
  });

  it('persists and resets only pe-lab:improvement-simulator:v1 without touching other keys', () => {
    window.localStorage.setItem('pe-lab:progress:v1', JSON.stringify({ keep: true }));
    writeImprovementSimState({
      version: 1,
      updatedAt: '2026-12-30T16:00:00Z',
      completedScenarios: ['imp-bottleneck'],
      lastCompletedStep: { 'imp-bottleneck': 7 },
      bestScores: { 'imp-bottleneck': 96 },
      history: [],
    });
    expect(readImprovementSimState().completedScenarios).toEqual(['imp-bottleneck']);
    expect(window.localStorage.getItem(IMPROVEMENT_SIM_STORAGE_KEY)).not.toBeNull();

    clearImprovementSimState();
    expect(readImprovementSimState().completedScenarios).toEqual([]);
    expect(JSON.parse(window.localStorage.getItem('pe-lab:progress:v1')!)).toEqual({
      keep: true,
    });
  });
});

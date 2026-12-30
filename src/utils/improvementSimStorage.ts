import { useCallback, useEffect, useState } from 'react';
import type {
  ImpScenarioId,
  ImpScenarioResultRecord,
  ImpStorageSchema,
} from '../types/improvementSim';

export const IMPROVEMENT_SIM_STORAGE_KEY = 'pe-lab:improvement-simulator:v1';

export const DEFAULT_IMP_STORAGE: ImpStorageSchema = {
  version: 1,
  updatedAt: null,
  completedScenarios: [],
  lastCompletedStep: {},
  bestScores: {},
  history: [],
};

export function readImprovementSimState(): ImpStorageSchema {
  try {
    const raw = window.localStorage.getItem(IMPROVEMENT_SIM_STORAGE_KEY);
    if (!raw) return DEFAULT_IMP_STORAGE;
    const parsed = JSON.parse(raw) as Partial<ImpStorageSchema>;
    if (parsed.version !== 1) return DEFAULT_IMP_STORAGE;
    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      completedScenarios: Array.isArray(parsed.completedScenarios)
        ? parsed.completedScenarios
        : [],
      lastCompletedStep:
        parsed.lastCompletedStep && typeof parsed.lastCompletedStep === 'object'
          ? parsed.lastCompletedStep
          : {},
      bestScores:
        parsed.bestScores && typeof parsed.bestScores === 'object'
          ? parsed.bestScores
          : {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return DEFAULT_IMP_STORAGE;
  }
}

export function writeImprovementSimState(next: ImpStorageSchema): void {
  try {
    window.localStorage.setItem(IMPROVEMENT_SIM_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan kuota penyimpanan
  }
}

export function clearImprovementSimState(): void {
  try {
    window.localStorage.removeItem(IMPROVEMENT_SIM_STORAGE_KEY);
  } catch {
    // Abaikan error
  }
}

export function useImprovementSimState() {
  const [state, setState] = useState<ImpStorageSchema>(() => readImprovementSimState());

  useEffect(() => {
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === IMPROVEMENT_SIM_STORAGE_KEY) setState(readImprovementSimState());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const persist = useCallback((fn: (prev: ImpStorageSchema) => ImpStorageSchema) => {
    setState((prev) => {
      const next: ImpStorageSchema = { ...fn(prev), updatedAt: new Date().toISOString() };
      writeImprovementSimState(next);
      return next;
    });
  }, []);

  const saveStepProgress = useCallback(
    (scenarioId: ImpScenarioId, step: number) => {
      persist((prev) => ({
        ...prev,
        lastCompletedStep: {
          ...prev.lastCompletedStep,
          [scenarioId]: Math.max(prev.lastCompletedStep[scenarioId] ?? 0, step),
        },
      }));
    },
    [persist],
  );

  const saveScenarioResult = useCallback(
    (record: ImpScenarioResultRecord) => {
      persist((prev) => ({
        ...prev,
        completedScenarios: prev.completedScenarios.includes(record.scenarioId)
          ? prev.completedScenarios
          : [...prev.completedScenarios, record.scenarioId],
        lastCompletedStep: {
          ...prev.lastCompletedStep,
          [record.scenarioId]: 7,
        },
        bestScores: {
          ...prev.bestScores,
          [record.scenarioId]: Math.max(
            prev.bestScores[record.scenarioId] ?? 0,
            record.totalScore,
          ),
        },
        history: [record, ...prev.history].slice(0, 20),
      }));
    },
    [persist],
  );

  const resetAllImprovementSim = useCallback(() => {
    clearImprovementSimState();
    setState(DEFAULT_IMP_STORAGE);
  }, []);

  return { state, saveStepProgress, saveScenarioResult, resetAllImprovementSim };
}

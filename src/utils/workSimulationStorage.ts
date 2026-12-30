import { useCallback, useEffect, useState } from 'react';
import type {
  MaintenanceStatus,
  RubricScores,
  WorkSimModuleKey,
  WorkSimProgressSchema,
  WorkSimStatus,
} from '../types/workSimulation';

export const WORK_SIMULATION_STORAGE_KEY = 'pe-lab:work-simulation:v1';

export const DEFAULT_WORK_SIM_STATE: WorkSimProgressSchema = {
  version: 1,
  updatedAt: null,
  visitedModules: [],
  completedModules: [],
  answeredQuestions: {},
  workOrderOverrides: {},
  submittedReportTemplates: [],
  reportDrafts: {},
};

export function readWorkSimState(): WorkSimProgressSchema {
  try {
    const raw = window.localStorage.getItem(WORK_SIMULATION_STORAGE_KEY);
    if (!raw) return DEFAULT_WORK_SIM_STATE;
    const parsed = JSON.parse(raw) as Partial<WorkSimProgressSchema>;
    if (parsed.version !== 1) return DEFAULT_WORK_SIM_STATE;
    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      visitedModules: Array.isArray(parsed.visitedModules)
        ? parsed.visitedModules
        : [],
      completedModules: Array.isArray(parsed.completedModules)
        ? parsed.completedModules
        : [],
      answeredQuestions:
        parsed.answeredQuestions && typeof parsed.answeredQuestions === 'object'
          ? parsed.answeredQuestions
          : {},
      workOrderOverrides:
        parsed.workOrderOverrides && typeof parsed.workOrderOverrides === 'object'
          ? parsed.workOrderOverrides
          : {},
      submittedReportTemplates: Array.isArray(parsed.submittedReportTemplates)
        ? parsed.submittedReportTemplates
        : [],
      reportDrafts:
        parsed.reportDrafts && typeof parsed.reportDrafts === 'object'
          ? parsed.reportDrafts
          : {},
    };
  } catch {
    return DEFAULT_WORK_SIM_STATE;
  }
}

export function writeWorkSimState(next: WorkSimProgressSchema): void {
  try {
    window.localStorage.setItem(WORK_SIMULATION_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan kuota penyimpanan agar aplikasi tetap stabil
  }
}

export function clearWorkSimState(): void {
  try {
    window.localStorage.removeItem(WORK_SIMULATION_STORAGE_KEY);
  } catch {
    // Abaikan error penyimpanan
  }
}

export function computeModuleStatus(
  state: WorkSimProgressSchema,
  key: WorkSimModuleKey,
): WorkSimStatus {
  if (state.completedModules.includes(key)) return 'completed';
  if (state.visitedModules.includes(key)) return 'in_progress';
  return 'not_started';
}

export function computeAverageRubric(
  state: WorkSimProgressSchema,
): RubricScores | null {
  const entries = Object.values(state.answeredQuestions);
  if (entries.length === 0) return null;
  const sums = entries.reduce<RubricScores>(
    (acc, item) => ({
      problemIdentification: acc.problemIdentification + item.rubric.problemIdentification,
      dataCollection: acc.dataCollection + item.rubric.dataCollection,
      analysis: acc.analysis + item.rubric.analysis,
      followUp: acc.followUp + item.rubric.followUp,
      authorityBoundary: acc.authorityBoundary + item.rubric.authorityBoundary,
    }),
    {
      problemIdentification: 0,
      dataCollection: 0,
      analysis: 0,
      followUp: 0,
      authorityBoundary: 0,
    },
  );
  const n = entries.length;
  return {
    problemIdentification: Math.round(sums.problemIdentification / n),
    dataCollection: Math.round(sums.dataCollection / n),
    analysis: Math.round(sums.analysis / n),
    followUp: Math.round(sums.followUp / n),
    authorityBoundary: Math.round(sums.authorityBoundary / n),
  };
}

export function useWorkSimulationState() {
  const [state, setState] = useState<WorkSimProgressSchema>(() => readWorkSimState());

  const persist = useCallback(
    (updater: (prev: WorkSimProgressSchema) => WorkSimProgressSchema) => {
      setState((prev) => {
        const next: WorkSimProgressSchema = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        writeWorkSimState(next);
        return next;
      });
    },
    [],
  );

  // Sinkronkan antar tab jika diperlukan
  useEffect(() => {
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === WORK_SIMULATION_STORAGE_KEY) {
        setState(readWorkSimState());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const markVisited = useCallback(
    (moduleKey: WorkSimModuleKey) => {
      setState((prev) => {
        if (prev.visitedModules.includes(moduleKey)) return prev;
        const next: WorkSimProgressSchema = {
          ...prev,
          updatedAt: new Date().toISOString(),
          visitedModules: [...prev.visitedModules, moduleKey],
        };
        writeWorkSimState(next);
        return next;
      });
    },
    [],
  );

  const markCompleted = useCallback(
    (moduleKey: WorkSimModuleKey) => {
      persist((prev) => ({
        ...prev,
        visitedModules: prev.visitedModules.includes(moduleKey)
          ? prev.visitedModules
          : [...prev.visitedModules, moduleKey],
        completedModules: prev.completedModules.includes(moduleKey)
          ? prev.completedModules
          : [...prev.completedModules, moduleKey],
      }));
    },
    [persist],
  );

  const recordAnswer = useCallback(
    (
      questionId: string,
      optionId: 'A' | 'B' | 'C' | 'D',
      isBest: boolean,
      rubric: RubricScores,
      moduleKeyToComplete?: WorkSimModuleKey,
    ) => {
      persist((prev) => {
        const nextCompleted =
          moduleKeyToComplete && !prev.completedModules.includes(moduleKeyToComplete)
            ? [...prev.completedModules, moduleKeyToComplete]
            : prev.completedModules;
        return {
          ...prev,
          answeredQuestions: {
            ...prev.answeredQuestions,
            [questionId]: { optionId, isBest, rubric },
          },
          completedModules: nextCompleted,
        };
      });
    },
    [persist],
  );

  const addWorkOrderNote = useCallback(
    (woId: string, text: string, simulatedStatus?: MaintenanceStatus) => {
      const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
      persist((prev) => {
        const existing = prev.workOrderOverrides[woId] ?? { notes: [] };
        return {
          ...prev,
          workOrderOverrides: {
            ...prev.workOrderOverrides,
            [woId]: {
              status: simulatedStatus ?? existing.status,
              lastUpdate: now,
              notes: [
                {
                  id: `note-${Date.now()}`,
                  createdAt: now,
                  author: 'PE Intern (Simulasi)',
                  text,
                  simulatedStatus,
                },
                ...existing.notes,
              ],
            },
          },
        };
      });
    },
    [persist],
  );

  const saveReportDraft = useCallback(
    (templateKey: string, fields: Record<string, string>) => {
      persist((prev) => ({
        ...prev,
        reportDrafts: {
          ...prev.reportDrafts,
          [templateKey]: fields,
        },
      }));
    },
    [persist],
  );

  const markReportSubmitted = useCallback(
    (templateKey: string) => {
      persist((prev) => ({
        ...prev,
        submittedReportTemplates: prev.submittedReportTemplates.includes(templateKey)
          ? prev.submittedReportTemplates
          : [...prev.submittedReportTemplates, templateKey],
        completedModules: prev.completedModules.includes('reporting')
          ? prev.completedModules
          : [...prev.completedModules, 'reporting'],
      }));
    },
    [persist],
  );

  const resetAllWorkSimulation = useCallback(() => {
    clearWorkSimState();
    setState(DEFAULT_WORK_SIM_STATE);
  }, []);

  return {
    state,
    markVisited,
    markCompleted,
    recordAnswer,
    addWorkOrderNote,
    saveReportDraft,
    markReportSubmitted,
    resetAllWorkSimulation,
  };
}

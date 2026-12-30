import { useCallback, useEffect, useState } from 'react';
import type {
  AdvancedLabKey,
  AdvancedLabStorageSchema,
  CapstoneDecision,
  CapstoneState,
  TroubleshootingProgress,
} from '../types/advancedLab';

export const ADVANCED_LAB_STORAGE_KEY = 'pe-lab:advanced-lab:v1';

export const DEFAULT_CAPSTONE_STATE: CapstoneState = {
  currentStep: 1,
  unlockedStep: 1,
  decisions: {},
  reportFields: {
    problemStatement: '',
    evidence: '',
    possibleCauses: '',
    verification: '',
    followUp: '',
  },
  completedAt: null,
};

export const DEFAULT_ADVANCED_LAB_STATE: AdvancedLabStorageSchema = {
  version: 1,
  updatedAt: null,
  visitedLabs: [],
  completedLabs: [],
  selectedSandboxPresetId: 'normal',
  troubleshooting: {},
  capstone: DEFAULT_CAPSTONE_STATE,
};

export function readAdvancedLabState(): AdvancedLabStorageSchema {
  try {
    const raw = window.localStorage.getItem(ADVANCED_LAB_STORAGE_KEY);
    if (!raw) return DEFAULT_ADVANCED_LAB_STATE;
    const parsed = JSON.parse(raw) as Partial<AdvancedLabStorageSchema>;
    if (parsed.version !== 1) return DEFAULT_ADVANCED_LAB_STATE;
    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      visitedLabs: Array.isArray(parsed.visitedLabs) ? parsed.visitedLabs : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      selectedSandboxPresetId:
        typeof parsed.selectedSandboxPresetId === 'string'
          ? parsed.selectedSandboxPresetId
          : 'normal',
      troubleshooting:
        parsed.troubleshooting && typeof parsed.troubleshooting === 'object'
          ? parsed.troubleshooting
          : {},
      capstone:
        parsed.capstone && typeof parsed.capstone === 'object'
          ? {
              currentStep:
                typeof parsed.capstone.currentStep === 'number'
                  ? Math.min(7, Math.max(1, parsed.capstone.currentStep))
                  : 1,
              unlockedStep:
                typeof parsed.capstone.unlockedStep === 'number'
                  ? Math.min(7, Math.max(1, parsed.capstone.unlockedStep))
                  : 1,
              decisions:
                parsed.capstone.decisions && typeof parsed.capstone.decisions === 'object'
                  ? parsed.capstone.decisions
                  : {},
              reportFields: {
                problemStatement:
                  parsed.capstone.reportFields?.problemStatement ?? '',
                evidence: parsed.capstone.reportFields?.evidence ?? '',
                possibleCauses: parsed.capstone.reportFields?.possibleCauses ?? '',
                verification: parsed.capstone.reportFields?.verification ?? '',
                followUp: parsed.capstone.reportFields?.followUp ?? '',
              },
              completedAt:
                typeof parsed.capstone.completedAt === 'string'
                  ? parsed.capstone.completedAt
                  : null,
            }
          : DEFAULT_CAPSTONE_STATE,
    };
  } catch {
    return DEFAULT_ADVANCED_LAB_STATE;
  }
}

export function writeAdvancedLabState(next: AdvancedLabStorageSchema): void {
  try {
    window.localStorage.setItem(ADVANCED_LAB_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan kuota penyimpanan agar aplikasi tetap stabil
  }
}

export function clearAdvancedLabState(): void {
  try {
    window.localStorage.removeItem(ADVANCED_LAB_STORAGE_KEY);
  } catch {
    // Abaikan error penyimpanan
  }
}

export function useAdvancedLabState() {
  const [state, setState] = useState<AdvancedLabStorageSchema>(() =>
    readAdvancedLabState(),
  );

  const persist = useCallback(
    (updater: (prev: AdvancedLabStorageSchema) => AdvancedLabStorageSchema) => {
      setState((prev) => {
        const next: AdvancedLabStorageSchema = {
          ...updater(prev),
          updatedAt: new Date().toISOString(),
        };
        writeAdvancedLabState(next);
        return next;
      });
    },
    [],
  );

  useEffect(() => {
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === ADVANCED_LAB_STORAGE_KEY) {
        setState(readAdvancedLabState());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const markLabVisited = useCallback((key: AdvancedLabKey) => {
    setState((prev) => {
      if (prev.visitedLabs.includes(key)) return prev;
      const next: AdvancedLabStorageSchema = {
        ...prev,
        updatedAt: new Date().toISOString(),
        visitedLabs: [...prev.visitedLabs, key],
      };
      writeAdvancedLabState(next);
      return next;
    });
  }, []);

  const markLabCompleted = useCallback(
    (key: AdvancedLabKey) => {
      persist((prev) => ({
        ...prev,
        visitedLabs: prev.visitedLabs.includes(key)
          ? prev.visitedLabs
          : [...prev.visitedLabs, key],
        completedLabs: prev.completedLabs.includes(key)
          ? prev.completedLabs
          : [...prev.completedLabs, key],
      }));
    },
    [persist],
  );

  const updateTroubleshootingCase = useCallback(
    (caseId: string, patch: Partial<TroubleshootingProgress>) => {
      persist((prev) => {
        const existing: TroubleshootingProgress = prev.troubleshooting[caseId] ?? {
          selectedIndicators: [],
          revealedExtra: false,
          selectedCauseId: null,
          selectedActionId: null,
          completed: false,
          score: 0,
        };
        const merged = { ...existing, ...patch };
        return {
          ...prev,
          troubleshooting: {
            ...prev.troubleshooting,
            [caseId]: merged,
          },
          completedLabs:
            merged.completed && !prev.completedLabs.includes('lab07')
              ? [...prev.completedLabs, 'lab07']
              : prev.completedLabs,
        };
      });
    },
    [persist],
  );

  const resetTroubleshootingCase = useCallback(
    (caseId: string) => {
      persist((prev) => {
        const copy = { ...prev.troubleshooting };
        delete copy[caseId];
        return { ...prev, troubleshooting: copy };
      });
    },
    [persist],
  );

  const saveCapstoneDecision = useCallback(
    (decision: CapstoneDecision, unlockNextStep: number) => {
      persist((prev) => ({
        ...prev,
        capstone: {
          ...prev.capstone,
          unlockedStep: Math.max(prev.capstone.unlockedStep, Math.min(7, unlockNextStep)),
          decisions: {
            ...prev.capstone.decisions,
            [decision.stepId]: decision,
          },
        },
      }));
    },
    [persist],
  );

  const setCapstoneStep = useCallback(
    (step: number) => {
      persist((prev) => ({
        ...prev,
        capstone: {
          ...prev.capstone,
          currentStep: Math.min(prev.capstone.unlockedStep, Math.max(1, step)),
        },
      }));
    },
    [persist],
  );

  const saveCapstoneReport = useCallback(
    (fields: CapstoneState['reportFields'], finish?: boolean) => {
      persist((prev) => ({
        ...prev,
        capstone: {
          ...prev.capstone,
          reportFields: fields,
          unlockedStep: finish ? 7 : Math.max(prev.capstone.unlockedStep, 6),
          currentStep: finish ? 7 : prev.capstone.currentStep,
          completedAt: finish ? new Date().toISOString() : prev.capstone.completedAt,
        },
        completedLabs:
          finish && !prev.completedLabs.includes('lab08')
            ? [...prev.completedLabs, 'lab08']
            : prev.completedLabs,
      }));
    },
    [persist],
  );

  const restartCapstone = useCallback(() => {
    persist((prev) => ({
      ...prev,
      capstone: DEFAULT_CAPSTONE_STATE,
    }));
  }, [persist]);

  const resetAllAdvancedLab = useCallback(() => {
    clearAdvancedLabState();
    setState(DEFAULT_ADVANCED_LAB_STATE);
  }, []);

  return {
    state,
    markLabVisited,
    markLabCompleted,
    updateTroubleshootingCase,
    resetTroubleshootingCase,
    saveCapstoneDecision,
    setCapstoneStep,
    saveCapstoneReport,
    restartCapstone,
    resetAllAdvancedLab,
  };
}

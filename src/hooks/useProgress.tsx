import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getModuleById } from '../data/modules';
import type { ModuleProgressSummary, ProgressStorageSchema } from '../types/learning';
import { getModuleProgressSummary, getOverallProgressSnapshot } from '../utils/progress';
import {
  clearProgress,
  DEFAULT_PROGRESS,
  readProgress,
  writeProgress,
} from '../utils/storage';

interface ProgressContextValue {
  progress: ProgressStorageSchema;
  isLessonCompleted: (lessonId: string) => boolean;
  toggleLessonComplete: (lessonId: string) => void;
  setLessonCompleted: (lessonId: string, completed: boolean) => void;
  recordLessonAccess: (moduleSlug: string, lessonId: string) => void;
  resetProgress: () => void;
  getModuleSummary: (moduleId: string) => ModuleProgressSummary | undefined;
  snapshot: ReturnType<typeof getOverallProgressSnapshot>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressStorageSchema>(() => readProgress());

  useEffect(() => {
    writeProgress(progress);
  }, [progress]);

  const completedSet = useMemo(
    () => new Set(progress.completedLessonIds),
    [progress.completedLessonIds],
  );

  const isLessonCompleted = useCallback(
    (lessonId: string) => completedSet.has(lessonId),
    [completedSet],
  );

  const setLessonCompleted = useCallback((lessonId: string, completed: boolean) => {
    setProgress((prev) => {
      const next = new Set(prev.completedLessonIds);
      if (completed) {
        next.add(lessonId);
      } else {
        next.delete(lessonId);
      }
      return {
        ...prev,
        version: 2,
        updatedAt: new Date().toISOString(),
        completedLessonIds: Array.from(next),
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const next = new Set(prev.completedLessonIds);
      if (next.has(lessonId)) {
        next.delete(lessonId);
      } else {
        next.add(lessonId);
      }
      return {
        ...prev,
        version: 2,
        updatedAt: new Date().toISOString(),
        completedLessonIds: Array.from(next),
      };
    });
  }, []);

  /**
   * Records navigation state only — never marks a lesson as completed on open.
   */
  const recordLessonAccess = useCallback((moduleSlug: string, lessonId: string) => {
    setProgress((prev) => {
      if (
        prev.lastAccessedModuleSlug === moduleSlug &&
        prev.lastAccessedLessonId === lessonId
      ) {
        return prev;
      }
      return {
        ...prev,
        version: 2,
        updatedAt: new Date().toISOString(),
        lastAccessedModuleSlug: moduleSlug,
        lastAccessedLessonId: lessonId,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    clearProgress();
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const getModuleSummary = useCallback(
    (moduleId: string) => {
      const mod = getModuleById(moduleId);
      if (!mod) return undefined;
      return getModuleProgressSummary(mod, progress.completedLessonIds);
    },
    [progress.completedLessonIds],
  );

  const snapshot = useMemo(() => getOverallProgressSnapshot(progress), [progress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLessonCompleted,
        toggleLessonComplete,
        setLessonCompleted,
        recordLessonAccess,
        resetProgress,
        getModuleSummary,
        snapshot,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}

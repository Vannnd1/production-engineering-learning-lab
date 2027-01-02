import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Lesson, LevelId } from '../types/learning';
import {
  clearLearningProgress,
  createEmptyLearningProgress,
  getContinueLesson,
  getLessonStatus,
  getLevelProgress,
  getOverallProgressOverview,
  getRecommendedLesson,
  getUnmetPrerequisites,
  readLearningProgress,
  recordAssessmentAttempt,
  recordCheckAttempt,
  recordLessonOpened,
  recordLessonStep,
  recordPracticeAnswer,
  writeLearningProgress,
  type LearningProgressState,
  type LessonStatus,
  type LevelProgressSummary,
  type OverallProgressOverview,
} from '../utils/learningProgress';

interface ProgressContextValue {
  state: LearningProgressState;
  status: (lessonId: string) => LessonStatus;
  levelProgress: (levelId: LevelId) => LevelProgressSummary;
  overview: OverallProgressOverview;
  recommended: Lesson | undefined;
  continueLesson: Lesson | undefined;
  unmetPrerequisites: (lessonId: string) => Lesson[];
  openLesson: (lessonId: string) => void;
  setLessonStep: (
    lessonId: string,
    stepId: string,
    stepIndex: number,
    totalSteps: number,
  ) => void;
  answerPractice: (
    lessonId: string,
    stepId: string,
    answer: string,
    totalSteps: number,
  ) => void;
  submitCheck: (lessonId: string, scoreRatio: number, wrongIds: string[]) => void;
  submitAssessment: (
    target: LevelId | 'final',
    scoreRatio: number,
    wrongIds: string[],
  ) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LearningProgressState>(() =>
    readLearningProgress(),
  );

  useEffect(() => {
    writeLearningProgress(state);
  }, [state]);

  const status = useCallback(
    (lessonId: string) => getLessonStatus(state, lessonId),
    [state],
  );

  const levelProgress = useCallback(
    (levelId: LevelId) => getLevelProgress(state, levelId),
    [state],
  );

  const unmetPrerequisites = useCallback(
    (lessonId: string) => getUnmetPrerequisites(state, lessonId),
    [state],
  );

  const openLesson = useCallback((lessonId: string) => {
    setState((prev) => recordLessonOpened(prev, lessonId));
  }, []);

  const setLessonStep = useCallback(
    (lessonId: string, stepId: string, stepIndex: number, totalSteps: number) => {
      setState((prev) =>
        recordLessonStep(prev, lessonId, stepId, stepIndex, totalSteps),
      );
    },
    [],
  );

  const answerPractice = useCallback(
    (lessonId: string, stepId: string, answer: string, totalSteps: number) => {
      setState((prev) =>
        recordPracticeAnswer(prev, lessonId, stepId, answer, totalSteps),
      );
    },
    [],
  );

  const submitCheck = useCallback(
    (lessonId: string, scoreRatio: number, wrongIds: string[]) => {
      setState((prev) => recordCheckAttempt(prev, lessonId, scoreRatio, wrongIds));
    },
    [],
  );

  const submitAssessment = useCallback(
    (target: LevelId | 'final', scoreRatio: number, wrongIds: string[]) => {
      setState((prev) => recordAssessmentAttempt(prev, target, scoreRatio, wrongIds));
    },
    [],
  );

  const resetProgress = useCallback(() => {
    clearLearningProgress();
    setState(createEmptyLearningProgress());
  }, []);

  const overview = useMemo(() => getOverallProgressOverview(state), [state]);
  const recommended = useMemo(() => getRecommendedLesson(state), [state]);
  const continueLesson = useMemo(() => getContinueLesson(state), [state]);

  return (
    <ProgressContext.Provider
      value={{
        state,
        status,
        levelProgress,
        overview,
        recommended,
        continueLesson,
        unmetPrerequisites,
        openLesson,
        setLessonStep,
        answerPractice,
        submitCheck,
        submitAssessment,
        resetProgress,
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

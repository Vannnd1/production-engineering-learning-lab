import { getLessonById, getLessonsByLevel, LESSONS } from '../data/lessons';
import { getLevelById, LEARNING_LEVELS } from '../data/learningPath';
import type {
  Lesson,
  LessonProgressStatus,
  LevelId,
} from '../types/learning';

export const LEARNING_PROGRESS_KEY = 'pe-lab:learning-progress:v4';
export const PASS_THRESHOLD = 0.7;
const MAX_ACTIVITY_ITEMS = 20;

export type LessonStatus = LessonProgressStatus;
export type LevelStatus = LessonProgressStatus;

export interface LessonProgressRecord {
  openedAt: string;
  practiceCompletedAt: string | null;
  practiceAnswers: Record<string, string>;
  checkAttempts: number;
  lastCheckScore: number | null;
  bestCheckScore: number | null;
  completedAt: string | null;
  updatedAt: string;
  wrongQuestionIds?: string[];
  lastStepId?: string | null;
  lastStepIndex?: number | null;
  totalSteps?: number | null;
}

export interface AssessmentRecord {
  attempts: number;
  lastScore: number;
  bestScore: number;
  passedAt: string | null;
  updatedAt: string;
  wrongQuestionIds: string[];
}

export type ActivityType =
  | 'opened'
  | 'practice_completed'
  | 'check_attempted'
  | 'lesson_completed'
  | 'assessment_attempted';

export interface ActivityEvent {
  type: ActivityType;
  refId: string;
  at: string;
  score?: number;
}

export interface LearningProgressState {
  version: 4;
  lessons: Record<string, LessonProgressRecord>;
  levelAssessments: Partial<Record<LevelId, AssessmentRecord>>;
  finalAssessment: AssessmentRecord | null;
  lastLessonId: string | null;
  activity: ActivityEvent[];
}

export interface LevelProgressSummary {
  levelId: LevelId;
  status: LevelStatus;
  counts: Record<LessonStatus, number>;
  total: number;
  percentCompleted: number;
  averageLastScore: number | null;
  assessmentPassed: boolean | null;
  assessmentRecord: AssessmentRecord | null;
}

export interface OverallProgressOverview {
  counts: Record<LessonStatus, number>;
  totalLessons: number;
  percentCompleted: number;
  levelsCompleted: number;
  totalLevels: number;
  averageLastScore: number | null;
  needsReviewLessons: Lesson[];
  notStartedLessons: Lesson[];
}

export function createEmptyLearningProgress(): LearningProgressState {
  return {
    version: 4,
    lessons: {},
    levelAssessments: {},
    finalAssessment: null,
    lastLessonId: null,
    activity: [],
  };
}

function isValidLessonRecord(val: unknown): val is LessonProgressRecord {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const r = val as Record<string, unknown>;
  return typeof r.openedAt === 'string' && typeof r.updatedAt === 'string';
}

function isValidAssessmentRecord(val: unknown): val is AssessmentRecord {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const r = val as Record<string, unknown>;
  return (
    typeof r.attempts === 'number' &&
    typeof r.lastScore === 'number' &&
    typeof r.bestScore === 'number' &&
    typeof r.updatedAt === 'string' &&
    Array.isArray(r.wrongQuestionIds)
  );
}

export function readLearningProgress(): LearningProgressState {
  try {
    const raw = window.localStorage.getItem(LEARNING_PROGRESS_KEY);
    if (!raw) return createEmptyLearningProgress();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return createEmptyLearningProgress();
    }
    const obj = parsed as Record<string, unknown>;
    if (obj.version !== 4) {
      return createEmptyLearningProgress();
    }

    const lessons: Record<string, LessonProgressRecord> = {};
    if (obj.lessons && typeof obj.lessons === 'object' && !Array.isArray(obj.lessons)) {
      for (const [k, v] of Object.entries(obj.lessons as Record<string, unknown>)) {
        if (isValidLessonRecord(v)) {
          lessons[k] = {
            openedAt: v.openedAt,
            practiceCompletedAt:
              typeof v.practiceCompletedAt === 'string' ? v.practiceCompletedAt : null,
            practiceAnswers:
              v.practiceAnswers &&
              typeof v.practiceAnswers === 'object' &&
              !Array.isArray(v.practiceAnswers)
                ? (v.practiceAnswers as Record<string, string>)
                : {},
            checkAttempts: typeof v.checkAttempts === 'number' ? v.checkAttempts : 0,
            lastCheckScore:
              typeof v.lastCheckScore === 'number' ? v.lastCheckScore : null,
            bestCheckScore:
              typeof v.bestCheckScore === 'number' ? v.bestCheckScore : null,
            completedAt: typeof v.completedAt === 'string' ? v.completedAt : null,
            updatedAt: v.updatedAt,
            wrongQuestionIds: Array.isArray(v.wrongQuestionIds)
              ? v.wrongQuestionIds.filter((id): id is string => typeof id === 'string')
              : [],
            lastStepId: typeof v.lastStepId === 'string' ? v.lastStepId : null,
            lastStepIndex:
              typeof v.lastStepIndex === 'number' && Number.isFinite(v.lastStepIndex)
                ? v.lastStepIndex
                : null,
            totalSteps:
              typeof v.totalSteps === 'number' && Number.isFinite(v.totalSteps)
                ? v.totalSteps
                : null,
          };
        }
      }
    }

    const levelAssessments: Partial<Record<LevelId, AssessmentRecord>> = {};
    if (
      obj.levelAssessments &&
      typeof obj.levelAssessments === 'object' &&
      !Array.isArray(obj.levelAssessments)
    ) {
      for (const [k, v] of Object.entries(
        obj.levelAssessments as Record<string, unknown>,
      )) {
        if (isValidAssessmentRecord(v)) {
          levelAssessments[k as LevelId] = v;
        }
      }
    }

    const finalAssessment = isValidAssessmentRecord(obj.finalAssessment)
      ? obj.finalAssessment
      : null;

    const activity = Array.isArray(obj.activity)
      ? (obj.activity as ActivityEvent[])
          .filter(
            (ev) =>
              Boolean(ev) &&
              typeof ev === 'object' &&
              typeof ev.type === 'string' &&
              typeof ev.refId === 'string' &&
              typeof ev.at === 'string',
          )
          .slice(0, MAX_ACTIVITY_ITEMS)
      : [];

    return {
      version: 4,
      lessons,
      levelAssessments,
      finalAssessment,
      lastLessonId: typeof obj.lastLessonId === 'string' ? obj.lastLessonId : null,
      activity,
    };
  } catch {
    return createEmptyLearningProgress();
  }
}

export function writeLearningProgress(state: LearningProgressState): void {
  try {
    window.localStorage.setItem(LEARNING_PROGRESS_KEY, JSON.stringify(state));
  } catch {
    // Abaikan kuota penyimpanan agar UI tetap stabil
  }
}

export function clearLearningProgress(): void {
  try {
    window.localStorage.removeItem(LEARNING_PROGRESS_KEY);
    // Hapus key progres versi lama jika masih tersisa sebagai data uji
    window.localStorage.removeItem('pe-lab:progress:v1');
  } catch {
    // Abaikan error penyimpanan
  }
}

function prependActivity(
  activity: ActivityEvent[],
  event: ActivityEvent,
): ActivityEvent[] {
  return [event, ...activity].slice(0, MAX_ACTIVITY_ITEMS);
}

function ensureLessonRecord(
  state: LearningProgressState,
  lessonId: string,
  now: string,
): LessonProgressRecord {
  const existing = state.lessons[lessonId];
  if (existing) return existing;
  return {
    openedAt: now,
    practiceCompletedAt: null,
    practiceAnswers: {},
    checkAttempts: 0,
    lastCheckScore: null,
    bestCheckScore: null,
    completedAt: null,
    updatedAt: now,
    wrongQuestionIds: [],
    lastStepId: null,
    lastStepIndex: null,
    totalSteps: null,
  };
}

export function recordLessonStep(
  state: LearningProgressState,
  lessonId: string,
  stepId: string,
  stepIndex: number,
  totalSteps: number,
  now = new Date().toISOString(),
): LearningProgressState {
  const safeTotal = Math.max(1, Math.trunc(totalSteps));
  const safeIndex = Math.max(0, Math.min(safeTotal - 1, Math.trunc(stepIndex)));
  const existing = state.lessons[lessonId];

  if (
    existing &&
    state.lastLessonId === lessonId &&
    existing.lastStepId === stepId &&
    existing.lastStepIndex === safeIndex &&
    existing.totalSteps === safeTotal
  ) {
    return state;
  }

  const base = existing ?? ensureLessonRecord(state, lessonId, now);
  return {
    ...state,
    lastLessonId: lessonId,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        ...base,
        lastStepId: stepId,
        lastStepIndex: safeIndex,
        totalSteps: safeTotal,
        updatedAt: now,
      },
    },
  };
}

export function resolveInitialStepIndex(
  steps: { id: string }[],
  record: LessonProgressRecord | undefined,
  lessonStatus: LessonStatus,
  urlStepParam: string | null,
): { index: number; resumedFromSaved: boolean } {
  if (steps.length === 0) {
    return { index: 0, resumedFromSaved: false };
  }

  const lastIndex = steps.length - 1;
  let savedIndex = 0;

  if (record) {
    if (record.lastStepId) {
      const byId = steps.findIndex((s) => s.id === record.lastStepId);
      if (byId >= 0) {
        savedIndex = byId;
      } else if (typeof record.lastStepIndex === 'number' && Number.isFinite(record.lastStepIndex)) {
        savedIndex = Math.max(0, Math.min(lastIndex, Math.trunc(record.lastStepIndex)));
      }
    } else if (typeof record.lastStepIndex === 'number' && Number.isFinite(record.lastStepIndex)) {
      savedIndex = Math.max(0, Math.min(lastIndex, Math.trunc(record.lastStepIndex)));
    }
  }

  const normalizedSaved =
    lessonStatus === 'completed' && savedIndex >= lastIndex ? 0 : savedIndex;

  if (urlStepParam && urlStepParam.trim() !== '') {
    const trimmed = urlStepParam.trim();
    const numeric = Number(trimmed);
    if (Number.isInteger(numeric) && numeric >= 1 && numeric <= steps.length) {
      const urlIdx = numeric - 1;
      return {
        index: urlIdx,
        resumedFromSaved: urlIdx > 0 && urlIdx === normalizedSaved,
      };
    }
    const byUrlId = steps.findIndex((s) => s.id === trimmed);
    if (byUrlId >= 0) {
      return {
        index: byUrlId,
        resumedFromSaved: byUrlId > 0 && byUrlId === normalizedSaved,
      };
    }
  }

  return {
    index: normalizedSaved,
    resumedFromSaved: normalizedSaved > 0,
  };
}

export function recordLessonOpened(
  state: LearningProgressState,
  lessonId: string,
  now = new Date().toISOString(),
): LearningProgressState {
  const existing = state.lessons[lessonId];
  const nextRecord: LessonProgressRecord = existing
    ? { ...existing, updatedAt: now }
    : ensureLessonRecord(state, lessonId, now);

  const shouldLog =
    !existing || state.activity[0]?.type !== 'opened' || state.activity[0]?.refId !== lessonId;

  return {
    ...state,
    lastLessonId: lessonId,
    lessons: {
      ...state.lessons,
      [lessonId]: nextRecord,
    },
    activity: shouldLog
      ? prependActivity(state.activity, { type: 'opened', refId: lessonId, at: now })
      : state.activity,
  };
}

export function recordPracticeAnswer(
  state: LearningProgressState,
  lessonId: string,
  stepId: string,
  answer: string,
  totalSteps: number,
  now = new Date().toISOString(),
): LearningProgressState {
  const current = ensureLessonRecord(state, lessonId, now);
  const nextAnswers = {
    ...current.practiceAnswers,
    [stepId]: answer,
  };
  const answeredCount = Object.keys(nextAnswers).length;
  const justCompletedPractice =
    totalSteps > 0 && answeredCount >= totalSteps && current.practiceCompletedAt === null;
  const nextPracticeCompletedAt = justCompletedPractice
    ? now
    : current.practiceCompletedAt;

  const passedCheck =
    current.lastCheckScore !== null && current.lastCheckScore >= PASS_THRESHOLD;
  const justCompletedLesson =
    nextPracticeCompletedAt !== null && passedCheck && current.completedAt === null;

  const nextRecord: LessonProgressRecord = {
    ...current,
    practiceAnswers: nextAnswers,
    practiceCompletedAt: nextPracticeCompletedAt,
    completedAt: justCompletedLesson ? now : current.completedAt,
    updatedAt: now,
  };

  let nextActivity = state.activity;
  if (justCompletedPractice) {
    nextActivity = prependActivity(nextActivity, {
      type: 'practice_completed',
      refId: lessonId,
      at: now,
    });
  }
  if (justCompletedLesson) {
    nextActivity = prependActivity(nextActivity, {
      type: 'lesson_completed',
      refId: lessonId,
      at: now,
      score: current.lastCheckScore ?? undefined,
    });
  }

  return {
    ...state,
    lastLessonId: lessonId,
    lessons: {
      ...state.lessons,
      [lessonId]: nextRecord,
    },
    activity: nextActivity,
  };
}

export function recordCheckAttempt(
  state: LearningProgressState,
  lessonId: string,
  scoreRatio: number,
  wrongIds: string[],
  now = new Date().toISOString(),
): LearningProgressState {
  const clamped = Math.max(0, Math.min(1, scoreRatio));
  const current = ensureLessonRecord(state, lessonId, now);
  const prevBest = current.bestCheckScore ?? 0;
  const passed = clamped >= PASS_THRESHOLD;
  const hasPractice = current.practiceCompletedAt !== null;
  const nowCompleted = hasPractice && passed;
  const wasCompleted =
    hasPractice &&
    current.lastCheckScore !== null &&
    current.lastCheckScore >= PASS_THRESHOLD;

  const nextRecord: LessonProgressRecord = {
    ...current,
    checkAttempts: current.checkAttempts + 1,
    lastCheckScore: clamped,
    bestCheckScore: current.bestCheckScore === null ? clamped : Math.max(prevBest, clamped),
    completedAt: nowCompleted ? current.completedAt ?? now : null,
    updatedAt: now,
    wrongQuestionIds: Array.from(new Set(wrongIds)),
  };

  let nextActivity = prependActivity(state.activity, {
    type: 'check_attempted',
    refId: lessonId,
    at: now,
    score: clamped,
  });

  if (nowCompleted && !wasCompleted) {
    nextActivity = prependActivity(nextActivity, {
      type: 'lesson_completed',
      refId: lessonId,
      at: now,
      score: clamped,
    });
  }

  return {
    ...state,
    lastLessonId: lessonId,
    lessons: {
      ...state.lessons,
      [lessonId]: nextRecord,
    },
    activity: nextActivity,
  };
}

export function recordAssessmentAttempt(
  state: LearningProgressState,
  target: LevelId | 'final',
  scoreRatio: number,
  wrongIds: string[],
  now = new Date().toISOString(),
): LearningProgressState {
  const clamped = Math.max(0, Math.min(1, scoreRatio));
  const passed = clamped >= PASS_THRESHOLD;
  const existing =
    target === 'final' ? state.finalAssessment : state.levelAssessments[target] ?? null;

  const nextRecord: AssessmentRecord = {
    attempts: (existing?.attempts ?? 0) + 1,
    lastScore: clamped,
    bestScore: existing ? Math.max(existing.bestScore, clamped) : clamped,
    passedAt: passed ? existing?.passedAt ?? now : null,
    updatedAt: now,
    wrongQuestionIds: Array.from(new Set(wrongIds)),
  };

  const nextActivity = prependActivity(state.activity, {
    type: 'assessment_attempted',
    refId: target,
    at: now,
    score: clamped,
  });

  if (target === 'final') {
    return {
      ...state,
      finalAssessment: nextRecord,
      activity: nextActivity,
    };
  }

  return {
    ...state,
    levelAssessments: {
      ...state.levelAssessments,
      [target]: nextRecord,
    },
    activity: nextActivity,
  };
}

export function getLessonStatus(
  state: LearningProgressState,
  lessonId: string,
): LessonStatus {
  const meta = getLessonById(lessonId);
  if (meta?.isBacklog) return 'not_started';

  const record = state.lessons[lessonId];
  if (!record) return 'not_started';

  if (record.lastCheckScore !== null && record.lastCheckScore < PASS_THRESHOLD) {
    return 'needs_review';
  }

  if (
    record.practiceCompletedAt !== null &&
    record.lastCheckScore !== null &&
    record.lastCheckScore >= PASS_THRESHOLD
  ) {
    return 'completed';
  }

  return 'in_progress';
}

export function getLevelProgress(
  state: LearningProgressState,
  levelId: LevelId,
): LevelProgressSummary {
  const level = getLevelById(levelId);
  const lessons = getLessonsByLevel(levelId).filter((l) => !l.isBacklog);
  const counts: Record<LessonStatus, number> = {
    not_started: 0,
    in_progress: 0,
    completed: 0,
    needs_review: 0,
  };

  let scoreSum = 0;
  let scoreCount = 0;

  for (const lesson of lessons) {
    const st = getLessonStatus(state, lesson.id);
    counts[st] += 1;
    const score = state.lessons[lesson.id]?.lastCheckScore;
    if (typeof score === 'number') {
      scoreSum += score;
      scoreCount += 1;
    }
  }

  const total = lessons.length;
  const percentCompleted =
    total > 0 ? Math.round((counts.completed / total) * 100) : 0;
  const averageLastScore = scoreCount > 0 ? scoreSum / scoreCount : null;

  const assessmentRecord = state.levelAssessments[levelId] ?? null;
  const requiresAssessment = Boolean(level?.hasLevelAssessment);
  const assessmentPassed = requiresAssessment
    ? assessmentRecord === null
      ? null
      : assessmentRecord.lastScore >= PASS_THRESHOLD
    : null;

  let status: LevelStatus = 'in_progress';
  const allLessonsNotStarted = total > 0 && counts.not_started === total;
  const allLessonsCompleted = total > 0 && counts.completed === total;

  if (counts.needs_review > 0 || assessmentPassed === false) {
    status = 'needs_review';
  } else if (
    allLessonsCompleted &&
    (!requiresAssessment || assessmentPassed === true)
  ) {
    status = 'completed';
  } else if (allLessonsNotStarted && assessmentRecord === null) {
    status = 'not_started';
  } else {
    status = 'in_progress';
  }

  return {
    levelId,
    status,
    counts,
    total,
    percentCompleted,
    averageLastScore,
    assessmentPassed,
    assessmentRecord,
  };
}

export function getOverallProgressOverview(
  state: LearningProgressState,
): OverallProgressOverview {
  const counts: Record<LessonStatus, number> = {
    not_started: 0,
    in_progress: 0,
    completed: 0,
    needs_review: 0,
  };
  const needsReviewLessons: Lesson[] = [];
  const notStartedLessons: Lesson[] = [];
  let scoreSum = 0;
  let scoreCount = 0;

  for (const lesson of LESSONS) {
    if (lesson.isBacklog) continue;
    const st = getLessonStatus(state, lesson.id);
    counts[st] += 1;
    if (st === 'needs_review') needsReviewLessons.push(lesson);
    if (st === 'not_started') notStartedLessons.push(lesson);
    const sc = state.lessons[lesson.id]?.lastCheckScore;
    if (typeof sc === 'number') {
      scoreSum += sc;
      scoreCount += 1;
    }
  }

  const totalLessons =
    counts.not_started + counts.in_progress + counts.completed + counts.needs_review;
  const levelsCompleted = LEARNING_LEVELS.filter(
    (lvl) => getLevelProgress(state, lvl.id).status === 'completed',
  ).length;

  return {
    counts,
    totalLessons,
    percentCompleted:
      totalLessons > 0 ? Math.round((counts.completed / totalLessons) * 100) : 0,
    levelsCompleted,
    totalLevels: LEARNING_LEVELS.length,
    averageLastScore: scoreCount > 0 ? scoreSum / scoreCount : null,
    needsReviewLessons,
    notStartedLessons,
  };
}

export function getRecommendedLesson(
  state: LearningProgressState,
): Lesson | undefined {
  const active = LESSONS.filter((l) => !l.isBacklog);

  const needsReview = active.find((l) => getLessonStatus(state, l.id) === 'needs_review');
  if (needsReview) return needsReview;

  const inProgress = active.find((l) => getLessonStatus(state, l.id) === 'in_progress');
  if (inProgress) return inProgress;

  const readyNotStarted = active.find(
    (l) =>
      getLessonStatus(state, l.id) === 'not_started' &&
      l.prerequisiteIds.every((pid) => getLessonStatus(state, pid) === 'completed'),
  );
  if (readyNotStarted) return readyNotStarted;

  return active.find((l) => getLessonStatus(state, l.id) === 'not_started') ?? active[0];
}

export function getContinueLesson(state: LearningProgressState): Lesson | undefined {
  if (state.lastLessonId) {
    const last = getLessonById(state.lastLessonId);
    if (last && !last.isBacklog && getLessonStatus(state, last.id) !== 'completed') {
      return last;
    }
  }
  return getRecommendedLesson(state);
}

export function getUnmetPrerequisites(
  state: LearningProgressState,
  lessonId: string,
): Lesson[] {
  const lesson = getLessonById(lessonId);
  if (!lesson) return [];
  return lesson.prerequisiteIds
    .map((pid) => getLessonById(pid))
    .filter(
      (p): p is Lesson => p !== undefined && getLessonStatus(state, p.id) !== 'completed',
    );
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} mnt`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder === 0 ? `${hours} jam` : `${hours} jam ${remainder} mnt`;
}

export function collectAllWrongQuestionIds(state: LearningProgressState): string[] {
  const ids = new Set<string>();
  for (const record of Object.values(state.lessons)) {
    for (const qid of record.wrongQuestionIds ?? []) {
      ids.add(qid);
    }
  }
  for (const assessment of Object.values(state.levelAssessments)) {
    if (!assessment) continue;
    for (const qid of assessment.wrongQuestionIds ?? []) {
      ids.add(qid);
    }
  }
  for (const qid of state.finalAssessment?.wrongQuestionIds ?? []) {
    ids.add(qid);
  }
  return Array.from(ids);
}

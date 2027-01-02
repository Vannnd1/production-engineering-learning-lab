import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getLessonsByLevel } from '../../data/lessons';
import {
  createEmptyLearningProgress,
  getContinueLesson,
  getLessonStatus,
  getLevelProgress,
  getRecommendedLesson,
  LEARNING_PROGRESS_KEY,
  readLearningProgress,
  recordAssessmentAttempt,
  recordCheckAttempt,
  recordLessonOpened,
  recordLessonStep,
  recordPracticeAnswer,
  resolveInitialStepIndex,
} from '../learningProgress';

function makeMockStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
    removeItem: (k: string) => map.delete(k),
    clear: () => map.clear(),
  };
}

describe('Learning Progress Engine v4', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { localStorage: makeMockStorage() });
  });

  it('never marks a lesson completed just by opening it', () => {
    let s = createEmptyLearningProgress();
    expect(getLessonStatus(s, 'l1-01')).toBe('not_started');

    s = recordLessonOpened(s, 'l1-01', '2027-01-01T10:00:00Z');
    expect(getLessonStatus(s, 'l1-01')).toBe('in_progress');
    expect(s.lessons['l1-01'].completedAt).toBeNull();
  });

  it('enforces practice completion + >=70% check for Completed and flips on failed retake', () => {
    let s = createEmptyLearningProgress();
    // Passed check WITHOUT completing practice -> still in_progress
    s = recordCheckAttempt(s, 'l1-01', 1.0, [], '2027-01-01T10:01:00Z');
    expect(getLessonStatus(s, 'l1-01')).toBe('in_progress');

    // Finish practice -> now completed
    s = recordPracticeAnswer(s, 'l1-01', 'p1', 'a', 2, '2027-01-01T10:02:00Z');
    s = recordPracticeAnswer(s, 'l1-01', 'p2', 'b', 2, '2027-01-01T10:03:00Z');
    expect(getLessonStatus(s, 'l1-01')).toBe('completed');

    // Failed retake -> needs_review
    s = recordCheckAttempt(s, 'l1-01', 0.33, ['q1', 'q2'], '2027-01-01T10:04:00Z');
    expect(getLessonStatus(s, 'l1-01')).toBe('needs_review');
    expect(s.lessons['l1-01'].bestCheckScore).toBe(1.0);

    // Passing retake at exact 0.7 threshold -> completed again
    s = recordCheckAttempt(s, 'l1-01', 0.7, [], '2027-01-01T10:05:00Z');
    expect(getLessonStatus(s, 'l1-01')).toBe('completed');
    expect(s.lessons['l1-01'].lastCheckScore).toBe(0.7);
  });

  it('enforces Module Assessment for Level 1..4 completion but not Level 0', () => {
    let s = createEmptyLearningProgress();
    for (const l of getLessonsByLevel('level-0')) {
      s = recordPracticeAnswer(s, l.id, 'p1', 'a', 1);
      s = recordCheckAttempt(s, l.id, 0.8, []);
    }
    expect(getLevelProgress(s, 'level-0').status).toBe('completed');
    expect(getLevelProgress(s, 'level-0').assessmentPassed).toBeNull();

    for (const l of getLessonsByLevel('level-1')) {
      s = recordPracticeAnswer(s, l.id, 'p1', 'a', 1);
      s = recordCheckAttempt(s, l.id, 0.9, []);
    }
    const beforeExam = getLevelProgress(s, 'level-1');
    expect(beforeExam.status).toBe('in_progress');
    expect(beforeExam.assessmentPassed).toBeNull();

    s = recordAssessmentAttempt(s, 'level-1', 0.6, ['q-1']);
    expect(getLevelProgress(s, 'level-1').status).toBe('needs_review');

    s = recordAssessmentAttempt(s, 'level-1', 0.8, []);
    expect(getLevelProgress(s, 'level-1').status).toBe('completed');
    expect(getLevelProgress(s, 'level-1').assessmentPassed).toBe(true);
  });

  it('prioritizes needs_review, then in_progress, then ready not_started in recommendations', () => {
    let s = createEmptyLearningProgress();
    expect(getRecommendedLesson(s)?.id).toBe('l0-01');

    s = recordLessonOpened(s, 'l0-02');
    expect(getRecommendedLesson(s)?.id).toBe('l0-02');

    s = recordCheckAttempt(s, 'l1-02', 0.5, ['q1']);
    expect(getRecommendedLesson(s)?.id).toBe('l1-02');
    expect(getContinueLesson(s)?.id).toBe('l1-02');
  });

  it('safely handles corrupt or legacy localStorage values and caps activity log at 20', () => {
    window.localStorage.setItem(LEARNING_PROGRESS_KEY, '{"version":3,"x":1}');
    expect(readLearningProgress()).toEqual(createEmptyLearningProgress());

    window.localStorage.setItem(LEARNING_PROGRESS_KEY, '{not-json');
    expect(readLearningProgress()).toEqual(createEmptyLearningProgress());

    let s = createEmptyLearningProgress();
    for (let i = 0; i < 30; i += 1) {
      s = recordCheckAttempt(s, 'l0-01', 0.8, [], `2027-01-01T10:${String(i).padStart(2, '0')}:00Z`);
    }
    expect(s.activity).toHaveLength(20);
  });

  it('records lastStepId, clamped lastStepIndex, and totalSteps without logging activity or churning on no-op', () => {
    let s = createEmptyLearningProgress();
    s = recordLessonStep(s, 'l0-02', 'concept-2', 4, 11, '2027-01-02T08:00:00Z');
    expect(s.lastLessonId).toBe('l0-02');
    expect(s.lessons['l0-02'].lastStepId).toBe('concept-2');
    expect(s.lessons['l0-02'].lastStepIndex).toBe(4);
    expect(s.lessons['l0-02'].totalSteps).toBe(11);
    expect(s.activity).toHaveLength(0);

    // No-op returns exact same reference
    const same = recordLessonStep(s, 'l0-02', 'concept-2', 4, 11, '2027-01-02T08:01:00Z');
    expect(same).toBe(s);

    // Clamps out-of-range index
    const clamped = recordLessonStep(s, 'l0-02', 'next', 99, 11, '2027-01-02T08:02:00Z');
    expect(clamped.lessons['l0-02'].lastStepIndex).toBe(10);
  });

  it('loads legacy v4 lesson records without step fields safely as nulls', () => {
    window.localStorage.setItem(
      LEARNING_PROGRESS_KEY,
      JSON.stringify({
        version: 4,
        lessons: {
          'l0-02': {
            openedAt: '2027-01-01T00:00:00Z',
            practiceCompletedAt: null,
            practiceAnswers: {},
            checkAttempts: 0,
            lastCheckScore: null,
            bestCheckScore: null,
            completedAt: null,
            updatedAt: '2027-01-01T00:00:00Z',
          },
        },
        levelAssessments: {},
        finalAssessment: null,
        lastLessonId: 'l0-02',
        activity: [],
      }),
    );
    const loaded = readLearningProgress();
    expect(loaded.lessons['l0-02'].openedAt).toBe('2027-01-01T00:00:00Z');
    expect(loaded.lessons['l0-02'].lastStepId).toBeNull();
    expect(loaded.lessons['l0-02'].lastStepIndex).toBeNull();
    expect(loaded.lessons['l0-02'].totalSteps).toBeNull();
  });

  it('resolves initial step index from saved stepId, clamped index, URL ?step=, and completed reset rule', () => {
    const steps = [
      { id: 'objectives' },
      { id: 'visual' },
      { id: 'concept-1' },
      { id: 'concept-2' },
      { id: 'how' },
      { id: 'practice' },
      { id: 'next' },
    ];

    expect(resolveInitialStepIndex(steps, undefined, 'not_started', null)).toEqual({
      index: 0,
      resumedFromSaved: false,
    });

    // Matches saved lastStepId even if index shifted
    const shifted = {
      openedAt: '2027-01-01T00:00:00Z',
      practiceCompletedAt: null,
      practiceAnswers: {},
      checkAttempts: 0,
      lastCheckScore: null,
      bestCheckScore: null,
      completedAt: null,
      updatedAt: '2027-01-01T00:00:00Z',
      lastStepId: 'how',
      lastStepIndex: 2,
      totalSteps: 5,
    };
    expect(resolveInitialStepIndex(steps, shifted, 'in_progress', null)).toEqual({
      index: 4,
      resumedFromSaved: true,
    });

    // Falls back to clamped lastStepIndex when stepId no longer exists
    const missingId = { ...shifted, lastStepId: 'removed-step', lastStepIndex: 99 };
    expect(resolveInitialStepIndex(steps, missingId, 'in_progress', null)).toEqual({
      index: 6,
      resumedFromSaved: true,
    });

    // Prioritizes valid URL ?step= (1-based number or step ID)
    expect(resolveInitialStepIndex(steps, shifted, 'in_progress', '6')).toEqual({
      index: 5,
      resumedFromSaved: false,
    });
    expect(resolveInitialStepIndex(steps, shifted, 'in_progress', '5')).toEqual({
      index: 4,
      resumedFromSaved: true,
    });
    expect(resolveInitialStepIndex(steps, shifted, 'in_progress', 'practice')).toEqual({
      index: 5,
      resumedFromSaved: false,
    });

    // Completed lesson last parked on final step resets to 0 for review
    const finished = { ...shifted, lastStepId: 'next', lastStepIndex: 6 };
    expect(resolveInitialStepIndex(steps, finished, 'completed', null)).toEqual({
      index: 0,
      resumedFromSaved: false,
    });
  });
});

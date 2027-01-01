import { describe, expect, it } from 'vitest';
import type { Lesson, LessonContent } from '../../types/learning';
import { buildLessonSteps } from '../lessonSteps';

function makeLesson(lessonType: Lesson['lessonType']): Lesson {
  return {
    id: 'test-l',
    levelId: 'level-3',
    order: 1,
    code: '3.1',
    title: 'Test',
    summary: 'Summary',
    lessonType,
    estimatedMinutes: 5,
    prerequisiteIds: [],
    keyConcepts: [],
  };
}

function makeContent(overrides: Partial<LessonContent> = {}): LessonContent {
  return {
    lessonId: 'test-l',
    lessonType: 'conceptual',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: [],
    diagramKey: 'pe-sqcd',
    diagramCaption: 'cap',
    objectives: ['o1', 'o2', 'o3'],
    introduction: ['intro'],
    glossary: [],
    technicalExplanation: [{ heading: 'H1', paragraphs: ['p1'] }],
    workflow: [],
    machines: [],
    panasonicContext: { generalNote: 'note' },
    defects: [],
    productionEngineering: {
      summary: 'pe',
      pillars: [],
      scenario: { title: 'sc', situation: 'sit', steps: ['s1'] },
    },
    guidedPractice: {
      title: 'Practice',
      instruction: 'Do it',
      steps: [],
    },
    takeaways: ['t1'],
    ...overrides,
  };
}

describe('buildLessonSteps (10-section template)', () => {
  it('omits How It Works on conceptual lessons without workflow or machines', () => {
    const steps = buildLessonSteps(makeLesson('conceptual'), makeContent(), 3);
    expect(steps[0].section).toBe('objectives');
    expect(steps[steps.length - 1].section).toBe('next');
    expect(steps.some((s) => s.section === 'how')).toBe(false);
    expect(steps.some((s) => s.section === 'check')).toBe(true);
  });

  it('includes How It Works for calculation lessons with formulas and omits check when questionCount is 0', () => {
    const steps = buildLessonSteps(
      makeLesson('calculation'),
      makeContent({
        lessonType: 'calculation',
        formulas: [{ name: 'OEE', expression: 'A × P × Q', variables: ['A'] }],
      }),
      0,
    );
    expect(steps.some((s) => s.section === 'how')).toBe(true);
    expect(steps.some((s) => s.section === 'check')).toBe(false);
  });

  it('expands multiple concept blocks in order with monotonic section numbers', () => {
    const steps = buildLessonSteps(
      makeLesson('technical'),
      makeContent({
        lessonType: 'technical',
        technicalExplanation: [
          { heading: 'A', paragraphs: ['1'] },
          { heading: 'B', paragraphs: ['2'] },
          { heading: 'C', paragraphs: ['3'] },
        ],
        workflow: [{ step: '1', title: 'S1', input: 'i', process: 'p', output: 'o' }],
      }),
      3,
    );
    const conceptSteps = steps.filter((s) => s.section === 'concept');
    expect(conceptSteps.map((s) => s.conceptIndex)).toEqual([0, 1, 2]);
    for (let i = 1; i < steps.length; i += 1) {
      expect(steps[i].sectionNumber).toBeGreaterThanOrEqual(steps[i - 1].sectionNumber);
    }
  });
});

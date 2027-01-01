import { describe, expect, it } from 'vitest';
import {
  buildFinalAssessment,
  buildLevelAssessment,
  QUESTION_BANK,
  scoreAnswers,
} from '../../data/assessment';
import type { KnowledgeQuestion } from '../../data/assessment/types';
import { getLessonById, getLessonsByLevel } from '../../data/lessons';

describe('Assessment framework selectors & scoring', () => {
  it('computes accurate scores and wrong IDs', () => {
    const sample: KnowledgeQuestion[] = [
      {
        id: 't1',
        lessonId: 'l0-01',
        kind: 'Pemahaman Konsep',
        prompt: 'P1',
        options: [
          { id: 'a', label: 'A', feedback: 'ok' },
          { id: 'b', label: 'B', feedback: 'no' },
          { id: 'c', label: 'C', feedback: 'no' },
          { id: 'd', label: 'D', feedback: 'no' },
        ],
        correctOptionId: 'a',
        explanation: 'exp',
      },
      {
        id: 't2',
        lessonId: 'l0-01',
        kind: 'Pemahaman Konsep',
        prompt: 'P2',
        options: [
          { id: 'a', label: 'A', feedback: 'no' },
          { id: 'b', label: 'B', feedback: 'ok' },
          { id: 'c', label: 'C', feedback: 'no' },
          { id: 'd', label: 'D', feedback: 'no' },
        ],
        correctOptionId: 'b',
        explanation: 'exp',
      },
      {
        id: 't3',
        lessonId: 'l0-01',
        kind: 'Pemahaman Konsep',
        prompt: 'P3',
        options: [
          { id: 'a', label: 'A', feedback: 'no' },
          { id: 'b', label: 'B', feedback: 'no' },
          { id: 'c', label: 'C', feedback: 'ok' },
          { id: 'd', label: 'D', feedback: 'no' },
        ],
        correctOptionId: 'c',
        explanation: 'exp',
      },
    ];
    const res = scoreAnswers(sample, { t1: 'a', t2: 'b', t3: 'a' });
    expect(res.correct).toBe(2);
    expect(res.total).toBe(3);
    expect(res.ratio).toBeCloseTo(2 / 3, 5);
    expect(res.wrongIds).toEqual(['t3']);
  });

  it('keeps any populated question bank entries strictly valid', () => {
    const ids = new Set<string>();
    for (const q of QUESTION_BANK) {
      expect(ids.has(q.id), `Duplicate question ID ${q.id}`).toBe(false);
      ids.add(q.id);
      expect(getLessonById(q.lessonId), `Unknown lessonId ${q.lessonId} on ${q.id}`).toBeDefined();
      expect(q.options.some((o) => o.id === q.correctOptionId), `Missing correct option on ${q.id}`).toBe(true);
      for (const opt of q.options) {
        expect(opt.feedback.trim().length, `Empty feedback on ${q.id}:${opt.id}`).toBeGreaterThan(0);
      }
    }
  });

  it('produces deterministic seeded level & final assessments when bank is populated', () => {
    if (QUESTION_BANK.length === 0) return;
    const l1a = buildLevelAssessment('level-1', 42, 10);
    const l1b = buildLevelAssessment('level-1', 42, 10);
    expect(l1a.map((q) => q.id)).toEqual(l1b.map((q) => q.id));
    expect(l1a.length).toBeLessThanOrEqual(10);
    const l1Ids = new Set(getLessonsByLevel('level-1').map((l) => l.id));
    for (const q of l1a) {
      expect(l1Ids.has(q.lessonId)).toBe(true);
    }

    const finA = buildFinalAssessment(99, 20);
    const finB = buildFinalAssessment(99, 20);
    expect(finA.map((q) => q.id)).toEqual(finB.map((q) => q.id));
    expect(finA.length).toBeLessThanOrEqual(20);
  });
});

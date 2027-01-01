import { describe, expect, it } from 'vitest';
import { loadLessonContent } from '../../content/loadLessonContent';
import { LEARNING_LEVELS } from '../../data/learningPath';
import {
  getLessonRoute,
  getLessonsByLevel,
  getNextLessonInPath,
  getPreviousLessonInPath,
  LESSONS,
  resolveLegacyLessonRoute,
} from '../../data/lessons';

describe('6-level, 55-lesson learning path integrity', () => {
  it('defines 6 levels numbered 0..5 with lesson counts [4, 11, 11, 11, 12, 6]', () => {
    expect(LEARNING_LEVELS).toHaveLength(6);
    expect(LEARNING_LEVELS.map((l) => l.number)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(LEARNING_LEVELS.map((l) => getLessonsByLevel(l.id).length)).toEqual([
      4, 11, 11, 11, 12, 6,
    ]);
    expect(LESSONS).toHaveLength(55);
  });

  it('has unique IDs, contiguous order per level, and canonical codes', () => {
    const ids = new Set<string>();
    for (const level of LEARNING_LEVELS) {
      const list = getLessonsByLevel(level.id);
      list.forEach((lesson, idx) => {
        expect(ids.has(lesson.id), `Duplicate ID: ${lesson.id}`).toBe(false);
        ids.add(lesson.id);
        expect(lesson.order).toBe(idx + 1);
        expect(lesson.code).toBe(`${level.number}.${idx + 1}`);
      });
    }
  });

  it('has acyclic prerequisites referencing only earlier lessons in global path order', () => {
    const indexById = new Map(LESSONS.map((l, i) => [l.id, i]));
    LESSONS.forEach((lesson, idx) => {
      for (const prereq of lesson.prerequisiteIds) {
        const prereqIdx = indexById.get(prereq);
        expect(prereqIdx, `Missing prereq ${prereq} on ${lesson.id}`).toBeDefined();
        expect(
          prereqIdx!,
          `Forward/cyclic prereq ${prereq} on ${lesson.id}`,
        ).toBeLessThan(idx);
      }
    });
  });

  it('computes canonical routes, path neighbors, and legacy redirects accurately', () => {
    expect(getLessonRoute('l1-03')).toBe('/learn/refrigerator-manufacturing/l1-03');
    expect(resolveLegacyLessonRoute('m01-l04')).toBe(
      '/learn/refrigerator-manufacturing/l1-06',
    );
    expect(resolveLegacyLessonRoute('m02-l12')).toBe(
      '/learn/industrial-machines-automation/l2-11',
    );
    expect(resolveLegacyLessonRoute('nope')).toBe('/learn');
    expect(getNextLessonInPath('l0-04')?.id).toBe('l1-01');
    expect(getNextLessonInPath('l5-06')).toBeUndefined();
    expect(getPreviousLessonInPath('l0-01')).toBeUndefined();
    expect(getPreviousLessonInPath('l1-01')?.id).toBe('l0-04');
  });

  it('returns undefined cleanly when loading a missing lesson content file', async () => {
    const result = await loadLessonContent('does-not-exist');
    expect(result).toBeUndefined();
  });
});

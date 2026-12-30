import { describe, expect, it } from 'vitest';
import { LESSONS } from '../../data/lessons';
import { VISUAL_COVERAGE_AUDIT } from '../../data/visuals/coverageAudit';

describe('Visual coverage audit across all 48 lessons', () => {
  it('covers every lesson in LESSONS with an implemented dedicated visual', () => {
    expect(VISUAL_COVERAGE_AUDIT).toHaveLength(LESSONS.length);
    const lessonIds = new Set(LESSONS.map((l) => l.id));
    const auditedIds = new Set(VISUAL_COVERAGE_AUDIT.map((e) => e.lessonId));
    expect(auditedIds).toEqual(lessonIds);

    const pending = VISUAL_COVERAGE_AUDIT.filter((e) => e.implementationStatus !== 'Implemented');
    expect(pending).toHaveLength(0);
  });

  it('assigns unique primary diagram keys to all 48 lessons', () => {
    const uniqueKeys = new Set(VISUAL_COVERAGE_AUDIT.map((e) => e.diagramKey));
    expect(uniqueKeys.size).toBe(48);
  });
});

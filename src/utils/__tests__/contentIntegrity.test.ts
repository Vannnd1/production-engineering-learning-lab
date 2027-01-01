import { describe, expect, it } from 'vitest';
import {
  hasLessonContentFile,
  loadLessonContent,
} from '../../content/loadLessonContent';
import { getLessonQuestions } from '../../data/assessment';
import { LESSONS } from '../../data/lessons';
import type { DiagramKey } from '../../types/learning';

const ALL_DIAGRAM_KEYS = new Set<DiagramKey>([
  'learning-roadmap',
  'pmi-flow',
  'refrigeration-cycle',
  'fridge-components',
  'inner-liner-thermoforming',
  'vacuum-forming',
  'liner-assembly',
  'sheet-metal',
  'cabinet-cross-section',
  'pu-foaming',
  'door-assembly',
  'final-assembly',
  'quality-testing',
  'packing-flow',
  'machine-anatomy',
  'machine-classification',
  'power-transmission',
  'electric-motor',
  'pneumatic-system',
  'hydraulic-system',
  'sensors-actuators',
  'plc-scan-cycle',
  'hmi-monitoring',
  'automation-layers',
  'machine-safety',
  'troubleshooting-compare',
  'pe-sqcd',
  'production-flow-wip',
  'productivity-efficiency',
  'cycle-takt-lead',
  'capacity-utilization',
  'downtime-timeline',
  'bottleneck-conveyor',
  'line-balancing-visual',
  'oee-dashboard',
  'kpi-map',
  'fishbone-pareto',
  'kaizen-pdca',
  'production-control-cycle',
  'production-gantt',
  'production-monitoring-board',
  'production-control-dashboard',
  'data-collection-flow',
  'maintenance-strategy',
  'preventive-maintenance-map',
  'corrective-maintenance-flow',
  'maintenance-schedule-wo',
  'work-order-lifecycle',
  'mtbf-mttr-timeline',
  'maintenance-documentation-flow',
  'loto-concept',
]);

describe('Content integrity across authored lessons', () => {
  it('validates schema, guided practice, diagrams, and >=3 questions for every authored lesson', async () => {
    const usedDiagrams = new Set<string>();
    let authoredCount = 0;

    for (const lesson of LESSONS) {
      if (!hasLessonContentFile(lesson.id)) continue;
      authoredCount += 1;

      const content = await loadLessonContent(lesson.id);
      expect(content, `Failed loading ${lesson.id}`).toBeDefined();
      if (!content) continue;

      expect(content.lessonId, `lessonId mismatch on ${lesson.id}`).toBe(lesson.id);
      expect(content.lessonType, `lessonType mismatch on ${lesson.id}`).toBe(
        lesson.lessonType,
      );
      expect(content.objectives.length, `objectives < 3 on ${lesson.id}`).toBeGreaterThanOrEqual(3);
      expect(content.tldr?.length ?? 0, `tldr < 3 on ${lesson.id}`).toBeGreaterThanOrEqual(3);
      expect(content.analogy?.title, `missing analogy on ${lesson.id}`).toBeTruthy();
      expect(
        content.industrialApplication?.length ?? 0,
        `missing industrialApplication on ${lesson.id}`,
      ).toBeGreaterThanOrEqual(2);
      expect(
        content.guidedPractice.steps.length,
        `guidedPractice < 2 steps on ${lesson.id}`,
      ).toBeGreaterThanOrEqual(2);

      for (const step of content.guidedPractice.steps) {
        if (step.kind === 'choice') {
          expect(
            step.options.some((o) => o.id === step.correctOptionId),
            `invalid correctOptionId on ${lesson.id}:${step.id}`,
          ).toBe(true);
          for (const opt of step.options) {
            expect(opt.feedback.trim().length, `empty feedback on ${lesson.id}:${step.id}:${opt.id}`).toBeGreaterThan(0);
          }
        } else if (step.kind === 'numeric') {
          expect(step.tolerance, `negative tolerance on ${lesson.id}:${step.id}`).toBeGreaterThanOrEqual(0);
          expect(step.solution.length, `empty solution on ${lesson.id}:${step.id}`).toBeGreaterThan(0);
        } else if (step.kind === 'confirm') {
          expect(step.checklist.length, `empty checklist on ${lesson.id}:${step.id}`).toBeGreaterThan(0);
          expect(step.simulationRoute.startsWith('/'), `bad route on ${lesson.id}:${step.id}`).toBe(true);
        }
      }

      expect(
        ALL_DIAGRAM_KEYS.has(content.diagramKey),
        `unknown diagramKey ${content.diagramKey} on ${lesson.id}`,
      ).toBe(true);
      usedDiagrams.add(content.diagramKey);
      if (content.secondaryDiagramKey) {
        expect(ALL_DIAGRAM_KEYS.has(content.secondaryDiagramKey)).toBe(true);
        usedDiagrams.add(content.secondaryDiagramKey);
      }
      for (const item of content.visualGallery ?? []) {
        expect(
          ALL_DIAGRAM_KEYS.has(item.key),
          `unknown gallery key ${item.key} on ${lesson.id}`,
        ).toBe(true);
        usedDiagrams.add(item.key);
      }

      const qs = getLessonQuestions(lesson.id);
      expect(qs.length, `expected >= 3 questions for ${lesson.id}, got ${qs.length}`).toBeGreaterThanOrEqual(3);
      for (const q of qs) {
        expect(q.options).toHaveLength(4);
        expect(q.options.some((o) => o.id === q.correctOptionId)).toBe(true);
        for (const opt of q.options) {
          expect(opt.feedback.trim().length, `empty option feedback on ${q.id}:${opt.id}`).toBeGreaterThan(0);
        }
      }
    }

    expect(authoredCount).toBe(55);
    expect(usedDiagrams.size).toBe(ALL_DIAGRAM_KEYS.size);
  });
});

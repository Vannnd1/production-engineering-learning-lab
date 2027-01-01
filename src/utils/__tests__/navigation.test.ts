import { describe, expect, it } from 'vitest';
import { NAV_ITEMS } from '../../components/layout/AppSidebar';
import { loadLessonContent } from '../../content/loadLessonContent';
import { IMPROVEMENT_SCENARIOS } from '../../data/improvementScenarios';
import { getLessonById, getLessonRoute, LESSONS } from '../../data/lessons';
import { PRACTICE_ITEMS } from '../../data/practiceCatalog';
import { REFERENCE_SOURCES } from '../../data/references';
import { APP_ROUTE_PATHS } from '../../routes';
import { buildBaseSearchIndex, filterSearchItems } from '../globalSearchIndex';

describe('Navigation, routes & cross-reference integrity', () => {
  const staticRoutes = new Set(APP_ROUTE_PATHS);

  it('exposes exactly the 6 requested primary navigation items', () => {
    expect(NAV_ITEMS.map((n) => n.to)).toEqual([
      '/',
      '/learn',
      '/practice',
      '/assessment',
      '/pocket-guide',
      '/resources',
    ]);
    expect(NAV_ITEMS.map((n) => n.label)).toEqual([
      'Dashboard',
      'Learning Path',
      'Practice Lab',
      'Assessment',
      'Pocket Guide',
      'Resources',
    ]);
  });

  it('keeps every practice catalog route and lesson link valid', () => {
    for (const item of PRACTICE_ITEMS) {
      expect(staticRoutes.has(item.route), `Unknown practice route: ${item.route}`).toBe(true);
      for (const lid of [...item.relatedLessonIds, ...item.recommendedAfterLessonIds]) {
        expect(getLessonById(lid), `Unknown lesson ${lid} in practice ${item.id}`).toBeDefined();
      }
      if (item.level5LessonId) {
        expect(getLessonById(item.level5LessonId)).toBeDefined();
      }
    }
  });

  it('keeps every reference source and improvement scenario aligned to canonical lesson IDs', () => {
    for (const ref of REFERENCE_SOURCES) {
      for (const lid of ref.relatedLessonIds) {
        expect(getLessonById(lid), `Unknown ref lesson ${lid} in ${ref.id}`).toBeDefined();
      }
    }
    for (const sc of IMPROVEMENT_SCENARIOS) {
      for (const link of sc.relatedLinks ?? []) {
        if (link.to.startsWith('/learn/')) {
          const match = link.to.match(/\/learn\/[^/]+\/([^/]+)$/);
          expect(match, `Scenario link is not canonical /learn/...: ${link.to}`).toBeTruthy();
          if (match) {
            expect(getLessonById(match[1]), `Unknown scenario lesson ${match[1]}`).toBeDefined();
          }
        } else {
          const basePath = link.to.split('#')[0];
          expect(staticRoutes.has(basePath), `Unknown scenario link route: ${link.to}`).toBe(true);
        }
      }
    }
  });

  it('keeps global search lesson routes identical to getLessonRoute(id)', () => {
    const items = buildBaseSearchIndex().filter((i) => i.category === 'Lessons');
    expect(items).toHaveLength(LESSONS.length);
    for (const lesson of LESSONS) {
      const found = items.find((i) => i.id === `lesson-${lesson.id}`);
      expect(found?.route).toBe(getLessonRoute(lesson.id));
    }
    const oeeHits = filterSearchItems(buildBaseSearchIndex(), 'OEE');
    expect(oeeHits.some((r) => r.route.includes('oee'))).toBe(true);
    expect(filterSearchItems(buildBaseSearchIndex(), 'zzzz-tidak-ada-xyz')).toHaveLength(0);
  });

  it('ensures every relatedLab and confirm simulationRoute inside lessons points to a valid static route', async () => {
    for (const lesson of LESSONS) {
      const content = await loadLessonContent(lesson.id);
      if (!content) continue;
      if (content.relatedLab) {
        expect(
          staticRoutes.has(content.relatedLab.to),
          `Invalid relatedLab route ${content.relatedLab.to} on ${lesson.id}`,
        ).toBe(true);
      }
      for (const step of content.guidedPractice.steps) {
        if (step.kind === 'confirm') {
          expect(
            staticRoutes.has(step.simulationRoute),
            `Invalid simulationRoute ${step.simulationRoute} on ${lesson.id}:${step.id}`,
          ).toBe(true);
        }
      }
    }
  });
});

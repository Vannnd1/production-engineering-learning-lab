import { beforeAll, describe, expect, it } from 'vitest';
import { loadAnyLessonContent } from '../../data/lessonContentLoader';
import { LESSONS } from '../../data/lessons';
import type { LessonContent } from '../../types/learning';
import {
  buildLessonSlides,
  clampSlideIndex,
  resolveLessonVisuals,
} from '../lessonSlides';

const ALL_CONTENT: Record<string, LessonContent> = {};

beforeAll(async () => {
  for (const lesson of LESSONS) {
    const content = await loadAnyLessonContent(lesson.id);
    if (content) {
      ALL_CONTENT[lesson.id] = content;
    }
  }
});

describe('lessonSlides presentation builder', () => {
  it('builds 4 to 7 non-empty slides for every single lesson across all 4 modules', () => {
    expect(LESSONS).toHaveLength(26);
    for (const lesson of LESSONS) {
      const content = ALL_CONTENT[lesson.id];
      expect(content).toBeDefined();
      const slides = buildLessonSlides(lesson, content);
      expect(slides.length).toBeGreaterThanOrEqual(4);
      expect(slides.length).toBeLessThanOrEqual(7);
      expect(slides[0].kind).toBe('overview');
      expect(slides[slides.length - 1].kind).toBe('check');

      const ids = new Set(slides.map((s) => s.id));
      expect(ids.size).toBe(slides.length);
      for (const slide of slides) {
        expect(slide.title.trim().length).toBeGreaterThan(0);
        expect(slide.navLabel.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('preserves every visualGallery item across slides, including lessons with 4 visuals (m04-l03)', () => {
    for (const lesson of LESSONS) {
      const content = ALL_CONTENT[lesson.id];
      const expectedKeys = resolveLessonVisuals(content).map((v) => v.key);
      const slides = buildLessonSlides(lesson, content);
      const renderedKeys = slides
        .flatMap((s) =>
          s.kind === 'overview'
            ? [s.visual.key]
            : s.kind === 'concept' && s.visual
              ? [s.visual.key]
              : [],
        );
      expect(renderedKeys).toEqual(expectedKeys);
    }

    const m04l03 = LESSONS.find((l) => l.id === 'm04-l03')!;
    const slides = buildLessonSlides(m04l03, ALL_CONTENT['m04-l03']);
    const conceptSlidesWithVisuals = slides.filter(
      (s) => s.kind === 'concept' && Boolean(s.visual),
    );
    expect(conceptSlidesWithVisuals).toHaveLength(3);
  });

  it('falls back to diagramKey and secondaryDiagramKey when visualGallery is omitted', () => {
    const lesson = LESSONS[0];
    const base = ALL_CONTENT[lesson.id];
    const noGallery: LessonContent = {
      ...base,
      visualGallery: undefined,
      secondaryDiagramKey: 'pmi-flow',
      secondaryDiagramCaption: 'Fallback caption',
    };
    const visuals = resolveLessonVisuals(noGallery);
    expect(visuals).toHaveLength(2);
    expect(visuals[0].key).toBe(base.diagramKey);
    expect(visuals[1].key).toBe('pmi-flow');
  });

  it('omits the process slide when both workflow and machines are empty', () => {
    const m03l01 = LESSONS.find((l) => l.id === 'm03-l01')!;
    const slides = buildLessonSlides(m03l01, ALL_CONTENT['m03-l01']);
    expect(slides.some((s) => s.kind === 'process')).toBe(false);

    const m01l01 = LESSONS.find((l) => l.id === 'm01-l01')!;
    const slidesWithProcess = buildLessonSlides(m01l01, ALL_CONTENT['m01-l01']);
    expect(slidesWithProcess.some((s) => s.kind === 'process')).toBe(true);
  });

  it('clamps slide index safely on lesson change or invalid bounds', () => {
    expect(clampSlideIndex(-2, 5)).toBe(0);
    expect(clampSlideIndex(9, 4)).toBe(3);
    expect(clampSlideIndex(2, 5)).toBe(2);
    expect(clampSlideIndex(0, 0)).toBe(0);
  });
});

import type { LessonContent } from '../../types/learning';

type PartLoader = () => Promise<LessonContent[]>;

const PART_LOADERS: Record<string, PartLoader> = {
  'm01-l01': () => import('./part1').then((m) => m.MODULE_01_PART_1),
  'm01-l02': () => import('./part1').then((m) => m.MODULE_01_PART_1),
  'm01-l03': () => import('./part1').then((m) => m.MODULE_01_PART_1),
  'm01-l04': () => import('./part2').then((m) => m.MODULE_01_PART_2),
  'm01-l05': () => import('./part2').then((m) => m.MODULE_01_PART_2),
  'm01-l06': () => import('./part2').then((m) => m.MODULE_01_PART_2),
  'm01-l07': () => import('./part3').then((m) => m.MODULE_01_PART_3),
  'm01-l08': () => import('./part3').then((m) => m.MODULE_01_PART_3),
  'm01-l09': () => import('./part3').then((m) => m.MODULE_01_PART_3),
  'm01-l10': () => import('./part4').then((m) => m.MODULE_01_PART_4),
  'm01-l11': () => import('./part4').then((m) => m.MODULE_01_PART_4),
  'm01-l12': () => import('./part4').then((m) => m.MODULE_01_PART_4),
};

const contentCache = new Map<string, LessonContent>();

export function getCachedLessonContent(lessonId: string): LessonContent | undefined {
  return contentCache.get(lessonId);
}

/**
 * Dynamically imports only the chunk containing the requested lesson,
 * keeping initial bundle size lean as more modules are added.
 */
export async function loadLessonContent(
  lessonId: string,
): Promise<LessonContent | undefined> {
  const cached = contentCache.get(lessonId);
  if (cached) return cached;

  const loader = PART_LOADERS[lessonId];
  if (!loader) return undefined;

  const items = await loader();
  for (const item of items) {
    contentCache.set(item.lessonId, item);
  }
  return contentCache.get(lessonId);
}

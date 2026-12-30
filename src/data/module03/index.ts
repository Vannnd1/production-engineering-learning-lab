import type { LessonContent } from '../../types/learning';

type PartLoader = () => Promise<LessonContent[]>;

const PART_LOADERS: Record<string, PartLoader> = {
  'm03-l01': () => import('./part1').then((m) => m.MODULE_03_PART_1),
  'm03-l02': () => import('./part1').then((m) => m.MODULE_03_PART_1),
  'm03-l03': () => import('./part1').then((m) => m.MODULE_03_PART_1),
  'm03-l04': () => import('./part2').then((m) => m.MODULE_03_PART_2),
  'm03-l05': () => import('./part2').then((m) => m.MODULE_03_PART_2),
  'm03-l06': () => import('./part2').then((m) => m.MODULE_03_PART_2),
  'm03-l07': () => import('./part3').then((m) => m.MODULE_03_PART_3),
  'm03-l08': () => import('./part3').then((m) => m.MODULE_03_PART_3),
  'm03-l09': () => import('./part3').then((m) => m.MODULE_03_PART_3),
  'm03-l10': () => import('./part4').then((m) => m.MODULE_03_PART_4),
  'm03-l11': () => import('./part4').then((m) => m.MODULE_03_PART_4),
  'm03-l12': () => import('./part4').then((m) => m.MODULE_03_PART_4),
};

const contentCache = new Map<string, LessonContent>();

export function getCachedModule03Content(lessonId: string): LessonContent | undefined {
  return contentCache.get(lessonId);
}

export async function loadModule03Content(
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

import type { LessonContent } from '../types/learning';

type LessonModuleExport = { default: LessonContent };

const lessonModules = import.meta.glob<LessonModuleExport>('./lessons/*.ts');

const contentCache = new Map<string, LessonContent>();

function getModulePath(lessonId: string): string {
  return `./lessons/${lessonId}.ts`;
}

export function hasLessonContentFile(lessonId: string): boolean {
  return getModulePath(lessonId) in lessonModules;
}

export function getCachedLessonContent(lessonId: string): LessonContent | undefined {
  return contentCache.get(lessonId);
}

export async function loadLessonContent(
  lessonId: string,
): Promise<LessonContent | undefined> {
  const cached = contentCache.get(lessonId);
  if (cached) return cached;

  const loader = lessonModules[getModulePath(lessonId)];
  if (!loader) return undefined;

  const mod = await loader();
  if (!mod?.default) return undefined;

  contentCache.set(lessonId, mod.default);
  return mod.default;
}

export function listAvailableLessonContentIds(): string[] {
  return Object.keys(lessonModules)
    .map((key) => key.replace('./lessons/', '').replace('.ts', ''))
    .sort();
}

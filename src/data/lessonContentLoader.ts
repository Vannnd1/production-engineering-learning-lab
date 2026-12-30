import type { LessonContent } from '../types/learning';
import { getCachedLessonContent as getCachedM01, loadLessonContent as loadM01 } from './module01';
import { getCachedModule02Content as getCachedM02, loadModule02Content as loadM02 } from './module02';
import { getCachedModule03Content as getCachedM03, loadModule03Content as loadM03 } from './module03';
import { getCachedModule04Content as getCachedM04, loadModule04Content as loadM04 } from './module04';

export function getCachedAnyLessonContent(lessonId: string): LessonContent | undefined {
  if (lessonId.startsWith('m01-')) return getCachedM01(lessonId);
  if (lessonId.startsWith('m02-')) return getCachedM02(lessonId);
  if (lessonId.startsWith('m03-')) return getCachedM03(lessonId);
  if (lessonId.startsWith('m04-')) return getCachedM04(lessonId);
  return undefined;
}

export async function loadAnyLessonContent(
  lessonId: string,
): Promise<LessonContent | undefined> {
  if (lessonId.startsWith('m01-')) return loadM01(lessonId);
  if (lessonId.startsWith('m02-')) return loadM02(lessonId);
  if (lessonId.startsWith('m03-')) return loadM03(lessonId);
  if (lessonId.startsWith('m04-')) return loadM04(lessonId);
  return undefined;
}

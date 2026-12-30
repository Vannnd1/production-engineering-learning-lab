import { getLessonsByModuleId, LESSONS } from '../data/lessons';
import { LEARNING_MODULES } from '../data/modules';
import type {
  LearningModule,
  ModuleProgressSummary,
  ModuleStatus,
  ProgressStorageSchema,
} from '../types/learning';

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} mnt`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder === 0 ? `${hours} jam` : `${hours} jam ${remainder} mnt`;
}

export function getModuleProgressSummary(
  mod: LearningModule,
  completedLessonIds: string[] = [],
): ModuleProgressSummary {
  const lessons = getLessonsByModuleId(mod.id);
  const completedSet = new Set(completedLessonIds);
  const totalTopics = lessons.length;

  if (mod.hasFullContent) {
    const completedCount = lessons.filter((l) => completedSet.has(l.id)).length;
    const derivedStatus: ModuleStatus =
      completedCount === 0
        ? 'not_started'
        : completedCount >= totalTopics
          ? 'completed'
          : 'in_progress';

    return {
      moduleId: mod.id,
      moduleNumber: mod.number,
      shortTitle: mod.shortTitle,
      totalTopics,
      completedCount,
      introducedCount: completedCount,
      inProgressCount: derivedStatus === 'in_progress' ? totalTopics - completedCount : 0,
      plannedCount: Math.max(0, totalTopics - completedCount),
      status: derivedStatus,
      isInitiallyStudied: false,
      exposurePercent:
        totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0,
      hasFullContent: true,
    };
  }

  const introducedCount = lessons.filter((l) => l.status === 'introduced').length;
  const inProgressCount = lessons.filter((l) => l.status === 'in_progress').length;
  const plannedCount = lessons.filter((l) => l.status === 'planned').length;

  return {
    moduleId: mod.id,
    moduleNumber: mod.number,
    shortTitle: mod.shortTitle,
    totalTopics,
    completedCount: 0,
    introducedCount,
    inProgressCount,
    plannedCount,
    status: mod.status,
    isInitiallyStudied: mod.isInitiallyStudied,
    exposurePercent:
      totalTopics > 0 ? Math.round((introducedCount / totalTopics) * 100) : 0,
    hasFullContent: false,
  };
}

export function getOverallProgressSnapshot(progress?: ProgressStorageSchema) {
  const completedIds = progress?.completedLessonIds ?? [];
  const summaries = LEARNING_MODULES.map((mod) =>
    getModuleProgressSummary(mod, completedIds),
  );

  const totalModules = LEARNING_MODULES.length;
  const completedModules = summaries.filter((s) => s.status === 'completed').length;
  const inProgressModules = summaries.filter((s) => s.status === 'in_progress').length;
  const notStartedModules = summaries.filter((s) => s.status === 'not_started').length;

  const totalTopics = LESSONS.length;
  const completedStage2Lessons = summaries
    .filter((s) => s.hasFullContent)
    .reduce((sum, s) => sum + s.completedCount, 0);
  const totalStage2Lessons = summaries
    .filter((s) => s.hasFullContent)
    .reduce((sum, s) => sum + s.totalTopics, 0);
  const introducedInitialTopics = summaries
    .filter((s) => !s.hasFullContent)
    .reduce((sum, s) => sum + s.introducedCount, 0);

  const trackedProgressCount = completedStage2Lessons + introducedInitialTopics;
  const plannedTopics = Math.max(0, totalTopics - trackedProgressCount);
  const totalEstimatedMinutes = LEARNING_MODULES.reduce(
    (sum, m) => sum + m.estimatedMinutes,
    0,
  );

  // Determine Continue Learning route: last accessed lesson first, otherwise next incomplete Stage 2 lesson
  const mod01 = LEARNING_MODULES[0];
  const mod01Lessons = getLessonsByModuleId(mod01.id);
  const completedSet = new Set(completedIds);
  const nextMod01Lesson =
    mod01Lessons.find((l) => !completedSet.has(l.id)) ?? mod01Lessons[0];

  let continueHref = `/modules/${mod01.slug}/${nextMod01Lesson.id}`;
  let continueModule = mod01;
  let continueLessonTitle = `${nextMod01Lesson.code} ${nextMod01Lesson.title}`;

  if (progress?.lastAccessedModuleSlug && progress.lastAccessedLessonId) {
    const lastMod = LEARNING_MODULES.find(
      (m) => m.slug === progress.lastAccessedModuleSlug,
    );
    const lastLesson = LESSONS.find((l) => l.id === progress.lastAccessedLessonId);
    if (lastMod && lastLesson) {
      continueModule = lastMod;
      continueHref = lastMod.hasFullContent
        ? `/modules/${lastMod.slug}/${lastLesson.id}`
        : `/modules/${lastMod.slug}`;
      continueLessonTitle = `${lastLesson.code} ${lastLesson.title}`;
    }
  }

  return {
    summaries,
    totalModules,
    completedModules,
    inProgressModules,
    notStartedModules,
    totalTopics,
    completedStage2Lessons,
    totalStage2Lessons,
    introducedTopics: trackedProgressCount,
    plannedTopics,
    exposurePercent:
      totalTopics > 0 ? Math.round((trackedProgressCount / totalTopics) * 100) : 0,
    totalEstimatedMinutes,
    continueTarget: continueModule,
    continueHref,
    continueLessonTitle,
  };
}

import type { ProgressStorageSchema, UserPreferences } from '../types/learning';

export const PREFERENCES_STORAGE_KEY = 'pe-lab:preferences:v1';
export const PROGRESS_STORAGE_KEY = 'pe-lab:progress:v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'light',
  sidebarCollapsed: false,
  modulesViewMode: 'grid',
};

export const DEFAULT_PROGRESS: ProgressStorageSchema = {
  version: 2,
  updatedAt: null,
  completedLessonIds: [],
  lastAccessedLessonId: null,
  lastAccessedModuleSlug: null,
};

export function readPreferences(): UserPreferences {
  try {
    const raw = window.localStorage.getItem(PREFERENCES_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      theme:
        parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system'
          ? parsed.theme
          : DEFAULT_PREFERENCES.theme,
      sidebarCollapsed:
        typeof parsed.sidebarCollapsed === 'boolean'
          ? parsed.sidebarCollapsed
          : DEFAULT_PREFERENCES.sidebarCollapsed,
      modulesViewMode:
        parsed.modulesViewMode === 'grid' || parsed.modulesViewMode === 'list'
          ? parsed.modulesViewMode
          : DEFAULT_PREFERENCES.modulesViewMode,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function writePreferences(prefs: UserPreferences): void {
  try {
    window.localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully.
  }
}

export function clearPreferences(): void {
  try {
    window.localStorage.removeItem(PREFERENCES_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully.
  }
}

/**
 * Safely reads Stage 2 learning progress from Local Storage.
 * Handles migration from any earlier v1 structure without touching preferences.
 */
export function readProgress(): ProgressStorageSchema {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Record<string, unknown>;

    if (parsed.version === 2) {
      return {
        version: 2,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
        completedLessonIds: Array.isArray(parsed.completedLessonIds)
          ? parsed.completedLessonIds.filter((id): id is string => typeof id === 'string')
          : [],
        lastAccessedLessonId:
          typeof parsed.lastAccessedLessonId === 'string'
            ? parsed.lastAccessedLessonId
            : null,
        lastAccessedModuleSlug:
          typeof parsed.lastAccessedModuleSlug === 'string'
            ? parsed.lastAccessedModuleSlug
            : null,
      };
    }

    // Migrate legacy v1 shape safely if present.
    const legacyCompleted: string[] = [];
    if (parsed.modules && typeof parsed.modules === 'object') {
      Object.values(parsed.modules as Record<string, { masteredLessonIds?: unknown }>).forEach(
        (entry) => {
          if (Array.isArray(entry?.masteredLessonIds)) {
            entry.masteredLessonIds.forEach((id) => {
              if (typeof id === 'string') legacyCompleted.push(id);
            });
          }
        },
      );
    }

    return {
      version: 2,
      updatedAt: null,
      completedLessonIds: Array.from(new Set(legacyCompleted)),
      lastAccessedLessonId: null,
      lastAccessedModuleSlug: null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function writeProgress(progress: ProgressStorageSchema): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully.
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully.
  }
}

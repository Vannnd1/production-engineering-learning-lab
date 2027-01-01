import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  BACKUP_APP_ID,
  BACKUP_VERSION,
  restoreBackupCategories,
  validateBackupJson,
} from '../backupRestore';

function makeMockStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
    removeItem: (k: string) => map.delete(k),
    clear: () => map.clear(),
  };
}

describe('Backup & Restore validation (backward compatible)', () => {
  beforeEach(() => {
    vi.stubGlobal('window', {
      localStorage: makeMockStorage(),
      sessionStorage: makeMockStorage(),
    });
  });

  it('accepts valid Stage 9 backup and Stage 8 backup (without Stage 9 keys)', () => {
    const stage8 = JSON.stringify({
      appId: BACKUP_APP_ID,
      backupVersion: BACKUP_VERSION,
      exportedAt: '2026-12-30T10:00:00Z',
      dataKeys: ['pe-lab:progress:v1'],
      data: {
        progress: { version: 2, completedLessonIds: ['m01-l01'] },
      },
    });
    const r8 = validateBackupJson(stage8);
    expect(r8.ok).toBe(true);
    expect(r8.availableCategories).toEqual(['progress']);

    const stage9 = JSON.stringify({
      appId: BACKUP_APP_ID,
      backupVersion: BACKUP_VERSION,
      exportedAt: '2026-12-30T12:00:00Z',
      dataKeys: ['pe-lab:progress:v1', 'pe-lab:flashcards:v1'],
      data: {
        progress: { version: 2, completedLessonIds: ['m01-l01'] },
        flashcards: { version: 1, cards: {}, reviewedDates: [] },
      },
    });
    const r9 = validateBackupJson(stage9);
    expect(r9.ok).toBe(true);
    expect(r9.availableCategories).toEqual(['progress', 'flashcards']);
  });

  it('rejects corrupt JSON, wrong appId, unsupported version, unknown key, and invalid shape', () => {
    expect(validateBackupJson('{broken').ok).toBe(false);
    expect(
      validateBackupJson(
        JSON.stringify({ appId: 'other-app', backupVersion: 1, data: { progress: {} } }),
      ).ok,
    ).toBe(false);
    expect(
      validateBackupJson(
        JSON.stringify({ appId: BACKUP_APP_ID, backupVersion: 99, data: { progress: {} } }),
      ).ok,
    ).toBe(false);
    expect(
      validateBackupJson(
        JSON.stringify({ appId: BACKUP_APP_ID, backupVersion: 1, data: { mysteryKey: {} } }),
      ).ok,
    ).toBe(false);
    expect(
      validateBackupJson(
        JSON.stringify({ appId: BACKUP_APP_ID, backupVersion: 1, data: { quizHistory: {} } }),
      ).ok,
    ).toBe(false);
  });

  it('restores only selected categories and preserves untouched keys', () => {
    window.localStorage.setItem('pe-lab:quiz-history:v1', JSON.stringify([{ id: 'orig' }]));
    const parsed = validateBackupJson(
      JSON.stringify({
        appId: BACKUP_APP_ID,
        backupVersion: 1,
        exportedAt: '2026-12-30T12:00:00Z',
        dataKeys: ['pe-lab:learning-progress:v4', 'pe-lab:quiz-history:v1'],
        data: {
          progress: { version: 4, lessons: { 'l0-01': { openedAt: '2027-01-01T00:00:00Z' } } },
          quizHistory: [{ id: 'new' }],
        },
      }),
    );
    expect(parsed.ok).toBe(true);
    const out = restoreBackupCategories(parsed.payload!, ['progress']);
    expect(out.restoredCount).toBe(1);
    expect(out.snapshotSaved).toBe(true);
    expect(
      JSON.parse(window.localStorage.getItem('pe-lab:learning-progress:v4')!),
    ).toEqual({
      version: 4,
      lessons: { 'l0-01': { openedAt: '2027-01-01T00:00:00Z' } },
    });
    // Untouched category remains intact!
    expect(JSON.parse(window.localStorage.getItem('pe-lab:quiz-history:v1')!)).toEqual([
      { id: 'orig' },
    ]);
  });
});

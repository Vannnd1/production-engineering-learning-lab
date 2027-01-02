import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clearQuizDraft,
  QUIZ_DRAFTS_STORAGE_KEY,
  readQuizDraft,
  writeQuizDraft,
} from '../quizDraftStorage';

function makeMockStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
    removeItem: (k: string) => map.delete(k),
    clear: () => map.clear(),
  };
}

describe('quizDraftStorage (sessionStorage)', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { sessionStorage: makeMockStorage() });
  });

  it('round-trips index and answers per draft key', () => {
    writeQuizDraft('lesson:l0-02', { index: 1, answers: { q1: 'a', q2: 'c' } });
    expect(readQuizDraft('lesson:l0-02')).toEqual({
      index: 1,
      answers: { q1: 'a', q2: 'c' },
    });
  });

  it('clears only the targeted draft key while preserving other drafts', () => {
    writeQuizDraft('lesson:l0-02', { index: 1, answers: { q1: 'a' } });
    writeQuizDraft('level:level-1', { index: 3, answers: { q9: 'b' } });

    clearQuizDraft('lesson:l0-02');
    expect(readQuizDraft('lesson:l0-02')).toBeNull();
    expect(readQuizDraft('level:level-1')).toEqual({
      index: 3,
      answers: { q9: 'b' },
    });
  });

  it('returns null safely when missing or corrupted', () => {
    expect(readQuizDraft('missing')).toBeNull();
    window.sessionStorage.setItem(QUIZ_DRAFTS_STORAGE_KEY, '{bad-json');
    expect(readQuizDraft('lesson:l0-02')).toBeNull();
  });
});

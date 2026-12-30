import { describe, expect, it } from 'vitest';
import { FLASHCARDS } from '../../data/flashcards';
import {
  applyFlashcardAction,
  computeFlashcardSummary,
  DEFAULT_FLASHCARDS_STATE,
} from '../stage9Storage';

describe('Flashcards review state & summary', () => {
  it('contains at least 60 flashcards evenly across 6 categories', () => {
    expect(FLASHCARDS.length).toBeGreaterThanOrEqual(60);
    for (const cat of ['A', 'B', 'C', 'D', 'E', 'F']) {
      expect(FLASHCARDS.filter((c) => c.category === cat).length).toBeGreaterThanOrEqual(10);
    }
  });

  it('starts empty without fake streak or known cards', () => {
    const s = computeFlashcardSummary(DEFAULT_FLASHCARDS_STATE, 60);
    expect(s.known).toBe(0);
    expect(s.needReview).toBe(0);
    expect(s.notReviewed).toBe(60);
    expect(s.streakDays).toBe(0);
  });

  it('does not mark viewed-only cards as known', () => {
    const viewed = applyFlashcardAction(DEFAULT_FLASHCARDS_STATE, 'fc-a01', 'view', '2026-12-30');
    expect(viewed.cards['fc-a01'].status).toBe('new');
    expect(viewed.cards['fc-a01'].views).toBe(1);
    expect(viewed.reviewedDates).toHaveLength(0);
  });

  it('tracks Known and Need Review marks accurately', () => {
    const today = new Date().toISOString().slice(0, 10);
    let state = applyFlashcardAction(DEFAULT_FLASHCARDS_STATE, 'fc-a01', 'known', today);
    state = applyFlashcardAction(state, 'fc-b01', 'need_review', today);
    state = applyFlashcardAction(state, 'fc-c01', 'learning', today);

    const s = computeFlashcardSummary(state, 60);
    expect(s.known).toBe(1);
    expect(s.needReview).toBe(1);
    expect(s.learning).toBe(1);
    expect(s.notReviewed).toBe(57);
    expect(s.streakDays).toBe(1);
  });
});

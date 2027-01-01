import type { LevelId } from '../../types/learning';
import { getLessonById, getLessonsByLevel } from '../lessons';
import { LEVEL_0_QUESTIONS } from './bank/level0';
import { LEVEL_1_QUESTIONS } from './bank/level1';
import { LEVEL_2_QUESTIONS } from './bank/level2';
import { LEVEL_3_QUESTIONS } from './bank/level3';
import { LEVEL_4_QUESTIONS } from './bank/level4';
import { LEVEL_5_QUESTIONS } from './bank/level5';
import type { KnowledgeQuestion, QuestionKind, ScoreResult } from './types';

export type { KnowledgeQuestion, QuestionKind, ScoreResult } from './types';

export const QUESTION_BANK: KnowledgeQuestion[] = [
  ...LEVEL_0_QUESTIONS,
  ...LEVEL_1_QUESTIONS,
  ...LEVEL_2_QUESTIONS,
  ...LEVEL_3_QUESTIONS,
  ...LEVEL_4_QUESTIONS,
  ...LEVEL_5_QUESTIONS,
];

const QUESTION_BY_ID = new Map(QUESTION_BANK.map((q) => [q.id, q]));

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getQuestionById(id: string): KnowledgeQuestion | undefined {
  return QUESTION_BY_ID.get(id);
}

export function getLessonQuestions(lessonId: string): KnowledgeQuestion[] {
  return QUESTION_BANK.filter((q) => q.lessonId === lessonId);
}

export function getLevelQuestions(levelId: LevelId): KnowledgeQuestion[] {
  const lessonIds = new Set(getLessonsByLevel(levelId).map((l) => l.id));
  return QUESTION_BANK.filter((q) => lessonIds.has(q.lessonId));
}

/**
 * Deterministic stratified selector across lessons inside a single level.
 */
export function buildLevelAssessment(
  levelId: LevelId,
  seed: number,
  size = 10,
): KnowledgeQuestion[] {
  const rng = mulberry32(seed);
  const lessons = getLessonsByLevel(levelId);
  const buckets = lessons
    .map((l) => seededShuffle(getLessonQuestions(l.id), rng))
    .filter((b) => b.length > 0);

  const selected: KnowledgeQuestion[] = [];
  const usedIds = new Set<string>();

  // Round-robin pass 1..N so questions cover as many distinct lessons as possible
  let round = 0;
  while (selected.length < size) {
    let addedInRound = false;
    const order = seededShuffle(buckets, rng);
    for (const bucket of order) {
      if (selected.length >= size) break;
      const q = bucket[round];
      if (q && !usedIds.has(q.id)) {
        selected.push(q);
        usedIds.add(q.id);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  return selected;
}

const APPLIED_KINDS = new Set<QuestionKind>([
  'Skenario PE',
  'Interpretasi Data',
  'Perhitungan',
  'Diagnosis Masalah',
]);

/**
 * Deterministic Final Competency Assessment across Levels 1–4.
 * Prioritizes applied questions (Skenario PE, Interpretasi Data, Perhitungan, Diagnosis).
 */
export function buildFinalAssessment(seed: number, size = 20): KnowledgeQuestion[] {
  const rng = mulberry32(seed);
  const targetLevels: LevelId[] = ['level-1', 'level-2', 'level-3', 'level-4'];
  const perLevelTarget = Math.max(1, Math.floor(size / targetLevels.length));

  const selected: KnowledgeQuestion[] = [];
  const usedIds = new Set<string>();

  for (const levelId of targetLevels) {
    const all = getLevelQuestions(levelId);
    const applied = seededShuffle(
      all.filter((q) => APPLIED_KINDS.has(q.kind)),
      rng,
    );
    const other = seededShuffle(
      all.filter((q) => !APPLIED_KINDS.has(q.kind)),
      rng,
    );
    const pool = [...applied, ...other];
    let pickedForLevel = 0;
    const seenLessons = new Set<string>();

    // Prefer distinct lessons first
    for (const q of pool) {
      if (pickedForLevel >= perLevelTarget) break;
      if (!usedIds.has(q.id) && !seenLessons.has(q.lessonId)) {
        selected.push(q);
        usedIds.add(q.id);
        seenLessons.add(q.lessonId);
        pickedForLevel += 1;
      }
    }
    for (const q of pool) {
      if (pickedForLevel >= perLevelTarget) break;
      if (!usedIds.has(q.id)) {
        selected.push(q);
        usedIds.add(q.id);
        pickedForLevel += 1;
      }
    }
  }

  // Top up if any remainder exists
  if (selected.length < size) {
    const remainder = seededShuffle(
      QUESTION_BANK.filter((q) => {
        if (usedIds.has(q.id)) return false;
        const lesson = getLessonById(q.lessonId);
        return Boolean(lesson && targetLevels.includes(lesson.levelId));
      }),
      rng,
    );
    for (const q of remainder) {
      if (selected.length >= size) break;
      selected.push(q);
      usedIds.add(q.id);
    }
  }

  return seededShuffle(selected, rng);
}

export function scoreAnswers(
  questions: KnowledgeQuestion[],
  answers: Record<string, string>,
): ScoreResult {
  const total = questions.length;
  if (total === 0) {
    return { ratio: 0, correct: 0, total: 0, wrongIds: [] };
  }
  let correct = 0;
  const wrongIds: string[] = [];
  for (const q of questions) {
    if (answers[q.id] === q.correctOptionId) {
      correct += 1;
    } else {
      wrongIds.push(q.id);
    }
  }
  return {
    ratio: correct / total,
    correct,
    total,
    wrongIds,
  };
}

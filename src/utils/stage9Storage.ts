export const FLASHCARDS_STORAGE_KEY = 'pe-lab:flashcards:v1';
export const WRONG_REVIEW_STORAGE_KEY = 'pe-lab:wrong-review:v1';
export const POCKET_GUIDE_STORAGE_KEY = 'pe-lab:pocket-guide:v1';
export const QUIZ_HISTORY_STORAGE_KEY = 'pe-lab:quiz-history:v1';

// --- Flashcards ---
export type FlashcardStatus = 'new' | 'need_review' | 'learning' | 'known';

export interface FlashcardProgressEntry {
  status: FlashcardStatus;
  views: number;
  lastReviewedAt: string;
}

export interface FlashcardsStorageSchema {
  version: 1;
  updatedAt: string | null;
  cards: Record<string, FlashcardProgressEntry>;
  reviewedDates: string[]; // YYYY-MM-DD real review dates
}

export const DEFAULT_FLASHCARDS_STATE: FlashcardsStorageSchema = {
  version: 1,
  updatedAt: null,
  cards: {},
  reviewedDates: [],
};

export function readFlashcardsState(): FlashcardsStorageSchema {
  try {
    const raw = window.localStorage.getItem(FLASHCARDS_STORAGE_KEY);
    if (!raw) return DEFAULT_FLASHCARDS_STATE;
    const parsed = JSON.parse(raw) as Partial<FlashcardsStorageSchema>;
    if (parsed.version !== 1 || !parsed.cards || typeof parsed.cards !== 'object') {
      return DEFAULT_FLASHCARDS_STATE;
    }
    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      cards: parsed.cards,
      reviewedDates: Array.isArray(parsed.reviewedDates) ? parsed.reviewedDates : [],
    };
  } catch {
    return DEFAULT_FLASHCARDS_STATE;
  }
}

export function writeFlashcardsState(next: FlashcardsStorageSchema): void {
  try {
    window.localStorage.setItem(FLASHCARDS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan kuota penyimpanan
  }
}

export function clearFlashcardsState(): void {
  try {
    window.localStorage.removeItem(FLASHCARDS_STORAGE_KEY);
  } catch {
    // Abaikan error
  }
}

export function applyFlashcardAction(
  prev: FlashcardsStorageSchema,
  cardId: string,
  action: 'view' | 'known' | 'need_review' | 'learning',
  todayIsoDate = new Date().toISOString().slice(0, 10),
): FlashcardsStorageSchema {
  const existing = prev.cards[cardId];
  const nextStatus: FlashcardStatus =
    action === 'view' ? existing?.status ?? 'new' : action;
  const nextDates =
    action === 'view'
      ? prev.reviewedDates
      : Array.from(new Set([...prev.reviewedDates, todayIsoDate])).sort();

  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    cards: {
      ...prev.cards,
      [cardId]: {
        status: nextStatus,
        views: (existing?.views ?? 0) + (action === 'view' ? 1 : 0),
        lastReviewedAt: new Date().toISOString(),
      },
    },
    reviewedDates: nextDates,
  };
}

export function computeFlashcardSummary(
  state: FlashcardsStorageSchema,
  totalCards: number,
): {
  total: number;
  known: number;
  needReview: number;
  learning: number;
  notReviewed: number;
  streakDays: number;
} {
  let known = 0;
  let needReview = 0;
  let learning = 0;

  for (const entry of Object.values(state.cards)) {
    if (entry.status === 'known') known += 1;
    else if (entry.status === 'need_review') needReview += 1;
    else if (entry.status === 'learning') learning += 1;
  }

  const notReviewed = Math.max(0, totalCards - known - needReview - learning);

  // Hitung streak nyata berurutan mundur dari tanggal hari ini (atau kemarin)
  const dateSet = new Set(state.reviewedDates);
  let streakDays = 0;
  const cursor = new Date();
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  if (!dateSet.has(iso(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (dateSet.has(iso(cursor))) {
    streakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return { total: totalCards, known, needReview, learning, notReviewed, streakDays };
}

// --- Wrong Answer Review ---
export interface WrongReviewSessionRecord {
  id: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  questionIds: string[];
}

export interface WrongReviewStorageSchema {
  version: 1;
  updatedAt: string | null;
  sessions: WrongReviewSessionRecord[];
}

export const DEFAULT_WRONG_REVIEW_STATE: WrongReviewStorageSchema = {
  version: 1,
  updatedAt: null,
  sessions: [],
};

export function readWrongReviewState(): WrongReviewStorageSchema {
  try {
    const raw = window.localStorage.getItem(WRONG_REVIEW_STORAGE_KEY);
    if (!raw) return DEFAULT_WRONG_REVIEW_STATE;
    const parsed = JSON.parse(raw) as Partial<WrongReviewStorageSchema>;
    if (parsed.version !== 1 || !Array.isArray(parsed.sessions)) {
      return DEFAULT_WRONG_REVIEW_STATE;
    }
    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      sessions: parsed.sessions,
    };
  } catch {
    return DEFAULT_WRONG_REVIEW_STATE;
  }
}

export function writeWrongReviewState(next: WrongReviewStorageSchema): void {
  try {
    window.localStorage.setItem(WRONG_REVIEW_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan kuota penyimpanan
  }
}

export interface StoredQuizAttempt {
  id: string;
  completedAt: string;
  moduleFilter: string;
  lessonFilter: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  wrongQuestionIds: string[];
}

export function readQuizHistoryReadOnly(): StoredQuizAttempt[] {
  try {
    const raw = window.localStorage.getItem(QUIZ_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredQuizAttempt =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as StoredQuizAttempt).id === 'string' &&
        typeof (item as StoredQuizAttempt).totalQuestions === 'number',
    );
  } catch {
    return [];
  }
}

// --- Pocket Guide ---
export interface PocketGuideStorageSchema {
  version: 1;
  updatedAt: string | null;
  bookmarks: string[];
  checkedItems: string[];
}

export const DEFAULT_POCKET_GUIDE_STATE: PocketGuideStorageSchema = {
  version: 1,
  updatedAt: null,
  bookmarks: [],
  checkedItems: [],
};

export function readPocketGuideState(): PocketGuideStorageSchema {
  try {
    const raw = window.localStorage.getItem(POCKET_GUIDE_STORAGE_KEY);
    if (!raw) return DEFAULT_POCKET_GUIDE_STATE;
    const parsed = JSON.parse(raw) as Partial<PocketGuideStorageSchema>;
    if (parsed.version !== 1) return DEFAULT_POCKET_GUIDE_STATE;
    return {
      version: 1,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : null,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      checkedItems: Array.isArray(parsed.checkedItems) ? parsed.checkedItems : [],
    };
  } catch {
    return DEFAULT_POCKET_GUIDE_STATE;
  }
}

export function writePocketGuideState(next: PocketGuideStorageSchema): void {
  try {
    window.localStorage.setItem(POCKET_GUIDE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Abaikan kuota penyimpanan
  }
}

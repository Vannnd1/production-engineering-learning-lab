export const QUIZ_DRAFTS_STORAGE_KEY = 'pe-lab:quiz-drafts:v1';

export interface QuizDraft {
  index: number;
  answers: Record<string, string>;
}

function readAllDrafts(): Record<string, QuizDraft> {
  try {
    const raw = window.sessionStorage.getItem(QUIZ_DRAFTS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, QuizDraft>;
  } catch {
    return {};
  }
}

function writeAllDrafts(drafts: Record<string, QuizDraft>): void {
  try {
    window.sessionStorage.setItem(QUIZ_DRAFTS_STORAGE_KEY, JSON.stringify(drafts));
  } catch {
    // Abaikan kuota penyimpanan agar UI tetap berjalan
  }
}

export function readQuizDraft(draftKey: string): QuizDraft | null {
  const all = readAllDrafts();
  const entry = all[draftKey];
  if (!entry || typeof entry !== 'object') return null;
  if (typeof entry.index !== 'number' || !Number.isFinite(entry.index)) return null;
  if (!entry.answers || typeof entry.answers !== 'object' || Array.isArray(entry.answers)) {
    return null;
  }
  return {
    index: Math.max(0, Math.trunc(entry.index)),
    answers: entry.answers,
  };
}

export function writeQuizDraft(draftKey: string, draft: QuizDraft): void {
  const all = readAllDrafts();
  all[draftKey] = {
    index: Math.max(0, Math.trunc(draft.index)),
    answers: draft.answers,
  };
  writeAllDrafts(all);
}

export function clearQuizDraft(draftKey: string): void {
  const all = readAllDrafts();
  if (!(draftKey in all)) return;
  delete all[draftKey];
  writeAllDrafts(all);
}

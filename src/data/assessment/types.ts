export type QuestionKind =
  | 'Pemahaman Konsep'
  | 'Diagnosis Masalah'
  | 'Analisis Sebab–Akibat'
  | 'Interpretasi Data'
  | 'Skenario PE'
  | 'Perhitungan';

export type QuizOptionId = 'a' | 'b' | 'c' | 'd';

export interface KnowledgeOption {
  id: QuizOptionId;
  label: string;
  feedback: string;
}

export interface KnowledgeQuestion {
  id: string;
  lessonId: string;
  kind: QuestionKind;
  prompt: string;
  termNote?: string;
  options: KnowledgeOption[];
  correctOptionId: QuizOptionId;
  explanation: string;
}

export interface ScoreResult {
  ratio: number;
  correct: number;
  total: number;
  wrongIds: string[];
}

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  History,
  Info,
  Play,
  RotateCcw,
  Shuffle,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ModuleStatusBadge } from '../components/common/StatusBadge';
import { LEARNING_MODULES } from '../data/modules';
import type { QuizQuestion } from '../data/quizBank';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';

const QUIZ_HISTORY_KEY = 'pe-lab:quiz-history:v1';
const MAX_HISTORY_ITEMS = 25;

type ModuleFilter = 'all' | QuizQuestion['moduleId'];
type CountFilter = '5' | '8' | '10' | 'all';

interface QuizAnswerRecord {
  questionId: string;
  selectedOptionId: 'a' | 'b' | 'c' | 'd';
  isCorrect: boolean;
}

interface QuizAttempt {
  id: string;
  completedAt: string;
  moduleFilter: ModuleFilter;
  lessonFilter: string;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  wrongQuestionIds: string[];
}

function readQuizHistory(): QuizAttempt[] {
  try {
    const raw = window.localStorage.getItem(QUIZ_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is QuizAttempt =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as QuizAttempt).id === 'string' &&
        typeof (item as QuizAttempt).completedAt === 'string' &&
        typeof (item as QuizAttempt).totalQuestions === 'number' &&
        typeof (item as QuizAttempt).correctCount === 'number' &&
        typeof (item as QuizAttempt).scorePercent === 'number',
    );
  } catch {
    return [];
  }
}

function saveQuizHistory(items: QuizAttempt[]): void {
  try {
    window.localStorage.setItem(
      QUIZ_HISTORY_KEY,
      JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)),
    );
  } catch {
    // Abaikan error kuota penyimpanan agar UI tetap berjalan
  }
}

function shuffleArray<T>(list: T[]): T[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatModuleFilterLabel(filter: ModuleFilter): string {
  if (filter === 'all') return 'Semua Modul (01–04)';
  const found = LEARNING_MODULES.find((m) => m.id === filter);
  return found ? `Modul ${found.number} · ${found.shortTitle}` : filter;
}

function formatTimestamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function getScoreTier(percent: number): { label: string; className: string } {
  if (percent >= 85) {
    return {
      label: 'Sangat Kuat',
      className:
        'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300',
    };
  }
  if (percent >= 65) {
    return {
      label: 'Pemahaman Baik',
      className:
        'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300',
    };
  }
  return {
    label: 'Perlu Tinjau Ulang',
    className:
      'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300',
  };
}

function getLessonHref(moduleId: string, lessonId: string): string {
  const mod = LEARNING_MODULES.find((m) => m.id === moduleId);
  return mod ? `/modules/${mod.slug}/${lessonId}` : '/modules';
}

export function KnowledgeCheckPage() {
  useDocumentTitle('Uji Pengetahuan');
  const { getModuleSummary, snapshot } = useProgress();

  const [quizBank, setQuizBank] = useState<QuizQuestion[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [countFilter, setCountFilter] = useState<CountFilter>('5');

  const [phase, setPhase] = useState<'setup' | 'active' | 'result'>('setup');
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'a' | 'b' | 'c' | 'd' | null>(null);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);

  const [history, setHistory] = useState<QuizAttempt[]>(() => readQuizHistory());
  const [historyClearedNotice, setHistoryClearedNotice] = useState(false);

  useEffect(() => {
    let active = true;
    import('../data/quizBank')
      .then((mod) => {
        if (active) setQuizBank(mod.QUIZ_BANK);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const availableLessons = useMemo(() => {
    if (!quizBank) return [];
    const filtered =
      moduleFilter === 'all'
        ? quizBank
        : quizBank.filter((q) => q.moduleId === moduleFilter);
    const seen = new Map<string, { lessonId: string; lessonCode: string; moduleId: string }>();
    for (const q of filtered) {
      if (!seen.has(q.lessonId)) {
        seen.set(q.lessonId, {
          lessonId: q.lessonId,
          lessonCode: q.lessonCode,
          moduleId: q.moduleId,
        });
      }
    }
    return Array.from(seen.values()).sort((a, b) => a.lessonCode.localeCompare(b.lessonCode));
  }, [quizBank, moduleFilter]);

  const matchingPool = useMemo(() => {
    if (!quizBank) return [];
    return quizBank.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
      if (lessonFilter !== 'all' && q.lessonId !== lessonFilter) return false;
      return true;
    });
  }, [quizBank, moduleFilter, lessonFilter]);

  const handleModuleFilterChange = (next: ModuleFilter) => {
    setModuleFilter(next);
    setLessonFilter('all');
  };

  const startQuiz = () => {
    if (matchingPool.length === 0) return;
    const shuffled = shuffleArray(matchingPool);
    const limit = countFilter === 'all' ? shuffled.length : Number(countFilter);
    const picked = shuffled.slice(0, Math.min(limit, shuffled.length));
    setSessionQuestions(picked);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setPhase('active');
  };

  const currentQuestion = sessionQuestions[currentIndex];
  const isAnswered = selectedOption !== null;

  const handleSelectOption = (optionId: 'a' | 'b' | 'c' | 'd') => {
    if (!currentQuestion || isAnswered) return;
    setSelectedOption(optionId);
    const isCorrect = optionId === currentQuestion.correctOptionId;
    setAnswers((prev) => [
      ...prev,
      { questionId: currentQuestion.id, selectedOptionId: optionId, isCorrect },
    ]);
  };

  const handleNext = () => {
    if (!currentQuestion) return;
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      return;
    }

    const correctCount = answers.filter((a) => a.isCorrect).length;
    const totalQuestions = sessionQuestions.length;
    const scorePercent =
      totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const wrongQuestionIds = answers
      .filter((a) => !a.isCorrect)
      .map((a) => a.questionId);

    const attempt: QuizAttempt = {
      id: `attempt-${Date.now()}`,
      completedAt: new Date().toISOString(),
      moduleFilter,
      lessonFilter,
      totalQuestions,
      correctCount,
      scorePercent,
      wrongQuestionIds,
    };

    const nextHistory = [attempt, ...history].slice(0, MAX_HISTORY_ITEMS);
    setHistory(nextHistory);
    saveQuizHistory(nextHistory);
    setPhase('result');
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      window.localStorage.removeItem(QUIZ_HISTORY_KEY);
    } catch {
      // Abaikan
    }
    setHistoryClearedNotice(true);
    window.setTimeout(() => setHistoryClearedNotice(false), 2600);
  };

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const resultPercent =
    sessionQuestions.length > 0
      ? Math.round((correctCount / sessionQuestions.length) * 100)
      : 0;
  const wrongAnswers = answers
    .filter((a) => !a.isCorrect)
    .map((record) => ({
      record,
      question: sessionQuestions.find((q) => q.id === record.questionId),
    }))
    .filter(
      (entry): entry is { record: QuizAnswerRecord; question: QuizQuestion } =>
        Boolean(entry.question),
    );

  const avgScore =
    history.length > 0
      ? Math.round(history.reduce((sum, h) => sum + h.scorePercent, 0) / history.length)
      : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Aktif · Tahap 6 (Modul 01–04)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] text-muted tabular-nums">
            {quizBank ? `${quizBank.length} soal penalaran` : 'Memuat bank soal…'}
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading">
          Uji Pengetahuan Terpadu
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body">
          Latih pemahaman konsep, diagnosis masalah, analisis sebab–akibat, interpretasi
          data, dan skenario Production Engineering lintas Modul 01 sampai 04. Riwayat
          percobaan disimpan terpisah dari progres penyelesaian materi.
        </p>

        <div className="mt-4 flex flex-wrap gap-4 border-t border-border-subtle pt-4 text-xs text-muted">
          <span>
            Progres materi aktif:{' '}
            <strong className="font-mono text-heading tabular-nums">
              {snapshot.completedStage2Lessons}/{snapshot.totalStage2Lessons}
            </strong>
          </span>
          <span>
            Total percobaan kuis:{' '}
            <strong className="font-mono text-heading tabular-nums">
              {history.length}
            </strong>
          </span>
          <span>
            Rata-rata skor:{' '}
            <strong className="font-mono text-heading tabular-nums">
              {avgScore !== null ? `${avgScore}%` : '—'}
            </strong>
          </span>
          <Link
            to="/knowledge-check/review"
            className="ml-auto font-medium text-[#2563EB] hover:underline dark:text-blue-400"
          >
            Review Jawaban Salah →
          </Link>
        </div>
      </section>

      {loadError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          Gagal memuat bank soal. Muat ulang halaman untuk mencoba lagi.
        </div>
      )}

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <h3 className="text-base font-semibold text-heading">Atur Sesi Kuis</h3>
          <p className="mt-1 text-xs text-muted">
            Pilih cakupan modul, materi, dan jumlah soal. Urutan soal akan diacak setiap
            kali Anda memulai sesi baru.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div>
              <label
                htmlFor="quiz-module-filter"
                className="block text-xs font-medium text-heading"
              >
                Pilihan Modul
              </label>
              <select
                id="quiz-module-filter"
                value={moduleFilter}
                onChange={(e) => handleModuleFilterChange(e.target.value as ModuleFilter)}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-heading focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">Semua Modul (01–04)</option>
                {LEARNING_MODULES.map((mod) => (
                  <option key={mod.id} value={mod.id}>
                    Modul {mod.number} — {mod.shortTitle}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quiz-lesson-filter"
                className="block text-xs font-medium text-heading"
              >
                Pilihan Materi
              </label>
              <select
                id="quiz-lesson-filter"
                value={lessonFilter}
                onChange={(e) => setLessonFilter(e.target.value)}
                disabled={!quizBank}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-heading focus:border-[#2563EB] focus:outline-none disabled:opacity-60"
              >
                <option value="all">Semua Materi Terkait</option>
                {availableLessons.map((item) => (
                  <option key={item.lessonId} value={item.lessonId}>
                    Materi {item.lessonCode}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quiz-count-filter"
                className="block text-xs font-medium text-heading"
              >
                Jumlah Soal
              </label>
              <select
                id="quiz-count-filter"
                value={countFilter}
                onChange={(e) => setCountFilter(e.target.value as CountFilter)}
                className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm text-heading focus:border-[#2563EB] focus:outline-none"
              >
                <option value="5">5 soal</option>
                <option value="8">8 soal</option>
                <option value="10">10 soal</option>
                <option value="all">Semua yang tersedia</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex items-center gap-2 text-xs text-muted">
              <Shuffle className="h-3.5 w-3.5 text-[#06B6D4]" />
              <span>
                Tersedia{' '}
                <strong className="font-mono text-heading tabular-nums">
                  {matchingPool.length}
                </strong>{' '}
                soal cocok untuk pilihan ini (urutan acak).
              </span>
            </div>

            <button
              type="button"
              onClick={startQuiz}
              disabled={!quizBank || matchingPool.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              <span>Mulai Kuis</span>
            </button>
          </div>
        </section>
      )}

      {/* ACTIVE QUIZ PHASE */}
      {phase === 'active' && currentQuestion && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300">
                Soal {currentIndex + 1} / {sessionQuestions.length}
              </span>
              <span className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] text-muted">
                Materi {currentQuestion.lessonCode}
              </span>
              <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-medium text-cyan-800 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300">
                {currentQuestion.kind}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="text-xs font-medium text-muted hover:text-heading"
            >
              Ganti Pengaturan
            </button>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all"
              style={{
                width: `${((currentIndex + (isAnswered ? 1 : 0)) / sessionQuestions.length) * 100}%`,
              }}
            />
          </div>

          <h3 className="mt-5 text-base font-semibold leading-relaxed text-heading sm:text-lg">
            {currentQuestion.prompt}
          </h3>

          {currentQuestion.termNote && (
            <p className="mt-2.5 inline-flex items-start gap-2 rounded-lg border border-border-subtle bg-surface-muted/60 px-3 py-2 text-xs text-body">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
              <span>{currentQuestion.termNote}</span>
            </p>
          )}

          <div className="mt-5 space-y-2.5">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const isCorrect = opt.id === currentQuestion.correctOptionId;

              let styleClass =
                'border-border-subtle bg-surface hover:border-[#2563EB]/60 hover:bg-surface-muted/40';
              if (isAnswered) {
                if (isCorrect) {
                  styleClass =
                    'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-950/40';
                } else if (isSelected && !isCorrect) {
                  styleClass =
                    'border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/40';
                } else {
                  styleClass = 'border-border-subtle bg-surface opacity-65';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  disabled={isAnswered}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors disabled:cursor-default ${styleClass}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface font-mono text-xs font-semibold uppercase text-heading">
                    {opt.id}
                  </span>
                  <span className="flex-1 text-sm leading-relaxed text-heading">
                    {opt.label}
                  </span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  )}
                  {isAnswered && isSelected && !isCorrect && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-5 rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
              <p
                className={`text-sm font-semibold ${
                  selectedOption === currentQuestion.correctOptionId
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-red-700 dark:text-red-400'
                }`}
              >
                {selectedOption === currentQuestion.correctOptionId
                  ? 'Jawaban Benar!'
                  : `Kurang Tepat — Jawaban benar: ${currentQuestion.correctOptionId.toUpperCase()}`}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                {currentQuestion.explanation}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={getLessonHref(currentQuestion.moduleId, currentQuestion.lessonId)}
                  className="text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
                >
                  Buka Materi {currentQuestion.lessonCode} →
                </Link>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>
                    {currentIndex + 1 < sessionQuestions.length
                      ? 'Soal Berikutnya'
                      : 'Lihat Skor Akhir'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* RESULT PHASE */}
      {phase === 'result' && (
        <section className="space-y-5">
          <div className="rounded-xl border border-border-subtle bg-surface p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${getScoreTier(resultPercent).className}`}
                >
                  {getScoreTier(resultPercent).label}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-heading tabular-nums">
                  Skor Akhir: {resultPercent}% ({correctCount}/{sessionQuestions.length})
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Cakupan: {formatModuleFilterLabel(moduleFilter)} · Riwayat tersimpan
                  terpisah dari progres materi di{' '}
                  <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
                    {QUIZ_HISTORY_KEY}
                  </code>
                  .
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={startQuiz}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ulangi Kuis Acak</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
                >
                  Pilih Modul Lain
                </button>
              </div>
            </div>
          </div>

          {wrongAnswers.length > 0 ? (
            <div className="rounded-xl border border-border-subtle bg-surface p-6">
              <h4 className="text-base font-semibold text-heading">
                Review Jawaban yang Salah ({wrongAnswers.length})
              </h4>
              <div className="mt-4 space-y-4">
                {wrongAnswers.map(({ record, question }) => {
                  const chosen = question.options.find(
                    (o) => o.id === record.selectedOptionId,
                  );
                  const correct = question.options.find(
                    (o) => o.id === question.correctOptionId,
                  );
                  return (
                    <article
                      key={question.id}
                      className="rounded-lg border border-border-subtle bg-surface-muted/35 p-4"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-mono font-semibold text-[#2563EB] dark:text-blue-400">
                          Materi {question.lessonCode}
                        </span>
                        <span className="text-muted">· {question.kind}</span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-heading">
                        {question.prompt}
                      </p>
                      <p className="mt-2 text-xs text-red-700 dark:text-red-400">
                        Jawaban Anda ({record.selectedOptionId.toUpperCase()}):{' '}
                        {chosen?.label}
                      </p>
                      <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        Jawaban Benar ({question.correctOptionId.toUpperCase()}):{' '}
                        {correct?.label}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-body">
                        {question.explanation}
                      </p>
                      <Link
                        to={getLessonHref(question.moduleId, question.lessonId)}
                        className="mt-2 inline-block text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
                      >
                        Pelajari ulang materi {question.lessonCode} →
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300">
              Seluruh pertanyaan pada sesi ini dijawab benar. Pertahankan dan coba
              cakupan semua modul untuk menguji ketahanan konsep.
            </div>
          )}
        </section>
      )}

      {/* Attempt History */}
      <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-6 py-4">
          <div className="flex items-center gap-2">
            <History className="h-4.5 w-4.5 text-[#06B6D4]" />
            <div>
              <h3 className="text-base font-semibold text-heading">
                Riwayat Percobaan Kuis
              </h3>
              <p className="text-xs text-muted">
                Tersimpan terpisah di Local Storage ({QUIZ_HISTORY_KEY}).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {historyClearedNotice && (
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Riwayat dibersihkan
              </span>
            )}
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-body transition-colors hover:bg-surface-hover"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Hapus Riwayat</span>
              </button>
            )}
          </div>
        </div>

        {history.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-muted">
            Belum ada percobaan kuis yang tersimpan. Selesaikan satu sesi kuis untuk
            mulai mencatat riwayat skor Anda.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle bg-surface-muted/50 text-xs font-medium text-muted">
                  <th className="px-6 py-3">Waktu</th>
                  <th className="px-6 py-3">Cakupan</th>
                  <th className="px-6 py-3">Hasil</th>
                  <th className="px-6 py-3">Skor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {history.map((item) => (
                  <tr key={item.id} className="hover:bg-surface-muted/30">
                    <td className="px-6 py-3 font-mono text-xs text-muted whitespace-nowrap">
                      {formatTimestamp(item.completedAt)}
                    </td>
                    <td className="px-6 py-3 text-xs text-heading">
                      {formatModuleFilterLabel(item.moduleFilter)}
                      {item.lessonFilter !== 'all' && (
                        <span className="ml-1.5 font-mono text-muted">
                          ({item.lessonFilter})
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3 font-mono text-xs text-body tabular-nums">
                      {item.correctCount}/{item.totalQuestions} benar
                    </td>
                    <td className="px-6 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums ${getScoreTier(item.scorePercent).className}`}
                      >
                        {item.scorePercent}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Module Progress Alignment */}
      <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
        <div className="border-b border-border-subtle px-6 py-4">
          <h3 className="text-base font-semibold text-heading">
            Keterkaitan Modul &amp; Progres Belajar
          </h3>
          <p className="mt-0.5 text-xs text-muted">
            Mengerjakan kuis tidak mengubah status selesai materi — gunakan sebagai
            evaluasi mandiri.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead>
              <tr className="border-b border-border-subtle bg-surface-muted/50 text-xs font-medium text-muted">
                <th className="px-6 py-3">Modul</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Materi Selesai</th>
                <th className="px-6 py-3">Bank Soal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {LEARNING_MODULES.map((mod) => {
                const summary = getModuleSummary(mod.id);
                const questionCount = quizBank
                  ? quizBank.filter((q) => q.moduleId === mod.id).length
                  : 0;
                return (
                  <tr key={mod.id} className="hover:bg-surface-muted/30">
                    <td className="px-6 py-3.5">
                      <Link
                        to={`/modules/${mod.slug}`}
                        className="font-medium text-heading hover:text-[#2563EB] dark:hover:text-blue-400"
                      >
                        <span className="mr-2 font-mono text-xs text-[#2563EB] dark:text-blue-400">
                          {mod.number}
                        </span>
                        {mod.title}
                      </Link>
                    </td>
                    <td className="px-6 py-3.5">
                      <ModuleStatusBadge
                        status={summary?.status ?? mod.status}
                        isInitiallyStudied={
                          summary?.isInitiallyStudied ?? mod.isInitiallyStudied
                        }
                      />
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-muted tabular-nums">
                      {summary ? `${summary.completedCount}/${summary.totalTopics}` : '—'}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-muted tabular-nums">
                      {quizBank ? `${questionCount} soal` : '…'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

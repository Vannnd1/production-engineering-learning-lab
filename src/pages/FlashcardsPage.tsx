import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import {
  FLASHCARD_CATEGORIES,
  FLASHCARDS,
  type FlashcardCategoryId,
  type FlashcardDifficulty,
} from '../data/flashcards';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  applyFlashcardAction,
  clearFlashcardsState,
  computeFlashcardSummary,
  DEFAULT_FLASHCARDS_STATE,
  readFlashcardsState,
  writeFlashcardsState,
  type FlashcardStatus,
} from '../utils/stage9Storage';

export function FlashcardsPage() {
  useDocumentTitle('Industrial Flashcards');
  const [store, setStore] = useState(() => readFlashcardsState());
  const [category, setCategory] = useState<'ALL' | FlashcardCategoryId>('ALL');
  const [difficulty, setDifficulty] = useState<'ALL' | FlashcardDifficulty>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | FlashcardStatus>('ALL');
  const [orderIds, setOrderIds] = useState<string[]>(() => FLASHCARDS.map((c) => c.id));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredCards = useMemo(() => {
    const map = new Map(FLASHCARDS.map((c) => [c.id, c]));
    return orderIds
      .map((id) => map.get(id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .filter((c) => {
        if (category !== 'ALL' && c.category !== category) return false;
        if (difficulty !== 'ALL' && c.difficulty !== difficulty) return false;
        if (statusFilter !== 'ALL') {
          const st = store.cards[c.id]?.status ?? 'new';
          if (st !== statusFilter) return false;
        }
        return true;
      });
  }, [orderIds, category, difficulty, statusFilter, store.cards]);

  const current = filteredCards[index] ?? filteredCards[0] ?? null;
  const currentStatus: FlashcardStatus = current
    ? store.cards[current.id]?.status ?? 'new'
    : 'new';

  useEffect(() => {
    if (index >= filteredCards.length && filteredCards.length > 0) {
      setIndex(0);
    }
  }, [filteredCards.length, index]);

  const summary = useMemo(
    () => computeFlashcardSummary(store, FLASHCARDS.length),
    [store],
  );

  const recordAction = (cardId: string, action: 'view' | 'known' | 'need_review' | 'learning') => {
    setStore((prev) => {
      const next = applyFlashcardAction(prev, cardId, action);
      writeFlashcardsState(next);
      return next;
    });
  };

  const handleFlip = () => {
    if (!current) return;
    if (!flipped) recordAction(current.id, 'view');
    setFlipped((v) => !v);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handleShuffle = () => {
    const copy = [...orderIds];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setOrderIds(copy);
    setIndex(0);
    setFlipped(false);
  };

  const handleMark = (status: 'known' | 'need_review' | 'learning') => {
    if (!current) return;
    recordAction(current.id, status);
    if (filteredCards.length > 1) {
      setFlipped(false);
      setIndex((prev) => (prev + 1) % filteredCards.length);
    }
  };

  const handleReset = () => {
    clearFlashcardsState();
    setStore(DEFAULT_FLASHCARDS_STATE);
    setConfirmReset(false);
    setFlipped(false);
    setIndex(0);
  };

  return (
    <div className="space-y-6">
      {/* Header & Summary */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <Layers className="h-3.5 w-3.5" />
            {FLASHCARDS.length} Istilah Industri · 6 Kategori
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] text-muted tabular-nums">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            Streak nyata: {summary.streakDays} hari
          </span>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading">
          Industrial Flashcards
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-body">
          Latih ingatan istilah inti manufaktur kulkas, mesin, otomasi, Production
          Engineering, maintenance, dan kualitas. Membuka kartu saja tidak otomatis
          dianggap dikuasai — tandai sendiri status pemahaman Anda.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Known (Dikuasai)', val: summary.known, tone: 'text-emerald-600 dark:text-emerald-400' },
            { label: 'Need Review', val: summary.needReview, tone: 'text-amber-600 dark:text-amber-400' },
            { label: 'Learning', val: summary.learning, tone: 'text-[#2563EB] dark:text-blue-400' },
            { label: 'Belum Diulas', val: summary.notReviewed, tone: 'text-muted' },
          ].map((m) => (
            <div key={m.label} className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3">
              <p className="text-[11px] text-muted">{m.label}</p>
              <p className={`mt-0.5 font-mono text-xl font-bold tabular-nums ${m.tone}`}>
                {m.val}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Filters */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-4">
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter kategori flashcard"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as 'ALL' | FlashcardCategoryId);
              setIndex(0);
              setFlipped(false);
            }}
            className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-heading"
          >
            <option value="ALL">Semua Kategori (A–F)</option>
            {FLASHCARD_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id}. {c.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter tingkat kesulitan"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value as 'ALL' | FlashcardDifficulty);
              setIndex(0);
              setFlipped(false);
            }}
            className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-heading"
          >
            <option value="ALL">Semua Kesulitan</option>
            <option value="Dasar">Dasar</option>
            <option value="Menengah">Menengah</option>
            <option value="Lanjut">Lanjut</option>
          </select>

          <select
            aria-label="Filter status review"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'ALL' | FlashcardStatus);
              setIndex(0);
              setFlipped(false);
            }}
            className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-heading"
          >
            <option value="ALL">Semua Status</option>
            <option value="new">New (Belum Diulas)</option>
            <option value="need_review">Need Review</option>
            <option value="learning">Learning</option>
            <option value="known">Known</option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-heading hover:bg-surface-hover"
          >
            <Shuffle className="h-3.5 w-3.5" /> Shuffle
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg bg-red-600 px-2.5 py-1.5 text-xs font-medium text-white"
              >
                Ya, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-border-subtle px-2.5 py-1.5 text-xs"
              >
                Batal
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Active Flashcard */}
      {current ? (
        <section className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs text-muted font-mono">
            <span>
              Kartu {index + 1} / {filteredCards.length}
            </span>
            <span>
              {current.category}. {current.categoryLabel} · {current.difficulty}
            </span>
          </div>

          <button
            type="button"
            onClick={handleFlip}
            aria-label="Balik kartu flashcard"
            className="flex min-h-[240px] w-full flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface p-8 text-center shadow-xs transition-colors hover:border-[#2563EB]/60"
          >
            <span className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
              {flipped ? 'Belakang · Definisi & Contoh' : 'Depan · Istilah Teknis'} · Status:{' '}
              {currentStatus === 'need_review' ? 'Need Review' : currentStatus}
            </span>

            {!flipped ? (
              <>
                <h3 className="mt-5 text-3xl font-bold tracking-tight text-heading">
                  {current.term}
                </h3>
                <p className="mt-4 text-xs text-muted">
                  Klik kartu untuk melihat definisi dan contoh penerapan
                </p>
              </>
            ) : (
              <div className="mt-4 space-y-3">
                <p className="text-base font-medium leading-relaxed text-heading sm:text-lg">
                  {current.definition}
                </p>
                <p className="rounded-lg bg-surface-muted/60 px-4 py-2.5 text-xs text-body">
                  <strong className="text-heading">Contoh:</strong> {current.example}
                </p>
              </div>
            )}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
              >
                Next <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleMark('need_review')}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 hover:bg-amber-100 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200"
              >
                <Clock className="h-3.5 w-3.5" /> Need Review
              </button>
              <button
                type="button"
                onClick={() => handleMark('learning')}
                className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 hover:bg-blue-100 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300"
              >
                Learning
              </button>
              <button
                type="button"
                onClick={() => handleMark('known')}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Known
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-xl border border-border-subtle bg-surface p-8 text-center text-sm text-muted">
          Tidak ada kartu yang cocok dengan filter saat ini. Ubah filter kategori,
          kesulitan, atau status di atas.
        </section>
      )}
    </div>
  );
}

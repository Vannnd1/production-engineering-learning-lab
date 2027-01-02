import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ClipboardCheck, Shuffle } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { QuizRunner } from '../components/learning/player/QuizRunner';
import { buildLevelAssessment } from '../data/assessment';
import { getLevelBySlug } from '../data/learningPath';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';

export function LevelAssessmentPage() {
  const { levelSlug = '' } = useParams<{ levelSlug: string }>();
  const level = getLevelBySlug(levelSlug);
  const { levelProgress, submitAssessment } = useProgress();
  const [seed, setSeed] = useState(() => Date.now() & 0xfffffff);

  useDocumentTitle(
    level ? `Module Assessment · Level ${level.number}` : 'Assessment Tidak Ditemukan',
  );

  const questions = useMemo(
    () => (level ? buildLevelAssessment(level.id, seed, 10) : []),
    [level, seed],
  );

  if (!level || !level.hasLevelAssessment) {
    return (
      <div className="py-8">
        <EmptyState
          icon={AlertCircle}
          title="Module Assessment tidak tersedia"
          description="Module Assessment tersedia khusus untuk Level 1 sampai Level 4."
          action={
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white dark:text-slate-950"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Assessment
            </Link>
          }
        />
      </div>
    );
  }

  const prog = levelProgress(level.id);

  return (
    <div className="space-y-6 pb-8">
      <Link
        to="/assessment"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-heading"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Assessment Center
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-brand">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Module Assessment · Level {level.number}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-heading">
            {level.title}
          </h1>
          <p className="mt-1 text-sm text-body">
            {questions.length} soal acak dari seluruh lesson Level {level.number}. Ambang lulus <strong>70%</strong>. Progres lesson: {prog.counts.completed}/{prog.total} selesai.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 137)}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted/50 px-3 py-1.5 text-xs font-semibold text-heading hover:bg-surface-hover"
        >
          <Shuffle className="h-3.5 w-3.5" />
          Acak Ulang Paket Soal
        </button>
      </header>

      <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <QuizRunner
          key={`${level.id}-${seed}`}
          questions={questions}
          mode="assessment"
          draftKey={`level:${level.id}`}
          title={`Module Assessment Level ${level.number}`}
          onSubmit={(res) => submitAssessment(level.id, res.ratio, res.wrongIds)}
        />
      </section>
    </div>
  );
}

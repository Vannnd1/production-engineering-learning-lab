import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Award, Shuffle, Target } from 'lucide-react';
import { QuizRunner } from '../components/learning/player/QuizRunner';
import { buildFinalAssessment } from '../data/assessment';
import { LEARNING_LEVELS } from '../data/learningPath';
import { CAPSTONE_PRACTICE_ROUTE } from '../data/practiceCatalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';

export function FinalAssessmentPage() {
  useDocumentTitle('Final Competency Assessment');
  const { levelProgress, submitAssessment } = useProgress();
  const [seed, setSeed] = useState(() => Date.now() & 0xfffffff);

  const questions = useMemo(() => buildFinalAssessment(seed, 20), [seed]);
  const coreLevels = LEARNING_LEVELS.filter((l) => l.hasLevelAssessment);
  const incompleteLevels = coreLevels.filter(
    (l) => levelProgress(l.id).status !== 'completed',
  );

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
            <Award className="h-3.5 w-3.5" />
            Final Competency Assessment
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-heading">
            Ujian Kompetensi Akhir (Level 1–4)
          </h1>
          <p className="mt-1 text-sm text-body">
            {questions.length} soal campuran lintas manufaktur kulkas, mesin & otomasi, dasar PE, dan kontrol/maintenance. Ambang lulus <strong>70%</strong>.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to={CAPSTONE_PRACTICE_ROUTE}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-brand/40 bg-brand-soft/50 px-3 py-1.5 text-xs font-bold text-brand hover:bg-brand-soft"
          >
            <Target className="h-3.5 w-3.5" />
            Misi Capstone
          </Link>
          <button
            type="button"
            onClick={() => setSeed((s) => s + 251)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-border-subtle bg-surface-muted/50 px-3 py-1.5 text-xs font-semibold text-heading hover:bg-surface-hover"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Acak Ulang Soal
          </button>
        </div>
      </header>

      {incompleteLevels.length > 0 && (
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50/75 px-4 py-3 text-xs text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p>
            <strong>Catatan:</strong> Disarankan menyelesaikan{' '}
            {incompleteLevels.map((l) => `Level ${l.number}`).join(', ')} terlebih dahulu, namun kamu tetap bebas mencoba ujian ini kapan saja.
          </p>
        </div>
      )}

      <section className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <QuizRunner
          key={`final-${seed}`}
          questions={questions}
          mode="assessment"
          draftKey="final"
          title="Final Competency Assessment"
          onSubmit={(res) => submitAssessment('final', res.ratio, res.wrongIds)}
        />
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FlaskConical, Info, Loader2 } from 'lucide-react';
import { SourceBadge } from '../components/common/SourceBadge';
import { ProcessSimulation } from '../components/simulation/ProcessSimulation';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { INDUSTRIAL_ASSETS } from '../data/visuals/industrialAssets';
import type {
  SimulationQuizQuestion,
  SimulationStage,
} from '../types/simulation';

interface LoadedSimulationData {
  stages: SimulationStage[];
  quizQuestions: SimulationQuizQuestion[];
}

export function RefrigeratorProcessLabPage() {
  useDocumentTitle('Simulasi Proses Manufaktur Kulkas');
  const [data, setData] = useState<LoadedSimulationData | null>(null);

  useEffect(() => {
    let cancelled = false;
    import('../data/simulation/refrigeratorProcess').then((mod) => {
      if (!cancelled) {
        setData({
          stages: mod.REFRIGERATOR_SIMULATION_STAGES,
          quizQuestions: mod.SIMULATION_QUIZ_QUESTIONS,
        });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header & scope disclaimer */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/practice"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-heading"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Lab Interaktif</span>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            <SourceBadge category="PMI Documentation" compact />
            <SourceBadge category="Panasonic Global" compact />
            <SourceBadge category="General Manufacturing Theory" compact />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <FlaskConical className="h-3 w-3" />
            LAB-01 · 10 Tahap Visual
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          Simulasi Alur Pabrik Kulkas
        </h2>
        <p className="reading-prose mt-2 text-sm text-body">
          Lihat langsung bagaimana 1 unit kulkas dibuat dari lembaran bahan baku hingga masuk
          gudang. Perhatikan bagaimana <strong>jalur plastik</strong> dan{' '}
          <strong>jalur logam</strong> dikerjakan bersamaan lalu bertemu di perakitan kabinet,
          pintu, dan perakitan akhir.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2.5 text-xs leading-relaxed text-body">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
            <span>
              <strong>Catatan Sumber:</strong> Dokumentasi historis PMI (Hedi Nata,
              2018/2019) memetakan <strong>5 tahap besar</strong>. Sepuluh tahap di
              bawah ini adalah <em>pemecahan edukatif terperinci</em> agar tiap
              transformasi material mudah dipahami. Progres simulasi disimpan terpisah
              dan tidak otomatis menyelesaikan materi Modul 01.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <img
              src={INDUSTRIAL_ASSETS.fridgeExploded}
              alt="Exploded 3D unit kulkas"
              loading="lazy"
              decoding="async"
              className="h-14 w-24 rounded border border-border-subtle bg-[#f4f6f9] object-contain"
            />
            <img
              src={INDUSTRIAL_ASSETS.fridgeCutaway}
              alt="Cutaway 3D unit kulkas"
              loading="lazy"
              decoding="async"
              className="h-14 w-11 rounded border border-border-subtle bg-[#f4f6f9] object-contain"
            />
          </div>
        </div>
      </section>

      {!data ? (
        <div
          className="flex min-h-[260px] items-center justify-center gap-2.5 rounded-xl border border-border-subtle bg-surface text-sm text-muted"
          role="status"
          aria-live="polite"
        >
          <Loader2 className="h-4.5 w-4.5 animate-spin text-brand" />
          <span>Memuat simulasi 10 tahap…</span>
        </div>
      ) : (
        <ProcessSimulation
          stages={data.stages}
          quizQuestions={data.quizQuestions}
        />
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Calculator,
  CheckCircle2,
  Clock,
  FlaskConical,
  Target,
} from 'lucide-react';
import { getLessonById, getLessonRoute } from '../data/lessons';
import {
  CAPSTONE_PRACTICE_ROUTE,
  PRACTICE_ITEMS,
  type PracticeGroup,
  type PracticeItem,
} from '../data/practiceCatalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';
import {
  getAdvancedLabCompletion,
  getSimulationRunStatus,
} from '../utils/simulationCompletion';

const GROUP_META: { id: PracticeGroup; title: string; subtitle: string; icon: typeof FlaskConical }[] = [
  {
    id: 'core-simulations',
    title: 'Simulasi Utama Practice Lab',
    subtitle: 'Enam laboratorium & simulasi inti untuk menghubungkan teori ke praktik PE.',
    icon: FlaskConical,
  },
  {
    id: 'workplace-drills',
    title: 'Latihan Situasi Kerja Tambahan',
    subtitle: 'Observasi lini, ritme kerja harian, dan latihan pelaporan terstruktur.',
    icon: Briefcase,
  },
  {
    id: 'calculators-tools',
    title: 'Eksplorasi Proses & Kalkulator Teknik',
    subtitle: 'Simulasi alur kulkas, kalkulator OEE interaktif, dan simulator Line Balancing.',
    icon: Calculator,
  },
];

function getItemRunStatus(item: PracticeItem) {
  if (item.simKey) return getSimulationRunStatus(item.simKey);
  if (item.advLabKey) return getAdvancedLabCompletion(item.advLabKey);
  return null;
}

export function PracticeLabPage() {
  useDocumentTitle('Practice Lab · Simulasi & Alat PE');
  const { status } = useProgress();
  const capstoneStatus = getAdvancedLabCompletion('capstone');

  return (
    <div className="space-y-8 pb-8">
      <header className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-brand">
          <FlaskConical className="h-3.5 w-3.5" />
          Practice Lab · {PRACTICE_ITEMS.length + 1} Simulasi & Alat
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-heading sm:text-3xl">
          Praktik Langsung & Simulasi Kerja PE
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-body">
          Semua simulator, kalkulator teknik, dan skenario kerja kini terkumpul di satu tempat. Setiap kartu menampilkan lesson terkait agar teori dan praktik saling terhubung.
        </p>
      </header>

      {GROUP_META.map((group) => {
        const items = PRACTICE_ITEMS.filter((p) => p.group === group.id);
        const Icon = group.icon;

        return (
          <section key={group.id} className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-heading">
                  {group.title}
                </h2>
                <p className="text-xs text-muted">{group.subtitle}</p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => {
                const run = getItemRunStatus(item);
                const prereqMet = item.recommendedAfterLessonIds.every(
                  (id) => status(id) === 'completed',
                );

                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-brand/50"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs font-bold text-brand">
                          {item.code}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted tabular-nums">
                          <Clock className="h-3.5 w-3.5" />~{item.estimatedMinutes} mnt
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-heading">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-body sm:text-sm">
                        {item.description}
                      </p>

                      {run && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                          <CheckCircle2
                            className={`h-3.5 w-3.5 ${
                              run.completed ? 'text-emerald-600' : 'text-muted/60'
                            }`}
                          />
                          <span>{run.detail}</span>
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.relatedLessonIds.map((lid) => {
                          const l = getLessonById(lid);
                          if (!l) return null;
                          return (
                            <Link
                              key={lid}
                              to={getLessonRoute(lid)}
                              className="rounded-md border border-border-subtle bg-surface-muted/50 px-2 py-0.5 font-mono text-[11px] font-medium text-muted hover:border-brand hover:text-brand"
                              title={l.title}
                            >
                              Lesson {l.code}
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 border-t border-border-subtle pt-3">
                      {!prereqMet && item.recommendedAfterLessonIds.length > 0 && (
                        <p className="text-[11px] text-amber-700 dark:text-amber-300">
                          Disarankan setelah:{' '}
                          {item.recommendedAfterLessonIds
                            .map((id) => getLessonById(id)?.code)
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                      )}
                      <Link
                        to={item.route}
                        className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-brand-hover dark:text-slate-950"
                      >
                        <span>Buka Simulasi</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Capstone Link Banner */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand/30 bg-brand-soft/35 p-5 sm:p-6">
        <div className="min-w-0 flex-1 space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand">
            <Target className="h-4 w-4" />
            Praktik Terpadu · Bagian dari Final Competency Assessment
          </p>
          <h2 className="font-display text-lg font-bold text-heading">
            PE Intern Capstone Mission (7 Langkah)
          </h2>
          <p className="text-sm text-body">
            Misi akhir terpadu yang menggabungkan pengumpulan bukti, diagnosis masalah, dan penyusunan laporan akhir. Status saat ini:{' '}
            <strong className="text-heading">{capstoneStatus.detail}</strong>.
          </p>
        </div>
        <Link
          to={CAPSTONE_PRACTICE_ROUTE}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-hover dark:text-slate-950"
        >
          <span>Buka Capstone</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}

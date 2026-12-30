import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarClock,
  Check,
  Eye,
  FileText,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { ProgressBar } from '../../components/common/ProgressBar';
import {
  WorkSimStatusPill,
  WorkSimSubnav,
} from '../../components/work-simulation/WorkSimSubnav';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { WorkSimModuleKey } from '../../types/workSimulation';
import {
  computeAverageRubric,
  computeModuleStatus,
  useWorkSimulationState,
  WORK_SIMULATION_STORAGE_KEY,
} from '../../utils/workSimulationStorage';

const SIM_MODULES: {
  key: WorkSimModuleKey;
  code: string;
  to: string;
  title: string;
  priority?: string;
  description: string;
  icon: typeof BarChart3;
  highlights: string[];
}[] = [
  {
    key: 'dashboard',
    code: 'MODUL A',
    to: '/work-simulation/dashboard',
    title: 'Production Control Dashboard',
    priority: 'Prioritas 1',
    description:
      'Latih cara membaca KPI shift, grafik Recharts, mengidentifikasi indikator abnormal, meminta data tambahan (termasuk syarat OEE), dan menentukan follow-up.',
    icon: BarChart3,
    highlights: ['3 skenario (Target 500 vs 420)', 'Filter Shift A/B/Total', '4 grafik interaktif'],
  },
  {
    key: 'maintenance',
    code: 'MODUL B',
    to: '/work-simulation/maintenance',
    title: 'System Maintenance Simulation',
    priority: 'Prioritas 2',
    description:
      'Pantau daftar Work Order sintetis, filter PM/CM/BM dan overdue, tambahkan catatan follow-up simulatif, serta pelajari batas kewenangan intern.',
    icon: Wrench,
    highlights: ['7 WO fiktif + overdue', 'Catatan follow-up tersimpan', 'Kasus Conveyor Line A'],
  },
  {
    key: 'observation',
    code: 'MODUL C',
    to: '/work-simulation/factory-observation',
    title: 'Factory Observation Simulation',
    description:
      'Simulasi pengamatan lantai pabrik dengan denah interaktif: conveyor berhenti, tumpukan WIP, Cycle Time naik, dan defect berulang.',
    icon: Eye,
    highlights: ['4 skenario observasi', 'Denah zona pabrik SVG', 'Alur Observe → Recommend'],
  },
  {
    key: 'dailyWork',
    code: 'MODUL D',
    to: '/work-simulation/daily-work',
    title: 'Daily Work Simulation',
    description:
      'Jelajahi rutinitas harian 8 langkah seorang PE Intern dari Daily Briefing hingga Daily Handover melalui 3 skenario keputusan nyata.',
    icon: CalendarClock,
    highlights: ['Timeline 8 aktivitas', '3 skenario prioritas', 'Feedback rubrik 5 kriteria'],
  },
  {
    key: 'reporting',
    code: 'MODUL E',
    to: '/work-simulation/reporting',
    title: 'Reporting & Communication',
    description:
      'Latihan menyusun 4 template laporan profesional lengkap dengan validasi, preview, contoh pengisian cepat, salin teks, dan mode cetak.',
    icon: FileText,
    highlights: ['4 template laporan', 'Copy & Print-Friendly', 'Draf tersimpan lokal'],
  },
];

export function WorkSimulationHubPage() {
  useDocumentTitle('PE Work Simulation');
  const { state, resetAllWorkSimulation } = useWorkSimulationState();
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const completedCount = state.completedModules.length;
  const avgRubric = computeAverageRubric(state);
  const answeredCount = Object.keys(state.answeredQuestions).length;

  const handleConfirmReset = () => {
    resetAllWorkSimulation();
    setConfirmReset(false);
    setResetDone(true);
    window.setTimeout(() => setResetDone(false), 2600);
  };

  return (
    <div className="space-y-6">
      <WorkSimSubnav />

      {/* Hero */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <Briefcase className="h-3.5 w-3.5" />
            Tahap 7 · Simulasi Kerja PE Intern
          </span>
          <span className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-0.5 font-mono text-[11px] text-muted">
            5 Modul Interaktif
          </span>
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          PE Work Simulation
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body sm:text-base">
          Latih alur kerja nyata seorang Production Engineering Intern di pabrik
          manufaktur kulkas — mulai dari follow-up Dashboard Production Control,
          pemantauan System Maintenance, observasi aman di lantai produksi, rutinitas
          harian, hingga penyusunan laporan profesional.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            to="/work-simulation/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Mulai Simulasi Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/work-simulation/maintenance"
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
          >
            <Wrench className="h-4 w-4 text-muted" />
            <span>Buka Simulasi Maintenance</span>
          </Link>
        </div>

        {/* Progress & Metrics */}
        <div className="mt-6 grid gap-4 border-t border-border-subtle pt-5 sm:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>Progres Eksplorasi Simulasi</span>
              <span className="font-mono font-semibold text-heading tabular-nums">
                {completedCount} / {SIM_MODULES.length} modul selesai
              </span>
            </div>
            <div className="mt-2">
              <ProgressBar
                value={completedCount}
                max={SIM_MODULES.length}
                tone="brand"
                size="md"
                label="Progres eksplorasi PE Work Simulation"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2">
              <p className="text-muted">Keputusan Dijawab</p>
              <p className="mt-0.5 font-mono text-base font-bold text-heading tabular-nums">
                {answeredCount}
              </p>
            </div>
            <div className="rounded-lg border border-border-subtle bg-surface-muted/50 px-3 py-2">
              <p className="text-muted">Batas Kewenangan</p>
              <p className="mt-0.5 font-mono text-base font-bold text-heading tabular-nums">
                {avgRubric ? `${avgRubric.authorityBoundary}/100` : '—'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Module Cards */}
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {SIM_MODULES.map((mod) => {
          const Icon = mod.icon;
          const status = computeModuleStatus(state, mod.key);
          return (
            <article
              key={mod.key}
              className="flex flex-col rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-[#2563EB]/45"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-[#2563EB] dark:text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {mod.priority && (
                    <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-800 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300">
                      {mod.priority}
                    </span>
                  )}
                  <WorkSimStatusPill status={status} />
                </div>
              </div>

              <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                {mod.code}
              </p>
              <h3 className="mt-0.5 text-base font-semibold text-heading">
                {mod.title}
              </h3>
              <p className="mt-1.5 flex-1 text-xs leading-relaxed text-body">
                {mod.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-border-subtle pt-3">
                {mod.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-md border border-border-subtle bg-surface-muted/60 px-2 py-0.5 text-[10px] text-body"
                  >
                    {h}
                  </li>
                ))}
              </ul>

              <Link
                to={mod.to}
                className="mt-4 inline-flex items-center justify-between rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:hover:text-blue-400"
              >
                <span>{status === 'completed' ? 'Tinjau Kembali' : 'Buka Simulasi'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </article>
          );
        })}
      </section>

      {/* Rubric Average & Scope Notice */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Rata-Rata Skor Rubrik Keputusan
          </h3>
          {avgRubric ? (
            <div className="mt-3 space-y-2.5 text-xs">
              {[
                { label: 'Ketepatan Identifikasi Masalah', value: avgRubric.problemIdentification },
                { label: 'Ketepatan Pengumpulan Data', value: avgRubric.dataCollection },
                { label: 'Ketepatan Analisis', value: avgRubric.analysis },
                { label: 'Ketepatan Tindakan Follow-up', value: avgRubric.followUp },
                { label: 'Pemahaman Batas Kewenangan', value: avgRubric.authorityBoundary },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-muted">
                    <span>{item.label}</span>
                    <span className="font-mono font-semibold text-heading tabular-nums">
                      {item.value} / 100
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                    <div
                      className="h-full rounded-full bg-[#2563EB]"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Belum ada latihan keputusan yang dijawab. Buka salah satu modul simulasi
              (A–D) dan pilih tindakan terbaik untuk mulai merekam skor rubrik Anda.
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5">
          <div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <ShieldAlert className="h-4.5 w-4.5" />
              <h3 className="text-sm font-semibold text-heading">
                Penyimpanan Terpisah &amp; Reset Aman
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Progres PE Work Simulation, catatan follow-up Work Order, skor rubrik,
              dan draf laporan disimpan terpisah pada kunci{' '}
              <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
                {WORK_SIMULATION_STORAGE_KEY}
              </code>
              . Mereset simulasi ini <strong>tidak</strong> akan menghapus progres
              Modul 01–04 maupun riwayat Uji Pengetahuan.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-900/70 dark:bg-amber-950/60 dark:text-amber-200 dark:hover:bg-amber-900/70"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Progres Simulasi Kerja</span>
              </button>
            ) : (
              <>
                <span className="text-xs font-medium text-amber-800 dark:text-amber-300">
                  Yakin hapus seluruh data Stage 7?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700"
                >
                  Ya, Reset Stage 7
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-body hover:bg-surface-hover"
                >
                  Batal
                </button>
              </>
            )}

            {resetDone && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="h-3.5 w-3.5" />
                Progres simulasi kerja direset
              </span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

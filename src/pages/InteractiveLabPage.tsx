import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calculator,
  Cpu,
  FileSpreadsheet,
  FlaskConical,
  PlayCircle,
  SearchCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { LabPreviewGraphic } from '../components/learning/ModuleSchematic';
import { LAB_SIMULATIONS } from '../data/roadmap';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAdvancedLabState } from '../utils/advancedLabStorage';

const ACTIVE_LAB_LINKS: Record<string, { to: string; cta: string; icon: typeof Calculator }> = {
  'sim-conveyor': {
    to: '/interactive-lab/conveyor-plc',
    cta: 'Buka LAB-06 Conveyor & PLC',
    icon: Cpu,
  },
  'sim-plc': {
    to: '/interactive-lab/conveyor-plc',
    cta: 'Buka LAB-06 Conveyor & PLC',
    icon: Cpu,
  },
  'sim-line': {
    to: '/interactive-lab/line-balancing',
    cta: 'Buka Simulator Line Balancing',
    icon: Sliders,
  },
  'sim-oee': {
    to: '/interactive-lab/oee-calculator',
    cta: 'Buka Kalkulator OEE',
    icon: Calculator,
  },
};

const STAGE_8_LABS = [
  {
    key: 'lab05' as const,
    code: 'LAB-05',
    title: 'Custom Production Data Sandbox',
    description:
      'Input manual atau unggah CSV tervalidasi, hitung KPI & OEE otomatis, ekspor CSV, dan kirim draf ke TPL-D Stage 7.',
    to: '/interactive-lab/production-data-sandbox',
    icon: FileSpreadsheet,
    badge: 'Data & CSV',
  },
  {
    key: 'lab06' as const,
    code: 'LAB-06',
    title: 'Advanced Conveyor & PLC Simulator',
    description:
      'Simulasi animasi sensor proximity, photoelectric, logika ladder konseptual, mode sensor fault, dan Emergency Stop.',
    to: '/interactive-lab/conveyor-plc',
    icon: Cpu,
    badge: 'Otomasi',
  },
  {
    key: 'lab07' as const,
    code: 'LAB-07',
    title: 'Production Troubleshooting Lab',
    description:
      'Lima kasus diagnosis berbasis bukti dengan metode 5 Whys, Pareto, Fishbone 4M, Cause & Effect, dan perbandingan data.',
    to: '/interactive-lab/troubleshooting',
    icon: SearchCheck,
    badge: '5 Kasus',
  },
  {
    key: 'lab08' as const,
    code: 'LAB-08',
    title: 'Guided Capstone Mission',
    description:
      'Misi terpadu 7 tahap dari monitoring produksi, investigasi data, follow-up WO, observasi aman, hingga laporan akhir.',
    to: '/interactive-lab/capstone-mission',
    icon: Award,
    badge: 'Prioritas 1',
  },
];

export function InteractiveLabPage() {
  useDocumentTitle('Lab Interaktif');
  const { state: advState } = useAdvancedLabState();

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            <FlaskConical className="h-3.5 w-3.5" />
            Tahap 8 · 7 Alat &amp; Lab Interaktif Aktif
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-bold tracking-tight text-heading">
          Lab Interaktif Teknik
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body sm:text-base">
          Praktikkan konsep manufaktur kulkas, penyeimbangan lini, OEE, pengolahan data
          CSV, simulasi Conveyor &amp; PLC, troubleshooting berbasis bukti, hingga misi
          capstone PE terpadu.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            to="/interactive-lab/refrigerator-process"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <PlayCircle className="h-4 w-4" />
            <span>Simulasi Proses Kulkas</span>
          </Link>
          <Link
            to="/interactive-lab/oee-calculator"
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
          >
            <Calculator className="h-4 w-4 text-[#06B6D4]" />
            <span>Kalkulator OEE</span>
          </Link>
          <Link
            to="/interactive-lab/line-balancing"
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
          >
            <Sliders className="h-4 w-4 text-amber-500" />
            <span>Line Balancing</span>
          </Link>
        </div>
      </section>

      {/* Featured active simulation (Stage 3) */}
      <section className="rounded-xl border border-blue-200 bg-blue-50/40 p-5 dark:border-blue-900/60 dark:bg-blue-950/20 sm:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#2563EB] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                SIM-01 · AKTIF
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Terhubung Modul 01
              </span>
            </div>
            <h3 className="text-lg font-semibold text-heading">
              Simulasi Proses Manufaktur Kulkas (10 Tahap)
            </h3>
            <p className="max-w-2xl text-xs leading-relaxed text-body sm:text-sm">
              Telusuri cabang paralel plastik &amp; logam, langkah fisik tiap tahap,
              transformasi input–output, titik cek kualitas, catatan observasi PE, dan 5
              soal uji pemahaman berbasis penalaran.
            </p>
          </div>

          <Link
            to="/interactive-lab/refrigerator-process"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Mulai Simulasi</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Stage 8 Advanced Interactive Labs */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">
            Advanced Interactive Lab (Tahap 8)
          </h3>
          <span className="font-mono text-xs text-muted tabular-nums">
            {advState.completedLabs.length} / 4 selesai
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {STAGE_8_LABS.map((lab) => {
            const Icon = lab.icon;
            const done = advState.completedLabs.includes(lab.key);
            return (
              <article
                key={lab.key}
                className={`flex flex-col rounded-xl border bg-surface p-5 transition-colors hover:border-[#2563EB]/50 ${
                  lab.key === 'lab08'
                    ? 'border-blue-300 dark:border-blue-900/70'
                    : 'border-border-subtle'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-[#2563EB] dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex gap-1.5">
                    <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-900 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-200">
                      {lab.badge}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                        done
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-border-subtle bg-surface-muted text-muted'
                      }`}
                    >
                      {done ? 'Selesai' : 'Aktif'}
                    </span>
                  </div>
                </div>
                <p className="mt-3 font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                  {lab.code}
                </p>
                <h4 className="mt-0.5 text-base font-semibold text-heading">
                  {lab.title}
                </h4>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-body">
                  {lab.description}
                </p>
                <Link
                  to={lab.to}
                  className="mt-4 inline-flex items-center justify-between rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
                >
                  <span>{lab.key === 'lab08' && advState.capstone.unlockedStep > 1 ? 'Lanjutkan Misi' : 'Buka Laboratorium'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Lab Cards (All Active Now!) */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold text-heading">
          Alat Analisis &amp; Simulasi Lainnya
        </h3>
        <div className="grid gap-5 md:grid-cols-2">
          {LAB_SIMULATIONS.map((sim) => {
            const activeInfo = ACTIVE_LAB_LINKS[sim.id];
            return (
              <article
                key={sim.id}
                className={`flex flex-col overflow-hidden rounded-xl border bg-surface ${
                  activeInfo
                    ? 'border-blue-200 dark:border-blue-900/60'
                    : 'border-border-subtle'
                }`}
              >
                <LabPreviewGraphic kind={sim.kind} />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                      {sim.code}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
                      <Sparkles className="h-3 w-3" />
                      Aktif
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-base font-semibold text-heading">
                    {sim.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {sim.description}
                  </p>

                  <div className="mt-4 flex-1">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                      {activeInfo ? 'Fitur Tersedia' : 'Fitur yang Direncanakan'}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {sim.plannedCapabilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-body"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {sim.relatedModules.map((mod) => (
                        <span
                          key={mod}
                          className="rounded border border-border-subtle bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-body"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>

                    {activeInfo && (
                      <Link
                        to={activeInfo.to}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <span>{activeInfo.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

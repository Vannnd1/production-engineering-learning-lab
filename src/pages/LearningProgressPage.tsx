import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Clock3,
  Database,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ProgressBar } from '../components/common/ProgressBar';
import { ModuleStatusBadge } from '../components/common/StatusBadge';
import { LEARNING_MODULES } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import { useProgress } from '../hooks/useProgress';
import { formatDuration } from '../utils/progress';
import { PROGRESS_STORAGE_KEY } from '../utils/storage';

export function LearningProgressPage() {
  useDocumentTitle('Progres Belajar');
  const { resolvedTheme } = usePreferences();
  const { progress, snapshot } = useProgress();

  const chartData = snapshot.summaries.map((item) => ({
    name: `Mod ${item.moduleNumber}`,
    fullTitle: item.shortTitle,
    Tracked: item.hasFullContent ? item.completedCount : item.introducedCount,
    Remaining: item.hasFullContent
      ? Math.max(0, item.totalTopics - item.completedCount)
      : item.plannedCount,
  }));

  const axisColor = resolvedTheme === 'dark' ? '#94a3b8' : '#64748b';
  const gridColor = resolvedTheme === 'dark' ? '#1e293b' : '#e2e8f0';
  const remainingBarColor = resolvedTheme === 'dark' ? '#334155' : '#cbd5e1';

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Progres Belajar
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-body">
          Progres Modul 01–04 dihitung langsung dari materi yang Anda tandai selesai di
          Local Storage. Riwayat kuis tersimpan terpisah di halaman Uji Pengetahuan.
        </p>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
              Progres Aktif · Tahap 6
            </p>
            <h3 className="mt-1 text-xl font-semibold text-heading">
              Modul 01–04: {snapshot.completedStage2Lessons} dari{' '}
              {snapshot.totalStage2Lessons} materi selesai
            </h3>
            <p className="mt-1 text-sm text-muted tabular-nums">
              {snapshot.introducedTopics} dari {snapshot.totalTopics} total topik
              tercatat ({snapshot.exposurePercent}%) · Est.{' '}
              {formatDuration(snapshot.totalEstimatedMinutes)} total kurikulum
            </p>
          </div>

          <Link
            to={snapshot.continueHref}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Lanjutkan Belajar</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-5">
          <ProgressBar
            value={snapshot.completedStage2Lessons}
            max={snapshot.totalStage2Lessons}
            tone="brand"
            size="md"
            label="Progres penyelesaian Modul 01–04"
          />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
            <span className="text-xs font-medium text-muted">Modul Selesai</span>
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {snapshot.completedModules}
          </p>
          <p className="mt-1 text-xs text-muted">Seluruh materi modul selesai</p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between text-amber-500">
            <span className="text-xs font-medium text-muted">Sedang Berjalan</span>
            <Clock3 className="h-4 w-4" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {snapshot.inProgressModules}
          </p>
          <p className="mt-1 text-xs text-muted">Sedang dipelajari aktif</p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-medium text-muted">Belum Dimulai</span>
            <Circle className="h-4 w-4" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {snapshot.notStartedModules}
          </p>
          <p className="mt-1 text-xs text-muted">Siap dimulai</p>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center justify-between text-[#06B6D4]">
            <span className="text-xs font-medium text-muted">Materi Lengkap Selesai</span>
            <BookOpenCheck className="h-4 w-4" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold text-heading tabular-nums">
            {snapshot.completedStage2Lessons}
            <span className="text-sm font-normal text-muted">
              {' '}
              / {snapshot.totalStage2Lessons}
            </span>
          </p>
          <p className="mt-1 text-xs text-muted">
            {snapshot.totalStage2Lessons - snapshot.completedStage2Lessons} materi
            tersisa
          </p>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <h3 className="text-base font-semibold text-heading">
            Progres per Modul
          </h3>
          <p className="mt-0.5 text-xs text-muted">
            Seluruh Modul 01–04 menampilkan jumlah materi selesai aktual dari Local
            Storage.
          </p>

          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={gridColor}
                />
                <XAxis
                  dataKey="name"
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{
                    fill:
                      resolvedTheme === 'dark'
                        ? 'rgba(148, 163, 184, 0.08)'
                        : 'rgba(15, 23, 42, 0.04)',
                  }}
                  contentStyle={{
                    backgroundColor:
                      resolvedTheme === 'dark' ? '#0f172a' : '#ffffff',
                    borderColor:
                      resolvedTheme === 'dark' ? '#334155' : '#e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: resolvedTheme === 'dark' ? '#f8fafc' : '#0f172a',
                  }}
                  labelFormatter={(_, payload) => {
                    const entry = payload?.[0]?.payload as
                      | { name: string; fullTitle: string }
                      | undefined;
                    return entry ? `${entry.name} · ${entry.fullTitle}` : '';
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }} />
                <Bar
                  dataKey="Tracked"
                  name="Selesai / Diperkenalkan"
                  stackId="topics"
                  fill="#2563EB"
                  radius={[0, 0, 4, 4]}
                  maxBarSize={48}
                />
                <Bar
                  dataKey="Remaining"
                  name="Tersisa / Rencana"
                  stackId="topics"
                  fill={remainingBarColor}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={48}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="space-y-3">
          {LEARNING_MODULES.map((mod) => {
            const summary = snapshot.summaries.find((s) => s.moduleId === mod.id);
            if (!summary) return null;
            const currentVal = summary.hasFullContent
              ? summary.completedCount
              : summary.introducedCount;
            return (
              <div
                key={mod.id}
                className="rounded-xl border border-border-subtle bg-surface p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
                      MODUL {mod.number}
                    </span>
                    <h4 className="truncate text-sm font-semibold text-heading">
                      {mod.title}
                    </h4>
                  </div>
                  <ModuleStatusBadge
                    status={summary.status}
                    isInitiallyStudied={summary.isInitiallyStudied}
                  />
                </div>

                <div className="mt-3 space-y-1.5">
                  <ProgressBar
                    value={currentVal}
                    max={summary.totalTopics}
                    tone={
                      summary.status === 'completed'
                        ? 'success'
                        : summary.status === 'in_progress'
                          ? 'brand'
                          : 'neutral'
                    }
                    label={`Progres ${mod.title}`}
                  />
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span className="tabular-nums">
                      {currentVal} / {summary.totalTopics}{' '}
                      {summary.hasFullContent
                        ? 'materi selesai'
                        : mod.isInitiallyStudied
                          ? 'diperkenalkan'
                          : 'dimulai'}
                    </span>
                    <Link
                      to={`/modules/${mod.slug}`}
                      className="font-medium text-[#2563EB] hover:underline dark:text-blue-400"
                    >
                      {summary.hasFullContent
                        ? summary.completedCount > 0
                          ? 'Lanjutkan'
                          : 'Mulai'
                        : mod.isInitiallyStudied
                          ? 'Tinjau'
                          : 'Buka'}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-[#06B6D4]">
              <Database className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-heading">
                Data Local Storage Aktif (Skema v2)
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-body">
                Data berikut tersimpan lokal di browser Anda pada kunci{' '}
                <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-heading">
                  {PROGRESS_STORAGE_KEY}
                </code>{' '}
                dan terpisah dari preferensi tampilan (
                <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-heading">
                  pe-lab:preferences:v1
                </code>
                ).
              </p>
            </div>
          </div>

          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            Tersimpan · Aktif
          </span>
        </div>

        <pre className="mt-4 max-h-56 overflow-auto rounded-lg border border-border-subtle bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-slate-200">
          {JSON.stringify(progress, null, 2)}
        </pre>
      </section>
    </div>
  );
}

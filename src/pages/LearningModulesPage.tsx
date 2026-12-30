import { useMemo, useState } from 'react';
import { LayoutGrid, List, Search, SearchX, X } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { ModuleGrid } from '../components/learning/ModuleGrid';
import { LEARNING_MODULES } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import { useProgress } from '../hooks/useProgress';
import type { ModuleStatus } from '../types/learning';

type StatusFilter = 'all' | ModuleStatus;

const FILTER_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'completed', label: 'Selesai' },
  { value: 'in_progress', label: 'Sedang Berjalan' },
  { value: 'not_started', label: 'Belum Dimulai' },
];

export function LearningModulesPage() {
  useDocumentTitle('Modul Belajar');
  const { preferences, setModulesViewMode } = usePreferences();
  const { getModuleSummary } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const counts = useMemo(() => {
    const statuses = LEARNING_MODULES.map(
      (m) => getModuleSummary(m.id)?.status ?? m.status,
    );
    return {
      all: statuses.length,
      completed: statuses.filter((s) => s === 'completed').length,
      in_progress: statuses.filter((s) => s === 'in_progress').length,
      not_started: statuses.filter((s) => s === 'not_started').length,
    };
  }, [getModuleSummary]);

  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return LEARNING_MODULES.filter((mod) => {
      const modStatus = getModuleSummary(mod.id)?.status ?? mod.status;
      if (statusFilter !== 'all' && modStatus !== statusFilter) return false;
      if (!query) return true;
      return (
        mod.title.toLowerCase().includes(query) ||
        mod.description.toLowerCase().includes(query) ||
        mod.category.toLowerCase().includes(query) ||
        `modul ${mod.number}`.includes(query) ||
        `module ${mod.number}`.includes(query) ||
        mod.topics.some((topic) => topic.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, statusFilter, getModuleSummary]);

  const hasActiveFilters = searchQuery.trim().length > 0 || statusFilter !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Modul Belajar
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-body">
          Kurikulum terstruktur yang mencakup manufaktur kulkas, otomasi industri,
          metrik kinerja, dan perawatan mesin. Pilih modul untuk melihat tujuan
          pembelajaran dan daftar materi.
        </p>
      </div>

      {/* Filter & search toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berdasarkan judul, topik, atau nomor modul…"
            aria-label="Cari modul belajar"
            className="h-9 w-full rounded-lg border border-border-subtle bg-surface-muted/50 pl-9 pr-8 text-sm text-heading placeholder:text-muted focus:border-[#2563EB] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-heading"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-border-subtle bg-surface-muted/60 p-1"
            role="tablist"
            aria-label="Filter modul berdasarkan status"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = statusFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(option.value)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-surface text-heading shadow-xs'
                      : 'text-muted hover:text-heading'
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="font-mono text-[11px] opacity-75 tabular-nums">
                    {counts[option.value]}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center rounded-lg border border-border-subtle bg-surface-muted/60 p-1"
            aria-label="Ubah tampilan daftar modul"
          >
            <button
              type="button"
              onClick={() => setModulesViewMode('grid')}
              aria-label="Tampilan kisi"
              aria-pressed={preferences.modulesViewMode === 'grid'}
              className={`rounded-md p-1.5 transition-colors ${
                preferences.modulesViewMode === 'grid'
                  ? 'bg-surface text-heading shadow-xs'
                  : 'text-muted hover:text-heading'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setModulesViewMode('list')}
              aria-label="Tampilan daftar"
              aria-pressed={preferences.modulesViewMode === 'list'}
              className={`rounded-md p-1.5 transition-colors ${
                preferences.modulesViewMode === 'list'
                  ? 'bg-surface text-heading shadow-xs'
                  : 'text-muted hover:text-heading'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted">
        <p>
          Menampilkan{' '}
          <span className="font-mono font-medium text-heading">
            {filteredModules.length}
          </span>{' '}
          dari <span className="font-mono">{LEARNING_MODULES.length}</span> modul
          {statusFilter === 'completed'
            ? ' · Catatan: Modul 02 berstatus Dipelajari Awal (belum dikuasai penuh).'
            : ''}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="font-medium text-[#2563EB] hover:underline dark:text-blue-400"
          >
            Atur ulang filter
          </button>
        )}
      </div>

      {filteredModules.length > 0 ? (
        <ModuleGrid modules={filteredModules} viewMode={preferences.modulesViewMode} />
      ) : (
        <EmptyState
          icon={SearchX}
          title="Tidak ada modul yang cocok"
          description={
            statusFilter === 'in_progress'
              ? 'Belum ada modul berstatus Sedang Berjalan. Tandai satu materi di Modul 01 sebagai selesai untuk memulai progres aktif.'
              : 'Coba ubah kata kunci pencarian atau hapus filter status yang sedang aktif.'
          }
          action={
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Tampilkan Semua Modul
            </button>
          }
        />
      )}
    </div>
  );
}

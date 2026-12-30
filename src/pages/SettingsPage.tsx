import { useState } from 'react';
import {
  Check,
  Database,
  LayoutGrid,
  List,
  Monitor,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  User,
} from 'lucide-react';
import { BackupRestorePanel } from '../components/settings/BackupRestorePanel';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { usePreferences } from '../hooks/usePreferences';
import { useProgress } from '../hooks/useProgress';
import type { ThemeMode } from '../types/learning';
import { PREFERENCES_STORAGE_KEY, PROGRESS_STORAGE_KEY } from '../utils/storage';

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Terang', icon: Sun },
  { value: 'dark', label: 'Gelap', icon: Moon },
  { value: 'system', label: 'Sistem', icon: Monitor },
];

export function SettingsPage() {
  useDocumentTitle('Pengaturan');
  const {
    preferences,
    setTheme,
    setSidebarCollapsed,
    setModulesViewMode,
    resetPreferences,
  } = usePreferences();
  const { resetProgress, snapshot } = useProgress();
  const [resetMessage, setResetMessage] = useState(false);
  const [resetProgressMessage, setResetProgressMessage] = useState(false);

  const handleReset = () => {
    resetPreferences();
    setResetMessage(true);
    window.setTimeout(() => setResetMessage(false), 2600);
  };

  const handleResetProgress = () => {
    resetProgress();
    setResetProgressMessage(true);
    window.setTimeout(() => setResetProgressMessage(false), 2600);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-heading">Pengaturan</h2>
        <p className="mt-1.5 text-sm text-body">
          Atur tampilan antarmuka, preferensi tata letak, dan penyimpanan lokal di
          browser Anda.
        </p>
      </div>

      {/* Profil pembelajar */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex items-center gap-2.5">
          <User className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
          <h3 className="text-base font-semibold text-heading">Profil Pembelajar</h3>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0F172A] font-mono text-base font-semibold text-white dark:bg-slate-700">
            EL
          </div>
          <div className="space-y-0.5">
            <p className="text-base font-semibold text-heading">Pembelajar Teknik</p>
            <p className="text-sm text-muted">Magang Production Engineering</p>
            <p className="text-xs text-muted">
              Profil lokal — belum memerlukan akun, backend, atau sinkronisasi cloud.
            </p>
          </div>
        </div>
      </section>

      {/* Tampilan & Tata Letak */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h3 className="text-base font-semibold text-heading">
          Tampilan &amp; Tata Letak
        </h3>
        <p className="mt-1 text-xs text-muted">
          Tersimpan otomatis di browser pada kunci{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
            {PREFERENCES_STORAGE_KEY}
          </code>
          .
        </p>

        <div className="mt-5 space-y-5 divide-y divide-border-subtle">
          {/* Tema */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-heading">Tema Warna</p>
              <p className="text-xs text-muted">
                Pilih tampilan terang, gelap, atau ikuti pengaturan sistem.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-border-subtle bg-surface-muted/60 p-1">
              {THEME_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = preferences.theme === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTheme(opt.value)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-surface text-heading shadow-xs'
                        : 'text-muted hover:text-heading'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tampilan default modul */}
          <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-heading">
                Tampilan Default Modul
              </p>
              <p className="text-xs text-muted">
                Pilih antara tampilan kartu kisi atau daftar memanjang.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-border-subtle bg-surface-muted/60 p-1">
              <button
                type="button"
                onClick={() => setModulesViewMode('grid')}
                aria-pressed={preferences.modulesViewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  preferences.modulesViewMode === 'grid'
                    ? 'bg-surface text-heading shadow-xs'
                    : 'text-muted hover:text-heading'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Kisi</span>
              </button>
              <button
                type="button"
                onClick={() => setModulesViewMode('list')}
                aria-pressed={preferences.modulesViewMode === 'list'}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  preferences.modulesViewMode === 'list'
                    ? 'bg-surface text-heading shadow-xs'
                    : 'text-muted hover:text-heading'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                <span>Daftar</span>
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-3 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-heading">
                Sidebar Desktop Ringkas
              </p>
              <p className="text-xs text-muted">
                Biarkan bilah navigasi kiri terbuka penuh atau diciutkan ke ikon.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={preferences.sidebarCollapsed}
              onClick={() => setSidebarCollapsed(!preferences.sidebarCollapsed)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                preferences.sidebarCollapsed
                  ? 'border-[#2563EB] bg-[#2563EB]'
                  : 'border-border-strong bg-surface-muted'
              }`}
            >
              <span className="sr-only">Ubah mode sidebar ringkas</span>
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  preferences.sidebarCollapsed ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Local Storage */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex items-center gap-2.5">
          <Database className="h-4.5 w-4.5 text-[#06B6D4]" />
          <h3 className="text-base font-semibold text-heading">Penyimpanan Lokal</h3>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-body">
          Preferensi tampilan dan progres belajar disimpan terpisah di browser Anda.
          Mereset salah satu tidak akan menghapus data lainnya. Saat ini{' '}
          <strong>
            {snapshot.completedStage2Lessons}/{snapshot.totalStage2Lessons} materi
            Modul 01–04
          </strong>{' '}
          tersimpan selesai di{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
            {PROGRESS_STORAGE_KEY}
          </code>
          . Riwayat skor Uji Pengetahuan disimpan terpisah di{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
            pe-lab:quiz-history:v1
          </code>
          , PE Work Simulation di{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
            pe-lab:work-simulation:v1
          </code>
          , dan Advanced Lab di{' '}
          <code className="rounded bg-surface-muted px-1 py-0.5 font-mono text-[11px] text-heading">
            pe-lab:advanced-lab:v1
          </code>
          .
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading transition-colors hover:bg-surface-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Preferensi Tampilan</span>
          </button>

          <button
            type="button"
            onClick={handleResetProgress}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-900/70 dark:bg-amber-950/60 dark:text-amber-200 dark:hover:bg-amber-900/70"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Progres Belajar</span>
          </button>

          {resetMessage && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              Preferensi tampilan dikembalikan ke default
            </span>
          )}
          {resetProgressMessage && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              Progres belajar direset
            </span>
          )}
        </div>
      </section>

      {/* Local Backup & Restore (Stage 8) */}
      <BackupRestorePanel />

      {/* Catatan akurasi konten */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-base font-semibold text-heading">
            Catatan Akurasi Konten Edukasi
          </h3>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-body">
          Production Engineering Learning Lab adalah media belajar mandiri yang ramah
          pemula. Seluruh modul memisahkan informasi historis publik PMI (2018/2019),
          referensi resmi Panasonic Global, dan teori manufaktur umum tanpa mengarang
          merek mesin, model PLC, parameter kimia, maupun SOP internal pabrik.
        </p>
      </section>
    </div>
  );
}

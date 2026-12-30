import { Fragment, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Moon, Search, Sun } from 'lucide-react';
import { getLessonById } from '../../data/lessons';
import { getModuleBySlug } from '../../data/modules';
import { usePreferences } from '../../hooks/usePreferences';
import { GlobalSearchModal } from './GlobalSearchModal';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface HeaderMeta {
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

function getHeaderMeta(pathname: string): HeaderMeta {
  if (pathname === '/') {
    return {
      title: 'Beranda',
      breadcrumbs: [{ label: 'PE Learning Lab', to: '/' }, { label: 'Beranda' }],
    };
  }
  if (pathname === '/modules') {
    return {
      title: 'Modul Belajar',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Modul Belajar' }],
    };
  }
  if (pathname.startsWith('/modules/')) {
    const segments = pathname.replace('/modules/', '').split('/').filter(Boolean);
    const slug = segments[0];
    const lessonId = segments[1];
    const mod = getModuleBySlug(slug);
    const lesson = lessonId ? getLessonById(lessonId) : undefined;

    if (mod && lesson) {
      return {
        title: `Materi ${lesson.code}`,
        breadcrumbs: [
          { label: 'Beranda', to: '/' },
          { label: 'Modul', to: '/modules' },
          { label: `Modul ${mod.number}`, to: `/modules/${mod.slug}` },
          { label: lesson.title },
        ],
      };
    }

    return {
      title: mod ? `Modul ${mod.number}` : 'Detail Modul',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Modul Belajar', to: '/modules' },
        { label: mod ? `Modul ${mod.number} · ${mod.shortTitle}` : 'Tidak Ditemukan' },
      ],
    };
  }
  if (pathname === '/panasonic') {
    return {
      title: 'Manufaktur Panasonic',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Manufaktur Panasonic' }],
    };
  }
  if (pathname === '/references') {
    return {
      title: 'Pustaka Referensi',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Pustaka Referensi' }],
    };
  }
  if (pathname === '/lab') {
    return {
      title: 'Lab Interaktif',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Lab Interaktif' }],
    };
  }
  if (pathname === '/interactive-lab/refrigerator-process') {
    return {
      title: 'Simulasi Proses Kulkas',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'Simulasi Proses Kulkas' },
      ],
    };
  }
  if (pathname === '/interactive-lab/oee-calculator') {
    return {
      title: 'Kalkulator OEE',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'Kalkulator OEE' },
      ],
    };
  }
  if (pathname === '/interactive-lab/line-balancing') {
    return {
      title: 'Simulator Line Balancing',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'Simulator Line Balancing' },
      ],
    };
  }
  if (pathname === '/interactive-lab/production-data-sandbox') {
    return {
      title: 'Production Data Sandbox',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'LAB-05 · Data Sandbox' },
      ],
    };
  }
  if (pathname === '/interactive-lab/conveyor-plc') {
    return {
      title: 'Conveyor & PLC Simulator',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'LAB-06 · Conveyor & PLC' },
      ],
    };
  }
  if (pathname === '/interactive-lab/troubleshooting') {
    return {
      title: 'Production Troubleshooting Lab',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'LAB-07 · Troubleshooting' },
      ],
    };
  }
  if (pathname === '/interactive-lab/capstone-mission') {
    return {
      title: 'PE Case Mission (Capstone)',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Lab Interaktif', to: '/lab' },
        { label: 'LAB-08 · Capstone Mission' },
      ],
    };
  }
  if (pathname === '/knowledge-check') {
    return {
      title: 'Uji Pengetahuan',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Uji Pengetahuan' }],
    };
  }
  if (pathname === '/knowledge-check/review') {
    return {
      title: 'Review Jawaban Salah',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'Uji Pengetahuan', to: '/knowledge-check' },
        { label: 'Review Salah' },
      ],
    };
  }
  if (pathname === '/flashcards') {
    return {
      title: 'Industrial Flashcards',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Flashcards' }],
    };
  }
  if (pathname === '/assessment') {
    return {
      title: 'Assessment Dashboard',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Assessment' }],
    };
  }
  if (pathname === '/pocket-guide') {
    return {
      title: 'PE Intern Pocket Guide',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Pocket Guide' }],
    };
  }
  if (pathname === '/achievement-summary') {
    return {
      title: 'Ringkasan Pencapaian',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Achievement Summary' }],
    };
  }
  if (pathname === '/improvement-simulator') {
    return {
      title: 'PE Improvement Simulator',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Improvement Simulator' }],
    };
  }
  if (pathname === '/work-simulation') {
    return {
      title: 'PE Work Simulation',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'PE Work Simulation' }],
    };
  }
  if (pathname === '/work-simulation/dashboard') {
    return {
      title: 'Production Control Dashboard',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'PE Work Simulation', to: '/work-simulation' },
        { label: 'Kontrol Produksi' },
      ],
    };
  }
  if (pathname === '/work-simulation/maintenance') {
    return {
      title: 'System Maintenance Simulation',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'PE Work Simulation', to: '/work-simulation' },
        { label: 'Maintenance' },
      ],
    };
  }
  if (pathname === '/work-simulation/factory-observation') {
    return {
      title: 'Factory Observation',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'PE Work Simulation', to: '/work-simulation' },
        { label: 'Observasi Pabrik' },
      ],
    };
  }
  if (pathname === '/work-simulation/daily-work') {
    return {
      title: 'Daily Work Simulation',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'PE Work Simulation', to: '/work-simulation' },
        { label: 'Aktivitas Harian' },
      ],
    };
  }
  if (pathname === '/work-simulation/reporting') {
    return {
      title: 'Reporting & Communication',
      breadcrumbs: [
        { label: 'Beranda', to: '/' },
        { label: 'PE Work Simulation', to: '/work-simulation' },
        { label: 'Pelaporan' },
      ],
    };
  }
  if (pathname === '/progress') {
    return {
      title: 'Progres Belajar',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Progres Belajar' }],
    };
  }
  if (pathname === '/settings') {
    return {
      title: 'Pengaturan',
      breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Pengaturan' }],
    };
  }
  return {
    title: 'Halaman Tidak Ditemukan',
    breadcrumbs: [{ label: 'Beranda', to: '/' }, { label: 'Tidak Ditemukan' }],
  };
}

interface AppHeaderProps {
  onOpenMobileMenu: () => void;
}

export function AppHeader({ onOpenMobileMenu }: AppHeaderProps) {
  const { pathname } = useLocation();
  const { resolvedTheme, toggleTheme } = usePreferences();
  const meta = getHeaderMeta(pathname);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border-subtle bg-surface/95 px-4 backdrop-blur-sm sm:px-6 print:hidden">
      {/* Left: Mobile trigger + Breadcrumb & Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Buka menu navigasi"
          className="rounded-lg border border-border-subtle p-2 text-body hover:bg-surface-hover hover:text-heading lg:hidden"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>

        <div className="min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1 overflow-hidden text-xs text-muted"
          >
            {meta.breadcrumbs.map((crumb, idx) => (
              <Fragment key={`${crumb.label}-${idx}`}>
                {idx > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="truncate transition-colors hover:text-heading"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="truncate font-medium text-body">{crumb.label}</span>
                )}
              </Fragment>
            ))}
          </nav>
          <h1 className="truncate text-base font-semibold leading-tight text-heading sm:text-lg">
            {meta.title}
          </h1>
        </div>
      </div>

      {/* Right: Global search trigger + theme toggle + avatar */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Buka pencarian global (Ctrl+K)"
          className="flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-surface-muted/70 px-2.5 text-xs text-muted transition-colors hover:border-[#2563EB]/50 hover:text-heading md:w-52 md:px-3 lg:w-64"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden flex-1 truncate text-left md:inline">Cari materi, KPI, lab…</span>
          <kbd className="hidden rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted md:inline">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Ubah ke tema ${resolvedTheme === 'dark' ? 'terang' : 'gelap'}`}
          title={`Ubah ke tema ${resolvedTheme === 'dark' ? 'terang' : 'gelap'}`}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface text-body transition-colors hover:bg-surface-hover hover:text-heading"
        >
          {resolvedTheme === 'dark' ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>

        <Link
          to="/settings"
          title="Pembelajar Teknik · Magang Production Engineering"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-[#0F172A] font-mono text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-slate-700"
        >
          EL
        </Link>
      </div>
    </header>
    <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

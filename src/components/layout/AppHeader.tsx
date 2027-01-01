import { Fragment, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu, Moon, Search, Sun } from 'lucide-react';
import { getLevelBySlug } from '../../data/learningPath';
import { getLessonById } from '../../data/lessons';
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
      title: 'Dashboard',
      breadcrumbs: [{ label: 'PE Learning Lab', to: '/' }, { label: 'Dashboard' }],
    };
  }
  if (pathname === '/learn') {
    return {
      title: 'Learning Path',
      breadcrumbs: [{ label: 'Dashboard', to: '/' }, { label: 'Learning Path' }],
    };
  }
  if (pathname.startsWith('/learn/')) {
    const segments = pathname.replace('/learn/', '').split('/').filter(Boolean);
    const levelSlug = segments[0];
    const lessonId = segments[1];
    const level = levelSlug ? getLevelBySlug(levelSlug) : undefined;
    const lesson = lessonId ? getLessonById(lessonId) : undefined;

    if (level && lesson) {
      return {
        title: `Lesson ${lesson.code}`,
        breadcrumbs: [
          { label: 'Dashboard', to: '/' },
          { label: 'Learning Path', to: '/learn' },
          { label: `Level ${level.number}`, to: `/learn/${level.slug}` },
          { label: lesson.title },
        ],
      };
    }

    return {
      title: level ? `Level ${level.number}` : 'Detail Level',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Learning Path', to: '/learn' },
        { label: level ? `Level ${level.number} · ${level.shortTitle}` : 'Tidak Ditemukan' },
      ],
    };
  }
  if (pathname === '/practice') {
    return {
      title: 'Practice Lab',
      breadcrumbs: [{ label: 'Dashboard', to: '/' }, { label: 'Practice Lab' }],
    };
  }
  if (pathname.startsWith('/interactive-lab/')) {
    const sub = pathname.replace('/interactive-lab/', '');
    const map: Record<string, string> = {
      'refrigerator-process': 'Simulasi Alur Pabrik Kulkas',
      'oee-calculator': 'OEE Calculator Interaktif',
      'line-balancing': 'Line Balancing Simulator',
      'production-data-sandbox': 'Production Data Sandbox',
      'conveyor-plc': 'Conveyor & PLC Simulator',
      troubleshooting: 'Troubleshooting Lab',
      'capstone-mission': 'Capstone Mission',
    };
    const label = map[sub] ?? 'Simulasi';
    return {
      title: label,
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Practice Lab', to: '/practice' },
        { label },
      ],
    };
  }
  if (pathname.startsWith('/work-simulation/')) {
    const sub = pathname.replace('/work-simulation/', '');
    const map: Record<string, string> = {
      dashboard: 'Production Control Dashboard',
      maintenance: 'System Maintenance Simulation',
      'factory-observation': 'Factory Observation Simulation',
      'daily-work': 'Daily Work Simulation',
      reporting: 'Reporting Practice',
    };
    const label = map[sub] ?? 'Simulasi Kerja';
    return {
      title: label,
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Practice Lab', to: '/practice' },
        { label },
      ],
    };
  }
  if (pathname === '/improvement-simulator') {
    return {
      title: 'PE Improvement Simulator',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Practice Lab', to: '/practice' },
        { label: 'PE Improvement Simulator' },
      ],
    };
  }
  if (pathname === '/assessment') {
    return {
      title: 'Assessment',
      breadcrumbs: [{ label: 'Dashboard', to: '/' }, { label: 'Assessment' }],
    };
  }
  if (pathname.startsWith('/assessment/level/')) {
    const slug = pathname.replace('/assessment/level/', '');
    const lvl = getLevelBySlug(slug);
    return {
      title: lvl ? `Module Assessment · Level ${lvl.number}` : 'Module Assessment',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Assessment', to: '/assessment' },
        { label: lvl ? `Level ${lvl.number}` : 'Ujian' },
      ],
    };
  }
  if (pathname === '/assessment/final') {
    return {
      title: 'Final Competency Assessment',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Assessment', to: '/assessment' },
        { label: 'Final Assessment' },
      ],
    };
  }
  if (pathname === '/flashcards') {
    return {
      title: 'Flashcards Teknis',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Assessment', to: '/assessment' },
        { label: 'Flashcards' },
      ],
    };
  }
  if (pathname === '/knowledge-check/review') {
    return {
      title: 'Review Jawaban Salah',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Assessment', to: '/assessment' },
        { label: 'Review Jawaban Salah' },
      ],
    };
  }
  if (pathname === '/pocket-guide') {
    return {
      title: 'Pocket Guide',
      breadcrumbs: [{ label: 'Dashboard', to: '/' }, { label: 'Pocket Guide' }],
    };
  }
  if (pathname === '/resources') {
    return {
      title: 'Resources',
      breadcrumbs: [{ label: 'Dashboard', to: '/' }, { label: 'Resources' }],
    };
  }
  if (pathname === '/panasonic') {
    return {
      title: 'Konteks Manufaktur Panasonic',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Resources', to: '/resources' },
        { label: 'Manufaktur Panasonic' },
      ],
    };
  }
  if (pathname === '/references') {
    return {
      title: 'Pustaka Referensi',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Resources', to: '/resources' },
        { label: 'Pustaka Referensi' },
      ],
    };
  }
  if (pathname === '/settings') {
    return {
      title: 'Pengaturan & Backup',
      breadcrumbs: [
        { label: 'Dashboard', to: '/' },
        { label: 'Resources', to: '/resources' },
        { label: 'Pengaturan' },
      ],
    };
  }
  return {
    title: 'PE Learning Lab',
    breadcrumbs: [{ label: 'Dashboard', to: '/' }],
  };
}

interface AppHeaderProps {
  onOpenMobileMenu: () => void;
}

export function AppHeader({ onOpenMobileMenu }: AppHeaderProps) {
  const { pathname } = useLocation();
  const { resolvedTheme, setTheme } = usePreferences();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const meta = getHeaderMeta(pathname);
  const toggleTheme = () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border-subtle bg-surface/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8 print:hidden">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Buka menu navigasi"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface text-body transition-colors hover:bg-surface-hover hover:text-heading lg:hidden"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate font-display text-sm font-bold text-heading sm:text-base">
              {meta.title}
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="hidden items-center gap-1 text-xs text-muted sm:flex"
            >
              {meta.breadcrumbs.map((crumb, idx) => (
                <Fragment key={`${crumb.label}-${idx}`}>
                  {idx > 0 && <ChevronRight className="h-3 w-3 shrink-0 opacity-60" />}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="truncate transition-colors hover:text-heading"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="truncate font-medium text-heading">
                      {crumb.label}
                    </span>
                  )}
                </Fragment>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Cari materi, rumus, atau lab"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-surface-muted/50 px-3 text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-heading"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cari…</span>
            <kbd className="hidden rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted md:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={resolvedTheme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={resolvedTheme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface text-body transition-colors hover:bg-surface-hover hover:text-heading"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { usePreferences } from '../../hooks/usePreferences';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';

export function AppLayout() {
  const { preferences, toggleSidebarCollapsed } = usePreferences();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-app text-body">
      <AppSidebar
        collapsed={preferences.sidebarCollapsed}
        onToggleCollapse={toggleSidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <Outlet />
        </main>

        <footer className="border-t border-border-subtle bg-surface/60 px-4 py-3.5 sm:px-6 lg:px-8 print:hidden">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-2 text-xs text-muted sm:flex-row sm:items-center">
            <p>
              <span className="font-medium text-heading">Production Engineering Learning Lab</span>
            </p>
            <p>
              Materi bersifat edukatif (pemisahan sumber PMI historis, Panasonic Global &amp; teori manufaktur umum).
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

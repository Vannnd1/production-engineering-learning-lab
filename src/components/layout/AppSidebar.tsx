import { NavLink } from 'react-router-dom';
import {
  BookMarked,
  BookText,
  ClipboardCheck,
  Factory,
  FlaskConical,
  Layers,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { LESSONS } from '../../data/lessons';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/learn', label: 'Learning Path', icon: Layers },
  { to: '/practice', label: 'Practice Lab', icon: FlaskConical },
  { to: '/assessment', label: 'Assessment', icon: ClipboardCheck },
  { to: '/pocket-guide', label: 'Pocket Guide', icon: BookText },
  { to: '/resources', label: 'Resources', icon: BookMarked },
];

interface AppSidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function SidebarContent({
  collapsed,
  onToggleCollapse,
  onNavigate,
  isMobile = false,
}: {
  collapsed: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
  isMobile?: boolean;
}) {
  return (
    <div className="flex h-full flex-col bg-surface text-body">
      {/* Brand header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-border-subtle px-4 ${
          collapsed && !isMobile ? 'justify-center px-2' : 'justify-between'
        }`}
      >
        <NavLink
          to="/"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-2.5 focus:outline-none"
          title="Production Engineering Learning Lab"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-white dark:text-slate-950">
            <Factory className="h-4.5 w-4.5" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold leading-tight text-heading">
                PE Learning Lab
              </p>
              <p className="truncate text-[11px] text-muted tabular-nums">
                6 Level · {LESSONS.length} Lesson
              </p>
            </div>
          )}
        </NavLink>

        {isMobile ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Tutup menu navigasi"
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-hover hover:text-heading"
          >
            <X className="h-5 w-5" />
          </button>
        ) : !collapsed && onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Ciutkan sidebar"
            title="Ciutkan sidebar"
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-hover hover:text-heading"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* Primary 6-Item Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navigasi utama">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={onNavigate}
                  title={collapsed && !isMobile ? item.label : undefined}
                  className={({ isActive }) =>
                    [
                      'group relative flex items-center rounded-lg px-2.5 py-2.5 text-sm font-medium transition-colors',
                      collapsed && !isMobile ? 'justify-center' : 'gap-2.5',
                      isActive
                        ? 'bg-brand-soft text-brand font-semibold'
                        : 'text-body hover:bg-surface-hover hover:text-heading',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-brand"
                          aria-hidden="true"
                        />
                      )}
                      <Icon className="h-4.5 w-4.5 shrink-0" />
                      {(!collapsed || isMobile) && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        {!isMobile && collapsed && onToggleCollapse && (
          <div className="mt-4 flex justify-center border-t border-border-subtle pt-4">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Lebarkan sidebar"
              title="Lebarkan sidebar"
              className="rounded-lg p-2 text-muted transition-colors hover:bg-surface-hover hover:text-heading"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}
      </nav>

      {/* Bottom quick link to Settings */}
      <div className="shrink-0 border-t border-border-subtle p-3">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          title={collapsed && !isMobile ? 'Pengaturan & Backup' : undefined}
          className={`flex items-center rounded-lg p-2 text-sm text-body transition-colors hover:bg-surface-hover hover:text-heading ${
            collapsed && !isMobile ? 'justify-center' : 'gap-2.5'
          }`}
        >
          <Settings className="h-4 w-4 shrink-0 text-muted" />
          {(!collapsed || isMobile) && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-heading">
                Pengaturan & Backup
              </p>
              <p className="truncate text-[11px] text-muted">
                Tema & data lokal
              </p>
            </div>
          )}
        </NavLink>
      </div>
    </div>
  );
}

export function AppSidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: AppSidebarProps) {
  return (
    <>
      <aside
        className={`hidden shrink-0 border-r border-border-subtle transition-[width] duration-200 ease-out lg:block print:hidden ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent collapsed={collapsed} onToggleCollapse={onToggleCollapse} />
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi seluler"
        >
          <button
            type="button"
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
            aria-label="Tutup latar menu"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-72 max-w-[82vw] border-r border-border-subtle shadow-xl">
            <SidebarContent
              collapsed={false}
              isMobile
              onNavigate={onCloseMobile}
            />
          </aside>
        </div>
      )}
    </>
  );
}

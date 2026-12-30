import { NavLink } from 'react-router-dom';
import {
  Award,
  BarChart3,
  BookMarked,
  BookText,
  Building2,
  ClipboardCheck,
  Factory,
  FlaskConical,
  Layers,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  TrendingUp,
  X,
} from 'lucide-react';
import { BookOpen, Briefcase } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Beranda', icon: LayoutDashboard, end: true },
  { to: '/modules', label: 'Modul Belajar', icon: BookOpen },
  { to: '/panasonic', label: 'Manufaktur Panasonic', icon: Building2 },
  { to: '/references', label: 'Pustaka Referensi', icon: BookMarked },
  { to: '/lab', label: 'Lab Interaktif', icon: FlaskConical, badge: 'Aktif' },
  { to: '/improvement-simulator', label: 'Improvement Sim', icon: TrendingUp, badge: 'Baru' },
  {
    to: '/work-simulation',
    label: 'PE Work Simulation',
    icon: Briefcase,
    badge: 'Baru',
  },
  {
    to: '/knowledge-check',
    label: 'Uji Pengetahuan',
    icon: ClipboardCheck,
    badge: 'Aktif',
  },
  { to: '/flashcards', label: 'Flashcards', icon: Layers, badge: '60' },
  { to: '/assessment', label: 'Assessment', icon: TrendingUp },
  { to: '/pocket-guide', label: 'Pocket Guide', icon: BookText },
  { to: '/achievement-summary', label: 'Ringkasan', icon: Award },
  { to: '/progress', label: 'Progres Belajar', icon: BarChart3 },
  { to: '/settings', label: 'Pengaturan', icon: Settings },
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
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white dark:bg-[#2563EB]">
            <Factory className="h-4.5 w-4.5" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold leading-tight text-heading">
                PE Learning Lab
              </p>
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-muted">
                v1.0 · 48 Materi
              </p>
            </div>
          )}
        </NavLink>

        {isMobile ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Tutup menu navigasi"
            className="rounded-lg p-1.5 text-muted hover:bg-surface-hover hover:text-heading"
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

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navigasi utama">
        {(!collapsed || isMobile) && (
          <p className="mb-2 px-2.5 font-mono text-[10px] font-medium uppercase tracking-widest text-muted">
            Ruang Belajar
          </p>
        )}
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
                      'group relative flex items-center rounded-lg px-2.5 py-2 text-sm font-medium transition-colors',
                      collapsed && !isMobile ? 'justify-center' : 'justify-between gap-2',
                      isActive
                        ? 'bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-blue-400'
                        : 'text-body hover:bg-surface-hover hover:text-heading',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <span
                          className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-full bg-[#2563EB]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className="h-4.5 w-4.5 shrink-0" />
                        {(!collapsed || isMobile) && (
                          <span className="truncate">{item.label}</span>
                        )}
                      </span>
                      {(!collapsed || isMobile) && item.badge && (
                        <span className="shrink-0 rounded-full border border-border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted">
                          {item.badge}
                        </span>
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

      {/* Bottom learner profile */}
      <div className="shrink-0 border-t border-border-subtle p-3">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          title={
            collapsed && !isMobile
              ? 'Pembelajar Teknik · Magang Production Engineering'
              : undefined
          }
          className={`flex items-center rounded-lg p-2 transition-colors hover:bg-surface-hover ${
            collapsed && !isMobile ? 'justify-center' : 'gap-2.5'
          }`}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F172A] font-mono text-xs font-semibold text-white dark:bg-slate-700">
            EL
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-heading">
                Pembelajar Teknik
              </p>
              <p className="truncate text-xs text-muted">
                Magang Production Engineering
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
      {/* Desktop persistent sidebar */}
      <aside
        className={`hidden shrink-0 border-r border-border-subtle transition-[width] duration-200 ease-out lg:block print:hidden ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent collapsed={collapsed} onToggleCollapse={onToggleCollapse} />
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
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

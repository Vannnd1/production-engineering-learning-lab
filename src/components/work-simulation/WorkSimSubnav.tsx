import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  CalendarClock,
  Eye,
  FileText,
  Info,
  Wrench,
} from 'lucide-react';
import type { WorkSimStatus } from '../../types/workSimulation';

const SUBNAV_ITEMS = [
  { to: '/work-simulation', label: 'Ringkasan', icon: Briefcase, end: true },
  { to: '/work-simulation/dashboard', label: 'A. Kontrol Produksi', icon: BarChart3 },
  { to: '/work-simulation/maintenance', label: 'B. Maintenance', icon: Wrench },
  { to: '/work-simulation/factory-observation', label: 'C. Observasi Pabrik', icon: Eye },
  { to: '/work-simulation/daily-work', label: 'D. Aktivitas Harian', icon: CalendarClock },
  { to: '/work-simulation/reporting', label: 'E. Pelaporan', icon: FileText },
];

export function WorkSimSubnav() {
  return (
    <div className="space-y-3 print:hidden">
      <div className="flex items-start gap-2.5 rounded-lg border border-cyan-200 bg-cyan-50/70 px-3.5 py-2.5 text-xs text-cyan-950 dark:border-cyan-900/70 dark:bg-cyan-950/35 dark:text-cyan-200">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
        <p className="leading-relaxed">
          <strong>Data Simulasi Fiktif (Edukasi):</strong> Seluruh nama mesin, angka
          produksi, work order, dan alur di PE Work Simulation adalah data sintetis untuk
          latihan pembelajaran — <strong>bukan</strong> sistem atau SOP internal PT
          Panasonic Manufacturing Indonesia (PMI).
        </p>
      </div>

      <nav
        aria-label="Navigasi PE Work Simulation"
        className="flex flex-wrap gap-1.5 pb-1"
      >
        {SUBNAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors',
                  isActive
                    ? 'border-[#2563EB] bg-[#2563EB] text-white'
                    : 'border-border-subtle bg-surface text-body hover:bg-surface-hover hover:text-heading',
                ].join(' ')
              }
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export function WorkSimStatusPill({ status }: { status: WorkSimStatus }) {
  if (status === 'completed') {
    return (
      <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
        Selesai
      </span>
    );
  }
  if (status === 'in_progress') {
    return (
      <span className="inline-flex shrink-0 items-center rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300">
        Berjalan
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-border-subtle bg-surface-muted px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
      Belum Mulai
    </span>
  );
}

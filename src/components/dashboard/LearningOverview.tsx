import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { LearningModule } from '../../types/learning';
import { ModuleCard } from './ModuleCard';

interface LearningOverviewProps {
  modules: LearningModule[];
}

export function LearningOverview({ modules }: LearningOverviewProps) {
  return (
    <section aria-labelledby="learning-overview-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="learning-overview-heading"
            className="text-lg font-semibold tracking-tight text-heading"
          >
            Ringkasan Modul Belajar
          </h2>
          <p className="mt-0.5 text-sm text-muted">
            Empat modul terstruktur yang mencakup proses manufaktur, otomasi, metrik
            kinerja, dan perawatan mesin.
          </p>
        </div>

        <Link
          to="/modules"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-blue-400"
        >
          <span>Filter &amp; kelola modul</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {modules.map((mod) => (
          <ModuleCard key={mod.id} module={mod} viewMode="grid" />
        ))}
      </div>
    </section>
  );
}

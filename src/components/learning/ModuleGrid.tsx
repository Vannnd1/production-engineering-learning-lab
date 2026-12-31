import type { LearningModule, ModulesViewMode } from '../../types/learning';
import { ModuleCard } from '../dashboard/ModuleCard';

interface ModuleGridProps {
  modules: LearningModule[];
  viewMode: ModulesViewMode;
}

export function ModuleGrid({ modules, viewMode }: ModuleGridProps) {
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col gap-3">
        {modules.map((mod) => (
          <ModuleCard key={mod.id} module={mod} viewMode="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="@container">
      <div className="grid gap-4 md:grid-cols-2 @[1220px]:grid-cols-4">
        {modules.map((mod) => (
          <ModuleCard key={mod.id} module={mod} viewMode="grid" />
        ))}
      </div>
    </div>
  );
}

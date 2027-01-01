import type { WorkplaceSimKey } from '../types/learning';
import { readAdvancedLabState } from './advancedLabStorage';
import { readImprovementSimState } from './improvementSimStorage';
import { readWorkSimState } from './workSimulationStorage';

export interface SimulationRunStatus {
  visited: boolean;
  completed: boolean;
  detail: string;
}

export function getSimulationRunStatus(key: WorkplaceSimKey): SimulationRunStatus {
  if (key === 'improvement') {
    const imp = readImprovementSimState();
    const count = imp.completedScenarios.length;
    const attempted = Object.keys(imp.lastCompletedStep).length > 0 || imp.history.length > 0;
    return {
      visited: attempted || count > 0,
      completed: count > 0,
      detail: count > 0 ? `${count} skenario selesai` : attempted ? 'Sedang dikerjakan' : 'Belum dimulai',
    };
  }

  const ws = readWorkSimState();
  const completed = ws.completedModules.includes(key);
  const visited = ws.visitedModules.includes(key);
  return {
    visited: visited || completed,
    completed,
    detail: completed ? 'Simulasi selesai' : visited ? 'Pernah dibuka' : 'Belum dimulai',
  };
}

export function getAdvancedLabCompletion(
  labKey: 'conveyor-plc' | 'data-sandbox' | 'troubleshooting' | 'capstone',
): SimulationRunStatus {
  const adv = readAdvancedLabState();
  if (labKey === 'capstone') {
    const done = Boolean(adv.capstone.completedAt);
    const started = adv.capstone.unlockedStep > 1 || Object.keys(adv.capstone.decisions).length > 0;
    return {
      visited: started || done,
      completed: done,
      detail: done
        ? 'Misi Capstone selesai'
        : started
          ? `Langkah ${adv.capstone.currentStep}/7`
          : 'Belum dimulai',
    };
  }
  const mapKey: Record<'conveyor-plc' | 'data-sandbox' | 'troubleshooting', string> = {
    'conveyor-plc': 'plc',
    'data-sandbox': 'sandbox',
    troubleshooting: 'troubleshooting',
  };
  const target = mapKey[labKey];
  const completed = adv.completedLabs.includes(target as never);
  const visited = adv.visitedLabs.includes(target as never);
  return {
    visited: visited || completed,
    completed,
    detail: completed ? 'Lab selesai' : visited ? 'Pernah dicoba' : 'Belum dimulai',
  };
}

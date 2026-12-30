import { LESSONS } from '../data/lessons';
import { getModuleById } from '../data/modules';
import { REFERENCE_SOURCES } from '../data/references';
import type { FlashcardItem } from '../data/flashcards';
import type { PocketFormula } from '../data/pocketGuide';

export type SearchCategory =
  | 'Lessons'
  | 'Flashcards'
  | 'Pocket Guide'
  | 'Interactive Labs'
  | 'Work Simulation'
  | 'References';

export interface GlobalSearchItem {
  id: string;
  category: SearchCategory;
  title: string;
  subtitle: string;
  route: string;
  keywords: string;
}

const STATIC_LAB_ITEMS: GlobalSearchItem[] = [
  { id: 'lab-fridge', category: 'Interactive Labs', title: 'Simulasi Proses Manufaktur Kulkas', subtitle: 'SIM-01 · 10 tahap paralel & serial', route: '/interactive-lab/refrigerator-process', keywords: 'kulkas simulasi proses vacuum forming foaming' },
  { id: 'lab-oee', category: 'Interactive Labs', title: 'Kalkulator OEE Interaktif', subtitle: 'LAB-04 · Availability, Performance, Quality', route: '/interactive-lab/oee-calculator', keywords: 'oee availability performance quality kalkulator' },
  { id: 'lab-line', category: 'Interactive Labs', title: 'Simulator Line Balancing', subtitle: 'LAB-03 · Takt time, bottleneck, idle time', route: '/interactive-lab/line-balancing', keywords: 'line balancing takt bottleneck idle efficiency' },
  { id: 'lab-sandbox', category: 'Interactive Labs', title: 'Custom Production Data Sandbox', subtitle: 'LAB-05 · Input manual, CSV import, ekspor TPL-D', route: '/interactive-lab/production-data-sandbox', keywords: 'sandbox csv import data oee' },
  { id: 'lab-plc', category: 'Interactive Labs', title: 'Advanced Conveyor & PLC Simulator', subtitle: 'LAB-06 · Sensor, ladder logic, E-Stop', route: '/interactive-lab/conveyor-plc', keywords: 'conveyor plc ladder sensor estop' },
  { id: 'lab-trouble', category: 'Interactive Labs', title: 'Production Troubleshooting Lab', subtitle: 'LAB-07 · 5 kasus diagnosis berbasis bukti', route: '/interactive-lab/troubleshooting', keywords: 'troubleshooting 5 whys pareto fishbone' },
  { id: 'lab-capstone', category: 'Interactive Labs', title: 'Guided Capstone Mission', subtitle: 'LAB-08 · Misi terpadu 7 tahap PE', route: '/interactive-lab/capstone-mission', keywords: 'capstone mission laporan akhir evaluasi' },
  { id: 'lab-imp-sim', category: 'Interactive Labs', title: 'PE Improvement Simulator', subtitle: '5 skenario improvement, trade-off & before/after', route: '/improvement-simulator', keywords: 'improvement simulator bottleneck downtime defect wip lead time kaizen' },
];

const STATIC_WORK_SIM_ITEMS: GlobalSearchItem[] = [
  { id: 'ws-hub', category: 'Work Simulation', title: 'PE Work Simulation (Ringkasan)', subtitle: '5 modul simulasi kerja PE Intern', route: '/work-simulation', keywords: 'work simulation magang intern' },
  { id: 'ws-dash', category: 'Work Simulation', title: 'Production Control Dashboard', subtitle: 'Modul A · Skenario 500 vs 420 unit', route: '/work-simulation/dashboard', keywords: 'dashboard kontrol produksi variance achievement' },
  { id: 'ws-maint', category: 'Work Simulation', title: 'System Maintenance Simulation', subtitle: 'Modul B · Work Order, PM/CM/BM, overdue', route: '/work-simulation/maintenance', keywords: 'maintenance work order wo overdue conveyor' },
  { id: 'ws-obs', category: 'Work Simulation', title: 'Factory Observation Simulation', subtitle: 'Modul C · Denah lini & observasi aman', route: '/work-simulation/factory-observation', keywords: 'observasi pabrik wip bottleneck' },
  { id: 'ws-daily', category: 'Work Simulation', title: 'Daily Work Simulation', subtitle: 'Modul D · Timeline 8 langkah harian', route: '/work-simulation/daily-work', keywords: 'daily briefing handover aktivitas harian' },
  { id: 'ws-report', category: 'Work Simulation', title: 'Reporting & Communication', subtitle: 'Modul E · Template TPL-A sampai TPL-D', route: '/work-simulation/reporting', keywords: 'reporting laporan tpl-a tpl-d print copy' },
];

export function buildBaseSearchIndex(): GlobalSearchItem[] {
  const lessonItems: GlobalSearchItem[] = LESSONS.map((lesson) => {
    const mod = getModuleById(lesson.moduleId);
    return {
      id: `lesson-${lesson.id}`,
      category: 'Lessons',
      title: `${lesson.code} · ${lesson.title}`,
      subtitle: mod ? `Modul ${mod.number} · ${lesson.summary}` : lesson.summary,
      route: mod ? `/modules/${mod.slug}/${lesson.id}` : '/modules',
      keywords: [lesson.code, lesson.title, lesson.summary, ...(lesson.keyConcepts ?? [])].join(' '),
    };
  });

  const referenceItems: GlobalSearchItem[] = REFERENCE_SOURCES.map((ref) => ({
    id: `ref-${ref.id}`,
    category: 'References',
    title: ref.title,
    subtitle: `${ref.category} · ${ref.publisher}`,
    route: '/references',
    keywords: `${ref.title} ${ref.publisher} ${ref.category} ${ref.description}`,
  }));

  return [
    ...lessonItems,
    ...STATIC_LAB_ITEMS,
    ...STATIC_WORK_SIM_ITEMS,
    ...referenceItems,
  ];
}

export function buildExtendedSearchItems(
  flashcards: FlashcardItem[],
  productionKpis: PocketFormula[],
  maintenanceKpis: PocketFormula[],
): GlobalSearchItem[] {
  const flashItems: GlobalSearchItem[] = flashcards.map((fc) => ({
    id: `fc-${fc.id}`,
    category: 'Flashcards',
    title: fc.term,
    subtitle: `${fc.categoryLabel} · ${fc.definition}`,
    route: '/flashcards',
    keywords: `${fc.term} ${fc.categoryLabel} ${fc.definition} ${fc.example}`,
  }));

  const pocketItems: GlobalSearchItem[] = [
    ...productionKpis.map((k) => ({
      id: `pg-${k.id}`,
      category: 'Pocket Guide' as const,
      title: k.name,
      subtitle: `Rumus: ${k.formula}`,
      route: '/pocket-guide#pg-B',
      keywords: `${k.name} ${k.formula} ${k.unitNote} ${k.example}`,
    })),
    ...maintenanceKpis.map((k) => ({
      id: `pg-${k.id}`,
      category: 'Pocket Guide' as const,
      title: k.name,
      subtitle: `Maintenance KPI: ${k.formula}`,
      route: '/pocket-guide#pg-C',
      keywords: `${k.name} ${k.formula} ${k.unitNote} ${k.example}`,
    })),
  ];

  return [...flashItems, ...pocketItems];
}

export function filterSearchItems(
  items: GlobalSearchItem[],
  query: string,
  limit = 24,
): GlobalSearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return items.slice(0, 12);
  }
  const scored: { item: GlobalSearchItem; score: number }[] = [];
  for (const item of items) {
    const titleLc = item.title.toLowerCase();
    const subLc = item.subtitle.toLowerCase();
    const kwLc = item.keywords.toLowerCase();
    let score = 0;
    if (titleLc === q) score = 100;
    else if (titleLc.startsWith(q)) score = 70;
    else if (titleLc.includes(q)) score = 50;
    else if (subLc.includes(q)) score = 25;
    else if (kwLc.includes(q)) score = 10;
    if (score > 0) scored.push({ item, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.item);
}

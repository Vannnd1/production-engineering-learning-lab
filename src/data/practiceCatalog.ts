import type { WorkplaceSimKey } from '../types/learning';
import { getLessonStatus, type LearningProgressState } from '../utils/learningProgress';

export type PracticeGroup = 'core-simulations' | 'workplace-drills' | 'calculators-tools';

export interface PracticeItem {
  id: string;
  code: string;
  title: string;
  description: string;
  route: string;
  group: PracticeGroup;
  estimatedMinutes: number;
  relatedLessonIds: string[];
  recommendedAfterLessonIds: string[];
  level5LessonId?: string;
  simKey?: WorkplaceSimKey;
  advLabKey?: 'conveyor-plc' | 'data-sandbox' | 'troubleshooting' | 'capstone';
}

export const PRACTICE_ITEMS: PracticeItem[] = [
  // 6 Core Simulations explicitly requested for Practice Lab
  {
    id: 'data-sandbox',
    code: 'LAB-05',
    title: 'Production Data Sandbox',
    description:
      'Masukkan data produksi manual atau unggah CSV untuk memvalidasi angka, mendeteksi selisih, dan menghitung Achievement, Defect Rate, serta OEE otomatis.',
    route: '/interactive-lab/production-data-sandbox',
    group: 'core-simulations',
    estimatedMinutes: 15,
    relatedLessonIds: ['l3-08', 'l4-03', 'l4-04'],
    recommendedAfterLessonIds: ['l4-04'],
    advLabKey: 'data-sandbox',
  },
  {
    id: 'conveyor-plc',
    code: 'LAB-02',
    title: 'Conveyor & PLC Simulator',
    description:
      'Aktifkan sensor proximity, photoelectric, dan tombol E-Stop virtual untuk mengamati alur sinyal input → logika PLC → output konveyor.',
    route: '/interactive-lab/conveyor-plc',
    group: 'core-simulations',
    estimatedMinutes: 15,
    relatedLessonIds: ['l2-06', 'l2-07', 'l2-10'],
    recommendedAfterLessonIds: ['l2-07'],
    advLabKey: 'conveyor-plc',
  },
  {
    id: 'troubleshooting-lab',
    code: 'LAB-06',
    title: 'Troubleshooting Lab',
    description:
      'Latihan mendiagnosis 5 kasus gangguan produksi menggunakan data gejala, Pareto, Fishbone, dan 5 Whys sebelum menarik kesimpulan.',
    route: '/interactive-lab/troubleshooting',
    group: 'core-simulations',
    estimatedMinutes: 20,
    relatedLessonIds: ['l2-11', 'l3-10'],
    recommendedAfterLessonIds: ['l2-11', 'l3-10'],
    advLabKey: 'troubleshooting',
  },
  {
    id: 'production-control-sim',
    code: 'SIM-A',
    title: 'Production Control Dashboard',
    description:
      'Simulasi analisis deviasi shift (kasus Target 500 vs Aktual 420, Defect 18, Downtime 65 mnt) lengkap dengan keputusan prioritas PE Intern.',
    route: '/work-simulation/dashboard',
    group: 'core-simulations',
    estimatedMinutes: 15,
    relatedLessonIds: ['l4-03', 'l5-01'],
    recommendedAfterLessonIds: ['l4-03'],
    level5LessonId: 'l5-01',
    simKey: 'dashboard',
  },
  {
    id: 'maintenance-sim',
    code: 'SIM-B',
    title: 'System Maintenance',
    description:
      'Kelola antrean Work Order PM/CM/BM, prioritaskan tiket overdue, catat tindak lanjut, dan jaga batas wewenang keselamatan intern.',
    route: '/work-simulation/maintenance',
    group: 'core-simulations',
    estimatedMinutes: 15,
    relatedLessonIds: ['l4-09', 'l4-12', 'l5-02'],
    recommendedAfterLessonIds: ['l4-09'],
    level5LessonId: 'l5-02',
    simKey: 'maintenance',
  },
  {
    id: 'improvement-sim',
    code: 'SIM-IMP',
    title: 'PE Improvement Simulator',
    description:
      'Uji 5 skenario Kaizen (bottleneck, downtime, defect, WIP, lead time) dan bandingkan dampak before/after terhadap metrik lini.',
    route: '/improvement-simulator',
    group: 'core-simulations',
    estimatedMinutes: 20,
    relatedLessonIds: ['l3-06', 'l3-07', 'l3-11', 'l5-06'],
    recommendedAfterLessonIds: ['l3-11'],
    level5LessonId: 'l5-06',
    simKey: 'improvement',
  },

  // Additional preserved Workplace Drills
  {
    id: 'observation-sim',
    code: 'SIM-C',
    title: 'Factory Observation Simulation',
    description:
      'Simulasi gemba/observasi denah lini secara aman untuk menemukan tumpukan WIP, titik bottleneck, dan kondisi tidak normal.',
    route: '/work-simulation/factory-observation',
    group: 'workplace-drills',
    estimatedMinutes: 12,
    relatedLessonIds: ['l3-01', 'l3-06', 'l5-03'],
    recommendedAfterLessonIds: ['l3-06'],
    level5LessonId: 'l5-03',
    simKey: 'observation',
  },
  {
    id: 'daily-work-sim',
    code: 'SIM-D',
    title: 'Daily Work Simulation',
    description:
      'Ikuti timeline 8 langkah harian PE Intern: briefing pagi, cek papan monitoring, koordinasi masalah, sampai handover akhir shift.',
    route: '/work-simulation/daily-work',
    group: 'workplace-drills',
    estimatedMinutes: 12,
    relatedLessonIds: ['l4-02', 'l4-06', 'l5-04'],
    recommendedAfterLessonIds: ['l4-02'],
    level5LessonId: 'l5-04',
    simKey: 'dailyWork',
  },
  {
    id: 'reporting-sim',
    code: 'SIM-E',
    title: 'Reporting Practice',
    description:
      'Susun laporan terstruktur menggunakan template TPL-A sampai TPL-D untuk melatih komunikasi teknis berbasis data.',
    route: '/work-simulation/reporting',
    group: 'workplace-drills',
    estimatedMinutes: 15,
    relatedLessonIds: ['l4-05', 'l5-05'],
    recommendedAfterLessonIds: ['l4-05'],
    level5LessonId: 'l5-05',
    simKey: 'reporting',
  },

  // Preserved Engineering Calculators & Process Labs
  {
    id: 'refrigerator-process',
    code: 'LAB-01',
    title: 'Simulasi Alur Pabrik Kulkas',
    description:
      'Eksplorasi interaktif 10 tahap proses manufaktur kulkas dari lembaran bahan baku hingga unit siap kirim.',
    route: '/interactive-lab/refrigerator-process',
    group: 'calculators-tools',
    estimatedMinutes: 15,
    relatedLessonIds: ['l0-02', 'l1-01', 'l1-09'],
    recommendedAfterLessonIds: ['l1-01'],
  },
  {
    id: 'line-balancing',
    code: 'LAB-03',
    title: 'Line Balancing Simulator',
    description:
      'Ubah Cycle Time tiap stasiun terhadap Takt Time untuk melihat bottleneck, idle time, dan Line Efficiency secara langsung.',
    route: '/interactive-lab/line-balancing',
    group: 'calculators-tools',
    estimatedMinutes: 10,
    relatedLessonIds: ['l3-03', 'l3-06', 'l3-07'],
    recommendedAfterLessonIds: ['l3-07'],
  },
  {
    id: 'oee-calculator',
    code: 'LAB-04',
    title: 'OEE Calculator Interaktif',
    description:
      'Hitung Availability, Performance, Quality, dan OEE total beserta visualisasi kehilangan (loss breakdown) per shift.',
    route: '/interactive-lab/oee-calculator',
    group: 'calculators-tools',
    estimatedMinutes: 10,
    relatedLessonIds: ['l3-05', 'l3-08', 'l3-09'],
    recommendedAfterLessonIds: ['l3-08'],
  },
];

export const CAPSTONE_PRACTICE_ROUTE = '/interactive-lab/capstone-mission';

export function getPracticeItemById(id: string): PracticeItem | undefined {
  return PRACTICE_ITEMS.find((p) => p.id === id);
}

/**
 * Returns up to `limit` relevant practice items for the Dashboard:
 * prioritizes items whose prerequisite lessons are Completed and linked Level 5 lesson isn't finished yet,
 * falling back to introductory labs when the user is just starting out.
 */
export function getUpcomingPractice(
  state: LearningProgressState,
  limit = 3,
): PracticeItem[] {
  const unlocked = PRACTICE_ITEMS.filter((item) => {
    if (item.level5LessonId && getLessonStatus(state, item.level5LessonId) === 'completed') {
      return false;
    }
    return item.recommendedAfterLessonIds.every(
      (id) => getLessonStatus(state, id) === 'completed',
    );
  });

  if (unlocked.length >= limit) {
    return unlocked.slice(0, limit);
  }

  const chosenIds = new Set(unlocked.map((i) => i.id));
  const starters = ['refrigerator-process', 'oee-calculator', 'conveyor-plc', 'production-control-sim']
    .map((id) => getPracticeItemById(id))
    .filter((i): i is PracticeItem => i !== undefined && !chosenIds.has(i.id));

  return [...unlocked, ...starters].slice(0, limit);
}

import type { LearningLevel } from '../types/learning';

export const LEARNING_LEVELS: LearningLevel[] = [
  {
    id: 'level-0',
    number: 0,
    slug: 'getting-started',
    title: 'Getting Started',
    shortTitle: 'Getting Started',
    subtitle: 'Orientasi peran PE, lingkungan pabrik, dan cara belajar efektif',
    description:
      'Bangun fondasi awal sebelum masuk ke materi teknis: apa itu Production Engineering, bagaimana alur kerja di pabrik manufaktur, cara memakai platform ini, dan peta belajar 6 level.',
    outcomes: [
      'Menjelaskan peran Production Engineering (PE) dengan kerangka SQCD.',
      'Memetakan ekosistem produksi manufaktur kulkas secara garis besar.',
      'Memahami cara menggunakan Learning Path, Practice Lab, dan sistem progres berbasis pemahaman.',
      'Merencanakan urutan belajar dari konsep dasar hingga simulasi kerja nyata.',
    ],
    prerequisiteLevelIds: [],
    hasLevelAssessment: false,
  },
  {
    id: 'level-1',
    number: 1,
    slug: 'refrigerator-manufacturing',
    title: 'Refrigerator Manufacturing Fundamentals',
    shortTitle: 'Manufaktur Kulkas',
    subtitle: 'Alur produksi kulkas dari bahan baku hingga gudang barang jadi',
    description:
      'Pelajari proses inti pembuatan kulkas secara berurutan: komponen dan bahan baku, jalur Sheet Metal dan Vacuum Forming, perakitan kabinet, Urethane Foaming, pintu, Final Assembly, uji kualitas, hingga pengemasan.',
    outcomes: [
      'Mengidentifikasi komponen utama kulkas dan kelompok material dasarnya.',
      'Menjelaskan input, proses, output, serta quality checkpoint pada setiap tahap lini kulkas.',
      'Membedakan jalur paralel plastik (Inner Liner) dan logam (Sheet Metal) sebelum bertemu di perakitan kabinet.',
      'Menghubungkan cacat umum manufaktur dengan potensi penyebab dan titik inspeksinya.',
    ],
    prerequisiteLevelIds: ['level-0'],
    hasLevelAssessment: true,
  },
  {
    id: 'level-2',
    number: 2,
    slug: 'industrial-machines-automation',
    title: 'Industrial Machines & Automation',
    shortTitle: 'Mesin & Otomasi',
    subtitle: 'Anatomi mesin, penggerak, sensor, PLC, HMI, keselamatan, dan troubleshooting',
    description:
      'Pahami bagaimana mesin pabrik bekerja dari tenaga mekanis, motor listrik, pneumatik, dan hidrolik hingga kendali otomatis dengan sensor, PLC, HMI, interlock keselamatan, serta dasar troubleshooting.',
    outcomes: [
      'Menguraikan anatomi mesin industri serta membedakan transmisi daya dan motor listrik.',
      'Memilih dan membandingkan sistem pneumatik vs hidrolik sesuai kebutuhan gaya dan kecepatan.',
      'Menelusuri rantai sinyal Sensor → PLC (Scan Cycle) → Aktuator dan memantau lewat HMI.',
      'Menerapkan prinsip keselamatan mesin dan alur diagnosis awal gangguan (troubleshooting).',
    ],
    prerequisiteLevelIds: ['level-0'],
    hasLevelAssessment: true,
  },
  {
    id: 'level-3',
    number: 3,
    slug: 'production-engineering-fundamentals',
    title: 'Production Engineering Fundamentals',
    shortTitle: 'Dasar PE & KPI',
    subtitle: 'Waktu siklus, kapasitas, bottleneck, line balancing, OEE, RCA, dan Kaizen',
    description:
      'Kuasai bahasa angka dan pola pikir analitis Production Engineer: menghitung produktivitas, efisiensi, CT/TT/LT, kapasitas, downtime, menyeimbangkan lini, menghitung OEE, serta menyelesaikan masalah dengan RCA dan PDCA.',
    outcomes: [
      'Menghitung Productivity, Efficiency, Cycle Time, Takt Time, Lead Time, dan Capacity Utilization.',
      'Menganalisis downtime, menemukan bottleneck, dan mengevaluasi hasil line balancing.',
      'Menghitung serta menginterpretasi Availability, Performance, Quality, OEE, dan KPI berpasangan.',
      'Menyusun analisis akar masalah (Pareto, Fishbone, 5 Whys) dan siklus perbaikan Kaizen PDCA.',
    ],
    prerequisiteLevelIds: ['level-0'],
    hasLevelAssessment: true,
  },
  {
    id: 'level-4',
    number: 4,
    slug: 'production-control-maintenance',
    title: 'Production Control & Maintenance',
    shortTitle: 'Kontrol & Maintenance',
    subtitle: 'Perencanaan, monitoring dashboard, pelaporan, strategi perawatan, KPI, dan LOTO',
    description:
      'Hubungkan teori PE dengan operasional harian pabrik: penjadwalan produksi, dashboard monitoring, validasi data, pelaporan shift, PM/CM/BM, manajemen Work Order, MTBF/MTTR, follow-up, dan keselamatan LOTO.',
    outcomes: [
      'Menjelaskan alur perencanaan (MPS/MRP), monitoring lini, pembacaan dashboard, dan validasi data.',
      'Menyusun laporan shift dan handover yang jelas berbasis fakta.',
      'Membedakan strategi PM, CM, dan Breakdown serta mengelola siklus hidup Work Order dan follow-up.',
      'Menghitung MTBF, MTTR, PM Compliance, dan memahami konsep penguncian energi berbahaya (LOTO).',
    ],
    prerequisiteLevelIds: ['level-2', 'level-3'],
    hasLevelAssessment: true,
  },
  {
    id: 'level-5',
    number: 5,
    slug: 'workplace-application',
    title: 'Workplace Application & Case Studies',
    shortTitle: 'Aplikasi Kerja PE',
    subtitle: '6 simulasi kasus kerja nyata untuk menjembatani teori ke lantai pabrik',
    description:
      'Terapkan seluruh teori Level 0–4 dalam enam simulasi kerja: menganalisis dashboard produksi, menangani Work Order maintenance, observasi lini, rutinitas kerja harian, pelaporan resmi, dan eksperimen Kaizen.',
    outcomes: [
      'Membaca anomali target vs aktual pada dashboard dan menyusun rekomendasi terukur.',
      'Memprioritaskan Work Order serta menjaga batas kewenangan PE Intern.',
      'Melakukan observasi lapangan yang aman, objektif, dan terstruktur.',
      'Menyusun laporan teknis yang siap dipahami supervisor dan melakukan simulasi improvement.',
    ],
    prerequisiteLevelIds: ['level-3', 'level-4'],
    hasLevelAssessment: false,
  },
];

export function getLevelById(id: string): LearningLevel | undefined {
  return LEARNING_LEVELS.find((lvl) => lvl.id === id);
}

export function getLevelBySlug(slug: string): LearningLevel | undefined {
  return LEARNING_LEVELS.find((lvl) => lvl.slug === slug);
}

export function getAdjacentLevels(slug: string): {
  previous: LearningLevel | null;
  next: LearningLevel | null;
} {
  const idx = LEARNING_LEVELS.findIndex((lvl) => lvl.slug === slug);
  if (idx === -1) return { previous: null, next: null };
  return {
    previous: idx > 0 ? LEARNING_LEVELS[idx - 1] : null,
    next: idx < LEARNING_LEVELS.length - 1 ? LEARNING_LEVELS[idx + 1] : null,
  };
}

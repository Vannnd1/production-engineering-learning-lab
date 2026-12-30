import type { LearningModule } from '../types/learning';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'mod-01',
    number: '01',
    slug: 'refrigerator-manufacturing-process',
    title: 'Proses Manufaktur Kulkas',
    shortTitle: 'Manufaktur Kulkas',
    description:
      'Pelajari proses manufaktur kulkas secara menyeluruh dalam 12 materi terstruktur — dari komponen dasar, Vacuum Forming, Sheet Metal, Urethane Foaming, perakitan, pengujian kualitas, hingga Packing.',
    overview:
      'Materi lengkap Tahap 2 untuk memahami alur produksi kulkas rumah tangga berdasarkan lima tahap besar yang terdokumentasi secara historis pada PT Panasonic Manufacturing Indonesia (Hedi Nata, 2018/2019), diperkaya standar pengujian resmi Panasonic Global dan teori teknik manufaktur umum.',
    estimatedMinutes: 215,
    topicCount: 12,
    status: 'not_started',
    isInitiallyStudied: false,
    hasFullContent: true,
    statusNote:
      'Konten lengkap Tahap 2 tersedia (12 materi berbahasa Indonesia dengan diagram teknis dan sitasi sumber). Tandai setiap materi selesai secara manual setelah Anda mempelajarinya.',
    schematic: 'manufacturing',
    category: 'Alur Manufaktur',
    learningObjectives: [
      'Memetakan lima tahap besar proses manufaktur kulkas sesuai dokumentasi historis PMI, termasuk alur paralel antar lini.',
      'Menjelaskan fungsi komponen utama kulkas dan prinsip dasar siklus refrigerasi kompresi uap.',
      'Memahami mekanisme teknis Vacuum Forming, pemrosesan Sheet Metal, perakitan kabinet, Urethane Foaming, dan perakitan pintu.',
      'Menghubungkan kualitas manufaktur, rangkaian pengujian resmi Panasonic Global, potensi cacat, dan peran Production Engineering.',
    ],
    topics: [
      'Pengantar Manufaktur Kulkas',
      'Komponen Kulkas & Fungsinya',
      'Manufaktur Inner Liner & Inner Door',
      'Proses Vacuum Forming',
      'Perakitan Inner Liner',
      'Pemrosesan Sheet Metal',
      'Pembentukan & Perakitan Kabinet',
      'Proses Urethane Foaming',
      'Manufaktur & Perakitan Pintu',
      'Final Assembly (Perakitan Akhir)',
      'Inspeksi & Pengujian Kualitas',
      'Packing & Gudang',
    ],
    scopeNote: {
      general:
        'Prinsip dasar Thermoforming, pemrosesan Sheet Metal, Urethane Foaming, siklus refrigerasi, dan logistik Packing berlaku umum di industri peralatan rumah tangga.',
      companySpecific:
        'Alur lima tahap merujuk pada dokumentasi akademik historis PMI (2018/2019), sedangkan pengujian produk merujuk pada Panasonic Global. Spesifikasi mesin, parameter proses, merek PLC, dan SOP internal PMI saat ini tidak diasumsikan.',
    },
  },
  {
    id: 'mod-02',
    number: '02',
    slug: 'industrial-machines-and-automation',
    title: 'Mesin Industri & Otomasi',
    shortTitle: 'Mesin & Otomasi',
    description:
      'Pelajari mesin industri, transmisi daya, motor listrik, sistem pneumatik & hidrolik, sensor–aktuator, PLC, HMI, keselamatan interlock, hingga troubleshooting dasar dalam 12 materi interaktif.',
    overview:
      'Konten lengkap Tahap 4 yang membahas anatomi mesin industri dan sistem otomasi secara netral-merek (vendor-neutral), dilengkapi 7 visualisasi interaktif edukatif serta rujukan resmi Siemens, Rockwell Automation, PLCopen (IEC 61131-3), Festo, dan ISO 12100.',
    estimatedMinutes: 195,
    topicCount: 12,
    status: 'not_started',
    isInitiallyStudied: false,
    hasFullContent: true,
    statusNote:
      'Konten lengkap Tahap 4 tersedia (12 materi berbahasa Indonesia + 7 visualisasi interaktif). Progres dihitung terpisah dari Modul 01 dan hanya berubah saat Anda menandai materi selesai secara manual.',
    schematic: 'automation',
    category: 'Sistem Otomasi',
    learningObjectives: [
      'Mengidentifikasi lima blok pembentuk mesin industri serta klasifikasi mesin di lantai produksi.',
      'Menjelaskan aliran transmisi daya mekanis, motor listrik & proteksinya, sistem pneumatik, serta hidrolik.',
      'Menghubungkan input sensor, logika PLC (IEC 61131-3), output aktuator, dan layar monitoring HMI.',
      'Menerapkan kesadaran keselamatan mesin (ISO 12100 & interlock) serta langkah troubleshooting dasar yang aman bagi intern.',
    ],
    topics: [
      'Pengantar Mesin Industri',
      'Klasifikasi Mesin Manufaktur',
      'Transmisi Daya Mekanis',
      'Motor Listrik & Kendali Dasar',
      'Sistem Pneumatik',
      'Sistem Hidrolik',
      'Sensor & Aktuator Industri',
      'Dasar PLC',
      'HMI & Monitoring Industri',
      'Otomasi & Sistem Kendali',
      'Keselamatan Mesin & Interlock',
      'Troubleshooting & Maintenance Dasar',
    ],
    scopeNote: {
      general:
        'Mencakup prinsip otomasi netral-merek, sistem fluida, kontrol motor, standar IEC 61131-3, dan kerangka keselamatan ISO 12100.',
      companySpecific:
        'Merek PLC, perangkat lunak, tipe sensor, merek komponen pneumatik/hidrolik, protokol komunikasi, dan prosedur LOTO di PMI TIDAK diasumsikan tanpa sumber terverifikasi.',
    },
  },
  {
    id: 'mod-03',
    number: '03',
    slug: 'production-engineering-fundamentals',
    title: 'Dasar Production Engineering',
    shortTitle: 'Dasar PE',
    description:
      'Pahami metrik inti manufaktur secara mendalam: Productivity, Cycle Time, Takt Time, Lead Time, Capacity, Downtime, Bottleneck, Line Balancing, OEE, KPI, Root Cause Analysis, dan Kaizen (12 materi + 2 Lab Interaktif).',
    overview:
      'Konten lengkap Tahap 5 dengan rumus terverifikasi, contoh perhitungan langkah demi langkah, dan integrasi langsung ke LAB-03 Simulator Line Balancing serta LAB-04 Kalkulator OEE.',
    estimatedMinutes: 190,
    topicCount: 12,
    status: 'not_started',
    isInitiallyStudied: false,
    hasFullContent: true,
    statusNote:
      'Konten lengkap Tahap 5 tersedia (12 materi berbahasa Indonesia + rumus terverifikasi + tautan LAB-03 & LAB-04). Progres dihitung terpisah dari Modul 01 & 02.',
    schematic: 'metrics',
    category: 'Metrik Kinerja',
    learningObjectives: [
      'Menghitung dan membedakan Productivity, Efficiency, Cycle Time, Takt Time, Lead Time, serta Utilization.',
      'Menganalisis Downtime, Availability, Bottleneck, dan menghitung Line Efficiency pada Line Balancing.',
      'Menghitung dan menginterpretasikan Availability, Performance, Quality, dan OEE beserta 7 KPI produksi inti.',
      'Menerapkan Pareto, Fishbone, 5 Whys, Corrective/Preventive Action, serta siklus Kaizen PDCA.',
    ],
    topics: [
      'Pengantar Production Engineering',
      'Sistem Produksi & Aliran Manufaktur',
      'Produktivitas & Efisiensi Produksi',
      'Cycle Time, Takt Time, & Lead Time',
      'Kapasitas Produksi & Utilisasi',
      'Downtime & Machine Availability',
      'Analisis Bottleneck',
      'Dasar Line Balancing',
      'Overall Equipment Effectiveness (OEE)',
      'Indikator Kinerja Produksi (KPI)',
      'Root Cause Analysis & Pemecahan Masalah',
      'Continuous Improvement & Kaizen',
    ],
    scopeNote: {
      general:
        'Menggunakan definisi dan rumus teknik industri baku dengan satuan konsisten (menit, detik, unit, %).',
      companySpecific:
        'Target KPI, kalender shift, klasifikasi kode loss, dan standar OEE internal berbeda di tiap perusahaan. Seluruh contoh angka bersifat simulasi edukatif.',
    },
  },
  {
    id: 'mod-04',
    number: '04',
    slug: 'production-control-and-maintenance',
    title: 'Pengendalian Produksi & Maintenance',
    shortTitle: 'Kontrol & Maintenance',
    description:
      'Pelajari pengendalian produksi, analisis dashboard (kasus Target 500 vs Aktual 420), manajemen perawatan (PM/CM/BM), KPI maintenance, serta keselamatan LOTO secara konseptual.',
    overview:
      'Menghubungkan perencanaan, pemantauan produksi harian, dan pembacaan dashboard dengan praktik keandalan mesin terstruktur — mencakup Work Order, MTBF/MTTR, dokumentasi follow-up, serta kesadaran Lockout/Tagout (LOTO).',
    estimatedMinutes: 190,
    topicCount: 12,
    status: 'not_started',
    isInitiallyStudied: false,
    hasFullContent: true,
    statusNote:
      'Tahap 6 aktif: seluruh 12 materi lengkap berbahasa Indonesia tersedia, termasuk analisis kasus Production Control Dashboard, KPI maintenance, dan konsep keselamatan LOTO.',
    schematic: 'maintenance',
    category: 'Kontrol & Keandalan',
    learningObjectives: [
      'Menjelaskan alur pengendalian produksi, perencanaan jadwal, dan pemantauan target vs aktual secara berkesinambungan.',
      'Membaca indikator utama pada Production Control Dashboard serta mengidentifikasi data tambahan yang dibutuhkan.',
      'Membandingkan Preventive, Corrective, dan Breakdown Maintenance beserta siklus hidup Work Order dan KPI MTBF/MTTR.',
      'Memahami prinsip dokumentasi follow-up dan konsep keselamatan energi berbahaya Lockout/Tagout (LOTO) tanpa bertindak di luar wewenang.',
    ],
    topics: [
      'Pengantar Pengendalian Produksi',
      'Perencanaan & Penjadwalan',
      'Pemantauan & Pengendalian',
      'Production Control Dashboard',
      'Pengumpulan Data & Pelaporan',
      'Pengantar Maintenance Industri',
      'Preventive Maintenance',
      'Corrective & Breakdown Maintenance',
      'Jadwal Maintenance & Work Order',
      'Indikator Kinerja Maintenance',
      'Dokumentasi & Follow-up',
      'Keselamatan Mesin & LOTO',
    ],
    scopeNote: {
      general:
        'Menyajikan rutinitas pengendalian produksi, klasifikasi perawatan mesin, KPI keandalan (MTBF/MTTR), dan konsep LOTO berbasis OSHA 29 CFR 1910.147 & ISO 12100.',
      companySpecific:
        'Perangkat CMMS, format work order, alur eskalasi, sistem dasbor, dan prosedur LOTO fisik bersifat khusus tiap perusahaan. Materi ini tidak mengklaim sistem internal PMI.',
    },
  },
];

export function getModuleBySlug(slug: string): LearningModule | undefined {
  return LEARNING_MODULES.find((mod) => mod.slug === slug);
}

export function getModuleById(id: string): LearningModule | undefined {
  return LEARNING_MODULES.find((mod) => mod.id === id);
}

export function getModuleNeighbors(slug: string): {
  previous: LearningModule | null;
  next: LearningModule | null;
} {
  const index = LEARNING_MODULES.findIndex((mod) => mod.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? LEARNING_MODULES[index - 1] : null,
    next: index < LEARNING_MODULES.length - 1 ? LEARNING_MODULES[index + 1] : null,
  };
}

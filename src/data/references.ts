import type { ReferenceSource, SourceCategory } from '../types/learning';

export const REFERENCE_SOURCES: ReferenceSource[] = [
  // --- Stage 2 / Module 01 Sources ---
  {
    id: 'ref-pmi-gunadarma',
    title:
      'Mempelajari Perencanaan Produksi Produk Refrigerator PT Panasonic Manufacturing Indonesia',
    author: 'Hedi Nata',
    publisher: 'Universitas Gunadarma Repository',
    year: '2018 (record published April 2019)',
    category: 'PMI Documentation',
    url: 'https://library.gunadarma.ac.id/repository/mempelajari-perencanaan-produksi-produk-refrigerator-pt-panasonic-manufacturing-indonesia-ssm',
    description:
      'Dokumentasi akademik historis yang mencatat lima tahap besar proses produksi refrigerator di PT Panasonic Manufacturing Indonesia (PMI): Inner Liner & Inner Door Manufacturing, Inner Liner Assembly, Cabinet Forming & Assembly, Door Manufacturing & Assembly, serta Final Assembly & Packing. Digunakan sebagai acuan alur historis, bukan prosedur operasi PMI saat ini.',
    relatedLessonIds: [
      'm01-l01',
      'm01-l02',
      'm01-l03',
      'm01-l05',
      'm01-l06',
      'm01-l07',
      'm01-l08',
      'm01-l09',
      'm01-l10',
      'm01-l12',
    ],
    scopeNote:
      'Catatan historis tahun 2018/2019. Tata letak lini, spesifikasi mesin, dan prosedur kerja aktual dapat berubah seiring waktu.',
  },
  {
    id: 'ref-panasonic-global-test',
    title: 'Panasonic Refrigerator Quality Tests (Global Standard)',
    publisher: 'Panasonic Global',
    category: 'Panasonic Global',
    url: 'https://www.panasonic.com/global/consumer/jq/fridge/test.html',
    description:
      'Dokumentasi resmi Panasonic Global mengenai rangkaian pengujian kualitas dan ketahanan kulkas, meliputi Temperature Distribution Test, Impact Resistance Test, Operating Noise Test, Inclination (Anti-Tipping) Test, dan Copper Pipe Durability Test.',
    relatedLessonIds: ['m01-l10', 'm01-l11'],
    scopeNote:
      'Standar pengujian produk tingkat global; pelaksanaan pengujian di pabrik lokal maupun laboratorium dapat mengikuti prosedur internal masing-masing.',
  },
  {
    id: 'ref-panasonic-global-fridge',
    title: 'Panasonic Quality — Refrigerator Manufacturing Overview',
    publisher: 'Panasonic Global',
    category: 'Panasonic Global',
    url: 'https://www.panasonic.com/global/consumer/jq/fridge.html',
    description:
      'Gambaran umum filosofi kualitas manufaktur kulkas Panasonic secara global, keterkaitan antara desain kabinet, efisiensi insulasi, perakitan presisi, dan pengujian keandalan jangka panjang.',
    relatedLessonIds: ['m01-l01', 'm01-l02', 'm01-l08', 'm01-l11'],
    scopeNote:
      'Informasi umum lini produk Panasonic Global; bukan spesifikasi teknis khusus model tertentu di Indonesia.',
  },
  {
    id: 'ref-panasonic-kusatsu',
    title: 'NewsInsight 301 — Panasonic Kusatsu Refrigerator Mother Factory Coverage',
    publisher: 'Mynavi News (Japan)',
    category: 'Panasonic Global',
    url: 'https://news.mynavi.jp/article/newsinsight-301/',
    description:
      'Liputan media manufaktur mengenai pabrik induk (mother factory) kulkas Panasonic di Kusatsu, Shiga, Jepang. Memberi konteks industri mengenai perhatian Panasonic terhadap efisiensi lini produksi, kontrol kualitas, serta evolusi insulasi urethane yang lebih tipis dan merata.',
    relatedLessonIds: ['m01-l01', 'm01-l07', 'm01-l08', 'm01-l11'],
    scopeNote:
      'Penting: Kusatsu adalah pabrik Panasonic di Jepang. Mesin, tingkat otomasi, ketebalan insulasi, dan parameter proses Kusatsu TIDAK diasumsikan sama dengan praktik di PT Panasonic Manufacturing Indonesia.',
  },
  {
    id: 'ref-panasonic-id-video',
    title: 'Panasonic Indonesia Refrigerator Testing Video',
    publisher: 'YouTube — Panasonic Indonesia (Public Video)',
    category: 'Panasonic Global',
    url: 'https://www.youtube.com/watch?v=q8HgplhcSt4',
    description:
      'Video publik yang menampilkan demonstrasi pengujian kualitas kulkas Panasonic di konteks Indonesia untuk melengkapi pemahaman visual pada Materi 01.11 (Inspeksi & Pengujian Kualitas).',
    relatedLessonIds: ['m01-l11'],
    scopeNote:
      'Gunakan sebagai ilustrasi visual umum mengenai pendekatan pengujian; bukan pengganti dokumen SOP resmi.',
  },

  // --- Stage 4 / Module 02 Official Automation & Safety Sources ---
  {
    id: 'ref-siemens-sce',
    title: 'Siemens SCE — Learning & Training Documents (TIA Portal & PLC Fundamentals)',
    publisher: 'Siemens Automation Cooperates with Education',
    category: 'Technical Documentation',
    url: 'https://www.siemens.com/global/en/home/company/sustainability/education/sce/learning-training-documents.html',
    description:
      'Modul edukasi resmi Siemens untuk pembelajaran arsitektur PLC, pemrograman dasar, HMI, komunikasi industri, serta konsep kendali otomasi diskrit.',
    relatedLessonIds: ['m02-l04', 'm02-l08', 'm02-l09', 'm02-l10', 'm02-l12'],
    scopeNote:
      'Digunakan sebagai referensi teknis industri umum. Tidak menyatakan bahwa PLC atau perangkat lunak Siemens digunakan di PMI.',
  },
  {
    id: 'ref-rockwell-lit',
    title: 'Rockwell Automation — Technical Literature Library',
    publisher: 'Rockwell Automation',
    category: 'Technical Documentation',
    url: 'https://www.rockwellautomation.com/en-us/support/documentation/literature-library.html',
    description:
      'Pustaka dokumentasi resmi Rockwell Automation yang mencakup prinsip dasar Logix controller, I/O industri, antarmuka HMI, dan praktik kendali motor.',
    relatedLessonIds: ['m02-l04', 'm02-l07', 'm02-l08', 'm02-l09', 'm02-l10'],
    scopeNote:
      'Referensi teknis netral pembelajaran; tidak menyatakan bahwa merek Allen-Bradley/Rockwell digunakan di PMI.',
  },
  {
    id: 'ref-plcopen',
    title: 'PLCopen — IEC 61131-3 Industrial Control Programming Standard',
    publisher: 'PLCopen International Association',
    category: 'Technical Documentation',
    url: 'https://www.plcopen.org',
    description:
      'Asosiasi independen pendukung standar internasional IEC 61131-3 yang mendefinisikan bahasa pemrograman PLC netral-merek seperti Ladder Diagram (LD), Function Block Diagram (FBD), Structured Text (ST), dan Sequential Function Chart (SFC).',
    relatedLessonIds: ['m02-l08', 'm02-l10'],
    scopeNote:
      'Standar internasional netral vendor untuk konsep dasar pemrograman pengendali industri.',
  },
  {
    id: 'ref-festo-pneumatics',
    title: 'Festo Didactic / Festo LX — Pneumatic Systems & Fluid Power Fundamentals',
    publisher: 'Festo',
    category: 'Technical Documentation',
    url: 'https://www.festo.com',
    description:
      'Referensi edukasi industri terkemuka mengenai prinsip udara bertekanan, unit FRL, katup kontrol arah (directional control valve), silinder pneumatik, dan sensor aktuator otomasi.',
    relatedLessonIds: ['m02-l05', 'm02-l06', 'm02-l07', 'm02-l12'],
    scopeNote:
      'Referensi edukasi komponen fluida dan otomasi umum; tidak menyatakan merek komponen pneumatik di PMI.',
  },
  {
    id: 'ref-iso-12100',
    title: 'ISO 12100 — Safety of Machinery (Risk Assessment and Risk Reduction)',
    publisher: 'International Organization for Standardization (ISO)',
    category: 'Technical Documentation',
    url: 'https://www.iso.org',
    description:
      'Standar induk keselamatan mesin internasional (Type-A) yang menetapkan prinsip identifikasi bahaya, penilaian risiko, serta hierarki tiga langkah pengurangan risiko (desain aman, guard/interlock, dan informasi penggunaan).',
    relatedLessonIds: ['m02-l01', 'm02-l06', 'm02-l11', 'm02-l12', 'm04-l12'],
    scopeNote:
      'Acuan standar keselamatan mesin internasional secara umum; pelaksanaan teknis di pabrik wajib mengikuti aturan keselamatan lokal.',
  },
  {
    id: 'ref-osha-loto',
    title: 'OSHA 29 CFR 1910.147 — The Control of Hazardous Energy (Lockout/Tagout)',
    publisher: 'Occupational Safety and Health Administration (OSHA)',
    category: 'Technical Documentation',
    url: 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147',
    description:
      'Regulasi keselamatan industri yang menjelaskan persyaratan pengendalian energi berbahaya (listrik, pneumatik, hidrolik, mekanis, termal) selama aktivitas servis dan perawatan mesin melalui prosedur Lockout/Tagout (LOTO).',
    relatedLessonIds: ['m04-l06', 'm04-l08', 'm04-l12'],
    scopeNote:
      'Digunakan murni sebagai referensi konseptual keselamatan kerja. Prosedur LOTO fisik di pabrik hanya boleh dilakukan oleh personel berwenang yang tersertifikasi.',
  },
  {
    id: 'ref-osha-loto-topic',
    title: 'OSHA Safety & Health Topics — Lockout/Tagout',
    publisher: 'Occupational Safety and Health Administration (OSHA)',
    category: 'Technical Documentation',
    url: 'https://www.osha.gov/lockout-tagout',
    description:
      'Ringkasan edukatif prinsip dasar Lockout/Tagout, kategori energi berbahaya, verifikasi isolasi energi, serta tanggung jawab pekerja berwenang dan terdampak.',
    relatedLessonIds: ['m04-l12'],
    scopeNote:
      'Acuan edukasi umum keselamatan mesin; bukan prosedur kerja internal PMI dan bukan instruksi pelaksanaan LOTO mandiri bagi intern.',
  },

  // --- Shared General Manufacturing Theory ---
  {
    id: 'ref-general-theory',
    title: 'Prinsip Umum Teknik Manufaktur & Industri Peralatan Rumah Tangga',
    publisher: 'Basis Pengetahuan Kurikulum (Teori Manufaktur Umum)',
    category: 'General Manufacturing Theory',
    description:
      'Konsep baku teknik manufaktur dan otomasi industri yang menjelaskan mekanisme Thermoforming/Vacuum Forming, Sheet Metal Processing, Polyurethane Foaming, siklus refrigerasi, transmisi daya mekanis, motor listrik, sistem fluida, sensor–aktuator, inspeksi kualitas, serta analisis gangguan dasar.',
    relatedLessonIds: [
      'm01-l01',
      'm01-l02',
      'm01-l03',
      'm01-l04',
      'm01-l05',
      'm01-l06',
      'm01-l07',
      'm01-l08',
      'm01-l09',
      'm01-l10',
      'm01-l11',
      'm01-l12',
      'm02-l01',
      'm02-l02',
      'm02-l03',
      'm02-l04',
      'm02-l05',
      'm02-l06',
      'm02-l07',
      'm02-l08',
      'm02-l09',
      'm02-l10',
      'm02-l11',
      'm02-l12',
      'm03-l01',
      'm03-l02',
      'm03-l03',
      'm03-l04',
      'm03-l05',
      'm03-l06',
      'm03-l07',
      'm03-l08',
      'm03-l09',
      'm03-l10',
      'm03-l11',
      'm03-l12',
      'm04-l01',
      'm04-l02',
      'm04-l03',
      'm04-l04',
      'm04-l05',
      'm04-l06',
      'm04-l07',
      'm04-l08',
      'm04-l09',
      'm04-l10',
      'm04-l11',
      'm04-l12',
    ],
    scopeNote:
      'Digunakan untuk menjembatani konsep teknis umum. Tidak menyatakan merek peralatan, PLC, perangkat lunak, atau parameter mesin pabrik tertentu.',
  },
];

export const REFERENCE_CATEGORIES: ('All' | SourceCategory)[] = [
  'All',
  'PMI Documentation',
  'Panasonic Global',
  'Technical Documentation',
  'General Manufacturing Theory',
];

export function getReferencesByIds(ids: string[]): ReferenceSource[] {
  return ids
    .map((id) => REFERENCE_SOURCES.find((ref) => ref.id === id))
    .filter((ref): ref is ReferenceSource => Boolean(ref));
}

export function getReferencesForLesson(lessonId: string): ReferenceSource[] {
  return REFERENCE_SOURCES.filter((ref) => ref.relatedLessonIds.includes(lessonId));
}

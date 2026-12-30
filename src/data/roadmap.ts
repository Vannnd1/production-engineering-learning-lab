import type { KnowledgeFormatItem, LabPreviewItem } from '../types/learning';

export const LAB_SIMULATIONS: LabPreviewItem[] = [
  {
    id: 'sim-conveyor',
    code: 'LAB-01',
    title: 'Simulasi Konveyor',
    description:
      'Uji pengaruh kecepatan belt, jarak antar unit, dan akumulasi buffer untuk melihat bagaimana waktu transfer memicu kekosongan atau penumpukan di hilir.',
    relatedModules: ['Modul 01', 'Modul 02'],
    plannedCapabilities: [
      'Pengaturan kecepatan konveyor dan interval suplai',
      'Tampilan langsung jarak unit dan jumlah antrean',
      'Demonstrasi perambatan henti lini (stoppage)',
    ],
    stageLabel: 'Direncanakan · Tahap 3',
    kind: 'conveyor',
  },
  {
    id: 'sim-plc',
    code: 'LAB-02',
    title: 'Interaksi PLC & Sensor',
    description:
      'Aktifkan sensor proximity virtual, limit switch, dan interlock keselamatan untuk menelusuri sinyal input–logika–output secara netral-merek.',
    relatedModules: ['Modul 02'],
    plannedCapabilities: [
      'Panel indikator I/O interaktif',
      'Visualisasi urutan interlock dan latch dasar',
      'Mode langkah demi langkah siklus scan PLC',
    ],
    stageLabel: 'Direncanakan · Tahap 3',
    kind: 'plc',
  },
  {
    id: 'sim-line',
    code: 'LAB-03',
    title: 'Simulasi Lini Produksi',
    description:
      'Seimbangkan Cycle Time di beberapa stasiun berurutan dan amati dampak bottleneck atau Downtime mendadak terhadap output per jam dan WIP.',
    relatedModules: ['Modul 01', 'Modul 03', 'Modul 04'],
    plannedCapabilities: [
      'Editor Cycle Time multi-stasiun',
      'Sorotan bottleneck dan garis batas Takt Time',
      'Grafik perbandingan output rencana vs aktual',
    ],
    stageLabel: 'Direncanakan · Tahap 3',
    kind: 'line',
  },
  {
    id: 'sim-oee',
    code: 'LAB-04',
    title: 'Kalkulator OEE',
    description:
      'Masukkan durasi shift, rugi Downtime, Cycle Time ideal, dan jumlah cacat untuk menghitung Availability, Performance, Quality, dan OEE total.',
    relatedModules: ['Modul 03', 'Modul 04'],
    plannedCapabilities: [
      'Penggeser interaktif Availability, Performance, Quality',
      'Visualisasi rincian kehilangan (loss breakdown)',
      'Skenario contoh generik untuk latihan analisis',
    ],
    stageLabel: 'Direncanakan · Tahap 3',
    kind: 'oee',
  },
];

export const KNOWLEDGE_FORMATS: KnowledgeFormatItem[] = [
  {
    id: 'kc-quiz',
    title: 'Kuis Teknik',
    description:
      'Latihan singkat untuk menguji pemahaman dasar mengenai urutan manufaktur, sinyal otomasi, dan KPI produksi.',
    examples: [
      'Membedakan Cycle Time dan Takt Time',
      'Menjelaskan fungsi jig pada proses PU Foaming',
      'Membaca alur sinyal sensor menuju aktuator',
    ],
    plannedCountLabel: '1 paket kuis per modul (rencana)',
    iconKey: 'quiz',
  },
  {
    id: 'kc-flashcards',
    title: 'Flashcard Teknis',
    description:
      'Kartu latihan ingatan aktif (active recall) untuk kosakata inti, singkatan industri, klasifikasi perawatan, dan istilah penyeimbangan lini.',
    examples: [
      'OEE · MTBF · MTTR · WIP · HMI · PLC',
      'Preventive vs Corrective vs Breakdown Maintenance',
      'Istilah dasar Sheet Metal & Thermoforming',
    ],
    plannedCountLabel: 'Dek istilah untuk Modul 01–04',
    iconKey: 'flashcards',
  },
  {
    id: 'kc-cases',
    title: 'Studi Kasus Teknik',
    description:
      'Skenario lantai produksi netral-merek yang melatih Anda membaca catatan Downtime, data bottleneck, atau menyusun investigasi 5 Whys.',
    examples: [
      'Menelusuri henti singkat berulang pada gerbang transfer',
      'Mengevaluasi sub-lini 5 stasiun yang belum seimbang',
      'Menulis catatan serah terima maintenance yang jelas',
    ],
    plannedCountLabel: 'Skenario terapan · Tahap 3+',
    iconKey: 'cases',
  },
];

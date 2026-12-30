import type { ProductionScenario } from '../../types/workSimulation';

export const PRODUCTION_SCENARIOS: ProductionScenario[] = [
  {
    id: 'below-target',
    code: 'SCENARIO A',
    title: 'Production Below Target',
    badge: 'Kasus Utama · 500 vs 420',
    initialCondition:
      'Data sintetis shift pagi menunjukkan pencapaian di bawah target. Pada kondisi awal, Planned Production Time dan Ideal Cycle Time belum dilampirkan sehingga OEE belum boleh ditebak.',
    problemSummary:
      'Target produksi 500 unit, aktual 420 unit, defect 18 unit, dan downtime 65 menit. Selisih total −80 unit (selisih efektif Good Output −98 unit).',
    abnormalIndicators: [
      'Achievement Rate turun ke 84,0% (−80 unit total).',
      'Good Output hanya 402 unit (−98 unit baik terhadap target 500).',
      'Defect Rate mencapai 4,29% (18 / 420).',
      'Downtime mencapai 65 menit dan menurunkan ritme jam ke-3 hingga ke-5.',
    ],
    extraDataAvailable: [
      {
        label: 'Planned Production Time & Ideal Cycle Time',
        detail:
          'Catatan pengamatan tambahan hipotetis: belum tersedia di layar ringkas awal. Mintalah data ini kepada leader/PPIC sebelum menghitung Availability, Performance, dan OEE pasti.',
      },
      {
        label: 'Rincian 65 Menit Downtime',
        detail:
          'Conveyor Line A berhenti 30 mnt (menunggu reset sensor), ganti gulungan label 15 mnt, penumpukan area foaming 20 mnt.',
      },
      {
        label: 'Sebaran 18 Unit Defect',
        detail:
          'Gores permukaan pintu 8 unit, celah gasket miring 6 unit, noda busa PU 4 unit.',
      },
    ],
    shifts: {
      shift_a: {
        label: 'Shift A (Pagi)',
        dateLabel: 'Simulasi · 2026-12-30',
        target: 500,
        actual: 420,
        defect: 18,
        downtimeMin: 65,
        cycleTimeSec: null,
        plannedProductionTimeMin: null,
        idealCycleTimeSec: null,
        hourly: [
          { hour: '08:00', target: 65, actual: 63, downtimeMin: 0 },
          { hour: '09:00', target: 65, actual: 60, downtimeMin: 5 },
          { hour: '10:00', target: 65, actual: 38, downtimeMin: 30 },
          { hour: '11:00', target: 60, actual: 56, downtimeMin: 0 },
          { hour: '13:00', target: 65, actual: 46, downtimeMin: 20 },
          { hour: '14:00', target: 65, actual: 61, downtimeMin: 0 },
          { hour: '15:00', target: 60, actual: 49, downtimeMin: 10 },
          { hour: '16:00', target: 55, actual: 47, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Stop Sensor Conveyor', value: 30 },
          { name: 'Tunggu Area Foaming', value: 20 },
          { name: 'Ganti Label / Minor', value: 15 },
        ],
        defectBreakdown: [
          { name: 'Gores Pintu', value: 8 },
          { name: 'Gasket Miring', value: 6 },
          { name: 'Noda Busa PU', value: 4 },
        ],
      },
      shift_b: {
        label: 'Shift B (Siang)',
        dateLabel: 'Simulasi · 2026-12-30',
        target: 480,
        actual: 452,
        defect: 9,
        downtimeMin: 28,
        cycleTimeSec: 56.2,
        plannedProductionTimeMin: 450,
        idealCycleTimeSec: 52,
        hourly: [
          { hour: '16:30', target: 60, actual: 58, downtimeMin: 0 },
          { hour: '17:30', target: 60, actual: 55, downtimeMin: 8 },
          { hour: '18:30', target: 60, actual: 59, downtimeMin: 0 },
          { hour: '19:30', target: 60, actual: 57, downtimeMin: 0 },
          { hour: '20:30', target: 60, actual: 48, downtimeMin: 15 },
          { hour: '21:30', target: 60, actual: 58, downtimeMin: 0 },
          { hour: '22:30', target: 60, actual: 59, downtimeMin: 5 },
          { hour: '23:30', target: 60, actual: 58, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Minor Stop Feeder', value: 15 },
          { name: 'Changeover Kecil', value: 8 },
          { name: 'Lainnya', value: 5 },
        ],
        defectBreakdown: [
          { name: 'Gores Pintu', value: 4 },
          { name: 'Gasket Miring', value: 3 },
          { name: 'Noda Busa PU', value: 2 },
        ],
      },
      all_day: {
        label: 'Total Harian (A + B)',
        dateLabel: 'Simulasi · 2026-12-30',
        target: 980,
        actual: 872,
        defect: 27,
        downtimeMin: 93,
        cycleTimeSec: null,
        plannedProductionTimeMin: null,
        idealCycleTimeSec: null,
        hourly: [
          { hour: '08:00', target: 125, actual: 121, downtimeMin: 0 },
          { hour: '09:00', target: 125, actual: 115, downtimeMin: 13 },
          { hour: '10:00', target: 125, actual: 97, downtimeMin: 30 },
          { hour: '11:00', target: 120, actual: 113, downtimeMin: 0 },
          { hour: '13:00', target: 125, actual: 94, downtimeMin: 35 },
          { hour: '14:00', target: 125, actual: 119, downtimeMin: 0 },
          { hour: '15:00', target: 120, actual: 108, downtimeMin: 15 },
          { hour: '16:00', target: 115, actual: 105, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Stop Sensor Conveyor', value: 30 },
          { name: 'Tunggu Area Foaming', value: 20 },
          { name: 'Minor Stop / Lainnya', value: 43 },
        ],
        defectBreakdown: [
          { name: 'Gores Pintu', value: 12 },
          { name: 'Gasket Miring', value: 9 },
          { name: 'Noda Busa PU', value: 6 },
        ],
      },
    },
    question: {
      id: 'ws-pc-a',
      prompt:
        'Output aktual pada shift ini hanya mencapai 84% dari target (420 dari 500 unit). Apa yang harus dilakukan PE Intern?',
      contextHint: 'Ingat batas kewenangan intern dan prinsip keputusan berbasis bukti.',
      options: [
        {
          id: 'A',
          label: 'Langsung mengubah setting mesin agar output cepat mengejar target.',
          isBest: false,
          feedback:
            'Tidak tepat. Intern dilarang mengubah setting mesin tanpa otorisasi karena berisiko keselamatan dan memperburuk kualitas.',
          rubric: {
            problemIdentification: 40,
            dataCollection: 10,
            analysis: 20,
            followUp: 20,
            authorityBoundary: 0,
          },
        },
        {
          id: 'B',
          label:
            'Mengumpulkan data aktual, memeriksa indikator (termasuk data tambahan yang kurang), dan mengonfirmasi temuan kepada pembimbing.',
          isBest: true,
          feedback:
            'Tepat! Pendekatan berbasis fakta, meminta data yang belum lengkap sebelum menghitung OEE, dan mengonfirmasi ke pembimbing adalah praktik PE Intern yang profesional.',
          rubric: {
            problemIdentification: 100,
            dataCollection: 100,
            analysis: 95,
            followUp: 100,
            authorityBoundary: 100,
          },
        },
        {
          id: 'C',
          label: 'Menyimpulkan mesin rusak berat tanpa pemeriksaan data maupun konfirmasi.',
          isBest: false,
          feedback:
            'Kurang tepat. Tanpa rincian kode downtime dan verifikasi QC/leader, menyimpulkan satu root cause adalah asumsi terburu-buru.',
          rubric: {
            problemIdentification: 55,
            dataCollection: 20,
            analysis: 25,
            followUp: 40,
            authorityBoundary: 75,
          },
        },
        {
          id: 'D',
          label: 'Mengabaikan perbedaan target dan aktual karena masih di atas 80%.',
          isBest: false,
          feedback:
            'Tidak tepat. Selisih −80 unit (−98 unit baik) berdampak langsung ke rencana pengiriman dan harus di-follow up.',
          rubric: {
            problemIdentification: 10,
            dataCollection: 10,
            analysis: 10,
            followUp: 0,
            authorityBoundary: 80,
          },
        },
      ],
      bestExplanation:
        'Dalam skenario ini kita melihat penurunan output sekaligus 65 menit downtime dan 18 unit defect. Langkah benar adalah melengkapi data (Planned Production Time, Ideal Cycle Time, Pareto downtime/defect) lalu berdiskusi dengan leader dan pembimbing sebelum menyimpulkan penyebab utama.',
    },
  },
  {
    id: 'high-downtime',
    code: 'SCENARIO B',
    title: 'High Downtime',
    badge: 'Availability Turun · 115 mnt',
    initialCondition:
      'Data lengkap tersedia pada skenario ini (Planned Production Time 450 mnt, Ideal Cycle Time 50 detik/unit) sehingga komponen A, P, Q, dan OEE dapat dihitung eksak.',
    problemSummary:
      'Downtime melonjak menjadi 115 menit terutama akibat gangguan sensor & penundaan suku cadang di area Conveyor.',
    abnormalIndicators: [
      'Availability jatuh drastis akibat 115 menit unplanned downtime.',
      'Output aktual turun jauh pada jam 10:00 dan 13:00.',
      'Status Work Order terkait Conveyor masih terbuka.',
    ],
    extraDataAvailable: [
      {
        label: 'Status Work Order Conveyor',
        detail:
          'WO-SIM-001 masih berstatus In Progress karena teknisi menunggu verifikasi penggantian sensor cadangan.',
      },
      {
        label: 'Kondisi Kualitas Relatif Stabil',
        detail: 'Defect hanya 6 unit (1,62%), menunjukkan fokus kerugian utama ada pada Availability.',
      },
    ],
    shifts: {
      shift_a: {
        label: 'Shift A (Pagi)',
        dateLabel: 'Simulasi · 2026-12-29',
        target: 480,
        actual: 370,
        defect: 6,
        downtimeMin: 115,
        cycleTimeSec: 54.3,
        plannedProductionTimeMin: 450,
        idealCycleTimeSec: 50,
        hourly: [
          { hour: '08:00', target: 60, actual: 58, downtimeMin: 0 },
          { hour: '09:00', target: 60, actual: 56, downtimeMin: 5 },
          { hour: '10:00', target: 60, actual: 18, downtimeMin: 42 },
          { hour: '11:00', target: 60, actual: 55, downtimeMin: 0 },
          { hour: '13:00', target: 60, actual: 12, downtimeMin: 48 },
          { hour: '14:00', target: 60, actual: 56, downtimeMin: 5 },
          { hour: '15:00', target: 60, actual: 57, downtimeMin: 5 },
          { hour: '16:00', target: 60, actual: 58, downtimeMin: 10 },
        ],
        downtimeBreakdown: [
          { name: 'Sensor Stop Berulang', value: 58 },
          { name: 'Tunggu Teknisi / Part', value: 37 },
          { name: 'Penyetelan Ulang', value: 20 },
        ],
        defectBreakdown: [
          { name: 'Gores Ringan', value: 3 },
          { name: 'Label Miring', value: 2 },
          { name: 'Lainnya', value: 1 },
        ],
      },
      shift_b: {
        label: 'Shift B (Siang)',
        dateLabel: 'Simulasi · 2026-12-29',
        target: 460,
        actual: 412,
        defect: 7,
        downtimeMin: 58,
        cycleTimeSec: 57.1,
        plannedProductionTimeMin: 450,
        idealCycleTimeSec: 50,
        hourly: [
          { hour: '16:30', target: 58, actual: 55, downtimeMin: 0 },
          { hour: '17:30', target: 58, actual: 46, downtimeMin: 18 },
          { hour: '18:30', target: 58, actual: 54, downtimeMin: 5 },
          { hour: '19:30', target: 58, actual: 56, downtimeMin: 0 },
          { hour: '20:30', target: 57, actual: 40, downtimeMin: 25 },
          { hour: '21:30', target: 57, actual: 54, downtimeMin: 5 },
          { hour: '22:30', target: 57, actual: 54, downtimeMin: 5 },
          { hour: '23:30', target: 57, actual: 53, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Sensor Stop Berulang', value: 30 },
          { name: 'Tunggu Material', value: 18 },
          { name: 'Reset HMI', value: 10 },
        ],
        defectBreakdown: [
          { name: 'Gores Ringan', value: 4 },
          { name: 'Label Miring', value: 2 },
          { name: 'Lainnya', value: 1 },
        ],
      },
      all_day: {
        label: 'Total Harian (A + B)',
        dateLabel: 'Simulasi · 2026-12-29',
        target: 940,
        actual: 782,
        defect: 13,
        downtimeMin: 173,
        cycleTimeSec: 55.8,
        plannedProductionTimeMin: 900,
        idealCycleTimeSec: 50,
        hourly: [
          { hour: '08:00', target: 118, actual: 113, downtimeMin: 0 },
          { hour: '09:00', target: 118, actual: 102, downtimeMin: 23 },
          { hour: '10:00', target: 118, actual: 72, downtimeMin: 47 },
          { hour: '11:00', target: 118, actual: 111, downtimeMin: 0 },
          { hour: '13:00', target: 117, actual: 52, downtimeMin: 73 },
          { hour: '14:00', target: 117, actual: 110, downtimeMin: 10 },
          { hour: '15:00', target: 117, actual: 111, downtimeMin: 10 },
          { hour: '16:00', target: 117, actual: 111, downtimeMin: 10 },
        ],
        downtimeBreakdown: [
          { name: 'Sensor Stop Berulang', value: 88 },
          { name: 'Tunggu Teknisi / Part', value: 55 },
          { name: 'Lainnya', value: 30 },
        ],
        defectBreakdown: [
          { name: 'Gores Ringan', value: 7 },
          { name: 'Label Miring', value: 4 },
          { name: 'Lainnya', value: 2 },
        ],
      },
    },
    question: {
      id: 'ws-pc-b',
      prompt:
        'Pada Skenario B, Quality tinggi (98,4%) tetapi Availability jatuh akibat 115 menit downtime. Prioritas analisis & follow-up terbaik adalah?',
      options: [
        {
          id: 'A',
          label: 'Meminta operator menambah kecepatan conveyor melampaui batas aman.',
          isBest: false,
          feedback:
            'Tidak aman dan justru berpotensi menambah defect serta keausan mesin.',
          rubric: {
            problemIdentification: 30,
            dataCollection: 10,
            analysis: 15,
            followUp: 10,
            authorityBoundary: 0,
          },
        },
        {
          id: 'B',
          label:
            'Memecah linimasa 115 menit downtime (deteksi, tunggu part, perbaikan), memantau status Work Order terkait, dan melaporkannya ke pembimbing.',
          isBest: true,
          feedback:
            'Tepat! Data menunjukkan kerugian terbesar ada di Availability. Mengurai waktu tunggu vs waktu perbaikan dan menindaklanjuti WO adalah fokus paling tajam.',
          rubric: {
            problemIdentification: 100,
            dataCollection: 100,
            analysis: 100,
            followUp: 100,
            authorityBoundary: 100,
          },
        },
        {
          id: 'C',
          label: 'Memfokuskan seluruh energi untuk memperketat inspeksi QC akhir.',
          isBest: false,
          feedback:
            'Kurang tepat sasaran karena Quality sudah tinggi; masalah utama ada di waktu henti mesin.',
          rubric: {
            problemIdentification: 25,
            dataCollection: 35,
            analysis: 20,
            followUp: 30,
            authorityBoundary: 90,
          },
        },
        {
          id: 'D',
          label: 'Membongkar sensor conveyor sendiri untuk mengecek kabelnya.',
          isBest: false,
          feedback:
            'Melanggar batas kewenangan dan keselamatan kerja intern.',
          rubric: {
            problemIdentification: 50,
            dataCollection: 20,
            analysis: 30,
            followUp: 10,
            authorityBoundary: 0,
          },
        },
      ],
      bestExplanation:
        'Membaca komponen OEE membantu memfokuskan energi pada kerugian terbesar (Availability), lalu menghubungkannya dengan tindak lanjut Work Order Maintenance secara aman.',
    },
  },
  {
    id: 'high-defect',
    code: 'SCENARIO C',
    title: 'High Defect Rate',
    badge: 'Quality Turun · 41 Defect',
    initialCondition:
      'Mesin berjalan stabil tanpa banyak berhenti (downtime hanya 18 mnt), tetapi produk cacat melonjak tajam menjadi 41 unit (8,6%).',
    problemSummary:
      'Output total terlihat baik (476 / 500 unit), namun Good Output hanya 435 unit sehingga selisih unit layak kirim mencapai −65 unit.',
    abnormalIndicators: [
      'Defect Rate melonjak menjadi 8,61% (41 / 476).',
      'Celah gasket miring mendominasi 54% dari total defect (22 unit).',
      'Availability tinggi namun efektivitas nyata tergerus oleh Quality.',
    ],
    extraDataAvailable: [
      {
        label: 'Waktu Munculnya Cacat',
        detail:
          'Lonjakan defect celah gasket mulai muncul setelah pergantian batch pintu pada pukul 11:00.',
      },
      {
        label: 'Koordinasi Tim QC',
        detail:
          'Perlu konfirmasi apakah cacat berasal dari penyetelan engsel, komponen gasket, atau posisi jig saat perakitan.',
      },
    ],
    shifts: {
      shift_a: {
        label: 'Shift A (Pagi)',
        dateLabel: 'Simulasi · 2026-12-28',
        target: 500,
        actual: 476,
        defect: 41,
        downtimeMin: 18,
        cycleTimeSec: 54.5,
        plannedProductionTimeMin: 450,
        idealCycleTimeSec: 50,
        hourly: [
          { hour: '08:00', target: 65, actual: 62, downtimeMin: 0 },
          { hour: '09:00', target: 65, actual: 63, downtimeMin: 0 },
          { hour: '10:00', target: 65, actual: 61, downtimeMin: 5 },
          { hour: '11:00', target: 60, actual: 56, downtimeMin: 8 },
          { hour: '13:00', target: 65, actual: 60, downtimeMin: 0 },
          { hour: '14:00', target: 65, actual: 60, downtimeMin: 5 },
          { hour: '15:00', target: 60, actual: 58, downtimeMin: 0 },
          { hour: '16:00', target: 55, actual: 56, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Cek Ulang Sampel QC', value: 10 },
          { name: 'Changeover Batch', value: 8 },
        ],
        defectBreakdown: [
          { name: 'Celah Gasket Miring', value: 22 },
          { name: 'Gores Pintu', value: 11 },
          { name: 'Noda Busa PU', value: 8 },
        ],
      },
      shift_b: {
        label: 'Shift B (Siang)',
        dateLabel: 'Simulasi · 2026-12-28',
        target: 480,
        actual: 465,
        defect: 24,
        downtimeMin: 20,
        cycleTimeSec: 55.5,
        plannedProductionTimeMin: 450,
        idealCycleTimeSec: 50,
        hourly: [
          { hour: '16:30', target: 60, actual: 59, downtimeMin: 0 },
          { hour: '17:30', target: 60, actual: 57, downtimeMin: 5 },
          { hour: '18:30', target: 60, actual: 59, downtimeMin: 0 },
          { hour: '19:30', target: 60, actual: 58, downtimeMin: 5 },
          { hour: '20:30', target: 60, actual: 58, downtimeMin: 0 },
          { hour: '21:30', target: 60, actual: 57, downtimeMin: 10 },
          { hour: '22:30', target: 60, actual: 59, downtimeMin: 0 },
          { hour: '23:30', target: 60, actual: 58, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Verifikasi Sampel', value: 12 },
          { name: 'Minor Stop', value: 8 },
        ],
        defectBreakdown: [
          { name: 'Celah Gasket Miring', value: 13 },
          { name: 'Gores Pintu', value: 7 },
          { name: 'Noda Busa PU', value: 4 },
        ],
      },
      all_day: {
        label: 'Total Harian (A + B)',
        dateLabel: 'Simulasi · 2026-12-28',
        target: 980,
        actual: 941,
        defect: 65,
        downtimeMin: 38,
        cycleTimeSec: 55.0,
        plannedProductionTimeMin: 900,
        idealCycleTimeSec: 50,
        hourly: [
          { hour: '08:00', target: 125, actual: 121, downtimeMin: 0 },
          { hour: '09:00', target: 125, actual: 120, downtimeMin: 5 },
          { hour: '10:00', target: 125, actual: 120, downtimeMin: 5 },
          { hour: '11:00', target: 120, actual: 114, downtimeMin: 13 },
          { hour: '13:00', target: 125, actual: 118, downtimeMin: 0 },
          { hour: '14:00', target: 125, actual: 117, downtimeMin: 15 },
          { hour: '15:00', target: 120, actual: 117, downtimeMin: 0 },
          { hour: '16:00', target: 115, actual: 114, downtimeMin: 0 },
        ],
        downtimeBreakdown: [
          { name: 'Verifikasi QC', value: 22 },
          { name: 'Changeover & Minor', value: 16 },
        ],
        defectBreakdown: [
          { name: 'Celah Gasket Miring', value: 35 },
          { name: 'Gores Pintu', value: 18 },
          { name: 'Noda Busa PU', value: 12 },
        ],
      },
    },
    question: {
      id: 'ws-pc-c',
      prompt:
        'Total produksi mencapai 95,2% target, tetapi Defect Rate melonjak ke 8,6% dengan dominasi "Celah Gasket Miring". Langkah PE Intern paling tepat?',
      options: [
        {
          id: 'A',
          label: 'Menyalahkan pemasok gasket tanpa mengecek waktu dan stasiun munculnya cacat.',
          isBest: false,
          feedback:
            'Tidak tepat. Menuduh satu sumber tanpa bukti data dapat mengarahkan investigasi ke jalur yang salah.',
          rubric: {
            problemIdentification: 55,
            dataCollection: 15,
            analysis: 20,
            followUp: 30,
            authorityBoundary: 75,
          },
        },
        {
          id: 'B',
          label: 'Meminta standar inspeksi dilonggarkan agar Good Output terlihat tinggi.',
          isBest: false,
          feedback:
            'Berbahaya bagi kualitas dan kepuasan pelanggan (udara lembap masuk, bunga es, pemborosan energi).',
          rubric: {
            problemIdentification: 15,
            dataCollection: 0,
            analysis: 10,
            followUp: 0,
            authorityBoundary: 10,
          },
        },
        {
          id: 'C',
          label:
            'Memetakan Pareto defect, mencatat jam/batch awal lonjakan, lalu mengonfirmasi temuan bersama tim QC & pembimbing untuk penelusuran lanjutan.',
          isBest: true,
          feedback:
            'Tepat! Menemukan hubungan waktu (mulai jam 11:00 setelah ganti batch) bersama QC memberi dasar objektif bagi Root Cause Analysis.',
          rubric: {
            problemIdentification: 100,
            dataCollection: 100,
            analysis: 100,
            followUp: 100,
            authorityBoundary: 100,
          },
        },
        {
          id: 'D',
          label: 'Melaporkan bahwa shift berjalan baik karena Actual Output hampir 500.',
          isBest: false,
          feedback:
            'Keliru membaca metrik. Good Output sebenarnya hanya 435 unit (−65 unit baik).',
          rubric: {
            problemIdentification: 10,
            dataCollection: 10,
            analysis: 10,
            followUp: 10,
            authorityBoundary: 85,
          },
        },
      ],
      bestExplanation:
        'Output tinggi tidak menjamin performa baik bila Quality anjlok. Memisahkan Good Output, memetakan jenis cacat dominan, dan melacak titik waktu kemunculannya adalah inti analisis kualitas berbasis data.',
    },
  },
];

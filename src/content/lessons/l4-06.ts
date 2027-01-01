import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-06',
  lessonType: 'conceptual',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-iso-12100', 'ref-general-theory'],
  diagramKey: 'maintenance-strategy',
  diagramCaption:
    'Hierarki tiga strategi utama perawatan mesin industri: Preventive (PM), Corrective (CM), dan Breakdown Maintenance (BM).',
  tldr: [
    'Industrial Maintenance menjaga mesin tetap aman, presisi, dan andal — mencegah keausan alami berubah menjadi henti mendadak.',
    'Tiga pendekatan inti: Preventive (terjadwal sebelum rusak), Corrective (terencana saat ditemukan gejala awal), dan Breakdown (darurat setelah mesin mati — paling mahal!).',
    'Menunda jadwal PM demi target produksi jangka pendek sering mendorong pabrik ke budaya "pemadam kebakaran" (reactive maintenance).',
  ],
  analogy: {
    title: 'Servis Rutin Motor vs Mogok di Tengah Jalan',
    text: 'Ganti oli rutin tiap 2.000 km itu Preventive. Mengganti kampas rem saat mulai berdecit di bengkel besok pagi itu Corrective. Membiarkan sampai mesin jebol mogok di tengah hujan deras itu Breakdown — mahal, terlambat, dan bikin panik.',
  },
  objectives: [
    'Menjelaskan tujuan Industrial Maintenance bagi keselamatan, kualitas produk, dan Availability.',
    'Membandingkan strategi Preventive (PM), Corrective (CM), dan Breakdown Maintenance (BM).',
    'Memahami hubungan biaya kerusakan terencana vs henti darurat serta peran mitra PE.',
  ],
  introduction: [
    'Mesin yang baru sekalipun perlahan mengalami keausan akibat gesekan, panas, getaran, dan debu. Tanpa sistem perawatan yang tertata, penurunan bertahap itu akan berujung kerusakan mendadak di jam sibuk.',
    'Bagi Production Engineer, tim Maintenance bukan sekadar "tukang servis" saat mesin berhenti — mereka adalah mitra utama untuk menjaga stabilitas Output, Kualitas, dan Keselamatan kerja.',
  ],
  glossary: [
    {
      term: 'Industrial Maintenance',
      idMeaning: 'Seluruh aktivitas inspeksi, perawatan, dan pemulihan agar mesin tetap berfungsi aman dan andal.',
      example: 'Menjaga kebersihan sensor, ketegangan sabuk, dan kualitas udara bertekanan.',
    },
    {
      term: 'Equipment Reliability (Keandalan)',
      idMeaning: 'Kemampuan mesin menjalankan fungsinya secara konsisten dalam periode waktu tertentu tanpa gagal.',
      example: 'Mesin andal membuat target jadwal shift jauh lebih mudah dipenuhi.',
    },
    {
      term: 'Reactive Maintenance (Firefighting)',
      idMeaning: 'Pola kerja yang hanya menunggu mesin rusak baru diperbaiki secara darurat.',
      example: 'Tim maintenance sibuk memadamkan gangguan mendadak setiap hari tanpa sempat menjalankan PM.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Perbandingan Tiga Strategi Maintenance Utama',
      paragraphs: ['Pabrik sehat berusaha menggeser porsi jam kerja dari reaktif (BM) menuju proaktif (PM & CM terencana):'],
      comparisonTable: {
        headers: ['Strategi', 'Kapan Dilakukan?', 'Dampak ke Produksi & Biaya'],
        rows: [
          ['Preventive (PM)', 'Terjadwal sebelum mesin rusak (waktu atau kondisi)', 'Planned downtime singkat, biaya terkendali'],
          ['Corrective (CM)', 'Saat inspeksi menemukan gejala awal/keausan', 'Terencana di jeda shift, mencegah rusak berat'],
          ['Breakdown (BM)', 'Darurat setelah mesin berhenti total saat operasi', 'Unplanned downtime mahal, risiko keselamatan lebih tinggi'],
        ],
      },
    },
  ],
  workflow: [],
  machines: [
    {
      name: 'Sistem Manajemen Keandalan Mesin (Konseptual)',
      function: 'Mengendalikan rasio pekerjaan terencana vs darurat agar Availability lini tetap tinggi.',
      principle: 'Mencegah jauh lebih murah, tenang, dan aman dibanding memperbaiki setelah rusak parah.',
      components: ['Jadwal PM', 'Log anomali operator', 'Riwayat perbaikan', 'Standar keselamatan kerja'],
      inputOutput: 'Input: kondisi aset & jadwal operasi → Output: mesin aman, presisi, dan stabil.',
      considerations: 'Pekerjaan perbaikan fisik dan isolasi energi hanya boleh dilakukan teknisi berwenang.',
    },
  ],
  industrialApplication: [
    'Membandingkan rasio jam kerja PM vs BM bulanan untuk melihat apakah pabrik masih terlalu reaktif.',
    'Menghubungkan data downtime mesin dari PE dengan catatan gejala dari operator dan teknisi Maintenance.',
    'Mendukung perlindungan jendela waktu PM di dalam jadwal produksi agar tidak terus tergeser.',
  ],
  panasonicContext: {
    generalNote:
      'Klasifikasi strategi PM, CM, dan BM mengacu pada teori manajemen pemeliharaan industri umum dan prinsip keselamatan ISO 12100. Rasio target serta struktur tim internal PMI tidak diasumsikan.',
  },
  defects: [
    {
      name: 'Budaya "Pemadam Kebakaran" (Reactive Maintenance)',
      appearance: 'Teknisi setiap hari sibuk menangani mesin mati mendadak sehingga jadwal PM terbengkalai.',
      causes: 'Jadwal PM terus ditunda untuk mengejar target output jangka pendek.',
      impact: 'Unplanned downtime membengkak, lembur naik, dan stres tim meningkat.',
      inspection: 'Pantau korelasi antara turunnya kepatuhan jadwal PM dan naiknya jumlah breakdown.',
      prevention: 'Kunci slot PM dalam rencana produksi dan eskalasi gangguan kecil sebelum menjadi fatal.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE membawa visibilitas dampak kerusakan terhadap output dan jadwal kirim, sedangkan Maintenance membawa keahlian teknis pemulihan mesin.',
    pillars: [
      { label: 'Plan vs Firefight', insight: 'Pabrik matang didominasi perawatan terencana, bukan tanggap darurat.' },
      { label: 'Shared Goal', insight: 'PE dan Maintenance berbagi target yang sama: mesin aman dan andal.' },
      { label: 'Data Support', insight: 'PE Intern mendukung dari sisi data, tren, dan koordinasi — bukan bongkar mesin.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Mesin Kritis 4 Kali Breakdown dalam Sebulan',
      situation: 'Satu mesin yang sama mendominasi daftar unplanned downtime bulanan, dan catatan menunjukkan PM terakhir sempat tertunda dua minggu.',
      steps: [
        'Kumpulkan tanggal, durasi, dan gejala singkat dari keempat kejadian breakdown tersebut.',
        'Sandingkan linimasa kejadian dengan tanggal penundaan jadwal PM.',
        'Sampaikan ringkasan korelasi fakta tersebut ke pembimbing dan pimpinan Maintenance sebagai bahan evaluasi jadwal PM.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Memilih Strategi Maintenance',
    instruction: 'Identifikasi pendekatan perawatan yang paling tepat pada dua kasus berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-06-p1',
        prompt: 'Teknisi menjadwalkan penggantian seal silinder yang mulai merembes tipis pada jam istirahat besok sebelum mesin mati. Ini termasuk?',
        options: [
          { id: 'a', label: 'Corrective Maintenance (CM)', feedback: 'Tepat! Perbaikan terencana saat gejala/anomali awal sudah ditemukan sebelum menjadi breakdown.' },
          { id: 'b', label: 'Breakdown Maintenance (BM)', feedback: 'Kurang tepat. BM terjadi secara darurat setelah mesin berhenti total.' },
          { id: 'c', label: 'Bukan bagian dari Maintenance', feedback: 'Kurang tepat. Penanganan dini mencegah kerusakan berkembang parah.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-06-p2',
        prompt: 'Apa konsekuensi paling umum jika pabrik menunda jadwal PM mingguan selama beberapa minggu demi mengejar target harian?',
        options: [
          { id: 'a', label: 'Keausan menumpuk hingga memicu Breakdown mendadak yang durasi dan biayanya jauh lebih besar', feedback: 'Tepat! Penghematan jam pendek sering dibayar jauh lebih mahal oleh unplanned downtime.' },
          { id: 'b', label: 'Komponen mesin akan otomatis kembali normal sendiri', feedback: 'Kurang tepat. Keausan mekanis bersifat kumulatif.' },
          { id: 'c', label: 'Kualitas produk otomatis meningkat drastis', feedback: 'Kurang tepat. Mesin aus justru meningkatkan variasi dan risiko cacat.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Tiga strategi inti: Preventive (cegah), Corrective (tindak lanjuti gejala terencana), dan Breakdown (darurat).',
    'Menunda PM demi target harian sering memicu breakdown mahal di hari berikutnya.',
    'PE dan Maintenance adalah mitra: PE menyediakan data dampak produksi, Maintenance memulihkan kondisi teknis.',
  ],
  knowledgePreview: [
    {
      kind: 'Pemahaman Konsep',
      question: 'Mengapa pabrik yang sehat memprioritaskan jam kerja PM & CM dibanding BM?',
      hint: 'Pekerjaan terencana lebih aman, biaya terkendali, dan tidak mengacaukan jadwal kirim.',
    },
  ],
};

export default content;

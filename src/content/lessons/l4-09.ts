import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-09',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'maintenance-schedule-wo',
  diagramCaption:
    'Penjadwalan perawatan dan antrean Work Order (WO) memastikan setiap pekerjaan terprioritas dan terhubung ke ketersediaan suku cadang.',
  secondaryDiagramKey: 'work-order-lifecycle',
  secondaryDiagramCaption:
    'Siklus hidup Work Order: Requested/Open → Prioritized → Planned/Scheduled → In Progress (atau Waiting Part) → Completed & Verified.',
  visualGallery: [
    {
      key: 'maintenance-schedule-wo',
      label: 'Penjadwalan & Work Order',
      caption: 'Keterkaitan kalender PM/CM, prioritas kerja, dan antrean tiket Work Order.',
    },
    {
      key: 'work-order-lifecycle',
      label: 'Siklus Hidup Work Order',
      caption: 'Tahapan status tiket resmi di CMMS termasuk cabang penundaan Waiting Part dan verifikasi sebelum penutupan.',
    },
  ],
  relatedLab: {
    label: 'Simulasi Kerja: System Maintenance Work Order',
    to: '/work-simulation/maintenance',
    description: 'Latih memilah prioritas Work Order, menyoroti tiket overdue, dan menyusun tindak lanjut aman.',
  },
  tldr: [
    'Work Order (WO) adalah tiket perintah kerja resmi di sistem CMMS agar tidak ada laporan kerusakan yang tercecer di obrolan lisan.',
    'Prioritas WO mengikuti risiko nyata: Keselamatan (P1) > Mesin Kritis / Bottleneck (P2) > Potensi Cacat / Minor (P3) > Kosmetik/Umum (P4).',
    'Pantau status Waiting Part dan aging backlog (>7–14 hari) serta wajibkan verifikasi sebelum WO ditutup (Closed).',
  ],
  analogy: {
    title: 'Issue Tracker (Jira / GitHub Issues) untuk Mesin',
    text: 'Bagi mahasiswa Informatika, CMMS persis seperti Jira atau GitHub Issues untuk lantai pabrik: setiap gangguan dibuatkan tiket (WO), diberi prioritas, di-assign ke teknisi, dilacak jika blocked (Waiting Part), dan baru boleh di-Close setelah lulus uji verifikasi.',
  },
  objectives: [
    'Memetakan siklus hidup Work Order dari pembukaan (Open) sampai penutupan terverifikasi (Verified/Closed).',
    'Menentukan prioritas WO berdasarkan risiko keselamatan, kualitas, dan dampak pada mesin bottleneck.',
    'Menganalisis daftar backlog dan status Waiting Part untuk disusun dalam laporan ringkas PE.',
  ],
  introduction: [
    'Tanpa sistem tiket satu pintu, puluhan laporan kelainan mesin dari obrolan lisan mudah terlupa, tertukar, atau bahkan dikerjakan dua kali oleh teknisi berbeda.',
    'Work Order (WO) di dalam CMMS mengubah permintaan acak tersebut menjadi antrean kerja terprioritas yang transparan dan bisa dievaluasi datanya.',
  ],
  glossary: [
    {
      term: 'Work Order (WO)',
      idMeaning: 'Dokumen perintah kerja resmi tertulis/digital yang melacak pekerjaan perawatan dari keluhan hingga verifikasi.',
      example: 'WO-SIM-001: Pemeriksaan sensor deteksi keluaran Conveyor Line A.',
    },
    {
      term: 'CMMS',
      idMeaning: 'Computerized Maintenance Management System — perangkat lunak penyimpanan aset, jadwal PM, WO, dan riwayat mesin.',
      example: 'Dari CMMS, PE dapat menarik daftar mesin dengan jumlah tiket gangguan terbanyak bulan ini.',
    },
    {
      term: 'Aging Backlog',
      idMeaning: 'Daftar Work Order terbuka yang sudah tertunda terlalu lama melewati target penyelesaiannya.',
      example: 'WO prioritas tinggi yang tertahan lebih dari 10 hari karena suku cadang.',
    },
    {
      term: 'Waiting Part / Hold',
      idMeaning: 'Status tiket yang tertahan sementara karena menunggu suku cadang atau jendela waktu akses mesin.',
      example: 'Harus segera dieskalasi ke tim pembelian atau pembimbing bila menyangkut mesin bottleneck.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Status Baku Siklus Hidup Work Order (WO)',
      paragraphs: ['Gunakan tabel status berikut untuk membaca dan melaporkan progres tiket perawatan:'],
      comparisonTable: {
        headers: ['Status WO', 'Arti Kondisi', 'Pihak Utama'],
        rows: [
          ['Requested / Open', 'Laporan baru masuk, menunggu verifikasi awal', 'Operator / Leader'],
          ['Approved & Prioritized', 'Disetujui dan diberi tingkat urgensi (P1–P4)', 'Planner / Supervisor'],
          ['Planned / Scheduled', 'Part tersedia & masuk jadwal pengerjaan', 'Maintenance & Produksi'],
          ['In Progress', 'Sedang ditangani teknisi berwenang', 'Teknisi Maintenance'],
          ['Waiting Part / Hold', 'Tertunda menunggu suku cadang atau akses', 'Maintenance / Purchasing'],
          ['Completed & Verified', 'Selesai diuji aman, hasil OK, siap ditutup', 'Maintenance, Produksi, & PE'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pembukaan WO yang Spesifik',
      input: 'Temuan gejala mesin atau jadwal PM',
      process: 'Isi asset ID, kategori (PM/CM/BM), dan deskripsi gejala spesifik (bukan hanya "mesin rusak").',
      output: 'WO berstatus Open dengan informasi jelas.',
    },
    {
      step: '2',
      title: 'Prioritas & Penjadwalan',
      input: 'Daftar WO terbuka dan kesiapan teknisi/part',
      process: 'Urutkan berdasarkan risiko keselamatan, kualitas, dan apakah mesin termasuk bottleneck.',
      output: 'Jadwal kerja harian/mingguan.',
    },
    {
      step: '3',
      title: 'Eksekusi & Pembaruan Status',
      input: 'WO terjadwal',
      process: 'Teknisi memperbarui status ke In Progress, Waiting Part bila tertahan, atau Completed setelah selesai.',
      output: 'Status tiket akurat sesuai lapangan.',
    },
    {
      step: '4',
      title: 'Review Backlog & Verifikasi Tutup',
      input: 'Daftar WO aktif dan hasil uji jalan',
      process: 'Pastikan uji jalan & cek kualitas lolos sebelum Close; soroti aging backlog pada rapat mingguan.',
      output: 'Arsip riwayat mesin tertib dan tepercaya.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Pembukaan Tiket WO',
      check: 'Kelengkapan asset ID, kategori, dan gejala spesifik',
      standard: 'Deskripsi memuat kondisi fisik, lokasi, dan waktu munculnya — bukan kalimat 2 kata seperti "error"',
    },
    {
      stage: 'Review Backlog Mingguan',
      check: 'Tindak lanjut tiket overdue & Waiting Part',
      standard: '100% WO prioritas tinggi pada mesin kritis memiliki pembaruan status dan estimasi waktu lanjut',
    },
    {
      stage: 'Penutupan WO',
      check: 'Verifikasi operasional sebelum Closed',
      standard: 'Ada konfirmasi hasil uji jalan aman dan catatan singkat komponen/akar penyebab',
    },
  ],
  machines: [
    {
      name: 'Sistem Manajemen Work Order / CMMS (Umum)',
      function: 'Mengubah permintaan perawatan acak menjadi antrean kerja terprioritas dan tertelusur.',
      principle: 'Tidak ada pekerjaan perbaikan signifikan tanpa tiket dan status yang jelas.',
      components: ['Formulir WO', 'Kode prioritas P1–P4', 'Pelacak status & overdue', 'Laporan aging backlog'],
      inputOutput: 'Input: laporan gejala & jadwal PM → Output: riwayat perawatan terstruktur.',
      considerations: 'Merek CMMS dan format penomoran tiket berbeda di setiap perusahaan; fokuslah pada logika alur informasinya.',
    },
  ],
  industrialApplication: [
    'Mengelompokkan tiket terbuka mingguan berdasarkan status (Scheduled, Waiting Part, In Progress, Open) agar rapat berlangsung cepat.',
    'Menyoroti tiket yang sudah overdue pada mesin bottleneck lengkap dengan lama penundaan (aging).',
    'Membantu memperbaiki kualitas deskripsi gejala agar teknisi membawa alat yang tepat sejak kedatangan pertama.',
  ],
  panasonicContext: {
    generalNote:
      'Struktur Work Order, prioritas P1–P4, CMMS, dan aging backlog merupakan praktik standar manajemen pemeliharaan umum. Perangkat lunak serta kode tiket internal PMI tidak diasumsikan.',
  },
  defects: [
    {
      name: 'WO Menumpuk Tanpa Pembaruan Status (Backlog Semu)',
      appearance: 'Puluhan WO tercatat Open selama berminggu-minggu padahal sebagian sudah selesai dikerjakan.',
      causes: 'Kurang disiplin memperbarui status tiket setelah pekerjaan lapangan tuntas.',
      impact: 'Backlog terlihat membengkak semu sehingga prioritas nyata tenggelam.',
      inspection: 'Audit WO berusia lebih dari 14 hari bersama leader maintenance.',
      prevention: 'Lakukan tinjauan singkat status WO terbuka setiap rapat pagi atau mingguan.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Deskripsi WO Terlalu Singkat ("Mesin Error")',
      appearance: 'Tiket tidak mencantumkan bagian mana, kode alarm, atau kondisi saat terjadi.',
      causes: 'Pelapor terburu-buru atau tidak ada panduan singkat penulisan gejala.',
      impact: 'Teknisi datang tanpa suku cadang/alat yang relevan sehingga durasi perbaikan molor.',
      inspection: 'Periksa sampel WO baru apakah menjawab gejala apa, di mana, dan kapan.',
      prevention: 'Gunakan panduan input ringkas atau pilihan dropdown kode gejala.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Mengawal keteraturan backlog Work Order adalah salah satu tugas paling realistis bagi PE Intern: menyaring tiket paling lama tertunda dan menyajikannya ringkas dalam satu tabel prioritas.',
    pillars: [
      { label: 'Prioritize by Risk', insight: 'Keselamatan selalu P1, diikuti mesin bottleneck dan dampak kualitas.' },
      { label: 'Expose Aging', insight: 'Soroti tiket >7–14 hari atau berstatus Waiting Part agar tidak terlupa.' },
      { label: 'Verify Before Close', insight: 'Jangan tutup tiket sebelum mesin teruji aman dan lolos kualitas.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Empat Tiket Masuk Bersamaan di Awal Shift',
      situation: 'Masuk 4 WO: (A) interlock pintu pengaman press tidak memutus mesin, (B) cat panel luar terkelupas, (C) bearing konveyor utama mulai berdengung, (D) lampu lorong gudang redup.',
      steps: [
        'Tetapkan prioritas berbasis risiko: A = P1 Darurat (keselamatan langsung — segera lapor & hentikan mesin).',
        'C = P2 Tinggi (mesin kritis berisiko breakdown bila dibiarkan — jadwalkan di jeda shift terdekat).',
        'D = P3 Sedang dan B = P4 Rendah (jadwalkan saat pemeliharaan umum).',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Prioritas & Siklus Work Order',
    instruction: 'Tentukan prioritas dan penyusunan laporan WO yang tepat.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-09-p1',
        prompt: 'Dari 18 WO terbuka, ada 5 berstatus "Waiting Part" dan 2 di antaranya menyangkut mesin bottleneck. Bagaimana Anda melaporkannya?',
        options: [
          { id: 'a', label: 'Menempatkan 2 WO bottleneck di urutan teratas lengkap dengan lama penundaan (aging) dan potensi dampaknya', feedback: 'Tepat! Memudahkan pimpinan memfokuskan pengadaan dan tindakan pada risiko terbesar.' },
          { id: 'b', label: 'Menutup kedua WO tersebut supaya daftar backlog terlihat lebih kecil', feedback: 'Kurang tepat. Menutup tiket yang belum selesai menyembunyikan risiko breakdown nyata.' },
          { id: 'c', label: 'Mengurutkan acak berdasarkan abjad nama mesin', feedback: 'Kurang tepat. Urutan acak membuat tiket kritis tenggelam.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-09-p2',
        prompt: 'Manakah deskripsi Work Order yang paling membantu teknisi bergerak cepat?',
        options: [
          { id: 'a', label: '"Mesin error, tolong cek"', feedback: 'Kurang tepat. Tidak ada lokasi, kode alarm, atau kondisi kemunculan.' },
          { id: 'b', label: '"Conveyor Line A: sensor keluaran terlambat baca 3x pada jam 10:00, memicu minor stop ±30 mnt"', feedback: 'Tepat! Spesifik lokasi, gejala, waktu, dan dampak sehingga teknisi bisa menyiapkan alat yang tepat.' },
          { id: 'c', label: '"Cepat perbaiki sebelum akhir shift"', feedback: 'Kurang tepat. Hanya memuat desakan waktu tanpa fakta teknis.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Work Order (WO) di CMMS melacak pekerjaan perawatan dari Open hingga Completed & Verified.',
    'Urutkan prioritas berbasis risiko: Keselamatan > Bottleneck/Kritis > Kualitas/Umum.',
    'Pantau status Waiting Part dan aging backlog serta wajibkan deskripsi gejala yang spesifik.',
  ],
  knowledgePreview: [
    {
      kind: 'Skenario PE',
      question: 'Mengapa WO tidak boleh di-Close sebelum uji jalan dan pengecekan unit pertama lolos QC?',
      hint: 'Untuk memastikan perbaikan benar-benar memulihkan fungsi dan tidak meninggalkan cacat akibat pergeseran setelan.',
    },
  ],
};

export default content;

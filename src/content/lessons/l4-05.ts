import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-05',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'data-collection-flow',
  diagramCaption:
    'Tahap akhir alur data mengubah fakta tervalidasi menjadi laporan ringkas yang objektif, terstruktur (TPL-A..D), dan siap ditindaklanjuti.',
  relatedLab: {
    label: 'Simulasi Kerja: Reporting Practice (TPL-A..D)',
    to: '/work-simulation/reporting',
    description: 'Praktik langsung menyusun empat format laporan harian dan performa shift menggunakan data simulasi.',
  },
  tldr: [
    'Laporan yang baik ringkas (cukup 1 halaman fokus), memisahkan fakta terukur dari dugaan awal, dan selalu menyebut PIC serta langkah berikutnya.',
    'Empat template utama pada lab ini: TPL-A (Daily Activity), TPL-B (Production Observation), TPL-C (Maintenance Follow-up), dan TPL-D (Performance Summary).',
    'Selalu cantumkan keterbatasan data secara jujur (mis. OEE belum dihitung karena Planned Time belum tersedia) agar pembaca tidak salah mengambil keputusan.',
  ],
  analogy: {
    title: 'Catatan Rekam Medis Dokter',
    text: 'Saat pergantian dokter jaga, catatan tidak ditulis seperti cerita bebas. Dokter menulis angka vital (fakta), gejala yang diamati, apa yang belum diketahui, dan rencana pemeriksaan berikutnya — sehingga tim berikutnya bisa langsung bertindak tepat.',
  },
  objectives: [
    'Menyusun laporan teknis yang objektif menggunakan kerangka fakta vs asumsi dan prinsip 5W1H.',
    'Memilih dan mengisi template yang tepat dari empat format standar simulasi: TPL-A sampai TPL-D.',
    'Menulis catatan serah terima (handover) antar shift yang jelas bagi tim berikutnya.',
  ],
  introduction: [
    'Data paling akurat sekalipun tidak akan menghasilkan perbaikan jika dikomunikasikan dengan bertele-tele atau mencampuradukkan opini dengan fakta. Pembimbing di pabrik lebih menyukai laporan satu halaman yang jernih daripada sepuluh halaman tanpa kesimpulan.',
    'Dalam Production Engineering Learning Lab ini, seluruh praktik pelaporan mengacu pada empat struktur baku (TPL-A hingga TPL-D) yang mencakup aktivitas harian, observasi lapangan, pemantauan Work Order, dan ringkasan KPI shift.',
  ],
  glossary: [
    {
      term: 'TPL-A (Daily Activity Report)',
      idMeaning: 'Ringkasan aktivitas harian PE Intern berisi tanggal, aktivitas, tujuan, hasil faktual, kendala, dan tindak lanjut.',
      example: 'Digunakan untuk briefing sore dan handover isu terbuka kepada pembimbing.',
    },
    {
      term: 'TPL-B (Production Observation Report)',
      idMeaning: 'Dokumentasi hasil pengamatan aman di lantai produksi: lokasi, proses, waktu, kondisi aktual, data, temuan, dan verifikasi lanjutan.',
      example: 'Mencatat 3 kejadian minor stop conveyor dari jalur aman pukul 09.30–10.15.',
    },
    {
      term: 'TPL-C (Maintenance Follow-up Report)',
      idMeaning: 'Laporan status Work Order dan hambatan tindak lanjut (referensi WO, peralatan, status, update terakhir, langkah berikutnya).',
      example: 'Melaporkan status overdue WO-SIM-001 Conveyor Line A yang menunggu jendela aman.',
    },
    {
      term: 'TPL-D (Production Performance Summary)',
      idMeaning: 'Ringkasan KPI shift (Target, Aktual, Achievement, Variance, Defect, Downtime), analisis keterbatasan data, dan rekomendasi.',
      example: 'Merangkum kasus Target 500 vs Aktual 420 lengkap dengan catatan OEE belum lengkap.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Panduan Pemilihan Template Laporan (TPL-A..D)',
      paragraphs: ['Gunakan format sesuai tujuan komunikasi Anda agar informasi utama langsung terbaca dalam 30 detik:'],
      comparisonTable: {
        headers: ['Kode & Nama', 'Kapan Dipakai?', 'Kolom Inti'],
        rows: [
          ['TPL-A Daily Activity', 'Ringkasan akhir hari & briefing sore', 'Date, Activity, Objective, Result, Issue, Follow-up'],
          ['TPL-B Production Observation', 'Selesai observasi aman di area lini', 'Location, Process, Time, Condition, Data, Findings, Verification'],
          ['TPL-C Maintenance Follow-up', 'Memantau progres tiket Work Order', 'WO Ref, Equipment, Issue, Status, Last Update, Notes, Next Action'],
          ['TPL-D Performance Summary', 'Evaluasi KPI shift & rekomendasi', 'Target, Actual, Achievement, Variance, Defect, Downtime, Analysis, Recommendation'],
        ],
      },
    },
    {
      heading: 'Memisahkan Fakta Terukur dari Opini / Dugaan',
      paragraphs: ['Tiga kebiasaan kecil membuat laporan PE Intern terlihat matang dan profesional:'],
      bullets: [
        'Tulis fakta terukur: ganti "mesin sering berhenti lama" menjadi "3 kejadian henti singkat (±30 mnt kumulatif) pada jam 10:00".',
        'Tandai asumsi dengan jujur: gunakan frasa "indikasi awal" atau "perlu verifikasi teknisi berwenang" jika belum ada bukti akar masalah.',
        'Akhiri dengan Next Action: siapa yang perlu memverifikasi, apa langkah berikutnya, dan kapan dicek ulang.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pilih Template Sesuai Tujuan',
      input: 'Jenis temuan (aktivitas, observasi, WO, atau KPI)',
      process: 'Tentukan salah satu dari TPL-A, TPL-B, TPL-C, atau TPL-D agar struktur informasi tepat sasaran.',
      output: 'Kerangka laporan baku.',
    },
    {
      step: '2',
      title: 'Isi Fakta Tervalidasi (5W1H)',
      input: 'Dataset bersih dan catatan lapangan',
      process: 'Masukkan angka, waktu, lokasi, dan kode referensi dengan satuan konsisten serta tandai data yang masih kurang.',
      output: 'Draf laporan faktual.',
    },
    {
      step: '3',
      title: 'Review & Handover',
      input: 'Draf laporan lengkap',
      process: 'Periksa kembali pemisahan fakta vs opini, kelengkapan kolom Next Action/PIC, lalu sampaikan pada briefing/handover.',
      output: 'Laporan siap ditindaklanjuti lintas shift.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Verifikasi Objektivitas',
      check: 'Tidak ada kalimat opini tanpa angka atau menyalahkan individu',
      standard: 'Semua klaim disertai angka/waktu/kode kejadian atau diberi label "perlu verifikasi"',
    },
    {
      stage: 'Transparansi Data Kurang',
      check: 'Pencantuman keterbatasan data (bila ada)',
      standard: 'Menulis tegas metrik yang belum bisa dihitung (mis. OEE tanpa Planned Time)',
    },
    {
      stage: 'Kelengkapan Tindak Lanjut',
      check: 'Keberadaan kolom Follow-up / Next Action dan waktu cek ulang',
      standard: '100% laporan mencantumkan langkah konkret berikutnya dan pihak terkait',
    },
  ],
  machines: [
    {
      name: 'Paket Template Laporan PE (TPL-A..D)',
      function: 'Menstandarkan cara menyampaikan fakta harian, observasi, WO, dan KPI shift.',
      principle: 'Struktur konsisten mengurangi salah tafsir saat handover dan rapat tinjauan.',
      components: ['TPL-A Daily Activity', 'TPL-B Observation', 'TPL-C Maintenance Follow-up', 'TPL-D Performance Summary'],
      inputOutput: 'Input: data tervalidasi & temuan lapangan → Output: keputusan follow-up yang jelas.',
      considerations: 'Format laporan resmi di tiap perusahaan dapat berbeda; fokuslah pada kejernihan struktur informasinya.',
    },
  ],
  industrialApplication: [
    'Mengirim ringkasan TPL-A setiap sore sebelum pulang agar pembimbing dapat memantau progres magang dengan mudah.',
    'Menggunakan TPL-C saat mengecek status WO overdue sebelum rapat koordinasi dengan tim Maintenance.',
    'Melampirkan TPL-D sebagai pengantar sebelum diskusi mendalam soal Pareto defect dan downtime.',
  ],
  panasonicContext: {
    generalNote:
      'Struktur TPL-A hingga TPL-D adalah template simulasi pembelajaran di platform ini, bukan formulir resmi internal PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Laporan Subjektif Tanpa Angka & Tanpa Next Action',
      appearance: 'Berisi kalimat umum seperti "produksi hari ini agak lambat karena mesin bermasalah".',
      causes: 'Tidak memakai template baku dan lupa mencantumkan waktu, angka, atau pihak verifikasi.',
      impact: 'Pembimbing tidak bisa menentukan prioritas tindakan tanpa menanya ulang dari awal.',
      inspection: 'Uji cepat: bisakah pembaca tahu apa masalahnya, seberapa besar, dan apa langkah berikutnya dalam 30 detik?',
      prevention: 'Selalu gunakan struktur TPL-A..D dan wajibkan verifikasi fakta terukur sebelum mengirim laporan.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Kemampuan menulis laporan yang singkat, jujur terhadap keterbatasan data, dan langsung mengarah ke tindakan membuat hasil kerja PE Intern langsung bisa dipakai tim.',
    pillars: [
      { label: 'Fact ≠ Assumption', insight: 'Pisahkan tegas apa yang terlihat/terukur dari dugaan sementara.' },
      { label: '30-Second Read', insight: 'Taruh angka kunci dan status paling atas.' },
      { label: 'Close With Action', insight: 'Akhiri setiap laporan dengan siapa melakukan apa dan kapan dicek ulang.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Melaporkan Status WO Overdue dan Output Shift',
      situation: 'Di sore hari, Anda perlu melapor dua hal: WO-SIM-001 Conveyor Line A melewati due date, dan shift mencetak 420/500 unit (defect 18).',
      steps: [
        'Gunakan TPL-C untuk merinci WO-SIM-001: status In Progress (OVERDUE), waktu update terakhir, hambatan, dan jadwal cek ulang besok 09:00.',
        'Gunakan TPL-D untuk meringkas Achievement 84,0%, Good Output 402, Defect Rate 4,29%, serta keterbatasan data OEE.',
        'Gabungkan ringkasan singkatnya ke dalam TPL-A sebagai laporan harian untuk handover ke pembimbing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Memilih Template & Kalimat Faktual',
    instruction: 'Pilih opsi paling profesional untuk dua skenario pelaporan berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-05-p1',
        prompt: 'Anda baru selesai mengamati area transfer perakitan dari jalur aman dan menemukan 3 kali minor stop sekitar sensor. Template mana yang paling tepat?',
        options: [
          { id: 'a', label: 'TPL-B — Production Observation Report', feedback: 'Tepat! TPL-B memuat lokasi, proses, waktu, kondisi aktual, data, temuan awal, dan kebutuhan verifikasi.' },
          { id: 'b', label: 'TPL-D — Production Performance Summary', feedback: 'Kurang tepat. TPL-D digunakan untuk ringkasan KPI shift seperti Target, Aktual, Achievement, dan Variance.' },
          { id: 'c', label: 'Tidak perlu dicatat selama mesin menyala kembali', feedback: 'Kurang tepat. Pola henti berulang wajib didokumentasikan agar bisa dicegah.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-05-p2',
        prompt: 'Manakah kalimat temuan yang paling objektif dan siap ditindaklanjuti?',
        options: [
          { id: 'a', label: '"Sensor keluaran sepertinya rusak karena operator kurang teliti"', feedback: 'Kurang tepat. Menyalahkan individu dan menebak penyebab tanpa bukti.' },
          { id: 'b', label: '"3 henti singkat (±30 mnt kumulatif) pada jam 10:00 di area sensor keluaran; perlu verifikasi teknisi berwenang"', feedback: 'Tepat! Memuat fakta angka, waktu, lokasi, dan batas kewenangan verifikasi.' },
          { id: 'c', label: '"Mesin lumayan sering bermasalah pagi ini"', feedback: 'Kurang tepat. Tidak ada angka waktu, jumlah kejadian, maupun lokasi spesifik.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Pilih template sesuai konteks: TPL-A (harian), TPL-B (observasi), TPL-C (follow-up WO), TPL-D (KPI shift).',
    'Selalu pisahkan fakta terukur dari dugaan awal dan tulis jujur jika ada data yang belum lengkap.',
    'Akhiri setiap laporan dengan langkah tindak lanjut (Next Action), pihak terkait, dan waktu evaluasi ulang.',
  ],
  knowledgePreview: [
    {
      kind: 'Skenario PE',
      question: 'Mengapa menuliskan keterbatasan data (seperti OEE belum dihitung) justru meningkatkan kredibilitas laporan Anda?',
      hint: 'Pembimbing tahu angka yang disajikan jujur dan tidak berasal dari tebakan.',
    },
  ],
};

export default content;

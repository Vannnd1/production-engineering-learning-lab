import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-08',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
  diagramKey: 'hmi-monitoring',
  diagramCaption:
    'Mockup interaktif layar HMI edukatif: coba mode Normal, Warning, dan Fault untuk melihat status mesin, output, dan log alarm.',
  visualGallery: [
    {
      key: 'hmi-monitoring',
      label: 'Simulasi Layar HMI',
      caption:
        'Layar sentuh antarmuka operator: status jalan, counter output, cycle time, peringatan dini, dan riwayat alarm.',
    },
  ],
  tldr: [
    'HMI (Human-Machine Interface) adalah layar panel sentuh yang menerjemahkan bit/register PLC menjadi status visual, angka output, dan pesan alarm yang mudah dipahami manusia.',
    'Tombol Acknowledge hanya menandai bahwa alarm sudah dibaca — ia TIDAK memperbaiki akar masalah. Mereset alarm berulang tanpa mencatatnya menyembunyikan potensi breakdown.',
    'Hak akses HMI (Operator vs Teknisi vs Engineer) dipisah agar parameter produksi aman dari salah tekan.',
  ],
  analogy: {
    title: 'Dashboard Mobil',
    text: 'Saat menyetir, Anda tidak perlu membuka kap mesin untuk tahu kecepatan atau ada pintu belum rapat. Cukup lihat layar dashboard! HMI adalah dashboard mesin pabrik: satu lirikan memberi tahu apakah mesin sehat, butuh perhatian (Warning), atau berhenti karena gangguan (Fault).',
  },
  objectives: [
    'Menjelaskan peran HMI sebagai jembatan informasi antara PLC dan manusia.',
    'Membedakan arti status Normal, Warning (peringatan dini), dan Fault (henti gangguan).',
    'Memahami pentingnya Alarm History dan grafik Alarm Pareto bagi evaluasi PE.',
    'Menjelaskan tujuan pemisahan hak akses pengguna di layar HMI.',
  ],
  introduction: [
    'PLC berpikir dalam angka biner 0 dan 1 serta ratusan alamat memori yang mustahil dibaca sekilas oleh operator. HMI hadir sebagai jendela komunikasi dua arah sekaligus sumber data paling kaya bagi seorang Production Engineer.',
  ],
  glossary: [
    {
      term: 'HMI (Human-Machine Interface)',
      idMeaning:
        'Panel layar sentuh industri tempat operator memantau status, melihat counter output, dan membaca pesan alarm mesin.',
      example:
        'Menampilkan pesan "E04: Tekanan Angin FRL Rendah" lengkap dengan jam kejadian dan stasiun terkait.',
    },
    {
      term: 'Alarm Acknowledge',
      idMeaning:
        'Tindakan menekan konfirmasi bahwa peringatan/alarm telah dilihat oleh operator.',
      example:
        'Acknowledge hanya membisukan peringatan sementara; penyebab fisiknya tetap wajib ditangani.',
    },
    {
      term: 'Alarm Pareto',
      idMeaning:
        'Pengurutan riwayat alarm dari frekuensi atau durasi henti terbesar hingga terkecil.',
      example:
        'Dari rekap mingguan HMI, 3 kode alarm teratas sering menyumbang porsi terbesar minor stop.',
    },
    {
      term: 'Role-Based Access (Hak Akses)',
      idMeaning:
        'Pembatasan menu HMI berdasarkan peran pengguna (Operator, Teknisi, Engineer).',
      example:
        'Operator bisa memantau & menjalankan siklus normal; pengubahan resep/parameter hanya untuk level Engineer.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Elemen Penting pada Layar HMI yang Baik',
      paragraphs: [
        'Layar HMI dirancang agar operator segera paham kondisi mesin dalam beberapa detik tanpa menebak-nebak:',
      ],
      comparisonTable: {
        headers: ['Status / Menu', 'Arti di Lantai Pabrik', 'Tindakan yang Diharapkan'],
        rows: [
          ['Normal (Hijau)', 'Mesin berjalan stabil sesuai parameter', 'Pantau output per jam & kesiapan material'],
          ['Warning (Kuning)', 'Gejala dini muncul tetapi mesin masih jalan', 'Catat & laporkan lebih awal agar dicek sebelum breakdown'],
          ['Fault (Merah)', 'Mesin berhenti akibat gangguan / interlock', 'Baca kode & stasiun alarm, lalu koordinasikan teknisi'],
          ['Alarm History', 'Arsip kode, waktu mulai, dan durasi henti', 'Tarik data mingguan untuk menyusun Alarm Pareto'],
        ],
      },
    },
    {
      heading: 'Ciri Pesan Alarm yang Membantu vs Menghambat',
      paragraphs: [
        'Pesan kabur seperti "Error 01" memaksa teknisi menebak-nebak lokasi gangguan sehingga waktu perbaikan (MTTR) membengkak. Sebaliknya, pesan informatif menyebut kode, nama stasiun, dan petunjuk awal (mis. "Stasiun 2 — Sensor Clamp Belum ON").',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pembacaan Tag PLC',
      input: 'Bit status, counter, & alarm dari memori PLC',
      process: 'HMI membaca data secara real-time melalui jaringan komunikasi industri.',
      output: 'Data terbaru siap ditampilkan.',
    },
    {
      step: '2',
      title: 'Visualisasi & Peringatan',
      input: 'Data tag PLC',
      process: 'Layar menampilkan indikator warna Normal/Warning/Fault, angka output, dan deskripsi alarm.',
      output: 'Operator memahami kondisi mesin sekilas pandang.',
    },
    {
      step: '3',
      title: 'Pencatatan Alarm History',
      input: 'Riwayat kejadian & waktu reset',
      process: 'Data disimpan dalam log sehingga PE dapat menganalisis tren mingguan.',
      output: 'Daftar prioritas perbaikan berbasis fakta (Alarm Pareto).',
    },
  ],
  machines: [
    {
      name: 'Panel Layar Sentuh HMI Industri',
      function: 'Menyajikan informasi operasi, counter produksi, alarm, dan kontrol yang diizinkan.',
      principle: 'Komunikasi dua arah membaca/menulis tag berizin ke pengendali PLC.',
      components: ['Layar sentuh industri', 'Tampilan ringkasan & alarm', 'Alarm log', 'Manajemen hak akses'],
      inputOutput: 'Input: perintah sentuh berizin & data PLC → Output: visualisasi status & arsip alarm.',
      considerations: 'Jangan mengubah setelan parameter produksi di HMI tanpa izin tertulis/arahan supervisor.',
    },
  ],
  industrialApplication: [
    'Menampilkan target vs aktual output serta cycle time langsung di depan operator.',
    'Memandu teknisi menemukan stasiun pemicu alarm saat terjadi breakdown.',
    'Menyediakan arsip Alarm History untuk analisis mingguan minor stop oleh tim PE.',
  ],
  panasonicContext: {
    generalNote:
      'Mockup layar HMI dan konsep Alarm Pareto bersifat edukatif dan netral-merek, mengacu pada dokumentasi Siemens SCE & Rockwell Literature Library.',
    limitationNote:
      'Tidak menampilkan tampilan layar aktual, perangkat lunak HMI, maupun data produksi PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Alarm Berulang Hanya Di-Reset Tanpa Dicatat',
      appearance: 'Operator langsung menekan Acknowledge/Reset berkali-kali tiap 15 menit supaya mesin jalan kembali.',
      causes: 'Tidak ada kebiasaan meninjau kode alarm atau Alarm History tidak pernah dianalisis.',
      impact: 'Ratusan menit hilang diam-diam sebagai minor stop dan gejala awal bisa berkembang menjadi breakdown parah.',
      inspection: 'Tarik rekap Alarm History untuk 3–7 shift terakhir bersama pembimbing.',
      prevention: 'Jadikan 2–3 kode alarm tersering sebagai fokus perbaikan mingguan tim PE dan Maintenance.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Bagi intern berlatar belakang Informatika, Alarm History di HMI adalah tambang data paling bernilai untuk menghubungkan kondisi mesin dengan grafik evaluasi produksi.',
    coreQuestions: {
      howItWorks: 'HMI membaca tag memori PLC lalu menyajikannya sebagai status warna, angka output, dan catatan riwayat alarm.',
      potentialIssues: 'Pesan alarm terlalu umum, Warning diabaikan, reset berulang tanpa evaluasi, atau risiko salah klik tanpa hak akses.',
      howPeEvaluates: 'Mengelompokkan frekuensi & durasi kode alarm menjadi grafik Alarm Pareto untuk menentukan prioritas perbaikan.',
    },
    pillars: [
      { label: 'Alarm Pareto', insight: 'Tiga alarm teratas sering menyumbang sebagian besar waktu henti mesin.' },
      { label: 'Role Access', insight: 'Level Operator, Teknisi, dan Engineer dipisah demi keselamatan parameter.' },
      { label: 'Early Warning', insight: 'Menanggapi status Warning kuning mencegah henti merah yang mahal.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Output Shift Malam Sedikit Turun dengan Warning Berulang',
      situation:
        'Tidak ada kerusakan besar, namun operator shift malam sering menekan Reset karena muncul peringatan kode W-104.',
      steps: [
        'Minta izin supervisor untuk melihat menu Alarm History 3 shift terakhir.',
        'Kelompokkan berapa kali kode W-104 muncul dan berapa total menit henti yang ditimbulkannya.',
        'Bandingkan kondisi kerja shift pagi vs malam lalu diskusikan temuan tersebut bersama pembimbing dan teknisi.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: HMI & Analisis Alarm',
    instruction: 'Pilih tindakan paling tepat terkait penggunaan HMI dan pembacaan alarm.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-08-p1',
        prompt:
          'Operator selalu langsung menekan Acknowledge / Reset setiap kali alarm muncul agar mesin cepat jalan lagi. Apa risiko utamanya bagi PE?',
        options: [
          {
            id: 'a',
            label: 'Akar penyebab gangguan berulang luput dari evaluasi sehingga minor stop menumpuk menjadi breakdown besar',
            feedback: 'Benar! Acknowledge hanya menandai peringatan telah dilihat, bukan memperbaiki masalah fisiknya.',
          },
          {
            id: 'b',
            label: 'Kecerahan layar HMI akan turun drastis',
            feedback: 'Kurang tepat. Risiko utamanya ada pada hilangnya perhatian terhadap gejala gangguan berulang.',
          },
          {
            id: 'c',
            label: 'Tidak ada risiko selama mesin kembali menyala',
            feedback: 'Kurang tepat. Gangguan kecil berulang diam-diam memangkas jam operasi efektif lini.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-08-p2',
        prompt:
          'Dari data Alarm History satu minggu, cara visualisasi mana yang paling efektif untuk menentukan alarm mana yang harus diperbaiki lebih dulu?',
        options: [
          {
            id: 'a',
            label: 'Urutan abjad nama stasiun',
            feedback: 'Kurang tepat. Urutan abjad tidak menunjukkan alarm mana yang paling sering atau paling lama menghentikan mesin.',
          },
          {
            id: 'b',
            label: 'Diagram Pareto (mengurutkan frekuensi/durasi terbesar ke terkecil)',
            feedback: 'Tepat! Alarm Pareto langsung menyoroti sedikit kode alarm yang menyumbang mayoritas waktu henti.',
          },
          {
            id: 'c',
            label: 'Menghapus semua alarm yang berdurasi di bawah 2 menit',
            feedback: 'Kurang tepat. Akumulasi puluhan henti singkat justru sering menjadi sumber kerugian besar.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'HMI menerjemahkan status memori PLC menjadi tampilan angka, warna (Normal/Warning/Fault), dan pesan alarm.',
    'Tombol Acknowledge hanya tanda sudah dibaca — masalah fisik tetap harus ditelusuri.',
    'Memisahkan hak akses Operator, Teknisi, dan Engineer mencegah kesalahan pengubahan parameter.',
    'Alarm History dan grafik Alarm Pareto mengubah catatan mesin menjadi prioritas perbaikan nyata.',
  ],
};

export default content;

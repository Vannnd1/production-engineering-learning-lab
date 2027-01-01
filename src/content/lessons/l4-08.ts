import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-08',
  lessonType: 'process',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-osha-loto', 'ref-general-theory'],
  diagramKey: 'corrective-maintenance-flow',
  diagramCaption:
    'Alur respons gangguan mesin: dari deteksi dan eskalasi, isolasi energi aman (LOTO), diagnosis, perbaikan, verifikasi uji jalan, hingga penutupan catatan.',
  tldr: [
    'Corrective Maintenance (CM) memperbaiki anomali secara terencana sebelum mesin mogok; Breakdown Maintenance (BM) adalah perbaikan darurat setelah mesin berhenti total.',
    'Di tengah situasi BM, keselamatan dan isolasi energi (konsep LOTO OSHA 1910.147) selalu lebih tinggi daripada tekanan mengejar kecepatan restart.',
    'Memecah linimasa henti mesin sering mengungkap bahwa kerugian terbesar justru ada pada waktu tunggu suku cadang, bukan lamanya perbaikan fisik.',
  ],
  analogy: {
    title: 'Menambal Ban Kempes di Rumah vs Pecah di Jalan Tol',
    text: 'Saat tekanan ban mulai turun pelan lalu Anda memperbaikinya di bengkel sebelum bepergian, itu Corrective Maintenance. Jika ban pecah mendadak di jalan tol saat hujan, itu Breakdown Maintenance — jauh lebih berbahaya, lama, dan mahal.',
  },
  objectives: [
    'Membedakan pemicu, perencanaan, dan dampak antara Corrective Maintenance (CM) dan Breakdown Maintenance (BM).',
    'Memahami urutan aman penanganan gangguan mesin hingga verifikasi uji jalan dan cek kualitas awal.',
    'Menganalisis linimasa downtime untuk memisahkan waktu tunggu dari waktu perbaikan fisik.',
  ],
  introduction: [
    'Seketat apa pun program Preventive Maintenance, sesekali anomali tetap akan muncul di lantai produksi. Cara tim merespons anomali tersebut menentukan apakah gangguan kecil cukup diselesaikan rapi saat jeda shift (CM) atau membesar menjadi henti lini panjang (BM).',
    'Bagi PE Intern, tugas paling bernilai saat terjadi gangguan mesin bukan ikut memegang alat, melainkan mengamati dari zona aman, mencatat linimasa waktu henti secara akurat, dan membantu eskalasi fakta.',
  ],
  glossary: [
    {
      term: 'Corrective Maintenance (CM)',
      idMeaning: 'Perbaikan terencana setelah ditemukan gejala awal atau hasil inspeksi sebelum mesin gagal total.',
      example: 'Menjadwalkan penggantian selang udara yang mulai retak halus saat pergantian shift.',
    },
    {
      term: 'Breakdown Maintenance (BM)',
      idMeaning: 'Perbaikan darurat reaktif saat mesin berhenti mendadak atau kehilangan fungsi utama di tengah produksi.',
      example: 'Motor conveyor mati total di jam sibuk sehingga seluruh lini terhenti.',
    },
    {
      term: 'Waiting for Spare Part',
      idMeaning: 'Durasi menunggu pencarian, pengambilan, atau pemesanan suku cadang selama mesin berhenti.',
      example: 'Perbaikan fisik hanya 20 menit, tetapi mencari suku cadang memakan 45 menit.',
    },
    {
      term: 'Verification Run',
      idMeaning: 'Uji jalan singkat dan pemeriksaan mutu beberapa unit awal setelah perbaikan sebelum produksi penuh dilanjutkan.',
      example: 'Memastikan setelan sensor dan dimensi produk kembali lolos QC setelah komponen diganti.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Perbandingan Corrective (CM) vs Breakdown Maintenance (BM)',
      paragraphs: ['Keduanya memulihkan fungsi mesin, tetapi dampaknya pada keselamatan dan jadwal sangat berbeda:'],
      comparisonTable: {
        headers: ['Aspek', 'Corrective Maintenance (CM)', 'Breakdown Maintenance (BM)'],
        rows: [
          ['Pemicu', 'Gejala dini / temuan inspeksi', 'Kegagalan mendadak saat operasi'],
          ['Perencanaan', 'Terjadwal (part & izin siap)', 'Darurat tanpa jeda persiapan'],
          ['Dampak Output', 'Minim bila dijadwalkan di jeda shift', 'Besar — memicu unplanned downtime'],
          ['Risiko K3', 'Lebih rendah dan terkendali', 'Lebih tinggi bila tim terburu-buru'],
        ],
      },
    },
    {
      heading: 'Batas Aman PE Intern Saat Observasi Gangguan',
      paragraphs: ['Lima prinsip aman yang tidak boleh dilampaui saat membantu tim di sekitar mesin bermasalah:'],
      bullets: [
        'Tetap berdiri di luar garis aman dan jangan pernah masuk ke area guard atau membuka panel mesin.',
        'Catat jam mulai berhenti, kode alarm HMI, dan gejala visual/suara dari jarak aman.',
        'Jangan mengubah pengaturan tekanan FRL, mereset pengaman, atau menghapus log alarm.',
        'Serahkan perbaikan fisik serta penerapan LOTO sepenuhnya kepada teknisi berwenang.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Deteksi & Eskalasi Aman',
      input: 'Alarm HMI, bunyi abnormal, atau henti mendadak',
      process: 'Operator menghentikan aliran berbahaya bila perlu dan melaporkan waktu kejadian, lokasi, serta gejala awal ke leader/maintenance.',
      output: 'Permintaan kerja (notification / Work Order).',
    },
    {
      step: '2',
      title: 'Isolasi Energi (LOTO) & Diagnosis',
      input: 'Akses oleh teknisi berwenang',
      process: 'Teknisi menerapkan isolasi energi aman (konsep OSHA 1910.147) sebelum memeriksa dan menemukan akar gangguan.',
      output: 'Diagnosis kerusakan dan kebutuhan suku cadang.',
    },
    {
      step: '3',
      title: 'Perbaikan & Verifikasi Uji Jalan',
      input: 'Suku cadang dan alat standar',
      process: 'Teknisi memulihkan mesin, melepas LOTO sesuai prosedur, menjalankan uji fungsi, lalu QC memverifikasi unit awal.',
      output: 'Mesin aman & siap produksi kembali.',
    },
    {
      step: '4',
      title: 'Pencatatan Linimasa & Tindak Lanjut',
      input: 'Log waktu henti & tindakan teknisi',
      process: 'PE membantu memecah durasi (tunggu teknisi, tunggu part, perbaikan) dan menandai perlu tidaknya RCA.',
      output: 'Catatan riwayat akurat untuk mencegah kejadian ulang.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Sebelum Mesin Dinyalakan Ulang',
      check: 'Status keselamatan dan pelepasan LOTO',
      standard: 'Seluruh personel keluar dari zona bahaya dan LOTO dilepas resmi oleh pemiliknya',
    },
    {
      stage: 'Unit Pertama Pasca Perbaikan',
      check: 'First-piece quality verification',
      standard: 'Minimal sampel unit pertama lolos pemeriksaan QC sebelum produksi kecepatan penuh',
    },
  ],
  machines: [
    {
      name: 'Alur Respons Gangguan Mesin (Konseptual)',
      function: 'Memulihkan fungsi mesin secara aman sekaligus menangkap data durasi dan penyebab.',
      principle: 'Memisahkan perbaikan fisik dari waktu tunggu untuk menemukan hambatan terbesar.',
      components: ['Eskalasi Andon/WO', 'Prosedur isolasi energi', 'Stok spare part kritis', 'Verifikasi uji jalan'],
      inputOutput: 'Input: gangguan mesin → Output: pemulihan aman dan data evaluasi.',
      considerations: 'PE Intern dilarang keras menyentuh panel, pengaman, atau komponen bergerak mesin.',
    },
  ],
  industrialApplication: [
    'Mencatat linimasa downtime secara rinci: lapor → tunggu teknisi → diagnosis → tunggu spare part → perbaikan → uji jalan.',
    'Menyoroti kebutuhan stok minimum (min-max) untuk sensor atau komponen kritis yang sering menyebabkan waktu tunggu lama.',
    'Mendorong tindak lanjut RCA setiap kali terjadi breakdown berulang pada mesin yang sama.',
  ],
  panasonicContext: {
    generalNote:
      'Klasifikasi CM vs BM dan prinsip respons aman mengacu pada teori pemeliharaan umum serta konsep OSHA 29 CFR 1910.147. Alur eskalasi aktual mengikuti SOP internal PMI.',
  },
  defects: [
    {
      name: 'Menangani Gejala Tanpa Verifikasi Akar Masalah',
      appearance: 'Mesin cepat dinyalakan ulang tetapi mati kembali beberapa hari kemudian dengan gejala serupa.',
      causes: 'Tekanan target membuat tim melewatkan pencatatan penyebab dan hanya melakukan perbaikan sementara.',
      impact: 'Frekuensi breakdown naik dan kerugian kumulatif membesar.',
      inspection: 'Lacak kejadian repeat breakdown pada aset yang sama dalam 30 hari terakhir.',
      prevention: 'Wajibkan tindak lanjut RCA pada setiap breakdown berulang atau berdurasi panjang.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Kontribusi paling tajam PE saat breakdown bukanlah mempercepat kerja tangan teknisi, melainkan memangkas waktu tunggu (deteksi, komunikasi, pencarian suku cadang) melalui data.',
    pillars: [
      { label: 'Break Down the Timeline', insight: 'Pecah durasi total agar terlihat porsi tunggu part vs kerja fisik.' },
      { label: 'Safety Over Speed', insight: 'Jangan pernah mendorong pemangkasan LOTO demi mengejar menit.' },
      { label: 'First-Piece Check', insight: 'Pastikan hasil produk tetap sesuai mutu sebelum lini penuh.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Breakdown 90 Menit, Perbaikan Fisik Hanya 20 Menit',
      situation: 'Sebuah mesin berhenti 90 menit: 10 mnt deteksi/lapor, 15 mnt tunggu teknisi, 45 mnt mencari suku cadang, 20 mnt ganti & tes.',
      steps: [
        'Tunjukkan bahwa 45 menit (50% total downtime) habis pada waktu tunggu suku cadang.',
        'Evaluasi apakah suku cadang tersebut termasuk komponen kritis yang perlu penataan lokasi atau stok minimum.',
        'Laporkan analisis linimasa ini kepada pembimbing tanpa menyalahkan kecepatan teknisi.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Respons Gangguan & Linimasa Breakdown',
    instruction: 'Pilih keputusan terbaik untuk dua skenario berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-08-p1',
        prompt: 'Dari total breakdown 90 menit, perbaikan fisik teknisi hanya 20 menit sedangkan 45 menit habis mencari suku cadang. Fokus perbaikan paling efektif adalah?',
        options: [
          { id: 'a', label: 'Memaksa teknisi bekerja 2 kali lebih cepat', feedback: 'Kurang tepat. Berbahaya bagi K3 dan hanya menyentuh porsi kecil (20 menit).' },
          { id: 'b', label: 'Mengevaluasi tata letak, identifikasi, dan ketersediaan stok suku cadang kritis', feedback: 'Tepat! Memangkas waktu tunggu 45 menit memberi dampak jauh lebih besar dan aman.' },
          { id: 'c', label: 'Melewati langkah uji jalan pasca perbaikan', feedback: 'Kurang tepat. Berisiko meloloskan produk cacat atau kerusakan ulang.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l4-08-p2',
        prompt: 'Apa batas aman PE Intern saat mesin berhenti mendadak di lantai produksi?',
        options: [
          { id: 'a', label: 'Tetap di luar zona bahaya, catat gejala & linimasa henti, lalu laporkan ke personel berwenang', feedback: 'Tepat! Perbaikan fisik hanya wewenang teknisi berizin.' },
          { id: 'b', label: 'Membuka pelindung mesin untuk ikut mengecek kabel sensor', feedback: 'Kurang tepat. Melanggar batas keselamatan kerja intern.' },
          { id: 'c', label: 'Mereset alarm HMI berulang kali agar mesin mau jalan', feedback: 'Kurang tepat. Menghilangkan bukti kode alarm dan berisiko memperparah kerusakan.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'CM memperbaiki anomali secara terencana sebelum mogok; BM adalah perbaikan darurat setelah berhenti total.',
    'Selalu dahulukan keselamatan dan isolasi energi (LOTO) dibanding kecepatan restart mesin.',
    'Pecah linimasa downtime untuk mengungkap waktu tunggu suku cadang yang tersembunyi.',
  ],
  knowledgePreview: [
    {
      kind: 'Diagnosis',
      question: 'Mengapa verifikasi unit pertama oleh QC penting setelah perbaikan breakdown selesai?',
      hint: 'Mesin bisa menyala kembali namun penyetelan posisinya bergeser sehingga menghasilkan cacat.',
    },
  ],
};

export default content;

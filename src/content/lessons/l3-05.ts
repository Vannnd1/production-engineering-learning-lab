import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-05',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'downtime-timeline',
  diagramCaption:
    'Pisahkan waktu istirahat/PM terjadwal (Planned) dari gangguan tak terencana (Unplanned) untuk menghitung Availability secara jujur.',
  visualGallery: [
    {
      key: 'downtime-timeline',
      label: 'Timeline Downtime',
      caption: 'Planned 450 mnt − Unplanned Downtime 65 mnt = Operating Time 385 mnt (Availability 85,6%).',
    },
  ],
  tldr: [
    'Planned Downtime (istirahat resmi, rapat shift terjadwal, PM terencana) dikeluarkan dari Planned Production Time.',
    'Unplanned Downtime (breakdown, tunggu material, gangguan sensor, changeover molor) langsung memotong Availability.',
    'Henti singkat di bawah 2 menit (minor stoppages) bila terjadi puluhan kali tetap menggerus output besar!',
  ],
  analogy: {
    title: 'Jam Kerja Karyawan vs Jam Istirahat',
    text: 'Dari total 8 jam di kantor (480 menit), 30 menit istirahat makan siang memang sudah direncanakan. Sisa 450 menit adalah waktu yang seharusnya produktif. Kalau 65 menitnya habis karena listrik mati atau printer macet, berarti Availability kerja efektif hanya 385 ÷ 450 = 85,6%.',
  },
  objectives: [
    'Membedakan Planned Downtime dan Unplanned Downtime secara objektif.',
    'Menghitung Operating Time dan Availability (%) dari data log shift.',
    'Mengenali bahaya minor stoppages dan kategori kode alasan "Lain-lain" dalam analisis downtime.',
  ],
  introduction: [
    'Setiap menit mesin berhenti saat seharusnya memproduksi barang adalah waktu yang hilang selamanya. Downtime Analysis mengubah kejadian berhenti yang tadinya terasa "biasa saja" menjadi angka Availability yang bisa ditindaklanjuti.',
  ],
  glossary: [
    {
      term: 'Planned Downtime',
      idMeaning: 'Waktu berhenti yang memang dijadwalkan secara resmi dan tidak dihitung sebagai kegagalan mesin.',
      example: 'Istirahat makan siang resmi 30 menit atau jadwal Preventive Maintenance terencana.',
    },
    {
      term: 'Unplanned Downtime',
      idMeaning: 'Waktu berhenti tak terencana selama jam produksi aktif yang memotong Operating Time.',
      example: 'Breakdown motor, sensor kotor, tunggu material, atau perbaikan darurat.',
    },
    {
      term: 'Minor Stoppages',
      idMeaning: 'Henti sangat singkat (biasanya < 2 menit) yang cepat direset operator namun sering terjadi berulang.',
      example: '30 kali berhenti 1 menit tetap membuang 30 menit penuh waktu produksi!',
    },
    {
      term: 'Availability',
      idMeaning: 'Persentase waktu mesin benar-benar berjalan dibanding waktu produksi yang direncanakan.',
      example: '(385 ÷ 450) × 100% = 85,6%.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Klasifikasi Jujur Planned vs Unplanned',
      paragraphs: [
        'Salah satu godaan laporan adalah memindahkan "tunggu material" atau "setup terlalu lama" ke Planned Downtime agar nilai Availability tampak tinggi. Praktik itu menyesatkan karena menyembunyikan kerugian waktu nyata di lantai pabrik.',
        'Sama berbahayanya adalah menuliskan alasan downtime sebagai "Lain-lain" dalam porsi besar — tanpa kode alasan spesifik (mekanis, elektrik, sensor, material), tim tidak tahu sistem mana yang harus diperbaiki.',
      ],
      comparisonTable: {
        headers: ['Kategori', 'Contoh Kejadian', 'Masuk Availability?'],
        rows: [
          ['Planned Downtime', 'Istirahat resmi, libur, PM terjadwal', 'Tidak (dikeluarkan dari Planned Time)'],
          ['Unplanned Downtime', 'Breakdown, macet, tunggu material, changeover molor', 'Ya (memotong Operating Time)'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Catat Jam Mulai, Selesai & Kode Alasan',
      input: 'Kejadian berhenti mesin',
      process: 'Catat durasi dan penyebab spesifik (bukan sekadar "Lain-lain").',
      output: 'Log downtime yang bisa dianalisis Pareto.',
    },
    {
      step: '2',
      title: 'Hitung Operating Time & Availability',
      input: 'Planned Production Time dan total Unplanned Downtime',
      process: 'Kurangkan downtime dari Planned Time lalu bagi kembali dengan Planned Time.',
      output: 'Skor Availability (%) dan daftar top loss.',
    },
  ],
  machines: [],
  formulas: [
    {
      name: 'Operating Time',
      expression: 'Planned Production Time − Unplanned Downtime',
      variables: ['Planned Production Time = total shift − planned downtime', 'Unplanned Downtime = total durasi henti tak terencana'],
      unitNote: 'Samakan satuan waktu (menit atau jam).',
    },
    {
      name: 'Availability (%)',
      expression: '(Operating Time ÷ Planned Production Time) × 100%',
      variables: ['Operating Time = waktu mesin benar-benar beroperasi', 'Planned Production Time = waktu produksi yang direncanakan'],
      unitNote: 'Komponen pertama dalam perhitungan OEE.',
    },
  ],
  workedExample: {
    title: 'Contoh Kasus Shift (Planned 450 mnt, Downtime 65 mnt)',
    given: [
      'Total durasi shift = 480 menit (istirahat resmi 30 menit)',
      'Planned Production Time = 480 − 30 = 450 menit',
      'Unplanned Downtime = 65 menit',
    ],
    steps: [
      'Operating Time = 450 − 65 = 385 menit.',
      'Availability = (385 ÷ 450) × 100% = 85,56% ≈ 85,6%.',
    ],
    result: 'Operating Time = 385 menit; Availability = 85,6%.',
  },
  industrialApplication: [
    'Menyederhanakan kode alasan henti di papan logsheet atau HMI agar operator mudah memilih kategori spesifik.',
    'Melacak apakah kerugian waktu berasal dari 1 breakdown panjang atau 20 kali minor stoppage berulang.',
    'Menyajikan Availability mingguan berdampingan dengan daftar 3 penyebab downtime teratas.',
  ],
  panasonicContext: {
    generalNote:
      'Pemisahan Planned vs Unplanned Downtime dan rumus Availability mengikuti kerangka TPM/OEE umum industri manufaktur.',
  },
  defects: [
    {
      name: 'Dominasi Kategori "Lain-lain" & Minor Stop Tak Tercatat',
      appearance: 'Availability di laporan tampak 97%, tetapi output shift tetap meleset jauh.',
      causes: 'Operator melewatkan henti < 2 menit dan memilih kategori umum saat terburu-buru.',
      impact: 'Tim kehilangan petunjuk akar masalah dan kerugian berpindah secara misterius ke penurunan Performance.',
      inspection: 'Bandingkan total durasi downtime tercatat dengan selisih output aktual.',
      prevention: 'Rampingkan daftar kode alasan yang jelas dan audit pencatatan bersama leader lini.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Data downtime yang jujur jauh lebih berharga daripada angka Availability yang dipoles agar tampak tinggi. Masalah hanya bisa diperbaiki jika terlihat jelas di angka.',
    coreQuestions: {
      howItWorks: 'Availability menghitung proporsi Planned Production Time yang benar-benar terpakai untuk operasi setelah dikurangi Unplanned Downtime.',
      potentialIssues: 'Salah klasifikasi planned vs unplanned, minor stop luput dicatat, atau kode "Lain-lain" terlalu dominan.',
      howPeEvaluates: 'Memisahkan kategori downtime, menghitung Availability, dan mengurutkan penyebab terbesar dengan Pareto.',
    },
    pillars: [
      { label: 'Honest Logging', insight: 'Catatan jujur mempercepat penemuan akar gangguan.' },
      { label: 'Specific Codes', insight: 'Hindari kode "Lain-lain" agar tindakan perbaikan tepat sasaran.' },
      { label: 'Count Minor Stops', insight: 'Henti singkat berulang tetap memakan puluhan menit per shift.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: 45% Downtime Tertulis "Lain-lain"',
      situation: 'Dalam laporan mingguan, dari 200 menit downtime ternyata 90 menit masuk kategori umum "Lain-lain".',
      steps: [
        'Jangan menghapus data tersebut atau menebak-nebak kategorinya.',
        'Telusuri catatan mentah dan konfirmasi kejadian sebenarnya bersama operator serta leader lini.',
        'Usulkan pembaruan daftar kode alasan yang lebih ringkas dan jelas kepada pembimbing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Analisis Downtime & Availability',
    instruction: 'Pahami klasifikasi waktu henti dan hitung nilai Availability dengan tepat.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-05-p1',
        prompt: 'Manakah kejadian berikut yang termasuk Unplanned Downtime dan wajib memotong Availability?',
        options: [
          {
            id: 'a',
            label: 'Istirahat makan siang resmi selama 30 menit',
            feedback: 'Kurang tepat. Istirahat resmi adalah Planned Downtime yang dikeluarkan dari Planned Production Time.',
          },
          {
            id: 'b',
            label: 'Mesin berhenti 25 menit menunggu suplai komponen yang terlambat',
            feedback: 'Benar! Menunggu material adalah gangguan tak terencana selama jam produksi aktif.',
          },
          {
            id: 'c',
            label: 'Jadwal PM tahunan saat pabrik memang libur produksi',
            feedback: 'Itu adalah Planned Downtime karena dilakukan di luar jam produksi terjadwal.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'numeric',
        id: 'l3-05-p2',
        prompt: 'Planned Production Time = 450 menit. Terjadi 50 menit breakdown sensor dan 40 menit tunggu material. Berapa Availability (%) lini tersebut?',
        answer: 80,
        tolerance: 0.5,
        unit: '%',
        hint: 'Jumlahkan Unplanned Downtime (50 + 40), kurangkan dari 450, lalu bagi 450 × 100%.',
        solution: [
          'Total Unplanned Downtime = 50 + 40 = 90 menit.',
          'Operating Time = 450 − 90 = 360 menit.',
          'Availability = (360 ÷ 450) × 100% = 80,0%.',
        ],
      },
      {
        kind: 'choice',
        id: 'l3-05-p3',
        prompt: 'Apa risiko jika operator tidak mencatat 20 kali henti singkat berdurasi 1,5 menit setiap shift?',
        options: [
          {
            id: 'a',
            label: 'Kerugian 30 menit tersembunyi dari laporan Availability dan membuat analisis sumber masalah kabur',
            feedback: 'Tepat! 20 × 1,5 = 30 menit waktu produksi hilang nyata meski tidak tampak di catatan downtime.',
          },
          {
            id: 'b',
            label: 'Tidak berpengaruh apa-apa karena henti di bawah 2 menit tidak mengurangi output',
            feedback: 'Salah. Waktu yang berhenti tetap mengurangi total unit yang bisa diproduksi.',
          },
          {
            id: 'c',
            label: 'Otomatis menaikkan skor Quality mesin',
            feedback: 'Tidak berhubungan langsung — bahkan sering kali henti-mulai berulang memicu tambahan cacat.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Operating Time = Planned Production Time − Unplanned Downtime.',
    'Availability (%) = (Operating Time ÷ Planned Production Time) × 100%.',
    'Catat alasan downtime secara spesifik dan jangan abaikan minor stoppages.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Shift berjalan 450 menit terencana dengan downtime 65 menit. Berapa Operating Time dan Availability-nya?',
      hint: 'Operating = 450 − 65 = 385 menit; Availability = (385 ÷ 450) × 100% = 85,6%.',
    },
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-04',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'capacity-utilization',
  diagramCaption:
    'Kapasitas aktual selalu berada di bawah kapasitas teoretis karena adanya downtime, changeover, perlambatan, dan jendela perawatan.',
  visualGallery: [
    {
      key: 'capacity-utilization',
      label: 'Kapasitas & Utilisasi',
      caption: 'Perbandingan output aktual (420 unit) terhadap batas kapasitas teoretis (540 unit) → 77,8%.',
    },
  ],
  tldr: [
    'Theoretical Capacity adalah batas maksimum di atas kertas jika mesin berjalan nonstop tanpa henti, tanpa lambat, dan tanpa cacat.',
    'Capacity Utilization (%) = (Actual Output ÷ Theoretical Capacity) × 100%.',
    'Memaksa utilisasi 100% terus-menerus berbahaya karena menghilangkan ruang untuk Preventive Maintenance (PM) dan pemulihan gangguan kecil.',
  ],
  analogy: {
    title: 'Kecepatan Maksimum Spidometer Mobil',
    text: 'Spidometer mobil mungkin tertulis 200 km/jam (Theoretical Capacity), tetapi dalam perjalanan nyata dengan lampu merah dan tikungan Anda rata-rata melaju 80–120 km/jam. Memaksa mesin gas penuh 100% terus-menerus justru membuatnya cepat panas dan rusak.',
  },
  objectives: [
    'Membedakan kapasitas teoretis dari kapasitas efektif atau aktual.',
    'Menghitung Capacity Utilization (%) dari data waktu tersedia dan Cycle Time ideal.',
    'Menjelaskan konsep kapasitas tersembunyi (hidden capacity) serta pentingnya ruang jadwal untuk PM.',
  ],
  introduction: [
    'Ketika pesanan naik, pertanyaan yang paling sering muncul adalah: "Apakah kita harus membeli mesin baru atau menambah jam lembur?" Capacity Utilization membantu Production Engineer menjawabnya secara objektif sebelum mengeluarkan biaya besar.',
  ],
  glossary: [
    {
      term: 'Theoretical Capacity',
      idMeaning: 'Output maksimum ideal bila mesin beroperasi penuh selama waktu tersedia pada Ideal Cycle Time tanpa gangguan.',
      example: '450 menit (27.000 dtk) ÷ 50 dtk/unit = 540 unit/shift.',
    },
    {
      term: 'Capacity Utilization',
      idMeaning: 'Persentase kapasitas teoretis yang benar-benar terpakai untuk menghasilkan output.',
      example: '(420 ÷ 540) × 100% = 77,8%.',
    },
    {
      term: 'Hidden Capacity',
      idMeaning: 'Tambahan kapasitas yang bisa dipulihkan dari memangkas downtime, setup/changeover lama, atau cacat tanpa membeli aset baru.',
      example: 'Mengurangi changeover 25 menit langsung menambah puluhan unit per shift.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Utilisasi Tidak Sehat di Angka 100%?',
      paragraphs: [
        'Kapasitas aktual selalu lebih kecil dari kapasitas teoretis karena adanya changeover antar model, istirahat terjadwal, perawatan preventif, serta variasi operasional kecil.',
        'Jika jadwal produksi disusun memakai asumsi 100% kapasitas teoretis (over-commitment), satu gangguan 15 menit saja langsung membuat jadwal seluruh shift runtuh dan memaksa lembur berulang.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Hitung Kapasitas Teoretis',
      input: 'Available Time & Ideal Cycle Time',
      process: 'Samakan satuan waktu lalu bagi Available Time dengan Ideal CT.',
      output: 'Batas atas kapasitas per shift.',
    },
    {
      step: '2',
      title: 'Evaluasi Utilisasi & Gap',
      input: 'Actual Output vs Theoretical Capacity',
      process: 'Hitung % utilisasi dan telusuri ke mana perginya sisa kapasitas yang belum terpakai.',
      output: 'Dasar keputusan lembur, perbaikan proses, atau investasi mesin.',
    },
  ],
  machines: [],
  formulas: [
    {
      name: 'Theoretical Capacity',
      expression: 'Available Time ÷ Ideal Cycle Time',
      variables: ['Available Time = waktu kerja terjadwal', 'Ideal Cycle Time = waktu siklus tercepat standar tanpa gangguan'],
      unitNote: 'Samakan satuan waktu (mis. detik ÷ detik/unit = unit).',
    },
    {
      name: 'Capacity Utilization (%)',
      expression: '(Actual Output ÷ Theoretical Capacity) × 100%',
      variables: ['Actual Output = unit yang dihasilkan aktual', 'Theoretical Capacity = output maksimum teoretis pada periode sama'],
      unitNote: 'Hasil dalam persen (%).',
    },
  ],
  workedExample: {
    title: 'Contoh Kasus Shift (420 dari 540 Unit)',
    given: [
      'Available Time = 450 menit (= 27.000 detik)',
      'Ideal Cycle Time = 50 detik/unit',
      'Actual Output = 420 unit',
    ],
    steps: [
      'Theoretical Capacity = 27.000 dtk ÷ 50 dtk/unit = 540 unit.',
      'Capacity Utilization = (420 ÷ 540) × 100% = 77,78% ≈ 77,8%.',
      'Sisa kapasitas belum terpakai (lost capacity) = 540 − 420 = 120 unit (22,2%) yang perlu ditelusuri sumbernya.',
    ],
    result: 'Capacity Utilization = 77,8%.',
  },
  industrialApplication: [
    'Menyaring usulan pembelian mesin baru dengan mencari kapasitas tersembunyi (lost capacity) terlebih dahulu.',
    'Menyisakan slot waktu realistis untuk Preventive Maintenance dan changeover dalam rencana mingguan.',
    'Menghindari over-commitment jadwal yang membuat lini lembur hampir setiap hari.',
  ],
  panasonicContext: {
    generalNote:
      'Angka kapasitas teoretis 540 unit dan aktual 420 unit merupakan simulasi edukatif teori umum, bukan kapasitas lini pabrik PMI.',
  },
  defects: [
    {
      name: 'Penjadwalan 100% Tanpa Ruang Napas (Overload)',
      appearance: 'Mesin dipaksa berjalan nonstop tanpa jendela PM sehingga breakdown mendadak meningkat.',
      causes: 'Menyusun target langsung dari kapasitas teoretis tanpa cadangan changeover dan perawatan.',
      impact: 'Kelelahan tim, penurunan kualitas, dan keterlambatan pengiriman berantai.',
      inspection: 'Bandingkan target jadwal terhadap rata-rata output efektif beberapa minggu terakhir.',
      prevention: 'Gunakan kapasitas efektif historis dan kunci jadwal PM dalam rencana produksi.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Sebelum meminta investasi mesin baru atau lembur mahal, Production Engineer selalu bertanya: "Ke mana perginya persentase kapasitas yang belum terpakai?"',
    coreQuestions: {
      howItWorks: 'Utilisasi membandingkan output aktual terhadap kapasitas teoretis maksimum dalam satu shift.',
      potentialIssues: 'Penjadwalan terlalu optimistis atau hilangnya kapasitas akibat downtime dan changeover panjang.',
      howPeEvaluates: 'Mengukur gap antara kapasitas teoretis dan aktual, lalu memetakan penyebabnya (lost capacity).',
    },
    pillars: [
      { label: 'Hidden Capacity', insight: 'Memulihkan downtime sering jauh lebih hemat daripada membeli mesin baru.' },
      { label: 'PM Window', insight: 'Sisakan ruang waktu terjadwal untuk perawatan mesin.' },
      { label: 'Realistic Plan', insight: 'Rencana kapasitas jujur mencegah lembur darurat.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Diminta Menambah Lembur Padahal Utilisasi 77,8%',
      situation: 'Target shift 500 unit meleset 80 unit (aktual 420) dengan kapasitas teoretis 540 unit.',
      steps: [
        'Hitung ulang utilisasi: 420 ÷ 540 = 77,8% — masih ada ruang 120 unit kapasitas teoretis.',
        'Periksa rincian hilangnya 120 unit: berapa karena downtime, berapa karena kecepatan lambat?',
        'Sajikan perbandingan biaya memulihkan kehilangan tersebut vs biaya menambah jam lembur.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Kapasitas & Utilisasi',
    instruction: 'Uji pemahamanmu mengenai perhitungan kapasitas teoretis dan risiko overload.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-04-p1',
        prompt: 'Mengapa menargetkan utilisasi mesin 100% terus-menerus tanpa jeda menjadi risiko besar di pabrik?',
        options: [
          {
            id: 'a',
            label: 'Karena tidak ada ruang pemulihan gangguan kecil maupun jadwal Preventive Maintenance',
            feedback: 'Tepat! Satu gangguan kecil langsung meruntuhkan jadwal, dan PM yang terlewat memicu breakdown lebih parah.',
          },
          {
            id: 'b',
            label: 'Karena motor listrik akan otomatis berputar terbalik di atas 95%',
            feedback: 'Tidak benar secara teknis. Masalahnya ada pada keandalan jadwal dan keausan mesin tanpa perawatan.',
          },
          {
            id: 'c',
            label: 'Karena kapasitas teoretis selalu lebih kecil daripada output aktual',
            feedback: 'Terbalik. Kapasitas teoretis adalah batas atas ideal yang lebih besar atau sama dengan output aktual.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'numeric',
        id: 'l3-04-p2',
        prompt: 'Sebuah mesin berkapasitas teoretis 480 unit/shift menghasilkan 396 unit aktual. Berapa Capacity Utilization (%) mesin tersebut?',
        answer: 82.5,
        tolerance: 0.5,
        unit: '%',
        hint: 'Gunakan rumus: (Actual Output ÷ Theoretical Capacity) × 100%.',
        solution: [
          'Utilization = (396 ÷ 480) × 100%',
          '396 ÷ 480 = 0,825',
          '0,825 × 100% = 82,5%',
        ],
      },
      {
        kind: 'choice',
        id: 'l3-04-p3',
        prompt: 'Output lini selalu kurang 50 unit/hari sementara utilisasinya baru 70%. Apa pertanyaan pertama PE sebelum menyetujui pembelian mesin baru?',
        options: [
          {
            id: 'a',
            label: 'Mencari tahu ke mana perginya 30% kapasitas yang hilang (downtime, changeover, material)',
            feedback: 'Benar! Memulihkan kapasitas tersembunyi sering jauh lebih murah dan cepat dibanding investasi mesin baru.',
          },
          {
            id: 'b',
            label: 'Langsung memesan dua mesin tambahan supaya aman',
            feedback: 'Terlalu terburu-buru dan berisiko memboroskan modal perusahaan.',
          },
          {
            id: 'c',
            label: 'Menghapus catatan kapasitas teoretis dari laporan mingguan',
            feedback: 'Menghilangkan data tidak menyelesaikan masalah kekurangan output.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Theoretical Capacity = Available Time ÷ Ideal Cycle Time.',
    'Capacity Utilization = (Actual Output ÷ Theoretical Capacity) × 100%.',
    'Selalu cari hidden capacity (lost capacity) dan sisakan jendela PM sebelum mengusulkan mesin baru.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Jika waktu tersedia 450 menit dan Ideal CT 50 detik/unit, berapa kapasitas teoretisnya dalam 1 shift?',
      hint: '(450 × 60 dtk) ÷ 50 dtk/unit = 27.000 ÷ 50 = 540 unit.',
    },
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-07',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'line-balancing-visual',
  diagramCaption:
    'Line Balancing memindahkan elemen kerja dari stasiun bottleneck ke stasiun longgar agar Idle Time turun dan Line Efficiency naik.',
  visualGallery: [
    {
      key: 'line-balancing-visual',
      label: 'Before vs After Balancing',
      caption: 'Meratakan beban [40, 55, 38, 42, 45] → [44, 46, 44, 43, 43] dtk menaikkan Line Efficiency dari 80,0% ke 95,7%.',
    },
  ],
  tldr: [
    'Line Balancing meratakan pembagian elemen kerja antar stasiun terhadap Takt Time tanpa menambah orang.',
    'Line Efficiency (%) = Total Work Content ÷ (Jumlah Stasiun × CT Bottleneck) × 100%; Balance Delay = 100% − Line Efficiency.',
    'Selalu patuhi urutan teknis (precedence) dan faktor ergonomi sebelum memindahkan tugas antar stasiun.',
  ],
  analogy: {
    title: 'Membagi Tugas Memasak di Dapur Bersama',
    text: 'Kalau 1 orang harus memotong sayur, menumis, dan menghias piring (55 detik) sementara temannya hanya mengelap meja (38 detik), pelanggan menunggu lama. Menggeser tugas menghias piring ke teman yang longgar membuat seluruh pesanan keluar jauh lebih cepat dengan jumlah orang yang sama.',
  },
  relatedLab: {
    label: 'LAB-03 Simulator Line Balancing',
    to: '/interactive-lab/line-balancing',
    description: 'Praktik langsung meratakan waktu stasiun terhadap garis Takt Time dan lihat perubahan Line Efficiency.',
  },
  objectives: [
    'Menghitung Total Work Content, Idle Time, Line Efficiency (%), dan Balance Delay (%).',
    'Membandingkan performa lini sebelum dan sesudah redistribusi elemen kerja.',
    'Menjelaskan batasan urutan teknis (precedence) dan ergonomi saat menyeimbangkan lini.',
  ],
  introduction: [
    'Setelah bottleneck ditemukan, pertanyaan berikutnya adalah bagaimana menghilangkan waktu menganggur yang tersembunyi di stasiun lain. Line Balancing menaikkan kapasitas dan keadilan beban kerja secara bersamaan.',
  ],
  glossary: [
    {
      term: 'Total Work Content',
      idMeaning: 'Jumlah total waktu kerja di seluruh stasiun untuk menyelesaikan 1 unit produk.',
      example: '40 + 55 + 38 + 42 + 45 = 220 detik.',
    },
    {
      term: 'Idle Time',
      idMeaning: 'Total waktu menganggur per siklus di seluruh lini karena ketidakseimbangan beban.',
      example: '(5 × 55) − 220 = 55 detik/unit.',
    },
    {
      term: 'Line Efficiency',
      idMeaning: 'Persentase waktu siklus gabungan yang benar-benar produktif.',
      example: '220 ÷ (5 × 55) × 100% = 80,0%.',
    },
    {
      term: 'Balance Delay',
      idMeaning: 'Persentase kehilangan waktu akibat ketidakseimbangan lini (100% − Line Efficiency).',
      example: '100% − 80,0% = 20,0%.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Efek Nyata Meratakan Beban (Before vs After)',
      paragraphs: [
        'Tanpa menambah operator dan tanpa mengurangi Total Work Content (tetap 220 detik), perataan beban memangkas CT bottleneck dari 55 detik menjadi 46 detik dan memangkas Idle Time dari 55 detik menjadi hanya 10 detik per unit.',
      ],
      comparisonTable: {
        headers: ['Metrik', 'Sebelum [40, 55, 38, 42, 45]', 'Sesudah [44, 46, 44, 43, 43]'],
        rows: [
          ['Total Work Content', '220 dtk', '220 dtk'],
          ['CT Bottleneck', '55 dtk', '46 dtk'],
          ['Idle Time / unit', '55 dtk', '10 dtk'],
          ['Line Efficiency', '80,0%', '95,7%'],
          ['Balance Delay', '20,0%', '4,3%'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pecah Elemen Kerja',
      input: 'Observasi tiap stasiun',
      process: 'Catat durasi tiap tugas kecil beserta urutan ketergantungannya (precedence).',
      output: 'Peta elemen kerja & diagram batang (Yamazumi).',
    },
    {
      step: '2',
      title: 'Pindahkan Tugas & Simulasikan',
      input: 'Takt Time & CT bottleneck',
      process: 'Uji pemindahan tugas dari stasiun terlama ke stasiun longgar di LAB-03.',
      output: 'Line Efficiency naik dengan beban kerja adil.',
    },
  ],
  machines: [],
  formulas: [
    {
      name: 'Idle Time (per siklus)',
      expression: '(N × CT Bottleneck) − Total Work Content',
      variables: ['N = jumlah stasiun kerja', 'CT Bottleneck = waktu siklus stasiun paling lama', 'Total Work Content = jumlah waktu seluruh stasiun'],
      unitNote: 'Satuan waktu sama (detik atau menit).',
    },
    {
      name: 'Line Efficiency (%)',
      expression: 'Total Work Content ÷ (N × CT Bottleneck) × 100%',
      variables: ['Total Work Content = jumlah durasi seluruh stasiun', 'N × CT Bottleneck = total waktu yang dialokasikan per siklus'],
      unitNote: 'Makin dekat 100%, makin merata beban lini.',
    },
    {
      name: 'Balance Delay (%)',
      expression: '100% − Line Efficiency',
      variables: ['Line Efficiency = efisiensi keseimbangan lini (%)'],
      unitNote: 'Mengukur porsi waktu menganggur akibat ketidakseimbangan.',
    },
  ],
  workedExample: {
    title: 'Contoh Kasus 5 Stasiun: Before vs After Balancing',
    given: [
      'Kondisi awal: S1=40, S2=55, S3=38, S4=42, S5=45 detik (N = 5)',
      'Kondisi sesudah balancing: S1=44, S2=46, S3=44, S4=43, S5=43 detik (N = 5)',
    ],
    steps: [
      'Total Work Content = 40 + 55 + 38 + 42 + 45 = 220 detik.',
      'Awal: Kapasitas siklus = 5 × 55 = 275 dtk → Idle Time = 275 − 220 = 55 dtk → Line Efficiency = (220 ÷ 275) × 100% = 80,0% → Balance Delay = 20,0%.',
      'Sesudah: Kapasitas siklus = 5 × 46 = 230 dtk → Idle Time = 230 − 220 = 10 dtk → Line Efficiency = (220 ÷ 230) × 100% = 95,65% ≈ 95,7% → Balance Delay = 4,3%.',
    ],
    result: 'Line Efficiency naik dari 80,0% ke 95,7%; Idle Time turun dari 55 dtk menjadi 10 dtk.',
    calculatorLink: {
      label: 'Uji di LAB-03 Line Balancing',
      to: '/interactive-lab/line-balancing',
    },
  },
  industrialApplication: [
    'Menyeimbangkan ulang beban kerja operator saat volume permintaan atau jumlah tenaga kerja shift berubah.',
    'Menghindari kelelahan berlebih pada satu operator sementara rekan di sebelahnya sering menunggu.',
    'Selalu memvalidasi perpindahan elemen kerja bersama leader lini demi kelayakan urutan pemasangan dan keselamatan.',
  ],
  panasonicContext: {
    generalNote:
      'Metode Line Balancing dan angka contoh [40, 55, 38, 42, 45] detik adalah simulasi edukatif teori industri umum, bukan data lini aktual PMI.',
  },
  defects: [
    {
      name: 'Memindahkan Tugas Melanggar Urutan Teknis (Precedence)',
      appearance: 'Efisiensi di spreadsheet tinggi, tetapi rancangan gagal dijalankan di lantai produksi.',
      causes: 'Hanya memindah angka detik tanpa memeriksa ketergantungan perakitan fisik atau lokasi alat.',
      impact: 'Operator kesulitan bekerja dan uji coba dihentikan.',
      inspection: 'Periksa urutan pemasangan fisik dan ergonomi jangkauan bersama leader lini.',
      prevention: 'Sertakan validasi precedence dan uji coba kecil sebelum membakukan perubahan.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Line Balancing membuktikan bahwa output lini bisa naik signifikan bukan dengan memaksa orang bekerja lebih tergesa-gesa, melainkan dengan merapikan pembagian tugas dan memangkas waktu tunggu.',
    coreQuestions: {
      howItWorks: 'Membagi Total Work Content seimbang ke N stasiun agar CT terlama ≤ Takt Time dan Idle Time minimal.',
      potentialIssues: 'Beban kerja timpang, melanggar precedence fisik, atau munculnya shifting bottleneck.',
      howPeEvaluates: 'Menghitung Line Efficiency, Balance Delay, serta menguji redistribusi di LAB-03.',
    },
    pillars: [
      { label: 'Fair Workload', insight: 'Beban kerja merata menjaga ritme dan kenyamanan operator.' },
      { label: 'Precedence First', insight: 'Urutan teknis fisik selalu mengalahkan angka cantik di kertas.' },
      { label: 'Zero Extra Headcount', insight: 'Optimalkan waktu tunggu sebelum meminta tambahan operator.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: 4 Stasiun dengan Beban [40, 50, 60, 50] Detik',
      situation: 'Stasiun ke-3 selalu kewalahan (60 dtk) sementara stasiun ke-1 hanya 40 dtk.',
      steps: [
        'Hitung kondisi awal: Total 200 dtk, kapasitas 4 × 60 = 240 dtk, Line Efficiency = 83,3%, Balance Delay = 16,7%.',
        'Uji pemindahan 10 detik elemen kerja yang layak dari Stasiun 3 ke Stasiun 1 di LAB-03.',
        'Jika berhasil menjadi [50, 50, 50, 50] dtk, CT bottleneck turun 10 dtk dan output lini naik signifikan.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Line Balancing & Balance Delay',
    instruction: 'Hitung efisiensi lini dan uji pemahaman aturan pemindahan elemen kerja.',
    steps: [
      {
        kind: 'numeric',
        id: 'l3-07-p1',
        prompt: 'Sebuah lini memiliki 4 stasiun dengan CT: 40, 50, 60, dan 50 detik (Total = 200 dtk). Berapa Line Efficiency (%) lini tersebut?',
        answer: 83.3,
        tolerance: 0.5,
        unit: '%',
        hint: 'Total Work Content ÷ (Jumlah Stasiun × CT Bottleneck) × 100%.',
        solution: [
          'Jumlah Stasiun (N) = 4; CT Bottleneck = 60 dtk.',
          'Total waktu dialokasikan = 4 × 60 = 240 dtk.',
          'Line Efficiency = (200 ÷ 240) × 100% = 83,33% ≈ 83,3%.',
        ],
      },
      {
        kind: 'numeric',
        id: 'l3-07-p2',
        prompt: 'Dari lini yang sama [40, 50, 60, 50] detik, berapa total Idle Time per siklus dalam satuan DETIK?',
        answer: 40,
        tolerance: 0.5,
        unit: 'dtk',
        hint: 'Idle Time = (N × CT Bottleneck) − Total Work Content.',
        solution: [
          'N × CT Bottleneck = 4 × 60 = 240 dtk.',
          'Idle Time = 240 − 200 = 40 detik/siklus.',
        ],
      },
      {
        kind: 'choice',
        id: 'l3-07-p3',
        prompt: 'Mengapa PE tidak boleh asal memindahkan elemen kerja antar stasiun hanya demi mendapatkan Line Efficiency 95% di spreadsheet?',
        options: [
          {
            id: 'a',
            label: 'Karena urutan fisik perakitan (precedence), posisi alat, dan ergonomi wajib dipatuhi',
            feedback: 'Benar! Memasang komponen sebelum dudukannya terpasang tentu mustahil di lantai pabrik.',
          },
          {
            id: 'b',
            label: 'Karena Line Efficiency di atas 90% dilarang dalam teori manufaktur',
            feedback: 'Tidak benar. Semakin dekat 100% semakin baik, asalkan tetap aman dan layak secara teknis.',
          },
          {
            id: 'c',
            label: 'Karena operator tidak perlu mengetahui perubahan urutan kerja',
            feedback: 'Keliru. Validasi dan komunikasi bersama operator/leader adalah kunci keberhasilan balancing.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Line Efficiency = Total Work Content ÷ (N × CT Bottleneck) × 100%.',
    'Balance Delay = 100% − Line Efficiency menunjukkan porsi waktu menganggur.',
    'Selalu validasi urutan teknis (precedence) dan ergonomi sebelum menerapkan hasil balancing.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Jika 4 stasiun masing-masing berwaktu [30, 30, 30, 30] detik, berapa Idle Time dan Line Efficiency-nya?',
      hint: 'Idle Time = (4 × 30) − 120 = 0 dtk; Line Efficiency = 120 ÷ 120 = 100%.',
    },
  ],
};

export default content;

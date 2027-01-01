import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-02',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'productivity-efficiency',
  diagramCaption:
    'Bandingkan rasio Output per Input (Productivity) terhadap persentase pencapaian standar/target (Efficiency).',
  visualGallery: [
    {
      key: 'productivity-efficiency',
      label: 'Productivity vs Efficiency',
      caption: 'Productivity memiliki satuan (mis. unit/operator), sedangkan Efficiency dinyatakan dalam persen terhadap standar.',
    },
  ],
  tldr: [
    'Productivity = Output ÷ Input — mengukur berapa banyak hasil per satu satuan sumber daya (operator, jam, atau kWh).',
    'Efficiency (%) = (Actual Output ÷ Standard Target) × 100% — mengukur seberapa dekat realisasi dengan target standar.',
    'Output yang naik belum tentu lebih produktif bila penambahan input (operator/jam lembur) jauh lebih besar.',
  ],
  analogy: {
    title: 'Irit Bensin vs Target Jarak Perjalanan',
    text: 'Productivity itu seperti keiritan bensin mobil (15 km per liter). Efficiency itu apakah Anda mencapai target jarak perjalanan hari ini (420 km dari rencana 500 km = 84%). Keduanya penting, tetapi menjawab pertanyaan yang berbeda.',
  },
  objectives: [
    'Menghitung Productivity (Output/Input) lengkap dengan satuan yang tepat.',
    'Menghitung Efficiency (%) terhadap target atau output standar.',
    'Membedakan kasus kenaikan output yang justru menurunkan produktivitas tenaga kerja.',
  ],
  introduction: [
    'Dua istilah ini—produktivitas dan efisiensi—sering dipakai bergantian dalam percakapan harian. Namun di laporan Production Engineering, keduanya memakai rumus dan satuan yang berbeda sehingga tidak boleh tertukar.',
  ],
  glossary: [
    {
      term: 'Productivity',
      idMeaning: 'Rasio keluaran terhadap masukan sumber daya tertentu (selalu bersatuan).',
      example: '420 unit ÷ 14 operator = 30 unit/operator.',
    },
    {
      term: 'Efficiency',
      idMeaning: 'Persentase perbandingan output aktual terhadap output standar atau target rencana.',
      example: '(420 ÷ 500) × 100% = 84,0%.',
    },
    {
      term: 'Good Output',
      idMeaning: 'Hanya unit yang lolos pemeriksaan kualitas (tanpa cacat/reject).',
      example: 'Unit cacat tidak boleh diklaim sebagai peningkatan produktivitas.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Perbedaan Rumus & Makna Praktis',
      paragraphs: [
        'Gunakan kedua metrik secara berpasangan: produktivitas memberi tahu efisiensi penggunaan sumber daya, sementara efisiensi memberi tahu kedisiplinan mencapai standar target.',
      ],
      comparisonTable: {
        headers: ['Metrik', 'Rumus', 'Satuan', 'Pertanyaan yang Dijawab'],
        rows: [
          ['Productivity', 'Output ÷ Input', 'unit/operator, unit/jam', 'Seberapa banyak hasil per 1 sumber daya?'],
          ['Efficiency', '(Actual ÷ Target) × 100%', '%', 'Seberapa dekat hasil aktual dengan standar?'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pastikan Output Bersih',
      input: 'Catatan produksi shift & hasil QC',
      process: 'Gunakan definisi yang konsisten dan pisahkan unit cacat.',
      output: 'Data Good Output dan Input yang valid.',
    },
    {
      step: '2',
      title: 'Hitung Kedua Metrik',
      input: 'Output, Input, dan Standard Target',
      process: 'Hitung rasio Output/Input serta persentase terhadap target.',
      output: 'Angka Productivity dan Efficiency siap evaluasi.',
    },
  ],
  machines: [],
  formulas: [
    {
      name: 'Productivity',
      expression: 'Output ÷ Input',
      variables: ['Output = jumlah unit yang dihasilkan', 'Input = jumlah operator, jam kerja, atau mesin'],
      unitNote: 'Selalu tulis satuan, misalnya unit/operator atau unit/jam-orang.',
    },
    {
      name: 'Efficiency (%)',
      expression: '(Actual Output ÷ Standard Target) × 100%',
      variables: ['Actual Output = hasil produksi aktual', 'Standard Target = target standar periode yang sama'],
      unitNote: 'Hasil berupa persentase (%).',
    },
  ],
  workedExample: {
    title: 'Contoh Kasus Shift Standar (420 Unit)',
    given: [
      'Actual Output = 420 unit',
      'Jumlah Input = 14 operator',
      'Standard Target = 500 unit',
    ],
    steps: [
      'Productivity = 420 unit ÷ 14 operator = 30 unit/operator.',
      'Efficiency = (420 ÷ 500) × 100% = 0,84 × 100% = 84,0%.',
    ],
    result: 'Productivity = 30 unit/operator; Efficiency = 84,0%.',
  },
  inlineCalculator: 'productivity',
  industrialApplication: [
    'Mengevaluasi apakah penambahan operator sementara benar-benar sebanding dengan tambahan output yang didapat.',
    'Membandingkan performa antar shift dengan syarat definisi standar target dan jenis model yang sama.',
    'Menjaga fokus pada Good Output agar angka produktivitas tidak terdistorsi oleh unit rework atau scrap.',
  ],
  panasonicContext: {
    generalNote:
      'Seluruh angka contoh (420 unit, 14 operator, target 500) adalah data simulasi edukatif lintas industri, bukan data aktual PMI.',
  },
  defects: [
    {
      name: 'Mencampur Unit Cacat ke Dalam Output Produktivitas',
      appearance: 'Laporan produktivitas tampak tinggi, namun pengiriman barang jadi tetap kurang.',
      causes: 'Menghitung total unit keluar tanpa memisahkan reject atau unit yang harus dikerjakan ulang.',
      impact: 'Menyembunyikan biaya material terbuang dan jam kerja rework.',
      inspection: 'Pastikan apakah data yang dipakai adalah Good Output atau Total Output.',
      prevention: 'Cantumkan label definisi dan satuan secara eksplisit di setiap laporan shift.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Jangan hanya bertanya "berapa banyak unit yang jadi?", tetapi juga "berapa sumber daya yang dipakai untuk membuatnya?" dan "seberapa dekat hasilnya dengan target standar?".',
    coreQuestions: {
      howItWorks: 'Productivity membandingkan Output dengan Input; Efficiency membandingkan hasil aktual dengan target standar.',
      potentialIssues: 'Input tersembunyi (lembur/bantuan tambahan) tidak tercatat atau standar antar model tidak setara.',
      howPeEvaluates: 'Membaca tren unit/operator dan % pencapaian target per model, lalu menyelidiki lonjakan input atau selisih target.',
    },
    pillars: [
      { label: 'Clear Units', insight: 'Tuliskan satuan jelas agar rasio dan persen tidak tertukar.' },
      { label: 'Good Output Only', insight: 'Hanya unit lolos mutu yang dihitung sebagai hasil nyata.' },
      { label: 'Fair Baseline', insight: 'Bandingkan shift/model yang memiliki standar setara.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Output Naik, tetapi Produktivitas Turun',
      situation: 'Output shift naik dari 420 ke 448 unit, namun operator bertambah dari 14 menjadi 16 orang.',
      steps: [
        'Hitung Productivity lama: 420 ÷ 14 = 30,0 unit/operator.',
        'Hitung Productivity baru: 448 ÷ 16 = 28,0 unit/operator (turun 6,7%!).',
        'Sampaikan fakta tersebut kepada pembimbing sebelum menetapkan tambahan 2 operator sebagai solusi permanen.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Menghitung Productivity & Efficiency',
    instruction: 'Coba kalkulasi cepat di bawah ini lalu uji di kalkulator interaktif.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-02-p1',
        prompt: 'Manakah pernyataan yang paling tepat membedakan Productivity dan Efficiency?',
        options: [
          {
            id: 'a',
            label: 'Productivity = Output ÷ Input (bersatuan); Efficiency = (Aktual ÷ Target) × 100%',
            feedback: 'Benar! Productivity mengukur hasil per satuan sumber daya, sedangkan Efficiency mengukur pencapaian terhadap standar.',
          },
          {
            id: 'b',
            label: 'Productivity selalu dalam persen, sedangkan Efficiency selalu dalam unit/jam',
            feedback: 'Terbalik. Efficiency biasanya berupa %, sedangkan Productivity memiliki satuan Output/Input.',
          },
          {
            id: 'c',
            label: 'Keduanya memakai rumus identik, hanya berbeda nama di tiap departemen',
            feedback: 'Kurang tepat. Rumus dan maknanya berbeda sehingga tidak boleh saling menggantikan.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'numeric',
        id: 'l3-02-p2',
        prompt: 'Sebuah lini menghasilkan 390 unit aktual dari target standar 500 unit. Berapa Efficiency (%) lini tersebut?',
        answer: 78,
        tolerance: 0.5,
        unit: '%',
        hint: 'Gunakan rumus: (Actual Output ÷ Standard Target) × 100%.',
        solution: [
          'Efficiency = (390 ÷ 500) × 100%',
          '390 ÷ 500 = 0,78',
          '0,78 × 100% = 78%',
        ],
      },
      {
        kind: 'choice',
        id: 'l3-02-p3',
        prompt: 'Shift menghasilkan 480 unit, tetapi 30 unit gagal uji QC (reject). Angka output mana yang paling jujur dipakai menilai produktivitas nyata?',
        options: [
          {
            id: 'a',
            label: '480 unit supaya angka terlihat tinggi',
            feedback: 'Tidak disarankan. Unit reject justru memboroskan material dan tenaga kerja.',
          },
          {
            id: 'b',
            label: '450 unit (Good Output)',
            feedback: 'Tepat! Hanya 480 − 30 = 450 unit lolos kualitas yang menghasilkan nilai bagi pelanggan.',
          },
          {
            id: 'c',
            label: '510 unit (menambahkan reject sebagai ekstra)',
            feedback: 'Keliru. Reject tidak boleh ditambahkan ke output produksi.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Productivity = Output ÷ Input dan wajib mencantumkan satuan (mis. unit/operator).',
    'Efficiency = (Actual Output ÷ Standard Target) × 100% untuk menilai pencapaian terhadap standar.',
    'Selalu awasi Good Output dan catat setiap tambahan input agar evaluasi tetap adil.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Lini menghasilkan 420 unit dengan 14 operator dari target 500 unit. Berapa Productivity dan Efficiency-nya?',
      hint: 'Productivity = 420 ÷ 14 = 30 unit/operator; Efficiency = (420 ÷ 500) × 100% = 84%.',
    },
  ],
};

export default content;

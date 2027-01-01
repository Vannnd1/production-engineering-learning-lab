import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-01',
  lessonType: 'technical',
  sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  sourceIds: [
    'ref-pmi-gunadarma',
    'ref-panasonic-global-fridge',
    'ref-panasonic-kusatsu',
    'ref-general-theory',
  ],
  diagramKey: 'fridge-components',
  diagramCaption:
    'Klik hotspot pada anatomi kulkas untuk mengenali lokasi dan peran setiap komponen utama.',
  secondaryDiagramKey: 'refrigeration-cycle',
  secondaryDiagramCaption:
    'Siklus refrigerasi kompresi uap (Teori Manufaktur Umum): panas diserap dari dalam kabinet lalu dilepas ke udara luar.',
  visualGallery: [
    {
      key: 'fridge-components',
      label: 'Anatomi Kulkas',
      caption: 'Lokasi komponen utama dari bodi luar, ruang dalam, pintu, hingga mesin pendingin.',
    },
    {
      key: 'refrigeration-cycle',
      label: 'Siklus Refrigerasi',
      caption: 'Empat tahap tertutup: kompresor → kondensor → pipa kapiler/ekspansi → evaporator.',
    },
  ],
  tldr: [
    'Kulkas tidak "menciptakan dingin" — ia memindahkan panas dari dalam ruang penyimpanan lalu membuangnya ke luar.',
    'Satu unit kulkas terdiri dari empat kelompok besar: outer cabinet, inner liner, insulasi & pintu, serta cooling system.',
    'Empat komponen siklus pendingin bekerja berurutan dalam sirkuit tertutup: kompresor, kondensor, ekspansi/kapiler, dan evaporator.',
  ],
  analogy: {
    title: 'Spons Basah yang Dipindahkan ke Luar',
    text: 'Refrigeran bekerja seperti spons yang menyerap panas dari makanan di dalam kulkas (evaporator), diperas supaya panasnya keluar ke udara dapur (kondensor), lalu kembali lagi untuk menyerap panas berikutnya.',
  },
  relatedLab: {
    label: 'Simulasi Proses Kulkas',
    to: '/interactive-lab/refrigerator-process',
    description: 'Telusuri bagaimana seluruh komponen kulkas ini dirakit tahap demi tahap di pabrik.',
  },
  objectives: [
    'Menjelaskan prinsip dasar siklus refrigerasi kompresi uap dalam memindahkan panas.',
    'Mengenali fungsi compressor, condenser, capillary/expansion, dan evaporator.',
    'Membedakan empat kelompok utama struktur kulkas: outer cabinet, inner liner, insulasi/pintu, dan cooling system.',
  ],
  introduction: [
    'Sebelum membahas proses pabrik satu per satu, Anda perlu paham dulu apa sebenarnya isi kulkas dan bagaimana cara kerjanya. Tanpa memahami fungsi komponen, sulit menilai mengapa cacat kecil di satu stasiun bisa menjadi masalah besar bagi pelanggan.',
    'Gunakan tab visual di atas untuk membedah anatomi kulkas sekaligus alur siklus refrigerasinya.',
  ],
  glossary: [
    {
      term: 'Compressor (Kompresor)',
      idMeaning: 'Pompa utama yang menekan uap refrigeran sehingga tekanan dan suhunya naik agar panas mudah dibuang.',
      example: 'Terletak di ruang mesin belakang bawah dengan dudukan karet peredam getaran.',
    },
    {
      term: 'Condenser (Kondensor)',
      idMeaning: 'Jaringan pipa pelepas panas yang mengubah uap refrigeran panas menjadi cairan.',
      example: 'Melepas panas yang diserap dari dalam kabinet ke udara luar di sekitar kulkas.',
    },
    {
      term: 'Evaporator',
      idMeaning: 'Kumparan pipa di ruang dingin tempat refrigeran menguap sambil menyerap panas makanan.',
      example: 'Udara di sekitar evaporator menjadi dingin lalu diedarkan ke ruang freezer dan chiller.',
    },
    {
      term: 'Capillary Tube (Pipa Kapiler)',
      idMeaning: 'Pipa sempit penurun tekanan refrigeran cair sebelum masuk ke evaporator.',
      example: 'Penurunan tekanan membuat refrigeran mudah menguap pada suhu rendah.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Empat Kelompok Struktur Utama Kulkas',
      paragraphs: [
        'Agar manufaktur lebih terarah, komponen kulkas dibagi menjadi empat kelompok fungsi utama:',
      ],
      comparisonTable: {
        headers: ['Kelompok', 'Komponen Utama', 'Fungsi Pokok'],
        rows: [
          ['Outer Cabinet', 'Panel samping, atas, belakang, dan bawah', 'Rangka pelindung luar dan penopang kekuatan struktur'],
          ['Inner Liner', 'Rongga dalam ruang dingin & freezer', 'Wadah higienis dudukan rak yang mudah dibersihkan'],
          ['Insulasi & Pintu', 'Busa PU, panel pintu, door gasket', 'Menghambat masuknya panas dan menjaga pintu kedap udara'],
          ['Cooling System', 'Compressor, condenser, capillary, evaporator', 'Memindahkan panas keluar lewat sirkulasi refrigeran'],
        ],
      },
    },
    {
      heading: 'Siklus Refrigerasi Kompresi Uap',
      paragraphs: [
        'Siklus dimulai saat compressor memompa dan menaikkan tekanan uap refrigeran. Uap bertekanan tinggi mengalir ke condenser untuk melepas panas ke udara luar dan berubah menjadi cairan. Selanjutnya, tekanan cairan diturunkan di pipa kapiler (expansion) sehingga saat memasuki evaporator, refrigeran menguap sambil menyerap panas dari dalam kulkas.',
        'Agar siklus ini hemat energi, panas luar tidak boleh mudah masuk kembali. Itu sebabnya kulkas mengandalkan dinding berinsulasi dan gasket pintu yang rapat — bukan hanya kompresor yang kuat.',
      ],
    },
  ],
  workflow: [],
  machines: [],
  industrialApplication: [
    'Pemetaan fungsi komponen membantu Production Engineer memprioritaskan cacat: kebocoran pipa pendingin jauh lebih kritis daripada goresan kosmetik di sisi belakang.',
    'Dalam dokumentasi historis PMI, keempat kelompok produk ini menjadi dasar pembagian lini paralel (jalur plastik, logam, pintu, dan perakitan akhir).',
    'Kualitas pendinginan di lapangan tidak hanya ditentukan oleh kompresor, tetapi juga oleh mutu insulasi kabinet dan kerapatan gasket pintu.',
  ],
  panasonicContext: {
    pmiNote:
      'Struktur kelompok komponen selaras dengan pembagian lima tahap produksi historis PMI (Hedi Nata, 2018/2019), bukan panduan SOP aktif saat ini.',
    globalNote:
      'Panasonic Global menekankan keandalan komponen inti seperti ketahanan pipa tembaga, kestabilan distribusi suhu, dan suara operasi rendah.',
    generalNote:
      'Penjelasan siklus refrigerasi kompresi uap dan fungsi tiap bagian bersumber dari teori termodinamika dan manufaktur umum.',
  },
  defects: [
    {
      name: 'Kebocoran atau Kerusakan Pipa Refrigeran',
      appearance: 'Kulkas tetap menyala tetapi ruang dalam tidak dingin optimal atau muncul jejak minyak di sambungan pipa.',
      causes: 'Tekukan pipa terlalu tajam saat handling, getaran berlebih, atau sambungan kurang sempurna.',
      impact: 'Sistem pendingin gagal bekerja sehingga unit harus masuk perbaikan besar atau ditolak.',
      inspection: 'Pemeriksaan visual jalur pipa, uji kebocoran gas, dan pemantauan penurunan suhu.',
      prevention: 'Gunakan pelindung selama pemindahan komponen dan patuhi standar radius tekukan.',
      sourceLabel: 'Panasonic Global',
    },
  ],
  productionEngineering: {
    summary:
      'Production Engineer memandang kulkas sebagai sistem yang saling terhubung: kegagalan di satu komponen langsung memengaruhi kinerja termal dan kepuasan pelanggan.',
    pillars: [
      { label: 'Prioritas Risiko', insight: 'Dahulukan investigasi cacat fungsi inti (pendinginan & keselamatan listrik) dibanding cacat kosmetik minor.' },
      { label: 'Keterkaitan Sub-Sistem', insight: 'Insulasi buruk dan gasket bocor sama-sama memaksa kompresor bekerja lebih berat.' },
    ],
    scenario: {
      title: 'Skenario: Dua Laporan Cacat di Akhir Shift',
      situation: 'Dalam satu shift ditemukan 1 unit dengan pipa kapiler tertekuk parah dan 1 unit dengan goresan tipis di panel belakang.',
      steps: [
        'Tandai kedua unit sesuai aturan area tahanan (hold area) agar tidak lolos ke packing.',
        'Prioritaskan penelusuran pada pipa tertekuk karena berdampak langsung pada fungsi pendinginan.',
        'Catat lokasi temuan dan laporkan kepada pembimbing serta leader lini untuk cek cara handling.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Anatomi & Siklus Pendingin',
    instruction: 'Uji pemahamanmu mengenai peran tiap komponen kulkas.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-01-p1',
        prompt: 'Komponen mana yang bertugas melepas panas dari refrigeran ke udara luar di sekitar kulkas?',
        options: [
          { id: 'a', label: 'Evaporator', feedback: 'Kurang tepat — evaporator menyerap panas dari dalam ruang kulkas.' },
          { id: 'b', label: 'Condenser', feedback: 'Benar! Condenser membuang panas ke lingkungan luar agar refrigeran mengembun kembali.' },
          { id: 'c', label: 'Inner liner', feedback: 'Kurang tepat — inner liner adalah dinding plastik ruang dalam, bukan penukar panas.' },
          { id: 'd', label: 'Door gasket', feedback: 'Kurang tepat — door gasket mencegah udara luar masuk lewat celah pintu.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l1-01-p2',
        prompt: 'Jika udara hangat dapur terus menyusup masuk lewat celah pintu, apa akibat langsung pada compressor?',
        options: [
          { id: 'a', label: 'Compressor berhenti bekerja selamanya secara otomatis', feedback: 'Tidak — kompresor justru akan bekerja lebih lama untuk mengejar suhu rendah.' },
          { id: 'b', label: 'Compressor bekerja lebih lama sehingga konsumsi listrik naik', feedback: 'Tepat! Beban panas berlebih memaksa siklus pendingin menyala lebih sering dan boros energi.' },
          { id: 'c', label: 'Compressor berubah fungsi menjadi condenser', feedback: 'Salah — fungsi mekanis kompresor tetap memompa refrigeran.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Kulkas memindahkan panas dari dalam ke luar lewat siklus tertutup: compressor → condenser → capillary → evaporator.',
    'Empat kelompok utama kulkas adalah outer cabinet, inner liner, insulasi & pintu, serta cooling system.',
    'Cacat pada sistem pendingin atau kerapatan insulasi jauh lebih berdampak daripada cacat kosmetik area tersembunyi.',
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l0-04',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'learning-roadmap',
  diagramCaption:
    'Roadmap 6 level Production Engineering Learning Lab: dari orientasi Level 0 hingga simulasi kerja Level 5.',
  visualGallery: [
    {
      key: 'learning-roadmap',
      label: 'Roadmap 6 Level',
      caption:
        'Alur bertahap membangun kompetensi dari pemahaman proses pabrik, mesin, analisis KPI, kontrol harian, sampai simulasi kerja.',
    },
  ],
  tldr: [
    'Kurikulum terbagi menjadi 6 level (Level 0–5) dengan urutan prasyarat yang saling menopang.',
    'Level 1–3 membangun tiga fondasi teknis (Produk & Proses, Mesin & Otomasi, serta Metrik & Analisis PE).',
    'Level 4 menghubungkan teori ke operasional harian pabrik, lalu Level 5 mengujinya lewat 6 simulasi kasus kerja PE Intern.',
  ],
  analogy: {
    title: 'Membangun Rumah Bertingkat',
    text: 'Atap dan interior (simulasi kerja Level 5) tidak bisa langsung dipasang sebelum fondasi (Level 0) dan tiga tiang utama (Manufaktur Kulkas, Mesin & Otomasi, serta Dasar PE) berdiri kokoh. Mengikuti urutan membuat konsep rumit terasa ringan.',
  },
  objectives: [
    'Memetakan fokus kompetensi dari Level 0 hingga Level 5.',
    'Memahami alasan adanya prasyarat antar level sebelum masuk ke simulasi kerja.',
    'Menyusun rencana belajar realistis sesuai latar belakang dan target kesiapan magang.',
  ],
  introduction: [
    'Mempelajari dunia manufaktur sekaligus dalam satu waktu sering membuat pemula kewalahan: ada istilah plastik, kelistrikan PLC, rumus OEE, hingga manajemen Work Order. Roadmap 6 level di platform ini menyusun semuanya langkah demi langkah agar setiap topik baru selalu punya pijakan.',
    'Kenali fokus dan prasyarat masing-masing level agar Anda bisa mengatur ritme belajar sendiri dengan tenang.',
  ],
  glossary: [
    {
      term: 'Prasyarat (Prerequisite)',
      idMeaning:
        'Materi atau level dasar yang sebaiknya dikuasai lebih dulu agar tidak kebingungan pada topik lanjutan.',
      example:
        'Memahami Cycle Time dan Downtime di Level 3 mempermudah saat membaca dashboard produksi di Level 4 & 5.',
    },
    {
      term: 'Target Kompetensi (Learning Outcome)',
      idMeaning:
        'Kemampuan nyata yang diharapkan bisa Anda lakukan setelah menuntaskan satu level.',
      example:
        'Setelah Level 3, Anda mampu menghitung OEE, menemukan bottleneck, dan menyusun Pareto serta 5 Whys.',
    },
    {
      term: 'Simulasi Kerja (Level 5)',
      idMeaning:
        'Enam skenario terapan berbasis data sintetis untuk melatih pengambilan keputusan layaknya PE Intern.',
      example:
        'Menganalisis kasus 500 vs 420 unit, menindaklanjuti WO overdue, dan menyusun laporan TPL-A sampai TPL-D.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Peta Perjalanan Belajar 6 Level',
      paragraphs: [
        'Total kurikulum mencakup 55 lesson singkat yang dikelompokkan dalam enam level bertingkat:',
      ],
      comparisonTable: {
        headers: ['Level', 'Fokus Utama', 'Prasyarat'],
        rows: [
          ['Level 0 · Getting Started (4 lesson)', 'Peran PE, SQCD, ekosistem pabrik, orientasi & roadmap', 'Tidak ada'],
          ['Level 1 · Refrigerator Manufacturing (11 lesson)', 'Bahan baku, sheet metal, vacuum forming, foaming, uji & packing', 'Level 0'],
          ['Level 2 · Industrial Machines & Automation (11 lesson)', 'Transmisi daya, motor, pneumatik/hidrolik, sensor, PLC, HMI, safety', 'Level 0'],
          ['Level 3 · PE Fundamentals (11 lesson)', 'WIP, produktivitas, CT/TT/LT, bottleneck, balancing, OEE, RCA & Kaizen', 'Level 0'],
          ['Level 4 · Production Control & Maintenance (12 lesson)', 'MPS/MRP, monitoring, dashboard, laporan, PM/CM/BM, WO, MTBF/MTTR & LOTO', 'Level 2 & Level 3'],
          ['Level 5 · Workplace Application (6 lesson)', '6 simulasi kerja: Dashboard, WO, Observasi, Harian, Laporan & Improvement', 'Level 3 & Level 4'],
        ],
      },
    },
    {
      heading: 'Strategi Memilih Urutan Belajar',
      paragraphs: [
        'Jika Anda memiliki latar belakang Informatika atau Teknik Elektro, Level 2 (sensor, PLC, HMI) mungkin terasa lebih akrab, sementara istilah manufaktur kulkas di Level 1 adalah wawasan baru. Karena Level 1, 2, dan 3 sama-sama hanya mensyaratkan Level 0, Anda dapat mendalaminya secara berurutan atau sesuai jadwal persiapan.',
        'Namun sebelum masuk ke Level 4 (kontrol & maintenance) dan Level 5 (simulasi kerja), pastikan dasar Level 2 dan Level 3 sudah dikuasai karena dashboard, Work Order, dan simulator peningkatan proses memadukan keduanya.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Fondasi (Level 0)',
      input: 'Rasa ingin tahu & pemahaman awal nol',
      process: 'Bangun pola pikir SQCD, pahami alur makro pabrik, dan kenali fitur platform.',
      output: 'Siap masuk ke materi teknis tanpa salah persepsi.',
    },
    {
      step: '2',
      title: 'Tiga Pilar Teknis (Level 1–3)',
      input: 'Pengetahuan dasar Level 0',
      process: 'Kuasai proses kulkas (L1), cara kerja mesin & otomasi (L2), serta angka & analisis PE (L3).',
      output: 'Kemampuan memahami bahasa proses, mesin, dan metrik lantai pabrik.',
    },
    {
      step: '3',
      title: 'Operasional & Simulasi Kerja (Level 4–5)',
      input: 'Penguasaan gabungan Level 1–3',
      process: 'Hubungkan teori ke kontrol harian, maintenance, dan 6 simulasi kasus kerja nyata.',
      output: 'Kesiapan awal yang matang sebagai PE Intern.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Level 1 membantu Anda memahami istilah fisik di lantai pabrik (Inner Liner, gasket, foaming) saat melakukan observasi.',
    'Level 2 membuat Anda tidak asing dengan lampu sensor, peringatan HMI, dan batas keselamatan mesin saat berdiskusi dengan Maintenance.',
    'Level 3–5 membentuk alur berpikir kerja nyata: baca angka KPI, periksa data yang kurang, dokumentasikan temuan, dan usulkan perbaikan terukur.',
  ],
  panasonicContext: {
    generalNote:
      'Roadmap ini dirancang secara umum untuk membekali mahasiswa dan pemula dengan kompetensi fundamental Production Engineering dari nol hingga siap berdiskusi di lingkungan pabrik.',
    limitationNote:
      'Urutan pelatihan resmi saat magang di perusahaan dapat berbeda sesuai penempatan tim dan arahan pembimbing.',
  },
  defects: [
    {
      name: 'Melompat Langsung ke Simulasi Tanpa Prasyarat',
      appearance: 'Kebingungan membedakan Availability vs Achievement atau kapan harus memprioritaskan Work Order.',
      causes: 'Langsung membuka Level 5 sebelum menyelesaikan konsep inti di Level 3 dan Level 4.',
      impact: 'Mengambil keputusan berdasarkan tebakan dan kehilangan makna pembelajaran di balik simulasi.',
      inspection: 'Periksa prasyarat level dan skor pemahaman level sebelumnya sebelum masuk ke Level 5.',
      prevention: 'Ikuti alur prasyarat: tuntaskan L0 → L1–L3 → L4 → L5 secara bertahap.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Pendekatan terstruktur seperti roadmap ini melatih kebiasaan engineer: bangun dasar yang akurat sebelum memecahkan masalah kompleks.',
    pillars: [
      {
        label: 'Belajar Bertahap',
        insight: 'Setiap level menambah satu lapisan konteks baru tanpa memutus keterkaitan dengan level sebelumnya.',
      },
      {
        label: 'Siap Terapkan',
        insight: 'Tujuan akhir bukan menghafal istilah, melainkan mampu bernalar dalam 6 simulasi kasus kerja Level 5.',
      },
    ],
    scenario: {
      title: 'Kasus Perencanaan: Hanya Punya 1 Minggu Sebelum Mulai Magang',
      situation:
        'Waktu persiapan sangat singkat dan Anda bingung harus mulai dari mana agar paling siap mengikuti briefing hari pertama.',
      steps: [
        'Prioritaskan Level 0 terlebih dahulu untuk mengunci pola pikir SQCD dan gambaran makro pabrik.',
        'Lanjutkan ke konsep inti Level 1 (alur 5 tahap kulkas), Level 3 (CT/TT, bottleneck, OEE), dan Level 4 (dashboard, WO, LOTO).',
        'Tutup persiapan dengan mencoba simulasi Level 5 agar terbiasa membuat ringkasan fakta yang sopan dan objektif.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Konsep: Memilih Urutan Belajar',
    instruction:
      'Pilih jalur paling tepat berdasarkan prasyarat roadmap 6 level.',
    steps: [
      {
        kind: 'choice',
        id: 'gp-l0-04-1',
        prompt:
          'Level mana saja yang menjadi prasyarat langsung sebelum masuk ke Level 4 (Production Control & Maintenance)?',
        options: [
          {
            id: 'a',
            label: 'Level 2 (Mesin & Otomasi) dan Level 3 (Dasar PE & KPI).',
            feedback:
              'Tepat! Kontrol produksi dan maintenance memadukan pemahaman mesin/safety (Level 2) dengan metrik downtime & KPI (Level 3).',
          },
          {
            id: 'b',
            label: 'Hanya Level 5 (Workplace Application).',
            feedback:
              'Terbalik. Level 5 justru membutuhkan pemahaman dari Level 3 dan Level 4 terlebih dahulu.',
          },
          {
            id: 'c',
            label: 'Tidak ada prasyarat sama sekali.',
            feedback:
              'Kurang tepat. Tanpa dasar mesin dan rumus KPI, istilah MTBF/MTTR dan dashboard akan sulit dicerna.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'gp-l0-04-2',
        prompt:
          'Apa fokus utama Level 5 (Workplace Application & Case Studies)?',
        options: [
          {
            id: 'a',
            label: 'Menghafal sejarah panjang perusahaan dari tahun ke tahun.',
            feedback:
              'Tidak tepat. Level 5 berfokus pada penerapan kasus kerja praktis, bukan hafalan sejarah.',
          },
          {
            id: 'b',
            label: 'Menjembatani teori Level 0–4 ke dalam 6 simulasi kerja nyata seperti dashboard, Work Order, observasi, laporan, dan Kaizen.',
            feedback:
              'Tepat! Level 5 melatih keputusan, validasi data, dan batas kewenangan PE Intern lewat 6 simulasi.',
          },
          {
            id: 'c',
            label: 'Melatih pembongkaran mesin secara mandiri tanpa pengawasan.',
            feedback:
              'Salah. PE Intern dilarang membongkar atau memperbaiki mesin sendiri.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Kurikulum terdiri atas 6 level berjenjang: fondasi (L0), tiga pilar teknis (L1–L3), operasional (L4), dan simulasi kerja (L5).',
    'Level 1, 2, dan 3 dapat dipelajari setelah menuntaskan Level 0.',
    'Level 4 membutuhkan fondasi Level 2 dan 3; Level 5 membutuhkan fondasi Level 3 dan 4.',
    'Target akhirnya adalah kesiapan bernalar dengan fakta, data, dan batas kewenangan yang aman di lantai pabrik.',
  ],
};

export default content;

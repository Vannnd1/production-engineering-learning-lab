import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-02',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'power-transmission',
  diagramCaption:
    'Amati perjalanan daya mekanis dari poros motor melalui gearbox, pulley-belt, rantai, shaft, dan bearing menuju beban konveyor.',
  visualGallery: [
    {
      key: 'power-transmission',
      label: 'Transmisi Daya Mekanis',
      caption:
        'Cara gearbox, pulley-belt, rantai, kopling, shaft, dan bearing menyalurkan putaran motor menjadi torsi kerja.',
    },
  ],
  tldr: [
    'Motor listrik umumnya berputar sangat cepat (RPM tinggi) tetapi torsinya kecil — transmisi daya mekanis bertugas menyesuaikan putaran dan tenaga dorong sesuai beban.',
    'Prinsip gearbox: rasio reduksi lebih besar menurunkan kecepatan putar (RPM) dan menaikkan kekuatan putar (Torsi).',
    'Tiga penyalur daya utama adalah belt & pulley (halus, bisa selip), rantai (tidak selip, butuh pelumas), dan gear (presisi, torsi besar) yang ditopang bearing.',
  ],
  analogy: {
    title: 'Gigi Sepeda Saat Menanjak',
    text: 'Kaki Anda (motor) mengayuh cepat dengan tenaga ringan. Saat memindah ke gigi belakang yang lebih besar (gearbox), roda berputar lebih pelan tetapi tenaga dorongnya (torsi) jauh lebih kuat untuk menanjak — dan rantai sepeda adalah jalur transmisinya.',
  },
  objectives: [
    'Menjelaskan hubungan terbalik antara kecepatan putar (RPM) dan torsi melalui gearbox.',
    'Membandingkan kelebihan dan risiko belt & pulley, rantai (chain), serta roda gigi (gear).',
    'Mengenali fungsi kopling (coupling), poros (shaft), dan bearing pada mesin industri.',
    'Mengidentifikasi gejala dini gangguan transmisi mekanis: belt slip, rantai kendor, dan bearing aus.',
  ],
  introduction: [
    'Di lantai pabrik, motor listrik jarang disambung langsung ke roller konveyor atau mekanisme press. Di antara motor dan beban selalu ada sistem transmisi daya mekanis yang mengatur kecepatan dan melipatgandakan torsi.',
    'Memahami jalur transmisi ini memudahkan Production Engineer menemukan penyebab tersembunyi ketika sebuah konveyor tiba-tiba terasa lebih lambat dari target cycle time.',
  ],
  glossary: [
    {
      term: 'RPM vs Torsi (Torque)',
      idMeaning:
        'RPM (Revolutions Per Minute) = kecepatan putar poros per menit; Torsi = kekuatan dorong/gaya putar.',
      example:
        'Gearbox rasio 10:1 membuat putaran output 10× lebih lambat, tetapi torsinya meningkat sekitar 10× (belum dikurangi rugi gesekan).',
    },
    {
      term: 'Gearbox (Speed Reducer)',
      idMeaning:
        'Kotak susunan roda gigi untuk menurunkan RPM tinggi dari motor menjadi torsi tinggi bagi beban berat.',
      example:
        'Reducer pada konveyor perakitan agar bodi kulkas melaju pelan tetapi bertenaga.',
    },
    {
      term: 'Belt & Pulley (Sabuk & Puli)',
      idMeaning:
        'Penyalur daya fleksibel berbasis gesekan antara sabuk dan roda puli.',
      example:
        'Sabuk karet V-belt yang meredam getaran antara poros motor dan poros roller.',
    },
    {
      term: 'Coupling & Shaft',
      idMeaning:
        'Shaft adalah poros baja penerus putaran; coupling adalah penghubung antar dua poros agar sejajar dan mampu meneruskan torsi.',
      example:
        'Coupling fleksibel menghubungkan poros output motor ke poros input gearbox.',
    },
    {
      term: 'Bearing (Bantalan)',
      idMeaning:
        'Bantalan bola/rol penopang poros berputar untuk menekan gesekan dan panas.',
      example:
        'Bearing yang kering pelumas langsung terdengar kasar/mendengung dan terasa panas.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Perbandingan Belt, Rantai, dan Gear',
      paragraphs: [
        'Pemilihan jenis transmisi selalu menyesuaikan beban, kebutuhan presisi, jarak antar poros, dan tingkat kebisingan:',
      ],
      comparisonTable: {
        headers: ['Jenis Transmisi', 'Kelebihan Utama', 'Risiko / Perawatan'],
        rows: [
          ['Belt & Pulley', 'Halus, murah, meredam kejutan beban', 'Bisa kendor/selip bila tegangan turun atau terkena oli'],
          ['Rantai (Chain)', 'Tidak selip, kuat untuk beban berat & jarak jauh', 'Butuh pelumasan rutin dan berisik bila kendor/aus'],
          ['Gear / Gearbox', 'Presisi tinggi, kompak, lipat ganda torsi besar', 'Butuh pengecekan level dan kualitas oli gearbox'],
        ],
      },
    },
    {
      heading: 'Mengapa Slip & Gesekan Langsung Merusak Performa Lini?',
      paragraphs: [
        'Jika belt kendur dan mengalami slip, putaran motor sebenarnya tetap normal, tetapi roller konveyor berputar lebih lambat dan tidak stabil. Akibatnya jarak antar unit tidak teratur dan Cycle Time membengkak.',
        'Sementara itu, bearing yang aus atau rantai kering menaikkan gesekan mekanis: muncul suara kasar dan panas berlebih yang membuat arus motor ikut naik hingga berisiko memicu overload trip.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Output Poros Motor',
      input: 'Putaran RPM tinggi, torsi relatif kecil',
      process: 'Poros motor terhubung ke input reducer melalui coupling atau puli.',
      output: 'Daya mekanis masuk ke unit transmisi.',
    },
    {
      step: '2',
      title: 'Reduksi RPM & Penguatan Torsi',
      input: 'Putaran cepat di sisi input gearbox',
      process: 'Pasangan roda gigi menurunkan putaran dan menaikkan torsi sesuai rasio.',
      output: 'Putaran lambat bertorsi besar di poros output.',
    },
    {
      step: '3',
      title: 'Penyaluran ke Beban',
      input: 'Putaran torsi tinggi dari reducer',
      process: 'Belt/rantai/shaft yang ditopang bearing menggerakkan roller konveyor atau mekanisme mesin.',
      output: 'Material berpindah halus dan stabil.',
    },
  ],
  machines: [
    {
      name: 'Unit Transmisi Konveyor (Gearbox + Belt/Chain)',
      function: 'Menyesuaikan kecepatan dan tenaga dorong motor untuk menggerakkan beban secara stabil.',
      principle: 'Rasio reduksi roda gigi dikombinasikan penyalur belt/rantai menuju poros roller ber-bearing.',
      components: ['Coupling', 'Gearbox / Reducer', 'Pulley & Belt / Chain', 'Shaft', 'Bearing'],
      inputOutput: 'Input: putaran cepat motor → Output: gerak beban bertorsi tinggi & stabil.',
      considerations: 'Belt/chain guard wajib selalu terpasang rapat saat mesin berputar — bahaya titik jepit.',
    },
  ],
  industrialApplication: [
    'Menggerakkan belt/roller konveyor perakitan kabinet dan lini packing.',
    'Menyalurkan gaya putar pada pompa, kipas blower, dan mekanisme pemindah pallet.',
    'Memastikan rasio kecepatan antar dua segmen konveyor selaras agar tidak terjadi tumpukan unit.',
  ],
  panasonicContext: {
    generalNote:
      'Prinsip transmisi daya mekanis (gearbox, belt, chain, coupling, bearing) berlaku universal di seluruh industri manufaktur.',
    limitationNote:
      'Tidak menyatakan merek gearbox, rasio reduksi spesifik, atau tipe sabuk yang digunakan di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Belt Slip (Sabuk Kendur / Selip)',
      appearance: 'Kecepatan konveyor melambat saat beban penuh disertai suara decit atau bau karet panas.',
      causes: 'Sabuk meregang/aus, setelan tegangan kurang, atau permukaan puli terkena oli/debu.',
      impact: 'Cycle time meningkat, jarak antar unit tidak teratur, dan sabuk cepat putus.',
      inspection: 'Amati kestabilan laju unit dari luar guard dan catat bila ada decit saat start/beban penuh.',
      prevention: 'Pengecekan ketegangan belt dan kebersihan puli dalam jadwal Preventive Maintenance.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Bearing Aus / Pelumasan Rantai Kering',
      appearance: 'Bunyi geram/kasar, getaran abnormal, dan kenaikan suhu di rumah bearing.',
      causes: 'Jadwal pelumasan terlewat, kontaminasi debu, atau poros tidak sejajar (misalignment).',
      impact: 'Gesekan membesar, beban motor naik, hingga poros macet mendadak (breakdown).',
      inspection: 'Dengarkan anomali suara dari zona aman; pemeriksaan suhu IR dilakukan oleh teknisi saat aman.',
      prevention: 'Disiplin pelumasan berkala dan pengecekan getaran/suhu rutin dalam PM.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Ketika konveyor terasa lebih lambat atau bising, transmisi mekanis adalah tersangka utama — bukan selalu masalah listrik atau PLC.',
    coreQuestions: {
      howItWorks: 'Gearbox menurunkan RPM untuk menaikkan torsi, lalu belt/rantai/shaft meneruskannya ke beban dengan dukungan bearing.',
      potentialIssues: 'Belt slip, rantai kendor, bearing aus/panas, misalignment coupling, dan kebocoran oli gearbox.',
      howPeEvaluates: 'Membandingkan waktu tempuh konveyor kosong vs penuh serta mencatat gejala suara/panas untuk jadwal PM.',
    },
    pillars: [
      { label: 'Speed Stability', insight: 'Kecepatan konveyor yang goyah langsung merusak irama kerja antar stasiun.' },
      { label: 'Early Symptoms', insight: 'Suara kasar dan panas bearing selalu muncul jauh sebelum mesin macet total.' },
      { label: 'Guard Safety', insight: 'Dilarang memeriksa belt, puli, atau rantai saat mesin masih berputar.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Konveyor Melambat Hanya Saat Beban Penuh',
      situation:
        'Saat kosong konveyor tampak normal, namun ketika kabinet berjejer penuh, laju transfer melambat dan terdengar bunyi decit ringan.',
      steps: [
        'Ukur waktu tempuh satu titik referensi saat kosong vs penuh dari luar pagar pengaman.',
        'Catat jam kejadian dan gejala suara decit tanpa membuka penutup sabuk.',
        'Laporkan perbandingan data tersebut kepada supervisor dan tim maintenance untuk pengecekan tegangan belt.',
        'Verifikasi kembali waktu tempuh setelah penyetelan resmi selesai.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Transmisi Daya Mekanis',
    instruction: 'Jawab pertanyaan berikut untuk menguji pemahaman tentang RPM, torsi, dan gejala transmisi.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-02-p1',
        prompt:
          'Sebuah motor berputar cepat dihubungkan ke gearbox dengan rasio reduksi 10:1. Bagaimana kondisi poros output gearbox dibanding poros motor?',
        options: [
          {
            id: 'a',
            label: 'Putaran (RPM) turun jauh lebih lambat, sedangkan torsi dorong naik jauh lebih kuat',
            feedback: 'Benar! Gearbox menukar kecepatan putar (RPM) menjadi kekuatan putar (Torsi).',
          },
          {
            id: 'b',
            label: 'Putaran dan torsi sama-sama naik 10 kali lipat',
            feedback: 'Kurang tepat. Energi mekanis tidak bisa digandakan tanpa sumber tambahan; RPM turun saat torsi naik.',
          },
          {
            id: 'c',
            label: 'Putaran naik lebih cepat, torsi tetap sama',
            feedback: 'Kurang tepat. Itu bukan fungsi speed reducer.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-02-p2',
        prompt:
          'Transmisi mana yang paling halus meredam kejutan beban, namun berisiko selip jika sabuk kendur atau terkena oli?',
        options: [
          {
            id: 'a',
            label: 'Roda gigi (Gearbox)',
            feedback: 'Kurang tepat. Roda gigi saling mengunci sehingga tidak selip.',
          },
          {
            id: 'b',
            label: 'Belt & Pulley',
            feedback: 'Tepat! Belt mengandalkan gesekan sehingga halus dan murah, tetapi rentan slip saat kendur atau berminyak.',
          },
          {
            id: 'c',
            label: 'Rantai (Chain)',
            feedback: 'Kurang tepat. Rantai bertaut pada mata sproket sehingga tidak selip, meski butuh pelumasan rutin.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Transmisi daya mekanis menyesuaikan kecepatan (RPM) dan kekuatan putar (Torsi) dari motor menuju beban.',
    'Semakin besar rasio reduksi gearbox, semakin pelan putarannya dan semakin besar torsinya.',
    'Belt halus tapi bisa slip; rantai kuat tapi butuh pelumas; gear presisi & kompak untuk torsi besar.',
    'Suara decit, dengung kasar, dan panas bearing adalah peringatan dini sebelum breakdown.',
  ],
};

export default content;

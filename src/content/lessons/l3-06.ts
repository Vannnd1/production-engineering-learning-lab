import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-06',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'bottleneck-conveyor',
  diagramCaption:
    'Dalam lini serial, satu stasiun paling lambat (bottleneck) membatasi output keseluruhan lini.',
  visualGallery: [
    {
      key: 'bottleneck-conveyor',
      label: 'Simulasi Bottleneck',
      caption: 'Stasiun terlama menyebabkan penumpukan barang di hulu (blocking) dan kekosongan di hilir (starvation).',
    },
  ],
  tldr: [
    'Bottleneck adalah stasiun dengan Cycle Time PALING LAMA — dialah penentu tunggal output seluruh lini serial.',
    'Mempercepat stasiun non-bottleneck tidak menaikkan output akhir sama sekali, malah memperbesar tumpukan WIP.',
    'Setelah bottleneck dipercepat, selalu ukur ulang karena hambatan bisa berpindah ke stasiun lain (shifting bottleneck).',
  ],
  analogy: {
    title: 'Jalan Tol 4 Lajur Menyempit Jadi 1 Lajur',
    text: 'Selebar apa pun jalan tol di belakang, jumlah mobil yang bisa lewat tetap dikunci oleh leher botol 1 lajur di depan. Menghemat 1 menit di bottleneck berarti menambah 1 menit kapasitas untuk seluruh pabrik.',
  },
  relatedLab: {
    label: 'PE Improvement Simulator',
    to: '/improvement-simulator',
    description: 'Uji dampak pengurangan bottleneck terhadap output lini pada skenario perbaikan interaktif.',
  },
  objectives: [
    'Mengidentifikasi lokasi bottleneck baik dari data Cycle Time maupun tanda fisik di lantai pabrik.',
    'Menjelaskan mengapa mempercepat stasiun non-bottleneck tidak meningkatkan output total.',
    'Memahami konsep blocking, starvation, dan shifting bottleneck.',
  ],
  introduction: [
    'Pada lini perakitan berurutan yang terdiri dari beberapa stasiun, output akhir tidak ditentukan oleh rata-rata kecepatan semua stasiun, melainkan oleh satu stasiun yang paling lambat.',
  ],
  glossary: [
    {
      term: 'Bottleneck',
      idMeaning: 'Stasiun atau proses dengan Cycle Time terbesar (kapasitas terkecil) yang membatasi laju output seluruh lini.',
      example: 'Pada lini [40, 55, 38, 42, 45] dtk, stasiun 55 dtk adalah bottleneck.',
    },
    {
      term: 'Blocking',
      idMeaning: 'Stasiun sebelum bottleneck terpaksa berhenti karena tidak bisa mendorong unit ke depan yang penuh.',
      example: 'Antrean menumpuk tinggi tepat di belakang/hulu stasiun terlama.',
    },
    {
      term: 'Starvation',
      idMeaning: 'Stasiun sesudah bottleneck menganggur menunggu barang datang.',
      example: 'Stasiun hilir terlihat sering menunggu konveyor kosong.',
    },
    {
      term: 'Shifting Bottleneck',
      idMeaning: 'Kondisi ketika bottleneck berpindah ke stasiun lain setelah bottleneck sebelumnya berhasil dipercepat.',
      example: 'Saat stasiun 55 dtk turun menjadi 42 dtk, kini stasiun 45 dtk menjadi bottleneck baru.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Contoh Dampak Fokus pada Bottleneck',
      paragraphs: [
        'Misalkan lini 5 stasiun memiliki waktu siklus [40, 55, 38, 42, 45] detik/unit selama 450 menit (27.000 detik). Kapasitas maksimum lini dikunci oleh Stasiun 2 (55 dtk): ⌊27.000 ÷ 55⌋ = 490 unit.',
        'Jika Anda mempercepat Stasiun 1 dari 40 dtk menjadi 30 dtk sementara Stasiun 2 tetap 55 dtk, output maksimum tetap 490 unit — hanya tumpukan WIP di depan Stasiun 2 yang membesar. Sebaliknya, jika Stasiun 2 diturunkan dari 55 dtk menjadi 45 dtk, output maksimum melonjak ke 27.000 ÷ 45 = 600 unit (+22,4%).',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Amati Gejala Fisik & Ukur CT',
      input: 'Aliran lini dan izin observasi',
      process: 'Cari titik tumpukan WIP terbesar (blocking) dan ukur CT seluruh stasiun.',
      output: 'Profil Cycle Time per stasiun.',
    },
    {
      step: '2',
      title: 'Tetapkan Bottleneck & Fokuskan Ide',
      input: 'Stasiun dengan CT terbesar',
      process: 'Prioritaskan perbaikan metode, alat bantu, atau pengurangan downtime di stasiun tersebut.',
      output: 'Kapasitas seluruh lini meningkat nyata.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Mencari stasiun tepat di hilir tumpukan WIP terbesar saat melakukan gemba walk di lantai pabrik.',
    'Melindungi stasiun bottleneck dari downtime karena 1 menit berhenti di sana = 1 menit output seluruh lini hilang.',
    'Melakukan pengukuran ulang seluruh stasiun setelah perbaikan untuk mendeteksi shifting bottleneck.',
  ],
  panasonicContext: {
    generalNote:
      'Prinsip Theory of Constraints (bottleneck) bersifat universal pada setiap lini produksi serial di berbagai industri.',
  },
  defects: [
    {
      name: 'Shifting Bottleneck Tidak Terpantau',
      appearance: 'Output berhenti naik meski stasiun bottleneck lama terus diperbaiki.',
      causes: 'Tidak mengukur ulang stasiun lain setelah satu perbaikan besar selesai.',
      impact: 'Usaha perbaikan berikutnya jadi salah sasaran dan tidak menambah kapasitas.',
      inspection: 'Perbarui grafik Cycle Time semua stasiun setiap selesai melakukan perubahan.',
      prevention: 'Selalu tinjau profil keseluruhan lini, bukan satu stasiun terisolasi.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Aturan cepat di lantai pabrik: lihat di mana barang paling banyak menumpuk (blocking) dan di mana operator paling sering menunggu (starvation) — bottleneck hampir pasti berada tepat di antara keduanya.',
    coreQuestions: {
      howItWorks: 'Output lini serial dibatasi sepenuhnya oleh stasiun dengan Cycle Time terlama.',
      potentialIssues: 'Downtime di bottleneck langsung menghilangkan output pabrik; perbaikan di non-bottleneck hanya menambah WIP.',
      howPeEvaluates: 'Mengukur CT tiap stasiun, memverifikasi tanda fisik antrean, dan mensimulasikan skenario di Improvement Simulator.',
    },
    pillars: [
      { label: 'Focus Effort', insight: '1 menit yang dihemat di bottleneck = 1 menit tambahan bagi seluruh lini.' },
      { label: 'Spot Physically', insight: 'Antrean hulu (blocking) dan kosong hilir (starvation) adalah petunjuk visual utama.' },
      { label: 'Re-measure', insight: 'Waspadai shifting bottleneck setelah perbaikan diterapkan.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Usulan Mempercepat Stasiun S1 yang Bukan Bottleneck',
      situation: 'Empat stasiun berurutan punya CT: S1 = 45 dtk, S2 = 52 dtk, S3 = 75 dtk, S4 = 48 dtk. Ada ide mempercepat S1 jadi 35 dtk.',
      steps: [
        'Tunjukkan dengan data bahwa S3 (75 dtk) adalah bottleneck yang mengunci output.',
        'Jelaskan bahwa mempercepat S1 hanya akan memperbesar tumpukan WIP sebelum S3 tanpa menambah 1 unit output.',
        'Arahkan fokus observasi dan simulasi perbaikan ke elemen kerja di S3.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Diagnosis Bottleneck',
    instruction: 'Analisis situasi lini di bawah ini menggunakan prinsip Theory of Constraints.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-06-p1',
        prompt: 'Empat stasiun berurutan memiliki CT: S1=45 dtk, S2=52 dtk, S3=75 dtk, S4=48 dtk. Jika S1 dipercepat menjadi 35 dtk, apa yang terjadi pada output total?',
        options: [
          {
            id: 'a',
            label: 'Output naik pesat mengikuti S1',
            feedback: 'Keliru. S3 masih memakan 75 dtk per unit sehingga menjadi leher botol lini.',
          },
          {
            id: 'b',
            label: 'Output total tetap tidak berubah, namun WIP menumpuk di depan S3',
            feedback: 'Tepat! Stasiun non-bottleneck yang dipercepat hanya mendorong barang lebih cepat ke antrean bottleneck.',
          },
          {
            id: 'c',
            label: 'Bottleneck otomatis berpindah ke S4',
            feedback: 'Tidak. S4 hanya 48 dtk, jauh lebih cepat daripada S3 (75 dtk).',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l3-06-p2',
        prompt: 'Saat berjalan di lantai pabrik, Anda melihat troli penuh menumpuk di depan Stasiun C, sementara operator Stasiun D sering menganggur menunggu barang. Di mana lokasi bottleneck-nya?',
        options: [
          {
            id: 'a',
            label: 'Stasiun C',
            feedback: 'Benar! Blocking terjadi sebelum Stasiun C dan starvation terjadi sesudahnya — tanda klasik bottleneck.',
          },
          {
            id: 'b',
            label: 'Stasiun D',
            feedback: 'Kurang tepat. Stasiun D justru kekurangan pasokan barang (starvation) akibat hambatan di depannya.',
          },
          {
            id: 'c',
            label: 'Tidak ada bottleneck karena Stasiun D terlihat santai',
            feedback: 'Justru waktu menganggur di hilir adalah akibat langsung adanya bottleneck di hulu.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-06-p3',
        prompt: 'Pada lini [40, 55, 38, 42, 45] dtk, stasiun 55 dtk berhasil diturunkan menjadi 40 dtk. Stasiun mana yang sekarang menjadi bottleneck baru?',
        options: [
          {
            id: 'a',
            label: 'Stasiun ke-5 (45 detik)',
            feedback: 'Tepat! Kini 45 dtk adalah Cycle Time terlama (shifting bottleneck).',
          },
          {
            id: 'b',
            label: 'Stasiun ke-3 (38 detik)',
            feedback: 'Itu adalah stasiun tercepat, bukan bottleneck.',
          },
          {
            id: 'c',
            label: 'Stasiun ke-2 (sekarang 40 detik)',
            feedback: 'Sudah tidak lagi — kini Stasiun ke-4 (42 dtk) dan ke-5 (45 dtk) lebih lambat darinya.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Bottleneck adalah stasiun dengan Cycle Time paling lama yang mengunci kapasitas seluruh lini.',
    'Tanda visual bottleneck: blocking (tumpukan barang) di hulu dan starvation (menganggur) di hilir.',
    'Fokuskan perbaikan di bottleneck dan ukur ulang untuk mewaspadai shifting bottleneck.',
  ],
  knowledgePreview: [
    {
      kind: 'Diagnosis',
      question: 'Mengapa 1 menit downtime pada stasiun bottleneck jauh lebih merugikan dibanding 1 menit downtime pada stasiun tercepat?',
      hint: 'Stasiun tercepat biasanya masih memiliki waktu luang/buffer, sedangkan kehilangan 1 menit di bottleneck langsung mengurangi output total seluruh pabrik.',
    },
  ],
};

export default content;

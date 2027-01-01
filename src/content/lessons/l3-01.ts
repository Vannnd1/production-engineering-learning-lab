import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-01',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-flow-wip',
  diagramCaption:
    'Aliran material bergerak dari bahan baku, melewati antrean barang setengah jadi (WIP), hingga menjadi produk jadi.',
  visualGallery: [
    {
      key: 'production-flow-wip',
      label: 'Aliran Material & WIP',
      caption: 'Raw Material → WIP → Finished Goods: menumpuk barang setengah jadi justru memperpanjang waktu tunggu.',
    },
  ],
  tldr: [
    'Sistem produksi adalah aliran Input → Proses → Output yang bisa berbentuk serial, paralel, maupun konvergen.',
    'WIP (Work-in-Process) yang menumpuk memperpanjang Lead Time sesuai Hukum Little: Lead Time = WIP ÷ Throughput.',
    'Sistem pull menjaga jumlah buffer tetap ramping agar masalah hulu cepat terlihat dan tidak tertimbun.',
  ],
  analogy: {
    title: 'Antrean Kasir Minimarket',
    text: 'Kalau kasir hanya mampu melayani 10 orang/jam (Throughput), tetapi di depannya sudah mengantre 20 orang (WIP), maka orang yang baru bergabung harus menunggu 20 ÷ 10 = 2 jam (Lead Time). Memangkas tumpukan antrean langsung mempercepat waktu tunggu pelanggan.',
  },
  objectives: [
    'Menjelaskan komponen dasar sistem produksi (Input–Proses–Output) dan perbedaan aliran serial vs paralel.',
    'Menghitung pengaruh jumlah WIP terhadap Lead Time secara konseptual dengan Little’s Law.',
    'Membedakan prinsip aliran push vs pull serta risiko buffer berlebih di lantai pabrik.',
  ],
  introduction: [
    'Bayangkan pabrik sebagai sebuah jaringan pipa atau sistem antrean komputer: ada masukan (material dan informasi), antrean (WIP), kecepatan layanan (throughput), serta waktu tunggu ujung ke ujung (lead time). Ketika satu titik tersendat, dampaknya merambat ke hulu dan hilir.',
  ],
  glossary: [
    {
      term: 'WIP (Work-in-Process)',
      idMeaning: 'Barang setengah jadi yang sedang diproses atau menunggu di antara stasiun kerja.',
      example: '60 kabinet kulkas yang mengantre sebelum masuk stasiun PU Foaming.',
    },
    {
      term: 'Throughput',
      idMeaning: 'Laju rata-rata unit yang berhasil keluar dari suatu proses atau lini per satuan waktu.',
      example: 'Lini mampu menyelesaikan 20 unit/jam.',
    },
    {
      term: 'Buffer',
      idMeaning: 'Stok penyangga terbatas di antara dua proses untuk meredam gangguan singkat.',
      example: 'Ruang maksimum 10 unit di antara sub-lini kabinet dan mesin foaming.',
    },
    {
      term: 'Push vs Pull',
      idMeaning: 'Push memproduksi berdasarkan dorongan jadwal hulu; Pull memproduksi hanya saat proses hilir membutuhkan.',
      example: 'Pada sistem pull, stasiun hulu berhenti sementara jika kotak penampung hilir sudah penuh.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Tipe Aliran & Hukum Little (Little’s Law)',
      paragraphs: [
        'Pada lini serial, unit melewati satu stasiun ke stasiun berikutnya secara berurutan. Pada manufaktur kulkas, jalur plastik (Inner Liner) dan logam (Sheet Metal) berjalan paralel lalu bertemu secara konvergen di perakitan kabinet.',
        'Hubungan antrean dan waktu tunggu dijelaskan oleh Hukum Little: Lead Time = WIP ÷ Throughput. Jika rata-rata WIP di lantai lini 60 unit dan throughput 20 unit/jam, maka estimasi Lead Time adalah 60 ÷ 20 = 3,0 jam.',
      ],
      comparisonTable: {
        headers: ['Pendekatan', 'Ciri di Lantai Pabrik', 'Dampak Utama'],
        rows: [
          ['Push (Dorong)', 'Hulu terus jalan mengikuti jadwal sendiri meski hilir penuh', 'WIP cepat menumpuk, cacat hulu telat ketahuan'],
          ['Pull (Tarik)', 'Hulu bekerja sesuai kebutuhan / batas maksimum buffer hilir', 'WIP terkendali, Lead Time lebih pendek & lincah'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Input Material Terkendali',
      input: 'Bahan baku sesuai jadwal shift',
      process: 'Pelepasan material mengikuti batas kapasitas lini agar lantai tidak penuh.',
      output: 'Aliran awal stabil tanpa penumpukan.',
    },
    {
      step: '2',
      title: 'Transformasi & Buffer Terukur',
      input: 'Komponen setengah jadi (WIP)',
      process: 'Setiap stasiun menambah nilai lalu meneruskan unit sesuai batas buffer maksimum.',
      output: 'Sub-assembly tiba sinkron di titik pertemuan.',
    },
    {
      step: '3',
      title: 'Output Jadi',
      input: 'Unit selesai rakit & lolos inspeksi',
      process: 'Pengemasan dan pemindahan ke gudang barang jadi.',
      output: 'Produk siap kirim dengan Lead Time singkat.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Menetapkan garis kotak visual di lantai (kanban lane) untuk membatasi jumlah troli WIP antar stasiun.',
    'Menghitung jumlah unit antre saat pergantian jam guna mendeteksi ketidakseimbangan antara jalur paralel dan perakitan akhir.',
    'Mencegah cacat tersembunyi karena semakin sedikit WIP di antara dua proses, semakin cepat ketidaksesuaian dari hulu ditemukan.',
  ],
  panasonicContext: {
    generalNote:
      'Konsep aliran material, push vs pull, serta Hukum Little merupakan prinsip universal teknik industri lintas pabrik manufaktur, bukan data operasional spesifik PMI.',
  },
  defects: [
    {
      name: 'Penumpukan WIP Berlebih',
      appearance: 'Troli atau lantai di antara dua stasiun terus penuh sesak dengan barang setengah jadi.',
      causes: 'Proses hulu berjalan terus (push) lebih cepat dibanding kemampuan stasiun hilir atau tanpa batas buffer.',
      impact: 'Lead time membengkak, ruang gerak menyempit, risiko bodi gores/penyok naik, dan cacat hulu terlambat terdeteksi.',
      inspection: 'Hitung jumlah unit antre pada titik pertemuan antar stasiun secara berkala.',
      prevention: 'Tetapkan batas visual WIP maksimum dan selaraskan irama pelepasan material dengan stasiun hilir.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Di lantai pabrik, tumpukan WIP adalah petunjuk visual paling jujur. Di mana pun barang mengantre jauh melebihi batas wajar, di situlah ada ketidakseimbangan aliran atau gangguan yang perlu diukur.',
    coreQuestions: {
      howItWorks: 'Material mengalir dari input melalui proses serial/paralel dengan jumlah WIP terkendali menuju output barang jadi.',
      potentialIssues: 'WIP menumpuk (overproduction lokal), waktu tunggu membengkak, atau stasiun hilir menganggur.',
      howPeEvaluates: 'Memetakan titik antrean, menghitung jumlah WIP, dan menghubungkannya dengan throughput menggunakan Hukum Little.',
    },
    pillars: [
      { label: 'Flow Visibility', insight: 'Tumpukan barang setengah jadi menandakan aliran tidak seimbang.' },
      { label: 'Little’s Law', insight: 'Memangkas WIP berlebih langsung memperpendek Lead Time.' },
      { label: 'Synchronization', insight: 'Jalur paralel harus tiba di titik temu sesuai irama kebutuhan.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Antrean Kabinet Pra-Foaming Naik 2× Lipat',
      situation: 'Stok kabinet antre naik dari 20 unit menjadi 40 unit, sementara mesin foaming tetap memproses 20 unit/jam.',
      steps: [
        'Hitung dampak waktu tunggu dengan Little’s Law: naik dari 20 ÷ 20 = 1,0 jam menjadi 40 ÷ 20 = 2,0 jam.',
        'Periksa fakta: apakah jalur kabinet berjalan melebihi jadwal atau mesin foaming melambat?',
        'Sampaikan angka perbandingan tersebut kepada pembimbing untuk menyelaraskan ritme kedua jalur.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Membaca Aliran & WIP',
    instruction: 'Uji pemahamanmu mengenai sistem produksi, aliran push/pull, dan dampak WIP.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-01-p1',
        prompt: 'Di sebuah lini, WIP meningkat dari 30 unit menjadi 60 unit sementara throughput tetap 20 unit/jam. Apa yang terjadi pada rata-rata Lead Time?',
        hint: 'Gunakan Little’s Law: Lead Time = WIP ÷ Throughput.',
        options: [
          {
            id: 'a',
            label: 'Tetap 1,5 jam karena kecepatan mesin tidak berubah',
            feedback: 'Kurang tepat. Meski kecepatan proses tetap, antrean yang 2× lebih panjang membuat tiap unit harus menunggu lebih lama.',
          },
          {
            id: 'b',
            label: 'Naik dua kali lipat dari 1,5 jam menjadi 3,0 jam',
            feedback: 'Tepat! 30 ÷ 20 = 1,5 jam naik menjadi 60 ÷ 20 = 3,0 jam karena WIP berlipat ganda.',
          },
          {
            id: 'c',
            label: 'Turun menjadi 0,75 jam karena stok lebih melimpah',
            feedback: 'Terbalik. Stok antre berlebih tidak mempercepat aliran, justru menambah waktu tunggu.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l3-01-p2',
        prompt: 'Apa keuntungan utama sistem pull dibanding push saat terjadi gangguan singkat di stasiun hilir?',
        options: [
          {
            id: 'a',
            label: 'Membatasi penumpukan WIP agar cacat dan antrean tidak terus bertambah',
            feedback: 'Benar! Pada sistem pull, proses hulu berhenti mengisi saat buffer hilir mencapai batas maksimum.',
          },
          {
            id: 'b',
            label: 'Membuat mesin hulu boleh memproduksi tanpa batas supaya operator sibuk',
            feedback: 'Itu justru ciri sistem push yang memicu overproduction dan lantai penuh sesak.',
          },
          {
            id: 'c',
            label: 'Menghilangkan kebutuhan perawatan mesin sama sekali',
            feedback: 'Tidak tepat. Sistem pull mengatur aliran material, bukan menggantikan Preventive Maintenance.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-01-p3',
        prompt: 'Mengapa terlalu banyak WIP di antara dua stasiun bisa menyembunyikan masalah kualitas?',
        options: [
          {
            id: 'a',
            label: 'Karena produk rusak langsung berubah warna otomatis di troli',
            feedback: 'Tidak masuk akal secara teknis. Masalahnya ada pada jeda waktu deteksi.',
          },
          {
            id: 'b',
            label: 'Karena cacat dari hulu baru ketahuan lama setelah banyak unit terlanjur diproduksi',
            feedback: 'Tepat! Semakin lama waktu tunggu antar stasiun, semakin besar batch yang terlanjur terdampak sebelum cacat ditemukan.',
          },
          {
            id: 'c',
            label: 'Karena WIP selalu membuat kecepatan QC naik dua kali lipat',
            feedback: 'Sebaliknya, tumpukan WIP menyulitkan pelacakan sumber masalah dan memakan ruang inspeksi.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Sistem produksi memadukan aliran serial, paralel, dan konvergen dari Input menuju Output.',
    'Little’s Law (Lead Time = WIP ÷ Throughput) membuktikan bahwa menumpuk WIP memperpanjang waktu tunggu.',
    'Batasi buffer secara visual dan utamakan keselarasan aliran (pull) daripada sekadar terus memproduksi (push).',
  ],
  knowledgePreview: [
    {
      kind: 'Sebab–Akibat',
      question: 'Jika ada 45 unit WIP mengantre di depan mesin yang memproses 15 unit/jam, berapa rata-rata waktu tunggu 1 unit?',
      hint: 'Lead Time = 45 ÷ 15 = 3,0 jam.',
    },
  ],
};

export default content;

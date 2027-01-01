import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-02',
  lessonType: 'conceptual',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'cabinet-cross-section',
  diagramCaption:
    'Referensi lapisan material dinding kulkas (Teori Manufaktur Umum): lembaran baja luar, busa insulasi polyurethane, dan dinding plastik dalam. Bukan gambar spesifikasi ketebalan resmi PMI.',
  visualGallery: [
    {
      key: 'cabinet-cross-section',
      label: 'Lapisan Material Kabinet',
      caption: 'Diagram referensi susunan material utama: outer steel sheet, polyurethane foam, dan inner plastic liner.',
    },
  ],
  tldr: [
    'Pabrik kulkas memadukan lima kelompok bahan utama: baja lembaran, plastik HIPS/ABS, kimia busa PU (polyol + MDI), pipa tembaga/aluminium, dan refrigeran.',
    'Setiap bahan dipilih karena sifatnya saling melengkapi — baja untuk kekuatan luar, plastik untuk higienis dalam, PU untuk menahan panas.',
    'Kualitas bahan baku di gudang masuk (incoming) sangat menentukan kelancaran mesin press, thermoforming, dan foaming.',
  ],
  analogy: {
    title: 'Jaket Musim Dingin Berlapis',
    text: 'Kulkas mirip jaket musim dingin: kulit luar kuat menahan angin (baja), lapisan tengah empuk menahan panas tubuh (busa PU), dan furing dalam lembut mudah dibersihkan (plastik HIPS/ABS).',
  },
  objectives: [
    'Mengenali kelompok bahan baku utama pembuatan kulkas dan perannya masing-masing.',
    'Menjelaskan alasan umum penggunaan baja lembaran (pre-painted/galvanized), plastik HIPS/ABS, serta busa PU.',
    'Memahami pentingnya memisahkan fakta teori umum dari spesifikasi grade internal pabrik.',
  ],
  introduction: [
    'Setelah tahu fungsi tiap bagian kulkas, pertanyaan berikutnya adalah: terbuat dari bahan apa bagian-bagian itu? Salah memilih atau salah menyimpan bahan baku bisa memicu cacat berantai di hampir semua lini produksi.',
    'Catatan penting: seluruh nama material pada materi ini adalah contoh umum industri kulkas yang tercatat pada referensi repositori — bukan daftar grade, ketebalan, atau rasio formula rahasia PMI.',
  ],
  glossary: [
    {
      term: 'Pre-painted / Galvanized Steel Sheet',
      idMeaning: 'Lembaran baja berlapis pelindung karat atau cat dasar/akhir dari pabrik baja.',
      example: 'Digunakan untuk panel luar kabinet dan pintu agar kuat sekaligus tahan korosi.',
    },
    {
      term: 'HIPS / ABS Sheet',
      idMeaning: 'Lembaran plastik termoplastik (High Impact Polystyrene / Acrylonitrile Butadiene Styrene) yang melunak saat dipanaskan.',
      example: 'Umum dipakai untuk inner liner dan inner door karena ringan, tahan lembap, dan mudah dicetak vakum.',
    },
    {
      term: 'Polyol & MDI',
      idMeaning: 'Dua kelompok bahan kimia cair utama yang bereaksi membentuk busa insulasi polyurethane (PU).',
      example: 'Dicampur di kepala injeksi saat mengisi rongga kabinet dan pintu.',
    },
    {
      term: 'Copper / Aluminium Tubing',
      idMeaning: 'Pipa logam penghantar refrigeran yang tahan tekanan dan mudah menghantarkan panas.',
      example: 'Dipakai pada sirkuit kondensor, evaporator, dan sambungan ke kompresor.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Lima Kelompok Bahan Baku Utama',
      paragraphs: [
        'Tabel berikut merangkum peran masing-masing material berdasarkan teori manufaktur peralatan rumah tangga secara umum:',
      ],
      comparisonTable: {
        headers: ['Kelompok Material', 'Contoh pada Referensi Umum', 'Alasan Dipilih', 'Dipakai di Bagian'],
        rows: [
          ['Lembaran Baja', 'Pre-painted / galvanized steel sheet', 'Kaku, kuat menahan benturan, dan tahan karat', 'Outer cabinet & panel pintu'],
          ['Lembaran Plastik', 'HIPS / ABS sheet', 'Ringan, higienis, tahan lembap, mudah dibentuk panas', 'Inner liner & inner door'],
          ['Kimia Insulasi', 'Polyol + MDI (polyurethane)', 'Hantar panas rendah dan merekatkan dinding', 'Rongga dinding kabinet & pintu'],
          ['Pipa Pendingin', 'Copper / aluminium tubing', 'Konduktivitas panas baik dan rapat terhadap gas', 'Kondensor, evaporator, jalur pipa'],
          ['Fluida Kerja', 'Refrigeran', 'Menyerap dan melepas panas lewat perubahan fase', 'Sirkuit tertutup cooling system'],
        ],
      },
    },
    {
      heading: 'Batas Sumber: Umum vs Spesifik Pabrik',
      paragraphs: [
        'Dalam belajar teknik produksi, biasakan disiplin memisahkan jenis material umum dari angka spesifikasi internal. Ketebalan pelat baja, formulasi resin, merek cat, rasio campuran polyol dan MDI, serta jenis refrigeran spesifik per model adalah dokumen rahasia perusahaan dan tidak diasumsikan di sini.',
      ],
    },
  ],
  workflow: [],
  machines: [],
  industrialApplication: [
    'Pemeriksaan bahan masuk (incoming inspection) mencegah pelat bergores, plastik lembap/berdebu, atau pipa tertekuk masuk ke lini.',
    'Penanganan lembaran pre-painted steel membutuhkan perlindungan ekstra supaya lapisan cat tidak rusak sebelum jadi pintu.',
    'Stok bahan kimia PU dan refrigeran memerlukan penyimpanan terkontrol sesuai aturan K3 serta jadwal rotasi agar mutu tetap stabil.',
  ],
  panasonicContext: {
    pmiNote:
      'Alur historis PMI (Hedi Nata, 2018/2019) memisahkan jalur lembaran plastik dan logam sejak awal sebelum bertemu di kabinet dan perakitan akhir.',
    generalNote:
      'Pengelompokan baja pre-painted/galvanized, plastik HIPS/ABS, polyol + MDI, pipa tembaga/aluminium, dan refrigeran merujuk pada teori manufaktur umum.',
    limitationNote:
      'Grade baja, ketebalan pelat, rasio campuran polyol–MDI, serta kode refrigeran aktual per model PMI tidak dicantumkan karena bukan data publik.',
  },
  defects: [
    {
      name: 'Kontaminasi / Goresan Permukaan Bahan Baku',
      appearance: 'Bintik kotor, goresan cat pada lembaran baja, atau debu/goresan pada lembaran plastik sebelum proses.',
      causes: 'Pelindung lembaran robek saat bongkar muat atau area penyimpanan terbuka terhadap debu.',
      impact: 'Cacat terbawa hingga produk jadi karena goresan pintu tidak hilang setelah perakitan.',
      inspection: 'Inspeksi visual sampel lot saat penerimaan material di gudang incoming.',
      prevention: 'Terapkan penutupan rapat palet, alas lunak saat pengangkutan, dan prinsip 5S area bahan baku.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Pipa Tembaga / Aluminium Tertekuk (Kinked)',
      appearance: 'Penampang pipa gepeng atau retak halus pada gulungan/potongan material.',
      causes: 'Tertindih barang lain atau ditarik tanpa gulungan penyangga yang sesuai.',
      impact: 'Aliran refrigeran terhambat atau muncul potensi kebocoran di sirkuit tertutup.',
      inspection: 'Cek fisik kelurusan dan permukaan pipa sebelum dikirim ke lini perakitan.',
      prevention: 'Pisahkan rak pipa dari komponen berat dan gunakan kemasan pengikat standar.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Masalah bahan baku di gudang sering menyamar sebagai masalah mesin di lini produksi. PE selalu memeriksa nomor lot material ketika angka reject melonjak tiba-tiba.',
    pillars: [
      { label: 'Lot Traceability', insight: 'Catat batch lembaran baja atau plastik agar cacat berulang mudah dikaitkan ke pemasok.' },
      { label: 'Proteksi Awal', insight: 'Melindungi permukaan bahan di gudang jauh lebih murah daripada memperbaiki pintu jadi.' },
    ],
    scenario: {
      title: 'Skenario: Reject Sudut Retak Muncul Serempak di Awal Shift',
      situation: 'Setelah pergantian palet lembaran plastik baru, operator melaporkan peningkatan retak pada liner meski setelan mesin tidak berubah.',
      steps: [
        'Catat nomor lot lembaran plastik lama dan baru yang dipakai pada hari tersebut.',
        'Periksa kondisi penyimpanan palet (apakah berdebu, lembap, atau melengkung).',
        'Laporkan perbedaan data ke pembimbing dan tim QC Incoming untuk verifikasi material.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Memilih & Memahami Bahan Baku',
    instruction: 'Jawab pertanyaan singkat berikut berdasarkan peran tiap material kulkas.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-02-p1',
        prompt: 'Mengapa lembaran plastik seperti HIPS atau ABS lazim dipilih untuk inner liner kulkas dibanding baja polos?',
        options: [
          {
            id: 'a',
            label: 'Lebih ringan, tahan lembap, mudah dibentuk lewat thermoforming, dan lebih baik sebagai isolator panas',
            feedback: 'Benar! Plastik HIPS/ABS tidak berkarat terhadap uap dingin dan mudah dicetak menjadi dudukan rak.',
          },
          {
            id: 'b',
            label: 'Lebih kuat menahan benturan struktural dibanding rangka baja luar',
            feedback: 'Kurang tepat — fungsi kekuatan rangka luar justru diemban oleh lembaran baja.',
          },
          {
            id: 'c',
            label: 'Untuk menghantarkan panas kompresor langsung ke bahan makanan',
            feedback: 'Salah — ruang penyimpanan makanan justru harus terlindung dari panas kompresor.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-02-p2',
        prompt: 'Jika ditanya berapa rasio campuran tepat polyol dan MDI yang dipakai di PMI saat ini, jawaban paling profesional adalah?',
        options: [
          {
            id: 'a',
            label: 'Menyebut angka tebakan agar terdengar menguasai materi',
            feedback: 'Tidak tepat — menebak parameter internal melanggar prinsip akurasi data teknik.',
          },
          {
            id: 'b',
            label: 'Menjelaskan bahwa polyol + MDI bereaksi membentuk busa PU secara teori umum, dan rasio spesifik pabrik bersifat internal',
            feedback: 'Tepat! PE selalu membedakan pengetahuan umum dari data terverifikasi milik perusahaan.',
          },
          {
            id: 'c',
            label: 'Mengatakan busa PU tidak memakai bahan kimia sama sekali',
            feedback: 'Salah — busa PU terbentuk dari reaksi komponen kimia cair seperti polyol dan MDI.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Lima bahan utama kulkas: baja lembaran, plastik HIPS/ABS, polyol + MDI untuk busa PU, pipa tembaga/aluminium, dan refrigeran.',
    'Cacat atau kontaminasi pada bahan baku dapat merembet ke seluruh lini forming, foaming, hingga inspeksi akhir.',
    'Selalu pisahkan nama material umum dari angka ketebalan, grade, atau rasio formula internal pabrik.',
  ],
};

export default content;

import type { KnowledgeQuestion } from '../types';

export const LEVEL_0_QUESTIONS: KnowledgeQuestion[] = [
  // ===================== l0-01: Introduction to Production Engineering =====================
  {
    id: 'q-l0-01-1',
    lessonId: 'l0-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam kerangka prioritas lantai pabrik SQCD, urutan yang tidak boleh dibalik adalah?',
    options: [
      {
        id: 'a',
        label: 'Speed → Quantity → Cost → Discipline',
        feedback:
          'Kurang tepat. SQCD bukan singkatan dari Speed maupun Quantity.',
      },
      {
        id: 'b',
        label: 'Safety → Quality → Cost → Delivery',
        feedback:
          'Tepat! Keselamatan kerja selalu berada di urutan pertama, diikuti mutu, biaya, lalu ketepatan kirim.',
      },
      {
        id: 'c',
        label: 'Delivery → Cost → Quality → Safety',
        feedback:
          'Terbalik. Mengejar jadwal kirim dan biaya dengan mengorbankan keselamatan serta mutu sangat berisiko.',
      },
      {
        id: 'd',
        label: 'Quality → Safety → Delivery → Cost',
        feedback:
          'Hampir tepat, tetapi Safety selalu harus mendahului Quality sebagai syarat mutlak bekerja.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Urutan baku SQCD menempatkan Safety sebagai prioritas tertinggi, dilanjutkan Quality, Cost, dan Delivery.',
  },
  {
    id: 'q-l0-01-2',
    lessonId: 'l0-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Tim manakah yang berfokus mengukur data proses, menemukan bottleneck, dan merancang peningkatan efisiensi sistem?',
    options: [
      {
        id: 'a',
        label: 'Produksi / Operator',
        feedback:
          'Produksi berfokus menjalankan perakitan harian sesuai SOP dan target shift.',
      },
      {
        id: 'b',
        label: 'Quality Control (QC)',
        feedback:
          'QC berfokus memeriksa mutu produk dan menahan unit yang tidak lolos standar.',
      },
      {
        id: 'c',
        label: 'Maintenance',
        feedback:
          'Maintenance berfokus merawat keandalan dan memperbaiki fisik mesin.',
      },
      {
        id: 'd',
        label: 'Production Engineering (PE)',
        feedback:
          'Tepat! PE berperan menganalisis dan meningkatkan sistem proses berbasis data.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'PE berbeda dari Produksi, QC, dan Maintenance karena fokus utamanya adalah evaluasi dan peningkatan sistem proses secara menyeluruh.',
  },
  {
    id: 'q-l0-01-3',
    lessonId: 'l0-01',
    kind: 'Skenario PE',
    prompt:
      'Saat mencatat laporan observasi di lapangan (Genba), manakah kalimat yang memisahkan fakta dari asumsi?',
    options: [
      {
        id: 'a',
        label: 'Conveyor berhenti 3 kali dengan total durasi tercatat 30 menit antara pukul 10:00–10:45.',
        feedback:
          'Tepat! Pernyataan ini memuat jumlah kejadian, waktu, dan durasi terukur yang bisa diverifikasi.',
      },
      {
        id: 'b',
        label: 'Pasti motor conveyor sudah rusak parah sehingga target shift meleset.',
        feedback:
          'Ini adalah asumsi penyebab tanpa bukti pemeriksaan teknis maupun angka terukur.',
      },
      {
        id: 'c',
        label: 'Operator di jalur tersebut kelihatannya kurang teliti hari ini.',
        feedback:
          'Menilai orang secara subjektif bukan fakta proses yang profesional.',
      },
      {
        id: 'd',
        label: 'Lini hari ini terasa berjalan agak lambat dari biasanya.',
        feedback:
          'Kata "terasa agak lambat" terlalu kabur tanpa angka perbandingan atau satuan waktu.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Catatan Genba yang baik selalu berupa fakta terukur (frekuensi, waktu, durasi) dan terpisah dari dugaan penyebab.',
  },

  // ===================== l0-02: Manufacturing Environment =====================
  {
    id: 'q-l0-02-1',
    lessonId: 'l0-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa pabrik manufaktur kulkas membangun sub-lini Inner Liner plastik, kabinet logam, dan pintu secara paralel?',
    options: [
      {
        id: 'a',
        label: 'Agar pemeriksaan kualitas di setiap tahap dapat dihilangkan.',
        feedback:
          'Salah. Tiap sub-lini justru memerlukan inspeksi agar cacat tidak terbawa ke perakitan akhir.',
      },
      {
        id: 'b',
        label: 'Agar seluruh material bisa diproses dengan satu mesin yang sama.',
        feedback:
          'Keliru. Lembaran plastik dan lembaran baja membutuhkan jenis mesin pembentukan yang berbeda.',
      },
      {
        id: 'c',
        label: 'Agar sub-komponen dikerjakan bersamaan sehingga waktu tunggu lebih singkat sebelum bertemu di perakitan.',
        feedback:
          'Tepat! Alur paralel memangkas total waktu tunggu dibanding memproduksi seluruh bagian secara berurutan.',
      },
      {
        id: 'd',
        label: 'Agar antrean WIP selalu menumpuk maksimal sebelum Final Assembly.',
        feedback:
          'Tidak tepat. Penumpukan WIP justru memperlambat waktu tunggu dan meningkatkan risiko benturan.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Pada alur paralel, beberapa sub-proses berjalan serentak sebelum menyatu di perakitan kabinet dan Final Assembly.',
  },
  {
    id: 'q-l0-02-2',
    lessonId: 'l0-02',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Jika jalur kabinet sudah selesai 100 unit tetapi jalur pintu baru menyediakan 75 set untuk Final Assembly, apa dampak langsung yang terjadi?',
    options: [
      {
        id: 'a',
        label: 'Final Assembly tetap dapat menyelesaikan 100 kulkas utuh tanpa kendala.',
        feedback:
          'Tidak mungkin, karena setiap kulkas membutuhkan pasangan pintu sebelum dirakit utuh.',
      },
      {
        id: 'b',
        label: '25 unit kabinet tertahan menjadi WIP dan perakitan akhir tertahan menunggu pintu.',
        feedback:
          'Tepat! Ketidaksinkronan jalur paralel langsung memunculkan tumpukan WIP dan waktu tunggu di titik temu.',
      },
      {
        id: 'c',
        label: 'Kecepatan jalur kabinet sebaiknya terus digandakan supaya antrean bertambah besar.',
        feedback:
          'Justru memperparah penumpukan barang setengah jadi dan menyempitkan jalur kerja aman.',
      },
      {
        id: 'd',
        label: 'Bahan baku baja otomatis berubah menjadi pintu plastik.',
        feedback:
          'Tidak masuk akal; tiap cabang memproses komponen yang berbeda.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Dalam sistem paralel, output di titik temu dibatasi oleh sub-lini yang paling lambat memasok komponen.',
  },
  {
    id: 'q-l0-02-3',
    lessonId: 'l0-02',
    kind: 'Skenario PE',
    prompt:
      'Bagaimana cara yang benar memperlakukan informasi publik tentang pabrik induk (mother factory) Kusatsu di Jepang?',
    options: [
      {
        id: 'a',
        label: 'Mengutipnya sebagai SOP aktif harian di PT Panasonic Manufacturing Indonesia.',
        feedback:
          'Keliru. Artikel publik pabrik di negara lain bukan prosedur resmi pabrik lokal.',
      },
      {
        id: 'b',
        label: 'Mengasumsikan seluruh merek mesin dan tingkat otomasi Kusatsu pasti identik di Indonesia.',
        feedback:
          'Tidak tepat. Spesifikasi mesin antar pabrik tidak boleh diasumsikan sama tanpa verifikasi.',
      },
      {
        id: 'c',
        label: 'Mengabaikan label sumber dan mencampurnya langsung dengan data historis lokal.',
        feedback:
          'Mencampur sumber mengurangi kredibilitas dan menimbulkan salah asumsi.',
      },
      {
        id: 'd',
        label: 'Menggunakannya sebatas konteks filosofi kualitas global dan membedakannya dari fakta pabrik lokal.',
        feedback:
          'Tepat! Pemisahan kategori sumber (PMI historis, Panasonic Global, teori umum) wajib dijaga.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'Engineer harus disiplin memisahkan catatan historis lokal, referensi global, dan teori manufaktur umum.',
  },

  // ===================== l0-03: Learning Lab Orientation =====================
  {
    id: 'q-l0-03-1',
    lessonId: 'l0-03',
    kind: 'Pemahaman Konsep',
    prompt:
      'Berapa ambang nilai minimum pada evaluasi Assessment agar sebuah materi atau level dinilai dikuasai dengan baik?',
    options: [
      {
        id: 'a',
        label: '50%',
        feedback:
          '50% masih belum cukup kuat sebagai bekal melanjutkan ke simulasi kasus kerja.',
      },
      {
        id: 'b',
        label: '70%',
        feedback:
          'Tepat! Ambang 70% memastikan fondasi konsep cukup mantap sebelum naik ke level berikutnya.',
      },
      {
        id: 'c',
        label: '100%',
        feedback:
          'Terlalu tinggi sebagai ambang minimum; target lulus standar platform ini adalah 70%.',
      },
      {
        id: 'd',
        label: 'Tidak ada target nilai sama sekali.',
        feedback:
          'Kurang tepat. Platform menggunakan ambang 70% untuk menjaga mutu pemahaman.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Evaluasi pemahaman di Learning Lab menetapkan ambang lulus 70% sebagai indikator kesiapan ke tahap berikutnya.',
  },
  {
    id: 'q-l0-03-2',
    lessonId: 'l0-03',
    kind: 'Skenario PE',
    prompt:
      'Saat ingin mengingat cepat perbedaan rumus Takt Time dan Cycle Time sebelum simulasi, halaman mana yang paling tepat dibuka?',
    options: [
      {
        id: 'a',
        label: 'Settings',
        feedback:
          'Halaman Settings hanya dipakai untuk mengatur preferensi tampilan dan tema.',
      },
      {
        id: 'b',
        label: 'Simulasi Work Order',
        feedback:
          'Simulasi tersebut berfokus pada pengelolaan tiket perawatan, bukan rangkuman rumus.',
      },
      {
        id: 'c',
        label: 'Pocket Guide',
        feedback:
          'Tepat! Pocket Guide berfungsi sebagai referensi saku cepat untuk rumus inti, KPI, dan istilah.',
      },
      {
        id: 'd',
        label: 'Mulai ulang dari halaman pertama Level 0',
        feedback:
          'Tidak efisien bila Anda hanya butuh mengecek cepat satu rumus yang sudah dipelajari.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Pocket Guide dirancang khusus sebagai lembar ringkasan cepat agar pelajar dapat mengecek rumus dan istilah kapan saja.',
  },
  {
    id: 'q-l0-03-3',
    lessonId: 'l0-03',
    kind: 'Pemahaman Konsep',
    prompt:
      'Langkah belajar paling efektif jika skor kuis pertama pada sebuah level masih di bawah 70% adalah?',
    options: [
      {
        id: 'a',
        label: 'Membuka ulasan jawaban salah, mempelajari ulang topik terkait, lalu mengulang evaluasi.',
        feedback:
          'Tepat! Umpan balik dari jawaban keliru membantu menambal celah pemahaman secara terarah.',
      },
      {
        id: 'b',
        label: 'Menghafal huruf kunci jawaban tanpa membaca penjelasannya.',
        feedback:
          'Menghafal huruf tidak membantu saat menghadapi skenario baru di simulasi maupun dunia kerja.',
      },
      {
        id: 'c',
        label: 'Melewati evaluasi dan langsung membuka seluruh simulasi Level 5.',
        feedback:
          'Tidak disarankan karena Level 5 membutuhkan penguasaan konsep dari level sebelumnya.',
      },
      {
        id: 'd',
        label: 'Menutup platform dan berhenti meninjau bagian yang keliru.',
        feedback:
          'Tanpa meninjau kesalahan, pola kekeliruan yang sama akan terus berulang.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pola Pahami → Coba → Evaluasi memanfaatkan ulasan jawaban salah agar pemahaman benar-benar menguat.',
  },

  // ===================== l0-04: Learning Roadmap =====================
  {
    id: 'q-l0-04-1',
    lessonId: 'l0-04',
    kind: 'Pemahaman Konsep',
    prompt:
      'Level mana saja yang menjadi prasyarat langsung sebelum memasuki Level 4 (Production Control & Maintenance)?',
    options: [
      {
        id: 'a',
        label: 'Hanya Level 1 (Refrigerator Manufacturing).',
        feedback:
          'Kurang tepat. Level 4 terutama memadukan pemahaman mesin/safety dan metrik analisis PE.',
      },
      {
        id: 'b',
        label: 'Level 2 (Mesin & Otomasi) dan Level 3 (Dasar PE & KPI).',
        feedback:
          'Tepat! Kontrol produksi dan maintenance bertumpu pada pemahaman mesin/safety (L2) serta downtime/KPI (L3).',
      },
      {
        id: 'c',
        label: 'Level 5 (Workplace Application).',
        feedback:
          'Terbalik. Level 5 adalah puncak yang membutuhkan Level 3 dan Level 4.',
      },
      {
        id: 'd',
        label: 'Tidak ada prasyarat sama sekali.',
        feedback:
          'Kurang tepat; tanpa dasar L2 dan L3, konsep dashboard dan MTBF/MTTR akan sulit dipahami.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Dalam roadmap 6 level, Level 4 mensyaratkan Level 2 dan Level 3 terlebih dahulu.',
  },
  {
    id: 'q-l0-04-2',
    lessonId: 'l0-04',
    kind: 'Pemahaman Konsep',
    prompt:
      'Berapa total lesson yang tersusun di dalam roadmap 6 level (Level 0 sampai Level 5)?',
    options: [
      {
        id: 'a',
        label: '26 lesson',
        feedback:
          '26 adalah jumlah kurikulum lama sebelum diperluas menjadi 6 level terstruktur.',
      },
      {
        id: 'b',
        label: '40 lesson',
        feedback:
          'Kurang tepat. Total lesson saat ini lebih banyak untuk menutup fondasi hingga simulasi kerja.',
      },
      {
        id: 'c',
        label: '55 lesson',
        feedback:
          'Tepat! 4 (L0) + 11 (L1) + 11 (L2) + 11 (L3) + 12 (L4) + 6 (L5) = 55 lesson.',
      },
      {
        id: 'd',
        label: '80 lesson',
        feedback:
          'Terlalu tinggi. Jumlah lesson pada roadmap saat ini adalah 55 lesson.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Roadmap terdiri atas 4 + 11 + 11 + 11 + 12 + 6 = 55 lesson yang saling berkesinambungan.',
  },
  {
    id: 'q-l0-04-3',
    lessonId: 'l0-04',
    kind: 'Skenario PE',
    prompt:
      'Apa tujuan utama menutup perjalanan belajar dengan Level 5 (Workplace Application & Case Studies)?',
    options: [
      {
        id: 'a',
        label: 'Melatih mahasiswa membongkar mesin industri secara mandiri tanpa pendamping.',
        feedback:
          'Salah. PE Intern dilarang membongkar atau mengoperasikan mesin produksi secara mandiri.',
      },
      {
        id: 'b',
        label: 'Menghafal seluruh definisi teknis kata demi kata tanpa praktik.',
        feedback:
          'Tidak tepat. Level 5 justru berfokus pada penerapan kasus kerja nyata, bukan hafalan teks.',
      },
      {
        id: 'c',
        label: 'Menggantikan seluruh pelatihan resmi keselamatan di pabrik.',
        feedback:
          'Salah. Simulasi daring tidak pernah menggantikan induksi K3 resmi perusahaan.',
      },
      {
        id: 'd',
        label: 'Menjembatani teori Level 0–4 ke dalam 6 simulasi kerja nyata seperti dashboard, Work Order, observasi, laporan, dan Kaizen.',
        feedback:
          'Tepat! Level 5 melatih keputusan berbasis data dan batas kewenangan PE Intern.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'Level 5 mengubah teori menjadi latihan keputusan nyata dalam 6 simulasi kerja sintetis.',
  },
];

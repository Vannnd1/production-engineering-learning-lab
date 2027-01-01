import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-01',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-control-cycle',
  diagramCaption:
    'Siklus tertutup Production Control: menyelaraskan rencana (Plan), pemantauan, deteksi deviasi, dan tindak lanjut lintas shift.',
  secondaryDiagramKey: 'production-gantt',
  secondaryDiagramCaption:
    'Contoh Gantt Chart jadwal shift yang menyatukan blok produksi, waktu changeover, dan slot Preventive Maintenance (PM).',
  visualGallery: [
    {
      key: 'production-control-cycle',
      label: 'Siklus Production Control',
      caption: 'Loop tertutup: Rencana → Siapkan 4M → Eksekusi Lini → Pantau Deviasi → Koreksi Cepat.',
    },
    {
      key: 'production-gantt',
      label: 'Gantt Chart & Changeover',
      caption: 'Pengaturan urutan model, jendela ganti cetakan/setup (changeover), dan slot PM pada satu jadwal shift.',
    },
  ],
  tldr: [
    'Production Planning menyusun rencana sebelum shift (MPS → MRP → Daily Schedule); Production Control mengawal pelaksanaannya agar tetap sesuai target.',
    'Urutan model yang rapi pada Gantt Chart menekan kehilangan waktu changeover dan menjaga slot Preventive Maintenance (PM) tidak tergeser.',
    'Kesiapan 4M (Man, Machine, Material, Method) wajib dicek sebelum shift mulai agar lini tidak berhenti menunggu komponen.',
  ],
  analogy: {
    title: 'Konduktor Orkestra & Jadwal Kereta',
    text: 'Semua musisi (operator) dan instrumen (mesin) boleh hebat, tetapi tanpa jadwal dan konduktor yang menyelaraskan kapan tiap bagian masuk, jalur paralel di pabrik mudah bertabrakan dan saling menunggu.',
  },
  objectives: [
    'Membedakan peran Production Planning dan Production Control dalam siklus operasi harian.',
    'Menjelaskan hierarki MPS (produk jadi), MRP (kebutuhan komponen), dan Daily Schedule.',
    'Menghitung dampak waktu changeover serta menjaga kesiapan 4M dan slot PM di jadwal shift.',
  ],
  introduction: [
    'Bayangkan lini sudah siap merakit 500 kulkas Model A, tetapi kompresor yang tiba dari gudang justru untuk Model B. Itulah alasan Production Planning dan Scheduling menjadi fondasi sebelum tombol Start shift ditekan.',
    'Setelah shift berjalan, rencana sebaik apa pun tetap bisa meleset karena material terlambat, mesin melambat, atau kualitas turun. Di titik itulah siklus Production Control mengambil peran: membandingkan rencana dengan aktual lalu mengoordinasikan respons cepat.',
  ],
  glossary: [
    {
      term: 'MPS (Master Production Schedule)',
      idMeaning: 'Rencana induk jumlah tiap model produk jadi yang harus selesai per minggu atau bulan.',
      example: 'Target minggu ini: 2.000 unit Model 2-Pintu dan 1.000 unit Model 1-Pintu.',
    },
    {
      term: 'MRP (Material Requirements Planning)',
      idMeaning: 'Perhitungan kebutuhan bahan baku dan komponen berdasarkan MPS serta struktur daftar komponen (BOM).',
      example: 'Dari 2.000 unit MPS, sistem menurunkan kebutuhan 2.000 kompresor dan 4.000 gasket pintu.',
    },
    {
      term: 'Changeover (Setup)',
      idMeaning: 'Waktu jeda untuk mengganti cetakan, material, dan program mesin saat berpindah antar model.',
      example: '5 kali changeover masing-masing 15 menit menghabiskan 75 menit waktu produksi.',
    },
    {
      term: 'Production Variance',
      idMeaning: 'Selisih antara hasil aktual dan target rencana (bisa bernilai positif atau negatif).',
      example: 'Target 500 unit dan aktual 420 unit menghasilkan variance −80 unit.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Planning vs Control & Pertimbangan Jadwal Shift',
      paragraphs: [
        'Jadwal yang realistis selalu memperhitungkan batas fisik lantai produksi — bukan hanya angka permintaan penjualan.',
      ],
      comparisonTable: {
        headers: ['Faktor Jadwal', 'Pengaruh Utama', 'Risiko Jika Diabaikan'],
        rows: [
          ['Permintaan & Tenggat', 'Menentukan prioritas model per minggu/hari', 'Keterlambatan kirim ke pelanggan'],
          ['Kapasitas Lini Efektif', 'Membatasi output realistis per shift', 'Target tidak tercapai & lembur berulang'],
          ['Kesiapan Material (MRP)', 'Memastikan kit komponen tiba sebelum mulai', 'Line stop akibat material shortage'],
          ['Changeover & Slot PM', 'Mengurangi waktu produksi tersedia bersih', 'PM tertunda & risiko salah label naik'],
        ],
      },
    },
    {
      heading: 'Cek Kesiapan 4M Sebelum Shift Dimulai',
      paragraphs: ['Rencana di atas kertas hanya bisa dijalankan mulus jika empat elemen dasar ini terverifikasi:'],
      bullets: [
        'Man: jumlah operator cukup, terampil di posnya, dan ada rencana pengganti bila ada yang absen.',
        'Machine: mesin dalam kondisi sehat, cetakan/tooling sesuai model, dan tidak bentrok dengan jadwal PM.',
        'Material: seluruh komponen untuk model pertama sudah tersedia di sisi lini (line-side kitting check).',
        'Method: instruksi kerja (SOP) dan label identitas model yang dijadwalkan sudah terpasang jelas.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Turunkan MPS & MRP ke Jadwal Harian',
      input: 'Target mingguan/bulanan dan BOM produk',
      process: 'Pecah target menjadi urutan model per shift dengan mengelompokkan model serupa dan menyisipkan slot PM serta changeover.',
      output: 'Gantt jadwal shift harian.',
    },
    {
      step: '2',
      title: 'Verifikasi Kesiapan 4M',
      input: 'Gantt jadwal shift',
      process: 'Konfirmasi operator, kesiapan mesin/tooling, kelengkapan kit material, dan dokumen standar kerja.',
      output: 'Jadwal layak rilis ke lini.',
    },
    {
      step: '3',
      title: 'Eksekusi & Kendali Jalur Paralel',
      input: 'Realisasi produksi per jam',
      process: 'Sinkronkan perubahan urutan model ke jalur paralel (mis. kabinet, liner plastik, pintu) agar komponen bertemu tepat waktu.',
      output: 'Aliran produksi sinkron & variance terkendali.',
    },
    {
      step: '4',
      title: 'Umpan Balik untuk Jadwal Berikutnya',
      input: 'Catatan aktual changeover, downtime, & output',
      process: 'Bandingkan durasi aktual terhadap rencana untuk mengoreksi asumsi kapasitas pada jadwal berikutnya.',
      output: 'Jadwal semakin akurat dan stabil.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Sebelum Shift Mulai',
      check: 'Kitting check kelengkapan material model pertama',
      standard: '100% komponen kritis tersedia di sisi lini tanpa salah varian',
    },
    {
      stage: 'Saat Pergantian Model',
      check: 'Line clearance label dan part model sebelumnya',
      standard: 'Tidak ada label atau komponen model lama tertinggal di meja kerja',
    },
    {
      stage: 'Review Jadwal Mingguan',
      check: 'Perbandingan slot PM terencana vs terlaksana',
      standard: 'Slot PM tetap tercantum jelas dalam Gantt dan tidak terhapus diam-diam',
    },
  ],
  machines: [
    {
      name: 'Sistem Penjadwalan & Kontrol Produksi (Konseptual)',
      function: 'Menyelaraskan target, urutan model, kesiapan 4M, dan jendela perawatan.',
      principle: 'Satu jadwal acuan tunggal (frozen short-term window) mencegah instruksi lisan yang saling bertentangan.',
      components: ['MPS/MRP', 'Gantt Chart harian', 'Checklist kesiapan 4M', 'Log realisasi changeover'],
      inputOutput: 'Input: permintaan & kapasitas nyata → Output: jadwal harian yang siap dieksekusi.',
      considerations: 'Setiap perubahan jadwal mendadak wajib diinformasikan ke seluruh jalur paralel terkait.',
    },
  ],
  industrialApplication: [
    'Mengelompokkan model dengan warna atau ukuran cetakan serupa untuk mengurangi frekuensi changeover besar.',
    'Menyisipkan slot Preventive Maintenance (PM) langsung ke Gantt Chart agar tim produksi dan maintenance tidak berebut waktu.',
    'Mengukur durasi aktual changeover untuk mengidentifikasi persiapan yang bisa dikerjakan saat mesin masih berjalan (konsep SMED).',
  ],
  panasonicContext: {
    generalNote:
      'Hierarki MPS/MRP, Gantt scheduling, SMED, dan kesiapan 4M adalah prinsip umum teknik manufaktur. Perangkat lunak ERP/PPIC serta format jadwal internal PMI tidak diasumsikan di sini.',
  },
  defects: [
    {
      name: 'Schedule Instability (Perubahan Jadwal Mendadak)',
      appearance: 'Operator bolak-balik mengganti tooling dan menyiapkan ulang label di tengah shift.',
      causes: 'Jadwal dirilis tanpa memastikan kesiapan material atau kapasitas efektif jalur paralel.',
      impact: 'Waktu changeover membengkak, komponen tidak sinkron di perakitan akhir, dan risiko salah label naik.',
      inspection: 'Catat jumlah perubahan urutan model mendadak dalam satu minggu.',
      prevention: 'Terapkan jendela beku (frozen window) jangka pendek dan wajibkan cek 4M sebelum jadwal dirilis.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Line Stop Akibat Material Shortage',
      appearance: 'Mesin sehat dan operator siap, tetapi lini berhenti menunggu komponen dari gudang.',
      causes: 'Kesalahan hitung stok MRP, keterlambatan suplai, atau tidak ada kitting check sebelum shift.',
      impact: 'Kerugian Availability besar padahal bisa dicegah di tahap perencanaan.',
      inspection: 'Verifikasi ketersediaan komponen kritis minimal satu shift sebelum jadwal berjalan.',
      prevention: 'Jaga safety stock komponen kritis dan koordinasi rutin PPIC dengan gudang.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Production Engineering membantu tim perencanaan membuat jadwal yang realistis dengan menyediakan data kapasitas aktual, durasi changeover nyata, dan analisis risiko jalur paralel.',
    pillars: [
      { label: 'Frozen Window', insight: 'Menjaga jadwal jangka pendek tetap stabil menekan salah pasang dan pemborosan setup.' },
      { label: 'Cut Changeover', insight: 'Persiapkan cetakan dan alat di luar mesin selagi produksi berjalan (external setup).' },
      { label: 'PM Respect', insight: 'Jadwal yang mengabaikan slot PM akhirnya rusak oleh breakdown mendadak.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: 5 Changeover Menguras 75 Menit Shift',
      situation: 'Dalam shift 450 menit, terjadi 5 kali ganti model masing-masing 15 menit karena operator baru mencari kunci dan cetakan setelah mesin berhenti.',
      steps: [
        'Hitung porsi kehilangan waktu: 75 ÷ 450 × 100% = 16,7% waktu produksi tersedia habis untuk setup.',
        'Catat aktivitas mana yang bisa dikerjakan sebelum mesin dimatikan (menyiapkan cetakan dan troli kunci).',
        'Usulkan pengelompokan model serupa (batching) dan evaluasi bersama supervisor untuk mengurangi jumlah pergantian.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Evaluasi Jadwal & Kesiapan 4M',
    instruction: 'Pilih keputusan terbaik sebagai PE Intern untuk dua situasi penjadwalan berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-01-p1',
        prompt: 'Minggu depan jadwal produksi mencakup 2.000 unit Model 2-Pintu. Dokumen mana yang menerjemahkan target itu menjadi daftar kebutuhan 2.000 kompresor dan 4.000 gasket?',
        hint: 'Bedakan rencana produk jadi vs perhitungan kebutuhan komponen.',
        options: [
          { id: 'a', label: 'MPS (Master Production Schedule)', feedback: 'Kurang tepat. MPS hanya merencanakan jumlah produk jadi (unit kulkas), bukan rincian komponen.' },
          { id: 'b', label: 'MRP (Material Requirements Planning)', feedback: 'Tepat! MRP membaca MPS dan daftar komponen (BOM) untuk menghitung kebutuhan material.' },
          { id: 'c', label: 'Papan Hour-by-Hour', feedback: 'Kurang tepat. Papan per jam dipakai memantau eksekusi aktual saat shift berjalan.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l4-01-p2',
        prompt: 'Di tengah shift, ada usulan menukar urutan model pada lini kabinet tanpa memberi tahu lini pintu. Apa risiko paling serius?',
        options: [
          { id: 'a', label: 'Pintu dan kabinet yang bertemu di Final Assembly menjadi tidak cocok varian modelnya', feedback: 'Tepat! Pada manufaktur jalur paralel, perubahan mendadak memicu ketidaksinkronan komponen.' },
          { id: 'b', label: 'Waktu changeover otomatis berubah menjadi nol', feedback: 'Kurang tepat. Pergantian mendadak justru menambah waktu changeover.' },
          { id: 'c', label: 'Slot PM menjadi tidak perlu dijalankan lagi', feedback: 'Kurang tepat. Perubahan jadwal tidak menghilangkan kebutuhan perawatan mesin.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Planning menyusun rencana (MPS → MRP → Daily Schedule); Control memantau pelaksanaan aktual dan mengelola deviasi.',
    'Selalu verifikasi kesiapan 4M sebelum shift berjalan agar tidak terjadi line stop karena material atau tooling.',
    'Sisipkan waktu changeover realistis dan slot PM di Gantt Chart untuk menjaga kestabilan jadwal.',
    'Koordinasikan perubahan jadwal ke seluruh cabang jalur paralel.',
  ],
  knowledgePreview: [
    {
      kind: 'Pemahaman Konsep',
      question: 'Apa perbedaan utama fungsi MPS dan MRP?',
      hint: 'MPS berfokus pada produk jadi, sedangkan MRP menerjemahkannya ke kebutuhan komponen/bahan baku.',
    },
    {
      kind: 'Sebab–Akibat',
      question: 'Jika shift 450 menit kehilangan 5 × 15 menit untuk changeover, berapa persen kapasitas tersedia yang terpakai setup?',
      hint: '75 ÷ 450 × 100% = 16,7%.',
    },
  ],
};

export default content;

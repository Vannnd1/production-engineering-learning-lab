import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-04',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'data-collection-flow',
  diagramCaption:
    'Alur menjaga integritas data lantai pabrik: pencatatan di sumber (Capture), validasi konsistensi (Validate), rekonsiliasi silang (Reconcile), lalu siap dipakai laporan.',
  relatedLab: {
    label: 'LAB: Production Data Sandbox',
    to: '/interactive-lab/production-data-sandbox',
    description: 'Latih membersihkan, memvalidasi, dan merekonsiliasi data produksi sebelum dimasukkan ke laporan.',
  },
  tldr: [
    'Prinsip Garbage In, Garbage Out berlaku keras di pabrik: analisis Pareto dan OEE sebaik apa pun akan meleset jika logsheet awalnya tidak valid.',
    'Empat syarat data produksi yang sehat: Akurat, Lengkap, Tepat Waktu (real-time), dan Konsisten satuannya.',
    'Selalu lakukan rekonsiliasi dasar: Good + Defect = Actual, serta cocokkan silang counter HMI, catatan operator, dan serah terima gudang.',
  ],
  analogy: {
    title: 'Menyaring Air Sebelum Memasak',
    text: 'Sehebat apa pun resep dan koki (dashboard dan analis), jika bahan dasarnya keruh atau tercampur (data mentah kotor), hasil akhirnya tetap tidak bisa dipercaya.',
  },
  objectives: [
    'Menerapkan empat kriteria kualitas data produksi: akurat, lengkap, tepat waktu, dan konsisten.',
    'Melakukan rekonsiliasi angka sederhana (Good + Defect = Actual) dan cek silang lintas sumber.',
    'Menghindari kategori umum seperti "Lain-lain" mendominasi catatan downtime atau defect.',
  ],
  introduction: [
    'Di ruang rapat evaluasi produksi, sering kali separuh waktu habis hanya untuk berdebat: "Mengapa angka HMI 432 unit, tetapi laporan akhir shift menulis 420 unit?" Debat seperti ini terjadi ketika data tidak diverifikasi sejak sumbernya.',
    'Pengumpulan data yang disiplin bukan pekerjaan administratif semata — inilah pondasi yang membuat seluruh keputusan Production Engineering dan Maintenance dapat dipertanggungjawabkan.',
  ],
  glossary: [
    {
      term: 'Checksheet / Logsheet',
      idMeaning: 'Formulir terstruktur tempat operator atau leader mencatat unit, waktu henti, dan jenis cacat selama shift berjalan.',
      example: 'Memberi tanda tally setiap kali terjadi henti sensor dengan pilihan kode alasan baku.',
    },
    {
      term: 'Data Validation',
      idMeaning: 'Pemeriksaan kewajaran angka sebelum diolah (tidak negatif, satuan seragam, Good + Defect = Actual).',
      example: 'Menandai anomali bila total menit operasi ditambah downtime melebihi panjang shift.',
    },
    {
      term: 'Reconciliation (Rekonsiliasi)',
      idMeaning: 'Mencocokkan dua atau lebih sumber data independen untuk mendeteksi dan menjelaskan selisih.',
      example: 'Membandingkan counter HMI, lembar QC, dan jumlah unit yang diterima gudang.',
    },
    {
      term: 'Single Source of Truth',
      idMeaning: 'Definisi baku dan acuan angka yang disepakati bersama lintas departemen agar tidak ada versi ganda.',
      example: 'Menyepakati apakah unit rework dihitung sebagai Actual atau hanya setelah lolos QC ulang.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Empat Kriteria Data Produksi yang Valid',
      paragraphs: ['Gunakan tabel pemeriksaan cepat ini setiap kali menerima data mentah dari lantai produksi:'],
      comparisonTable: {
        headers: ['Kriteria', 'Arti Praktis', 'Contoh Pelanggaran Umum'],
        rows: [
          ['Akurat', 'Sesuai kondisi fisik sebenarnya', 'Angka dibulatkan sesuka hati atau disalin dari shift lalu'],
          ['Lengkap', 'Tidak ada kolom kode alasan/waktu kosong', 'Downtime 40 menit tercatat tanpa keterangan penyebab'],
          ['Tepat Waktu', 'Dicatat dekat saat kejadian berlangsung', 'Logsheet baru diisi mendadak 10 menit sebelum pulang'],
          ['Konsisten', 'Satuan & definisi seragam lintas shift', 'Shift A menulis menit, Shift B menulis jam tanpa label'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Capture (Tangkap di Sumber)',
      input: 'Kejadian produksi (unit selesai, stop, defect)',
      process: 'Catat secara langsung di checksheet atau HMI menggunakan kode standar dan satuan yang jelas.',
      output: 'Data mentah shift.',
    },
    {
      step: '2',
      title: 'Validate (Cek Kewajaran)',
      input: 'Data mentah shift',
      process: 'Periksa tidak ada nilai negatif, jam kosong, satuan campur aduk, dan pastikan Good + Defect = Actual.',
      output: 'Data lolos validasi dasar.',
    },
    {
      step: '3',
      title: 'Reconcile (Cocok Silang Sumber)',
      input: 'Log HMI, catatan operator, data QC, dan terima gudang',
      process: 'Telusuri bila terdapat selisih (mis. unit tertahan di rework atau sensor double-count) tanpa mengubah angka sembarangan.',
      output: 'Dataset bersih dan transparan untuk pelaporan.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Verifikasi Persamaan Dasar',
      check: 'Good Output + Defect = Actual Total',
      standard: 'Selisih = 0; bila tidak cocok, wajib dicatat alasannya sebelum masuk laporan',
    },
    {
      stage: 'Audit Kategori Alasan',
      check: 'Proporsi kategori "Lain-lain" pada log downtime/defect',
      standard: 'Dijaga rendah (idealnya < 10–15%); jika dominan, pecah menjadi kode spesifik',
    },
    {
      stage: 'Konsistensi Satuan',
      check: 'Label satuan waktu (menit vs jam) antar shift',
      standard: 'Seluruh baris dalam satu tabel memakai satuan seragam yang tertulis di header',
    },
  ],
  machines: [
    {
      name: 'Sistem Pengumpulan & Validasi Data (Umum)',
      function: 'Menghubungkan pencatatan manual/otomatis menjadi dataset yang siap dianalisis.',
      principle: 'Automasi membantu, namun aturan validasi dan definisi baku tetap harus jelas.',
      components: ['Checksheet standar', 'Counter PLC/HMI', 'Spreadsheet/database rekap dengan aturan cek'],
      inputOutput: 'Input: sinyal mesin & catatan lapangan → Output: data bersih terverifikasi.',
      considerations: 'Jaga kerahasiaan data internal saat bekerja di lingkungan pabrik nyata.',
    },
  ],
  industrialApplication: [
    'Menambahkan aturan cek otomatis (data validation / rumus selisih) pada template rekap shift agar salah ketik langsung terlihat.',
    'Menyelaraskan daftar kode alasan downtime yang singkat dan mudah dipahami operator baru.',
    'Merekam catatan selisih secara transparan alih-alih menimpa angka asli tanpa jejak audit.',
  ],
  panasonicContext: {
    generalNote:
      'Prinsip kualitas data dan rekonsiliasi berlaku umum di seluruh lingkungan manufaktur dan analisis Production Engineering.',
  },
  defects: [
    {
      name: 'Kategori "Lain-lain" Mendominasi Log Downtime',
      appearance: 'Hampir separuh total waktu henti di grafik Pareto masuk satu batang bernama "Lain-lain".',
      causes: 'Kode alasan kurang spesifik, tidak ada panduan ringkas, atau diisi terburu-buru.',
      impact: 'Analisis Pareto kehilangan fungsi prioritas karena akar masalah sebenarnya tersembunyi.',
      inspection: 'Hitung persentase menit yang memakai kategori umum dalam rekap mingguan.',
      prevention: 'Telusuri catatan mentah bersama operator lalu usulkan kode baru yang jelas dan ringkas.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Data Ganda / Tidak Sinkron Antar Sumber',
      appearance: 'Angka HMI, rekap lini, dan terima gudang berbeda tanpa penjelasan.',
      causes: 'Unit rework di-scan ulang oleh sensor counter atau masih berada di atas conveyor saat shift berganti.',
      impact: 'Rapat evaluasi habis memperdebatkan angka, bukan mencari solusi perbaikan.',
      inspection: 'Cocokkan silang angka lintas sumber setiap pergantian shift.',
      prevention: 'Tetapkan definisi cut-off jam shift dan cara pencatatan unit rework.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE Intern berlatar Informatika dapat memberi dampak cepat dengan merapikan struktur data, membangun validasi otomatis sederhana, dan memisahkan data terverifikasi dari dugaan.',
    pillars: [
      { label: 'Garbage In, Garbage Out', insight: 'Rapikan data sumber sebelum membuat grafik canggih.' },
      { label: 'Audit Trail', insight: 'Jangan pernah menghapus atau menimpa angka selisih tanpa catatan penjelas.' },
      { label: 'Clear Codes', insight: 'Kode alasan downtime yang jelas menghasilkan Pareto yang bisa langsung dipakai bertindak.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Selisih 12 Unit Antara HMI dan Rekap Shift',
      situation: 'Counter HMI mencatat 432 unit, tetapi laporan akhir shift hanya menulis 420 unit.',
      steps: [
        'Jangan mengubah salah satu angka hanya supaya tampak sama.',
        'Telusuri fisik bersama leader: apakah ada unit yang di-scan ulang setelah rework atau masih menunggu di jalur keluar?',
        'Catat temuan selisih 12 unit tersebut secara transparan pada kolom catatan laporan shift.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Menjaga Kualitas Data Produksi',
    instruction: 'Pilih tindakan paling tepat untuk dua kasus kualitas data berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-04-p1',
        prompt: 'Saat merekap downtime mingguan, ternyata 45% durasi tertulis sebagai kategori "Lain-lain". Apa langkah terbaik PE Intern?',
        options: [
          { id: 'a', label: 'Menghapus baris "Lain-lain" agar grafik terlihat bersih', feedback: 'Kurang tepat. Menghapus data menghilangkan hampir separuh waktu henti nyata.' },
          { id: 'b', label: 'Menelusuri catatan mentah/operator lalu mengusulkan kode alasan lebih spesifik ke pembimbing', feedback: 'Tepat! Mengurai kategori umum mengembalikan nilai analisis Pareto.' },
          { id: 'c', label: 'Membagi rata 45% tersebut ke kerusakan listrik', feedback: 'Kurang tepat. Itu memalsukan distribusi penyebab tanpa bukti lapangan.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l4-04-p2',
        prompt: 'Apa akibat langsung bila Shift A mencatat downtime dalam menit sementara Shift B dalam jam tanpa label satuan pada spreadsheet gabungan?',
        options: [
          { id: 'a', label: 'Total downtime dan nilai Availability akan meleset drastis saat dijumlahkan langsung', feedback: 'Tepat! Penjumlahan satuan berbeda merusak seluruh KPI turunan.' },
          { id: 'b', label: 'Spreadsheet akan otomatis mengonversi semua angka dengan benar tanpa rumus', feedback: 'Kurang tepat. Komputer hanya menjumlahkan angka mentah tanpa menebak satuan.' },
          { id: 'c', label: 'Tidak berpengaruh selama nama operator tertulis', feedback: 'Kurang tepat. Kesalahan satuan membuat metrik kehilangan makna.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Data produksi yang andal wajib akurat, lengkap, tepat waktu, dan konsisten satuannya.',
    'Selalu validasi persamaan dasar Good + Defect = Actual dan cocokkan silang antar sumber.',
    'Hindari kategori "Lain-lain" mendominasi log downtime atau defect agar Pareto tetap bermakna.',
  ],
  knowledgePreview: [
    {
      kind: 'Diagnosis',
      question: 'Mengapa Anda tidak boleh menimpa angka counter HMI agar sama dengan rekap manual sebelum mengecek fisiknya?',
      hint: 'Selisih adalah petunjuk nyata (rework, double-count, atau unit WIP) yang harus dijelaskan secara transparan.',
    },
  ],
};

export default content;

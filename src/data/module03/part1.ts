import type { LessonContent } from '../../types/learning';

export const MODULE_03_PART_1: LessonContent[] = [
  {
    lessonId: 'm03-l01',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'pe-sqcd',
    diagramCaption:
      'Konteks makro: Production Engineering mengelola seluruh aliran proses agar aman, bermutu, tepat waktu, dan efisien.',
    objectives: [
      'Menjelaskan peran utama Production Engineering (PE) di pabrik manufaktur.',
      'Membedakan fokus PE dari Operator Produksi, QC, dan Maintenance.',
      'Memahami bagaimana data lapangan diterjemahkan menjadi keputusan perbaikan.',
    ],
    introduction: [
      'Production Engineering (PE) adalah jembatan antara desain produk, mesin di lantai pabrik, dan target produksi harian. Tugas utamanya bukan sekadar mengejar jumlah unit, melainkan memastikan proses berjalan konsisten, aman, efisien, dan terus membaik.',
      'Untuk lulusan Informatika, PE sangat akrab dengan pola pikir sistem: ada input, proses, metrik keluaran, hambatan (bottleneck), dan umpan balik berbasis data.',
    ],
    glossary: [
      {
        term: 'Production Engineering (PE)',
        idMeaning: 'Fungsi teknik yang merancang, memantau, mengukur, dan meningkatkan metode, aliran kerja, serta kinerja proses produksi.',
        example: 'Menganalisis mengapa Cycle Time stasiun wiring meningkat lalu mengusulkan perbaikan tata letak.',
      },
      {
        term: 'SQCD / KPI',
        idMeaning: 'Empat pilar penilaian lantai pabrik umum: Safety, Quality, Cost, Delivery.',
        example: 'Peningkatan output tidak dianggap berhasil bila melanggar keselamatan atau menaikkan cacat.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Peran PE Dibanding Tim Terkait di Pabrik',
        paragraphs: ['Kolaborasi antar tim mencegah tumpang tindih tanggung jawab di lantai produksi:'],
        comparisonTable: {
          headers: ['Fungsi', 'Fokus Utama', 'Contoh Aktivitas Harian'],
          rows: [
            ['Produksi / Operator', 'Menjalankan output sesuai jadwal & SOP', 'Merakit unit, menjaga ritme kerja, lapor kendala'],
            ['Quality Control (QC)', 'Memastikan produk sesuai standar mutu', 'Inspeksi visual/fungsi, tahan unit bermasalah'],
            ['Maintenance', 'Menjaga keandalan & perbaikan mesin', 'PM terjadwal, perbaikan breakdown, LOTO'],
            ['Production Engineering', 'Efisiensi sistem, proses, & perbaikan', 'Time study, analisis bottleneck, evaluasi OEE & Kaizen'],
          ],
        },
      },
      {
        heading: 'Kerangka Berpikir Kuantitatif Dasar',
        paragraphs: [
          'Di Modul 03, hampir semua keputusan PE bersandar pada metrik waktu, output, kehilangan waktu (downtime), dan kualitas. Satu rumus penghubung utamanya adalah: Output Aktual = Waktu Operasi Efektif / Cycle Time Aktual × Tingkat Kualitas (secara konseptual).',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Observasi Proses (Genba)',
        input: 'Lantai produksi aktif',
        process: 'Amati alur kerja aktual dari zona aman tanpa mengganggu operator.',
        output: 'Catatan fakta proses.',
      },
      {
        step: '2',
        title: 'Pengumpulan Data',
        input: 'Log output, downtime, reject, waktu siklus',
        process: 'Catat angka secara konsisten dengan satuan yang seragam.',
        output: 'Dataset siap analisis.',
      },
      {
        step: '3',
        title: 'Analisis & Rekomendasi',
        input: 'Dataset vs target',
        process: 'Identifikasi masalah terbesar dan usulkan perbaikan ke pembimbing.',
        output: 'Rencana tindakan terukur.',
      },
    ],
    machines: [
      {
        name: 'Alat Kerja Analisis PE (Umum)',
        function: 'Membantu mengubah observasi menjadi angka objektif.',
        principle: 'Pengukuran berulang, perbandingan tren, dan visualisasi data.',
        components: ['Stopwatch / pencatat waktu', 'Spreadsheet analisis', 'Checksheet observasi'],
        inputOutput: 'Input: kondisi lantai pabrik → Output: laporan analisis & usulan perbaikan.',
        considerations: 'Pengamatan waktu kerja selalu dilakukan atas izin supervisor dan dengan menghormati operator.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Materi ini menyajikan prinsip umum peran Production Engineering di industri manufaktur. Pembagian tugas organisasi aktual dapat bervariasi antar pabrik.',
    },
    defects: [
      {
        name: 'Keputusan Berdasarkan Dugaan Tanpa Data',
        appearance: 'Perbaikan dilakukan berulang tetapi masalah produksi tetap tidak berubah.',
        causes: 'Langsung menebak akar masalah tanpa mengukur waktu atau mengelompokkan cacat.',
        impact: 'Pemborosan waktu tim dan kepercayaan terhadap usulan perbaikan menurun.',
        inspection: 'Periksa apakah setiap usulan disertai bukti angka awal (baseline).',
        prevention: 'Biasakan siklus: amati → ukur → analisis → usulkan → evaluasi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Kesuksesan peserta magang PE tidak diukur dari seberapa banyak ia menyentuh mesin, melainkan seberapa jernih ia membaca masalah menggunakan fakta dan data.',
      coreQuestions: {
        howItWorks: 'PE menghubungkan observasi lantai pabrik, pengukuran indikator SQCD, dan koordinasi lintas tim untuk meningkatkan performa sistem.',
        potentialIssues: 'Data tidak konsisten, pencatatan tanpa satuan jelas, atau langsung mengambil kesimpulan sebelum memeriksa fakta.',
        howPeEvaluates: 'Menggunakan indikator terukur seperti Cycle Time, Downtime, Defect Rate, dan OEE untuk memprioritaskan masalah terbesar.',
      },
      pillars: [
        { label: 'Data Over Opinions', insight: 'Angka objektif mengakhiri perdebatan antar shift.' },
        { label: 'Safety Always', insight: 'Pengamatan dilakukan dari zona aman dengan izin.' },
        { label: 'Teamwork', insight: 'Operator adalah sumber informasi terbaik mengenai kendala harian.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Output Shift Tidak Mencapai Target',
        situation: 'Sebuah lini hanya menghasilkan 360 unit dari target 420 unit.',
        steps: [
          'Pisahkan selisih 60 unit menjadi: berapa karena berhenti (downtime), lambat (cycle time), atau cacat (reject).',
          'Kumpulkan catatan per jam bersama leader lini.',
          'Laporkan peta kehilangan utama kepada pembimbing untuk menentukan fokus investigasi.',
        ],
      },
    },
    takeaways: [
      'Production Engineering fokus pada keandalan, efisiensi, keselamatan, dan kualitas seluruh sistem proses.',
      'Empat pilar klasik lantai pabrik: Safety, Quality, Cost, Delivery.',
      'Setiap evaluasi PE dimulai dari fakta dan data terukur, bukan dugaan.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Jika output lini kurang dari target, mengapa langkah pertama PE bukan langsung menyuruh operator bekerja lebih cepat?',
        hint: 'Cari tahu dulu apakah selisih terjadi karena downtime, bottleneck, kurang material, atau reject.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Apa risiko jika usulan perbaikan menaikkan output tetapi menurunkan skor keselamatan (Safety) atau kualitas (Quality)?',
        hint: 'Ingat prioritas SQCD: cedera dan produk cacat menimbulkan kerugian jauh lebih besar daripada keuntungan output sesaat.',
      },
    ],
  },
  {
    lessonId: 'm03-l02',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'production-flow-wip',
    diagramCaption:
      'Gambaran konvergensi beberapa sub-lini ke satu jalur produksi serial menuju output akhir.',
    objectives: [
      'Membedakan aliran serial (line flow), paralel, dan perakitan konvergen.',
      'Memahami konsep Work-in-Process (WIP) serta pengaruhnya pada waktu tunggu.',
      'Mengenali pemborosan aliran material umum (menunggu, menumpuk, gerak berlebih).',
    ],
    introduction: [
      'Sistem produksi bekerja seperti lalu lintas: bila satu persimpangan tersendat, mobil di belakang menumpuk dan jalur di depan kosong. Memahami tipe aliran manufaktur membantu Anda segera mengenali di mana WIP menumpuk atau kapan lini mulai kelaparan material.',
    ],
    glossary: [
      {
        term: 'WIP (Work-in-Process)',
        idMeaning: 'Material atau setengah jadi yang sedang menunggu atau diproses di antara stasiun kerja.',
        example: 'Kabinet rakitan yang mengantre sebelum masuk ke mesin PU Foaming adalah WIP.',
      },
      {
        term: 'Serial vs Parallel Flow',
        idMeaning: 'Serial = proses berurutan satu demi satu. Paralel = beberapa jalur berjalan bersamaan.',
        example: 'Di pabrik kulkas, lini plastik & logam berjalan paralel lalu bertemu secara serial di Final Assembly.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Contoh Hubungan WIP dan Waktu Tunggu (Hukum Little Sederhana)',
        paragraphs: [
          'Rumus dasar teori antrean manufaktur (Little’s Law): Lead Time = WIP / Throughput.',
          'Contoh perhitungan: jika ada 60 unit kabinet mengantre (WIP) di depan area foaming yang memproses 30 unit/jam (Throughput), maka rata-rata waktu tunggu satu unit = 60 / 30 = 2 jam. Jika WIP dikurangi menjadi 15 unit, waktu tunggu turun menjadi 15 / 30 = 0,5 jam (30 menit).',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Input Material Masuk Lini',
        input: 'Bahan baku terverifikasi',
        process: 'Pelepasan material mengikuti jadwal agar WIP terkendali.',
        output: 'Aliran awal stabil.',
      },
      {
        step: '2',
        title: 'Transformasi & Pemindahan',
        input: 'WIP antar stasiun',
        process: 'Setiap stasiun menambah nilai lalu meneruskan ke stasiun hilir.',
        output: 'Sub-assembly bertemu di titik konvergensi.',
      },
      {
        step: '3',
        title: 'Output Jadi',
        input: 'Unit selesai rakit & lolos uji',
        process: 'Pengemasan dan pemindahan ke gudang barang jadi.',
        output: 'Produk siap kirim.',
      },
    ],
    machines: [
      {
        name: 'Tata Letak Lini & Buffer Antar Stasiun',
        function: 'Mengatur aliran fisik material agar pendek, lurus, dan mudah dilihat.',
        principle: 'Menghindari pergerakan bolak-balik dan tumpukan WIP tersembunyi.',
        components: ['Konveyor', 'Area staging WIP', 'Penanda batas maksimum (kanban/visual)'],
        inputOutput: 'Input: aliran komponen → Output: produk jadi lancar.',
        considerations: 'Buffer yang terlalu besar menyembunyikan masalah kualitas hulu.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Prinsip Little’s Law dan pengendalian WIP adalah teori teknik industri umum yang berlaku lintas industri.',
    },
    defects: [
      {
        name: 'Penumpukan WIP Berlebih',
        appearance: 'Troli atau lantai di antara dua stasiun selalu penuh barang antre.',
        causes: 'Lini hulu terlalu cepat dibanding hilir, atau mesin hilir sering berhenti.',
        impact: 'Lead time membengkak, ruang sempit, dan risiko penyok/gores meningkat.',
        inspection: 'Hitung jumlah unit antre pada tiap pergantian jam/shift.',
        prevention: 'Tetapkan batas visual WIP maksimum dan selaraskan jadwal antar lini.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Melihat pabrik sebagai sebuah "aliran" membuat masalah langsung tampak jelas: di mana pun barang menumpuk, di situ ada ketidakseimbangan kapasitas atau gangguan tersembunyi.',
      coreQuestions: {
        howItWorks: 'Material mengalir melalui jalur paralel dan serial dengan jumlah WIP terkendali hingga menjadi barang jadi.',
        potentialIssues: 'WIP menumpuk (overproduction lokal), waktu tunggu panjang, serta starvation di lini hilir.',
        howPeEvaluates: 'Menghitung jumlah WIP, membandingkan laju produksi (throughput) antar tahap, dan memetakan waktu tunggu.',
      },
      pillars: [
        { label: 'Flow Visibility', insight: 'Tumpukan WIP adalah indikator visual paling jujur adanya hambatan.' },
        { label: 'Little’s Law', insight: 'Menurunkan WIP berlebih langsung memperpendek Lead Time.' },
        { label: 'Synchronization', insight: 'Jalur paralel harus tiba di titik temu sesuai irama kebutuhan.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Buffer Pra-Foaming Penuh 2 Kali Lipat',
        situation: 'Jumlah kabinet mengantre naik dari 20 menjadi 40 unit sementara laju foaming tetap 20 unit/jam.',
        steps: [
          'Hitung dampak waktu tunggu: dari 1 jam menjadi 2 jam.',
          'Periksa apakah perakitan kabinet melebihi jadwal atau foaming melambat.',
          'Sampaikan hasil analisis sederhana kepada pembimbing untuk evaluasi koordinasi lini.',
        ],
      },
    },
    takeaways: [
      'Lead Time = WIP / Throughput: menumpuk barang setengah jadi memperpanjang waktu tunggu.',
      'Buffer yang terlalu besar menyembunyikan cacat dan memakan ruang lantai.',
      'Amati titik tumpukan WIP untuk menemukan lokasi hambatan aliran produksi.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Sebuah stasiun memiliki WIP 45 unit dan mampu memproses 15 unit/jam. Berapa rata-rata waktu tunggu unit di depan stasiun tersebut, dan apa artinya bagi keterlambatan deteksi cacat hulu?',
        hint: 'Gunakan Little’s Law: 45 / 15 = 3 jam. Artinya cacat dari hulu baru ketahuan 3 jam kemudian.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa memproduksi sebanyak mungkin di sub-lini plastik jauh melebihi kebutuhan kabinet bukanlah praktik yang baik?',
        hint: 'Pikirkan ruang penyimpanan, risiko gores/kotor, serta modal kerja yang tertahan di WIP.',
      },
    ],
  },
  {
    lessonId: 'm03-l03',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'productivity-efficiency',
    diagramCaption:
      'Setiap lapisan efisiensi proses menentukan seberapa hemat input (waktu, tenaga, material) diubah menjadi produk jadi.',
    objectives: [
      'Menghitung Productivity = Output / Input dengan satuan yang konsisten.',
      'Membedakan dengan tepat antara Productivity (produktivitas) dan Production Efficiency (efisiensi).',
      'Menginterpretasikan perubahan angka produktivitas untuk keputusan PE.',
    ],
    introduction: [
      'Istilah "produktivitas" dan "efisiensi" sering dipakai bergantian dalam percakapan sehari-hari, padahal dalam teknik industri keduanya memiliki rumus dan arti yang berbeda.',
    ],
    glossary: [
      {
        term: 'Productivity (produktivitas)',
        idMeaning: 'Perbandingan antara total Output yang dihasilkan dan Input yang digunakan (jam kerja, mesin, energi, atau material).',
        example: '450 unit dihasilkan dalam 9 jam kerja = 50 unit/jam.',
      },
      {
        term: 'Production Efficiency (efisiensi produksi)',
        idMeaning: 'Perbandingan antara hasil aktual terhadap target/standar yang seharusnya dicapai (dinyatakan dalam %).',
        example: 'Target standar 500 unit, aktual 450 unit → efisiensi = 450 / 500 × 100% = 90%.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Rumus & Contoh Perhitungan Terverifikasi',
        paragraphs: [
          'Productivity = Output / Input',
          'Production Efficiency = (Output Aktual / Output Standar) × 100%',
          'Contoh shift kulkas (angka simulasi): Satu lini bekerja 9 jam (input tenaga = 9 jam-lini) dengan target standar 500 unit. Hasil aktual yang baik adalah 450 unit.',
          'Maka: Productivity = 450 unit / 9 jam = 50 unit/jam. Production Efficiency = (450 / 500) × 100% = 90%.',
          'Perbedaan pentingnya: produktivitas memiliki satuan (unit/jam, unit/orang-jam, unit/kWh), sedangkan efisiensi adalah persentase pencapaian terhadap standar.',
        ],
        comparisonTable: {
          headers: ['Indikator', 'Rumus', 'Contoh Hasil', 'Pertanyaan yang Dijawab'],
          rows: [
            ['Productivity', 'Output / Input', '50 unit/jam', 'Berapa banyak hasil per satuan sumber daya?'],
            ['Efficiency', '(Aktual / Standar) × 100%', '90%', 'Seberapa dekat pencapaian kita dengan target standar?'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Tetapkan Output & Input',
        input: 'Jumlah unit baik & total jam kerja/mesin',
        process: 'Pastikan satuan waktu dan lingkup lini identik.',
        output: 'Data bersih siap hitung.',
      },
      {
        step: '2',
        title: 'Hitung Kedua Metrik',
        input: 'Output aktual, input, dan output standar',
        process: 'Hitung Productivity (rasio) dan Efficiency (%).',
        output: 'Gambaran hasil + kepatuhan terhadap target.',
      },
    ],
    machines: [
      {
        name: 'Rekap Output Shift (Umum)',
        function: 'Menjadi sumber data objektif untuk evaluasi produktivitas harian.',
        principle: 'Menghindari pencampuran unit cacat ke dalam output baik.',
        components: ['Catatan output baik', 'Catatan jam kerja aktual', 'Target standar model'],
        inputOutput: 'Input: log produksi → Output: metrik produktivitas & efisiensi.',
        considerations: 'Jangan membandingkan produktivitas antar model yang kompleksitasnya berbeda tanpa penjelasan.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Seluruh angka contoh bersifat hipotetis untuk pembelajaran teori umum, bukan data produktivitas aktual PMI.',
    },
    defects: [
      {
        name: 'Mencampur Unit Cacat sebagai Output',
        appearance: 'Angka produktivitas tampak tinggi, namun gudang kekurangan unit layak kirim.',
        causes: 'Menghitung total unit keluar tanpa memisahkan reject/rework.',
        impact: 'Gambaran kinerja palsu yang menyembunyikan biaya kualitas.',
        inspection: 'Selalu konfirmasi apakah angka output adalah Good Output atau Total Output.',
        prevention: 'Gunakan satuan dan definisi metrik yang jelas di setiap laporan.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Produktivitas tinggi belum tentu efisien bila standar lebih tinggi; efisiensi tinggi terhadap standar lama belum tentu kompetitif bila produktivitas pesaing lebih besar.',
      coreQuestions: {
        howItWorks: 'Productivity mengukur Output/Input bersatuan; Efficiency membandingkan hasil aktual terhadap standar dalam persen.',
        potentialIssues: 'Input tersembunyi (lembur/rework) tidak tercatat atau salah membandingkan antar model.',
        howPeEvaluates: 'Menganalisis tren unit/orang-jam dan % pencapaian target per model, lalu mencari penyebab selisih terbesar.',
      },
      pillars: [
        { label: 'Clear Units', insight: 'Tulis selalu satuan (unit/orang-jam vs %) agar tidak salah tafsir.' },
        { label: 'Good Output', insight: 'Hanya unit bermutu baik yang menciptakan nilai nyata.' },
        { label: 'Fair Comparison', insight: 'Bandingkan model setara agar kesimpulan adil.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Output Naik tetapi Produktivitas Turun',
        situation: 'Shift menghasilkan 480 unit (sebelumnya 450 unit), tetapi menggunakan 2 operator tambahan selama 8 jam.',
        steps: [
          'Hitung produktivitas lama (450 / (10×8) = 5,625 unit/orang-jam) vs baru (480 / (12×8) = 5,0 unit/orang-jam).',
          'Laporkan fakta bahwa output naik 6,7%, tetapi produktivitas tenaga kerja justru turun 11,1%.',
          'Diskusikan bersama pembimbing apakah penambahan tenaga memang darurat atau pembagian kerjanya belum optimal.',
        ],
      },
    },
    takeaways: [
      'Productivity = Output / Input (memiliki satuan seperti unit/jam atau unit/orang-jam).',
      'Efficiency = (Output Aktual / Output Standar) × 100%.',
      'Output yang naik belum tentu menaikkan produktivitas jika input bertambah lebih cepat.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Lini A memproduksi 400 unit dengan 8 jam kerja (50 unit/jam). Lini B memproduksi 450 unit dengan 10 jam kerja (45 unit/jam). Lini mana yang lebih produktif?',
        hint: 'Bandingkan rasio Output/Input (50 vs 45 unit/jam), bukan sekadar total unit.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa membandingkan efisiensi dua lini dengan definisi "Output Standar" yang berbeda dapat menyesatkan rapat evaluasi?',
        hint: 'Standar yang terlalu longgar akan membuat efisiensi tampak tinggi padahal kinerja sebenarnya biasa saja.',
      },
    ],
  },
];

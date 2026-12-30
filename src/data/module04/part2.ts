import type { LessonContent } from '../../types/learning';

export const MODULE_04_PART_2: LessonContent[] = [
  {
    lessonId: 'm04-l04',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'production-control-dashboard',
    diagramCaption:
      'Dashboard produksi menghubungkan tahap Monitor, Detect Variance, dan Escalate (contoh simulasi edukatif, bukan sistem aktual PMI).',
    objectives: [
      'Memahami sembilan indikator utama pada Production Control Dashboard.',
      'Mampu membaca penyimpangan pada contoh kasus: Target 500, Aktual 420, Defect 18, Downtime 65 mnt.',
      'Menentukan data tambahan yang diperlukan serta menyusun laporan dan rekomendasi awal yang profesional.',
    ],
    introduction: [
      'Production Control Dashboard merangkum kondisi produksi dalam satu pandangan agar tim cepat memahami: apakah kita sesuai target, di mana kerugian terbesarnya, dan apa yang harus diselidiki berikutnya.',
    ],
    glossary: [
      {
        term: 'Production Achievement (%)',
        idMeaning: 'Persentase pencapaian jumlah produksi aktual terhadap target rencana.',
        example: '420 / 500 × 100% = 84,0%.',
      },
      {
        term: 'Production Variance',
        idMeaning: 'Selisih unit aktual dikurangi target rencana.',
        example: '420 − 500 = −80 unit (kurang 80 unit dari target).',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Sembilan Indikator Utama Dashboard Produksi',
        paragraphs: ['Berikut arti praktis setiap indikator umum yang sering tampil pada layar atau laporan shift:'],
        comparisonTable: {
          headers: ['Indikator', 'Arti Singkat', 'Contoh Kasus (Hipotetis)'],
          rows: [
            ['Production Target', 'Rencana unit yang harus dicapai', '500 unit'],
            ['Actual Production', 'Total unit yang selesai diproses', '420 unit'],
            ['Production Variance', 'Aktual − Target', '−80 unit (−16,0%)'],
            ['Production Achievement', '(Aktual / Target) × 100%', '84,0%'],
            ['Output per Shift', 'Output baik (Good) per shift', '402 unit baik (420 − 18)'],
            ['Cycle Time', 'Waktu aktual rata-rata per unit', 'Perlu dihitung dari waktu operasi / 420'],
            ['Downtime', 'Total menit henti tak terencana', '65 menit'],
            ['Defect Rate', '(Defect / Aktual Total) × 100%', '(18 / 420) × 100% = 4,29%'],
            ['OEE', 'Availability × Performance × Quality', 'Perlu data Planned Time & Ideal CT'],
          ],
        },
      },
      {
        heading: 'Analisis Lengkap Contoh Kasus (Hipotetis — Bukan Data PMI)',
        paragraphs: [
          'Diketahui: Target = 500 unit, Aktual Total = 420 unit, Defect = 18 unit, Downtime = 65 menit.',
          '1. Penyimpangan Target: Variance = 420 − 500 = −80 unit. Achievement = 420 / 500 × 100% = 84,0%.',
          '2. Good Output: 420 − 18 = 402 unit layak kirim (selisih efektif terhadap target 500 unit mencapai −98 unit baik!).',
          '3. Defect Rate: 18 / 420 × 100% = 4,29% — perlu investigasi jenis cacat dominan.',
          '4. Data Tambahan yang Dibutuhkan: Planned Production Time (mis. 450 atau 480 mnt), Ideal Cycle Time, rincian kode penyebab 65 menit downtime, jenis/lokasi 18 defect, dan distribusi output per jam.',
          '5. Rekomendasi Awal PE: Jangan langsung menyimpulkan satu penyebab. Verifikasi dulu berapa unit hilang akibat 65 menit downtime vs perlambatan kecepatan, petakan Pareto 18 defect, lalu sampaikan laporan terstruktur kepada pembimbing.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Baca Achievement & Variance',
        input: 'Target vs Aktual',
        process: 'Hitung selisih unit & persen pencapaian.',
        output: 'Besarnya masalah terukur.',
      },
      {
        step: '2',
        title: 'Bedah Tiga Kerugian',
        input: 'Downtime, Defect, & kecepatan',
        process: 'Tandai indikator mana yang paling menekan kinerja.',
        output: 'Daftar data tambahan yang harus dicari.',
      },
      {
        step: '3',
        title: 'Susun Laporan Awal',
        input: 'Fakta terverifikasi + keterbatasan data',
        process: 'Tuliskan ringkasan kondisi, dugaan awal berbasis fakta, dan saran follow-up.',
        output: 'Laporan siap dibahas bersama pembimbing.',
      },
    ],
    machines: [
      {
        name: 'Dashboard Monitoring Produksi (Konseptual)',
        function: 'Menampilkan 9 indikator inti secara ringkas bagi tim shift.',
        principle: 'Menyatukan output, waktu henti, kualitas, dan tren per jam.',
        components: ['Kartu KPI utama', 'Grafik target vs aktual', 'Top loss downtime & defect'],
        inputOutput: 'Input: data lantai pabrik → Output: keputusan follow-up cepat.',
        considerations: 'Untuk mencoba perhitungan OEE langsung dari data serupa, gunakan LAB-04 Kalkulator OEE.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Angka kasus (Target 500, Aktual 420, Defect 18, Downtime 65 mnt) sepenuhnya hipotetis untuk latihan belajar — bukan data aktual PT Panasonic Manufacturing Indonesia.',
    },
    defects: [
      {
        name: 'Salah Membaca Total Output Sebagai Good Output',
        appearance: 'Kekurangan dilaporkan −80 unit, padahal unit siap kirim sebenarnya kurang −98 unit.',
        causes: 'Lupa memperhitungkan 18 unit defect.',
        impact: 'Rencana pengiriman gudang menjadi meleset.',
        inspection: 'Selalu tampilkan Aktual Total dan Good Output berdampingan.',
        prevention: 'Standarkan definisi angka pada header dashboard.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: '65 menit downtime terjadi di shift 450 menit tanpa rincian kode penyebab',
        effect: 'Availability turun hingga (450−65)/450 = 85,6%, namun tim tidak tahu harus memanggil teknisi listrik, mekanik, atau logistik.',
        detection: 'Dashboard menunjukkan downtime tinggi dengan keterangan kosong/umum.',
        peAnalysis: 'Minta data tambahan rincian waktu henti per stasiun & kode alasan sebelum merancang perbaikan.',
      },
    ],
    productionEngineering: {
      summary:
        'Membaca dashboard adalah keahlian inti intern PE: tidak berhenti di "angka merah", tetapi segera merumuskan pertanyaan data lanjutan dan rekomendasi tindak lanjut yang logis.',
      coreQuestions: {
        howItWorks: 'Dashboard merangkum Target, Aktual, Variance, Achievement, CT, Downtime, Defect Rate, dan OEE dalam satu tampilan terpadu.',
        potentialIssues: 'Data tidak lengkap (kurang rincian penyebab), salah definisi Good vs Total, atau salah hitung satuan.',
        howPeEvaluates: 'Menghitung metrik turunan, meminta data pendukung yang kurang, mengelompokkan penyebab utama, dan menyusun laporan objektif.',
      },
      pillars: [
        { label: 'Ask for Missing Data', insight: 'Jika Planned Time atau Ideal CT tidak ada, jangan menebak nilai OEE.' },
        { label: 'Verify Good Count', insight: 'Pisahkan selalu 18 unit defect saat menghitung kesiapan kirim.' },
        { label: 'Structured Report', insight: 'Sajikan: Fakta → Penyimpangan → Data Tambahan → Rekomendasi.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Presentasi Kasus 500 vs 420 Unit',
        situation: 'Pembimbing meminta ringkasan 1 halaman atas kasus dashboard di atas.',
        steps: [
          'Tulis fakta: Achievement 84,0%, Variance −80 unit total (−98 unit baik), Defect Rate 4,29%, Downtime 65 mnt.',
          'Sebutkan data tambahan wajib: Planned Production Time, Ideal CT, Pareto downtime 65 mnt, Pareto defect 18 unit.',
          'Usulkan tindak lanjut: verifikasi penyebab downtime terbesar dan evaluasi titik terjadinya defect bersama QC & leader.',
        ],
      },
    },
    takeaways: [
      'Target 500, Aktual 420, Defect 18 → Achievement 84,0%, Variance −80 unit (−98 unit baik), Defect Rate 4,29%.',
      'OEE belum dapat dihitung pasti tanpa Planned Production Time dan Ideal Cycle Time.',
      'Dashboard yang baik selalu diikuti pengumpulan data tambahan dan tindakan follow-up.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Pada kasus Target 500, Aktual 420, Defect 18, Downtime 65 mnt, mengapa Anda BELUM bisa langsung menghitung angka OEE pasti?',
        hint: 'Periksa rumus OEE: Anda masih membutuhkan Planned Production Time (untuk Availability) dan Ideal Cycle Time (untuk Performance).',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Jika dari 420 unit aktual ternyata 18 unit defect, berapa unit layak kirim dan berapa selisih efektifnya terhadap target 500 unit?',
        hint: 'Good Output = 420 − 18 = 402 unit. Selisih efektif = 402 − 500 = −98 unit baik.',
      },
    ],
  },
  {
    lessonId: 'm04-l05',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'data-collection-flow',
    diagramCaption:
      'Kualitas data pada tahap Monitor menentukan ketajaman deteksi variance dan keputusan eskalasi di siklus Pengendalian Produksi.',
    objectives: [
      'Memahami prinsip pengumpulan data yang valid: akurat, tepat waktu, lengkap, dan seragam.',
      'Membedakan pencatatan manual (checksheet) dan otomatis (sensor/HMI).',
      'Menyusun format laporan produksi harian yang jelas dan mudah ditindaklanjuti.',
    ],
    introduction: [
      'Dalam dunia data dan informatika ada prinsip terkenal: Garbage In, Garbage Out. Di lantai produksi pun sama — dashboard canggih tidak berguna bila data awal ditulis asal-asalan atau tanpa konteks satuan.',
    ],
    glossary: [
      {
        term: 'Checksheet (lembar periksa)',
        idMeaning: 'Formulir terstruktur untuk mencatat frekuensi cacat, downtime, atau pengukuran di lapangan.',
        example: 'Operator memberi tanda tally setiap kali terjadi henti sensor.',
      },
      {
        term: 'Data Validation (validasi data)',
        idMeaning: 'Pemeriksaan kewajaran angka sebelum masuk laporan (tidak negatif, satuan cocok, Good + Reject = Total).',
        example: 'Mengecek mengapa jumlah output melebihi kapasitas fisik mesin.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Empat Kriteria Data Produksi yang Baik',
        paragraphs: ['Sebelum menganalisis angka apa pun, periksa empat hal ini:'],
        comparisonTable: {
          headers: ['Kriteria', 'Arti', 'Contoh Masalah'],
          rows: [
            ['Akurat', 'Mencerminkan kondisi fisik sebenarnya', 'Angka dibulatkan sesuka hati'],
            ['Lengkap', 'Tidak ada jam/shift/kode alasan kosong', 'Downtime 40 mnt tanpa keterangan'],
            ['Tepat Waktu', 'Dicatat dekat saat kejadian', 'Diingat-ingat di akhir shift'],
            ['Konsisten', 'Satuan & definisi sama lintas shift', 'Shift A pakai menit, Shift B pakai jam'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Tangkap Data di Sumber',
        input: 'Kejadian produksi (unit, stop, defect)',
        process: 'Catat segera dengan format baku & satuan jelas.',
        output: 'Data mentah shift.',
      },
      {
        step: '2',
        title: 'Verifikasi & Rekonsiliasi',
        input: 'Data mentah dari beberapa sumber',
        process: 'Cocokkan hitungan HMI, QC, dan gudang.',
        output: 'Data bersih tervalidasi.',
      },
      {
        step: '3',
        title: 'Susun Laporan Ringkas',
        input: 'Data bersih',
        process: 'Sajikan metrik kunci, grafik tren, anomali, dan saran.',
        output: 'Laporan harian siap dibaca pembimbing.',
      },
    ],
    machines: [
      {
        name: 'Alur Pelaporan Produksi (Umum)',
        function: 'Mengubah kejadian harian menjadi ringkasan manajemen yang dapat dipercaya.',
        principle: 'Satu definisi data yang disepakati bersama (single source of truth).',
        components: ['Checksheet / form digital', 'Log HMI', 'Spreadsheet rekap & validasi'],
        inputOutput: 'Input: fakta shift → Output: laporan produksi akurat.',
        considerations: 'Jaga kerahasiaan data internal jika nanti sudah berada di perusahaan nyata.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Prinsip kualitas data dan pelaporan berlaku umum bagi seluruh lingkungan manufaktur dan analisis PE.',
    },
    defects: [
      {
        name: 'Data Ganda atau Tidak Sinkron Antar Sumber',
        appearance: 'Catatan lini, QC, dan gudang menunjukkan total unit berbeda.',
        causes: 'Tidak ada aturan kapan unit rework atau unit hold dihitung.',
        impact: 'Waktu rapat habis berdebat soal angka, bukan mencari solusi.',
        inspection: 'Lakukan rekonsiliasi silang harian.',
        prevention: 'Dokumentasikan definisi baku tiap kolom data.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Operator baru tidak tahu arti kode downtime sehingga memilih "Lain-lain"',
        effect: 'Grafik Pareto kehilangan makna karena kategori terbesar berisi "Lain-lain".',
        detection: 'Lebih dari 20% downtime masuk kategori umum/lain-lain.',
        peAnalysis: 'Evaluasi kejelasan panduan kode alasan dan beri contoh sederhana bersama supervisor.',
      },
    ],
    productionEngineering: {
      summary:
        'Lulusan Informatika memiliki kekuatan besar di tahap ini: menata struktur data, membuat validasi otomatis sederhana, dan merangkum laporan visual yang jernih.',
      coreQuestions: {
        howItWorks: 'Data dikumpulkan di sumber, divalidasi lintas departemen, lalu dirangkum menjadi laporan terstruktur.',
        potentialIssues: 'Data terlambat, tidak lengkap, satuan campur aduk, atau kategori "Lain-lain" terlalu besar.',
        howPeEvaluates: 'Mengaudit kelengkapan kolom, membandingkan silang sumber data, dan memeriksa tren konsistensi.',
      },
      pillars: [
        { label: 'Garbage In, Garbage Out', insight: 'Analisis tajam tidak berguna bila datanya kotor.' },
        { label: 'Reconciliation', insight: 'Selalu cek silang total lini vs QC vs gudang.' },
        { label: 'Concise Report', insight: 'Pembimbing lebih suka 1 halaman jernih daripada 10 halaman tanpa kesimpulan.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Kolom "Lain-Lain" Mencapai 45%',
        situation: 'Saat menyusun Pareto mingguan, hampir setengah menit downtime tercatat sebagai "Lain-lain".',
        steps: [
          'Ambil sampel catatan keterangan bebas untuk melihat kejadian apa yang sebenarnya masuk sana.',
          'Kelompokkan menjadi kategori nyata (mis. tunggu material, reset sensor).',
          'Usulkan penyempurnaan daftar kode alasan kepada pembimbing.',
        ],
      },
    },
    takeaways: [
      'Data produksi yang baik wajib akurat, lengkap, tepat waktu, dan konsisten satuannya.',
      'Validasi silang antara lini, QC, dan gudang mencegah debat angka di rapat.',
      'Hindari kategori "Lain-lain" mendominasi laporan downtime atau defect.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Laporan downtime minggu ini menunjukkan 50% masuk kategori "Lain-lain". Tindakan paling tepat bagi intern PE adalah?',
        hint: 'Telusuri catatan mentah/operator untuk mengidentifikasi kejadian nyata di balik kategori umum tersebut dan usulkan kode baru yang lebih spesifik.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Apa akibatnya bila Shift A mencatat waktu henti dalam menit sedangkan Shift B dalam jam tanpa label satuan pada spreadsheet gabungan?',
        hint: 'Total downtime dan Availability akan meleset drastis hingga merusak evaluasi kinerja.',
      },
    ],
  },
  {
    lessonId: 'm04-l06',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-osha-loto', 'ref-general-theory'],
    diagramKey: 'maintenance-strategy',
    diagramCaption:
      'Keandalan mesin dan keselamatan kerja adalah fondasi yang tidak terpisahkan dari aktivitas maintenance industri.',
    objectives: [
      'Menjelaskan tujuan utama Industrial Maintenance bagi keselamatan, kualitas, dan Availability.',
      'Membedakan tiga pendekatan utama: Preventive, Corrective, dan Breakdown Maintenance.',
      'Memahami hubungan biaya kerusakan dini vs henti total mendadak.',
    ],
    introduction: [
      'Mesin yang baru sekalipun perlahan akan aus akibat gesekan, panas, getaran, dan debu. Industrial Maintenance menjaga agar penurunan alami tersebut tidak berubah menjadi kerusakan mendadak yang menghentikan produksi atau membahayakan manusia.',
    ],
    glossary: [
      {
        term: 'Industrial Maintenance',
        idMeaning: 'Seluruh aktivitas pemeriksaan, perawatan, dan pemulihan agar mesin tetap berfungsi aman dan andal.',
        example: 'Menjaga keakuratan sensor, ketegangan sabuk, dan kebersihan filter udara.',
      },
      {
        term: 'Equipment Reliability (keandalan)',
        idMeaning: 'Kemampuan mesin menjalankan fungsinya dengan konsisten dalam periode waktu tertentu tanpa gagal.',
        example: 'Mesin andal membuat jadwal produksi jauh lebih mudah dipenuhi.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbandingan Tiga Strategi Maintenance Utama',
        paragraphs: ['Tidak ada pabrik yang bisa 100% bebas kerusakan — namun porsinya dapat dikendalikan:'],
        comparisonTable: {
          headers: ['Strategi', 'Kapan Dilakukan?', 'Dampak ke Produksi'],
          rows: [
            ['Preventive (PM)', 'Terjadwal sebelum rusak', 'Downtime singkat & terencana, biaya terkendali'],
            ['Corrective (CM)', 'Saat gejala/anomali awal ditemukan', 'Mencegah kerusakan berkembang menjadi parah'],
            ['Breakdown (BM)', 'Setelah mesin berhenti total', 'Downtime tak terduga, jadwal kacau, biaya tinggi'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pemantauan Kondisi',
        input: 'Operasi mesin harian',
        process: 'Amati suara, getaran, kebocoran, atau peringatan HMI.',
        output: 'Deteksi dini gejala.',
      },
      {
        step: '2',
        title: 'Penentuan Jenis Tindakan',
        input: 'Status gejala / jadwal PM',
        process: 'Tim maintenance mengklasifikasikan ke PM, CM, atau BM.',
        output: 'Rencana kerja & izin keselamatan.',
      },
      {
        step: '3',
        title: 'Pemulihan & Pencatatan',
        input: 'Pekerjaan teknisi berwenang',
        process: 'LOTO, perbaikan, uji coba aman, dan pencatatan riwayat.',
        output: 'Mesin siap beroperasi andal.',
      },
    ],
    machines: [
      {
        name: 'Program Keandalan Mesin (Umum)',
        function: 'Menurunkan rasio pekerjaan darurat (firefighting) dibanding perawatan terencana.',
        principle: 'Mencegah jauh lebih murah dan aman daripada memperbaiki setelah rusak berat.',
        components: ['Jadwal PM', 'Log anomali operator', 'Riwayat perbaikan', 'Prosedur keselamatan LOTO'],
        inputOutput: 'Input: kondisi mesin & jadwal → Output: Availability tinggi.',
        considerations: 'Pekerjaan fisik perbaikan & LOTO hanya dilakukan teknisi berwenang.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Klasifikasi PM, CM, dan BM serta prinsip keselamatan mengacu teori maintenance industri umum dan OSHA 29 CFR 1910.147.',
    },
    defects: [
      {
        name: 'Terjebak Budaya "Pemadam Kebakaran" (Reactive Maintenance)',
        appearance: 'Tim maintenance selalu sibuk menangani mesin mati mendadak setiap hari.',
        causes: 'PM terus ditunda demi mengejar output jangka pendek.',
        impact: 'Unplanned downtime membengkak dan stres kerja tinggi.',
        inspection: 'Bandingkan rasio jam kerja PM vs BM per bulan.',
        prevention: 'Lindungi jendela waktu PM di dalam jadwal produksi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Jadwal PM terus ditunda untuk mengejar target shift hari itu',
        effect: 'Komponen aus tidak terganti → berakhir breakdown total berjam-jam yang justru menghilangkan target jauh lebih besar.',
        detection: 'Indikator PM Compliance turun dan jumlah breakdown bulanan naik.',
        peAnalysis: 'Bantu tampilkan korelasi tren keterlambatan PM terhadap kenaikan unplanned downtime.',
      },
    ],
    productionEngineering: {
      summary:
        'PE adalah mitra strategis maintenance: PE membawa data dampak ke output/downtime, sedangkan maintenance membawa keahlian teknis pemulihan mesin.',
      coreQuestions: {
        howItWorks: 'Perawatan terbagi menjadi Preventive (terjadwal), Corrective (respon gejala), dan Breakdown (darurat setelah mati).',
        potentialIssues: 'Budaya reaktif, penundaan jadwal PM, dan tidak adanya pencatatan riwayat.',
        howPeEvaluates: 'Memantau rasio PM vs BM, kepatuhan jadwal PM, dan tren downtime mesin kritis.',
      },
      pillars: [
        { label: 'Plan vs Firefight', insight: 'Pabrik sehat didominasi pekerjaan terencana, bukan darurat.' },
        { label: 'Joint View', insight: 'PE dan maintenance berbagi tujuan sama: mesin aman & andal.' },
        { label: 'Hands-Off Safety', insight: 'Intern mendukung dari sisi data & koordinasi, bukan bongkar mesin.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Mesin Kritis Mengalami 4 Breakdown Sebulan',
        situation: 'Satu mesin yang sama mendominasi daftar downtime bulanan.',
        steps: [
          'Kumpulkan riwayat tanggal, durasi, dan gejala tiap kejadian.',
          'Periksa apakah jadwal PM terakhir sempat tertunda.',
          'Serahkan ringkasan data tersebut kepada pembimbing & pimpinan maintenance untuk evaluasi.',
        ],
      },
    },
    takeaways: [
      'Tiga strategi inti: Preventive (cegah), Corrective (pulihkan gejala awal), Breakdown (darurat).',
      'Menunda PM demi target hari ini sering memicu breakdown mahal di hari berikutnya.',
      'Intern berperan dalam monitoring, analisis data, dokumentasi, dan koordinasi.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Sebuah pabrik terus menunda PM mingguan selama 3 minggu agar tidak kehilangan 2 jam produksi. Apa risiko jangka menengahnya?',
        hint: 'Keausan menumpuk hingga memicu breakdown tak terduga yang biasanya jauh lebih lama dan mahal.',
      },
      {
        kind: 'Diagnosis',
        question: 'Teknisi mengganti seal silinder yang mulai merembes tipis pada jam istirahat sebelum mesin mati. Ini termasuk Preventive, Corrective, atau Breakdown?',
        hint: 'Corrective Maintenance — perbaikan terencana saat gejala/anomali awal sudah ditemukan.',
      },
    ],
  },
];

import type { LessonContent } from '../../types/learning';

export const MODULE_02_PART_1: LessonContent[] = [
  {
    lessonId: 'm02-l01',
    sourceLabels: ['General Manufacturing Theory', 'Technical Documentation'],
    sourceIds: ['ref-iso-12100', 'ref-general-theory'],
    diagramKey: 'machine-anatomy',
    diagramCaption:
      'Konteks makro: mesin industri dan otomasi mendukung lima tahap historis manufaktur kulkas agar stabil, aman, dan terukur.',
    objectives: [
      'Menjelaskan apa itu mesin industri dan perbedaan perannya dengan perkakas manual.',
      'Mengidentifikasi lima blok pembentuk mesin industri: rangka, penggerak, tooling, kendali, dan pengaman.',
      'Menghubungkan keandalan mesin dengan output dan kualitas di lantai produksi.',
    ],
    introduction: [
      'Di pabrik modern seperti manufaktur kulkas, pekerjaan berat dan berulang tidak mungkin mengandalkan tenaga tangan saja. Mesin industri hadir untuk menjaga konsistensi ukuran, kekuatan tekan, kecepatan aliran material, serta keselamatan operator.',
      'Bagi peserta magang Production Engineering berlatar belakang Informatika, memahami anatomi mesin secara umum membantu membaca mengapa data downtime atau cycle time bisa berubah di lantai produksi — sebelum melangkah ke sensor, PLC, maupun HMI.',
    ],
    glossary: [
      {
        term: 'Industrial Machine (mesin industri)',
        idMeaning: 'Sistem mekanis bertenaga yang dirancang untuk memproses, membentuk, memindahkan, atau merakit material secara berulang.',
        example: 'Konveyor perakitan atau mesin press panel merupakan contoh umum mesin industri.',
      },
      {
        term: 'Machine Guarding (pelindung mesin)',
        idMeaning: 'Penghalang fisik atau perangkat pengaman yang melindungi manusia dari bagian bergerak, panas, atau tekanan.',
        example: 'Pintu pelindung ber-interlock pada area mesin press mencegah tangan masuk saat siklus berjalan.',
      },
      {
        term: 'Tooling / Dies / Mold',
        idMeaning: 'Bagian kerja yang bersentuhan langsung dengan material untuk membentuk, memotong, atau menahan posisi.',
        example: 'Mold pada vacuum forming menentukan kontur ruang dalam kulkas.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Lima Blok Utama Pembentuk Mesin Industri',
        paragraphs: [
          'Meski bentuk fisiknya berbeda-beda, hampir semua mesin produksi memiliki struktur logis yang sama. Memahami kelima blok ini memudahkan Anda menganalisis mesin apa pun yang baru ditemui saat magang.',
        ],
        comparisonTable: {
          headers: ['Blok Utama', 'Fungsi', 'Contoh di Manufaktur Kulkas (Umum)'],
          rows: [
            ['Struktur / Rangka', 'Menopang beban mekanis & menjaga presisi', 'Frame konveyor, meja fixture perakitan'],
            ['Sistem Penggerak (Drive)', 'Menghasilkan gerak/tenaga mekanis', 'Motor listrik, silinder pneumatik/hidrolik'],
            ['Tooling / End-Effector', 'Mengubah bentuk atau memegang material', 'Mold plastik, die tekuk, jig penahan'],
            ['Sistem Kendali (Control)', 'Mengatur urutan, waktu, dan proteksi', 'Sensor, PLC, relay, HMI'],
            ['Pengaman (Safety)', 'Melindungi operator dari risiko bahaya', 'Guard, light curtain, tombol E-Stop'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Suplai Energi & Kesiapan Aman',
        input: 'Daya listrik / udara tekan + kondisi guard aman',
        process: 'Sistem kendali memeriksa seluruh syarat keselamatan sebelum mengizinkan operasi.',
        output: 'Mesin berstatus siap (Ready / Standby).',
      },
      {
        step: '2',
        title: 'Eksekusi Kerja',
        input: 'Material / sub-komponen',
        process: 'Penggerak mengaktifkan tooling mengikuti urutan operasi standar.',
        output: 'Material berubah bentuk, terpasang, atau berpindah.',
      },
      {
        step: '3',
        title: 'Verifikasi & Umpan Balik',
        input: 'Sinyal posisi/status dari sensor',
        process: 'Sistem mencatat siklus selesai dan mengirim status ke indikator atau HMI.',
        output: 'Output siap lanjut ke tahap berikutnya.',
      },
    ],
    machines: [
      {
        name: 'Struktur Mesin Diskrit Umum',
        function: 'Menjalankan satu siklus operasi terukur secara berulang.',
        principle: 'Koordinasi energi penggerak, tooling presisi, dan logika pengendali.',
        components: ['Frame baja', 'Drive unit', 'Tooling', 'Panel kendali', 'Safety guard'],
        inputOutput: 'Input: energi + material → Output: part terproses + data siklus.',
        considerations: 'Setiap perubahan kecil di salah satu blok (mis. keausan tooling) langsung memengaruhi mutu dan waktu siklus.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Dokumentasi historis PMI (2018/2019) menggambarkan alur 5 tahap besar produksi kulkas, namun tidak merinci merek atau model mesin spesifik.',
      globalNote:
        'Panasonic Global menekankan standar keandalan produksi menyeluruh; detail perangkat di pabrik Jepang (Kusatsu) tidak diasumsikan identik dengan PMI.',
      generalNote:
        'Klasifikasi 5 blok mesin dan prinsip keselamatan mengacu pada teori manufaktur umum serta kerangka ISO 12100.',
    },
    defects: [
      {
        name: 'Ketidakstabilan Siklus Mesin (Henti Singkat Berulang)',
        appearance: 'Mesin berhenti sejenak beberapa kali dalam satu shift tanpa kerusakan besar.',
        causes: 'Sensor kotor, material tersangkut ringan, atau getaran membuat pengaman terpicu.',
        impact: 'Akumulasi waktu hilang menurunkan output harian secara diam-diam.',
        inspection: 'Catat frekuensi dan durasi henti per kejadian (log downtime).',
        prevention: 'Pembersihan rutin (5S), inspeksi sensor, dan pelaporan pola ke tim maintenance.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Baut penahan atau dudukan tooling mulai longgar akibat getaran',
        effect: 'Posisi kerja bergeser sedikit → ukuran hasil tidak konsisten atau suara mesin berubah.',
        detection: 'Bunyi tidak biasa, hasil inspeksi dimensi melenceng, atau getaran berlebih.',
        peAnalysis: 'Catat waktu gejala dan riwayat pemeriksaan rutin, lalu eskalasi ke teknisi maintenance berwenang.',
      },
    ],
    productionEngineering: {
      summary:
        'Production Engineer tidak harus memperbaiki mesin sendiri, tetapi wajib memahami cara kerja 5 blok mesin agar mampu membaca gejala masalah dan berkomunikasi efektif dengan operator serta teknisi.',
      coreQuestions: {
        howItWorks: 'Mesin menggabungkan rangka, penggerak, tooling, kendali, dan pengaman untuk mengubah input material secara konsisten.',
        potentialIssues: 'Henti singkat berulang, keausan tooling, output melenceng, atau penurunan kecepatan siklus.',
        howPeEvaluates: 'Mengamati siklus kerja dari zona aman, mencatat frekuensi & penyebab downtime, dan membandingkan target vs aktual bersama pembimbing.',
      },
      pillars: [
        { label: 'Safety First', insight: 'Pahami zona bahaya dan fungsi pengaman sebelum mendekati area mesin.' },
        { label: 'Machine Reliability', insight: 'Mesin yang konsisten menghasilkan kualitas stabil dengan variasi rendah.' },
        { label: 'Communication', insight: 'Istilah komponen yang tepat mempercepat koordinasi dengan tim maintenance.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Mesin Sering Berhenti 1–2 Menit',
        situation: 'Operator melaporkan sebuah mesin di lini sub-assembly sering berhenti singkat lalu bisa dijalankan kembali.',
        steps: [
          'Amati dari area aman sambil mencatat jam kejadian dan pesan indikator bila tampak.',
          'Kelompokkan apakah berhenti karena suplai material kosong, pengaman terbuka, atau kode alarm.',
          'Serahkan catatan data awal kepada supervisor dan tim maintenance — jangan membuka panel kendali sendiri.',
          'Pantau apakah frekuensi henti menurun setelah penanganan resmi dilakukan.',
        ],
      },
    },
    takeaways: [
      'Hampir semua mesin industri terdiri dari lima blok: rangka, penggerak, tooling, kendali, dan pengaman.',
      'Masalah kualitas atau output sering berawal dari penyimpangan kecil di salah satu blok tersebut.',
      'Peran intern adalah mengamati, mendokumentasikan, dan menganalisis data di bawah arahan pembimbing.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Jika sebuah mesin terus berhenti singkat setiap kali panel sedikit miring saat masuk, blok mesin mana yang paling dulu perlu diamati?',
        hint: 'Perhatikan interaksi antara material, tooling/guide posisi, dan sensor pendeteksi.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa seorang intern tidak boleh membuka panel listrik mesin untuk "sekadar mengecek" saat mesin berhenti?',
        hint: 'Ingat risiko keselamatan kerja serta batas kewenangan operasi dan pemeliharaan.',
      },
    ],
  },
  {
    lessonId: 'm02-l02',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'machine-classification',
    diagramCaption:
      'Contoh keluarga mesin pembentukan (cutting, piercing, bending) pada pengelompokan mesin manufaktur umum.',
    objectives: [
      'Mengelompokkan mesin manufaktur berdasarkan fungsinya: pembentukan, pemindahan, perakitan, dan inspeksi.',
      'Menghubungkan setiap kelompok mesin dengan proses yang terjadi di pabrik kulkas.',
      'Memahami perbedaan mesin serba guna (general-purpose) dan mesin khusus (dedicated).',
    ],
    introduction: [
      'Berjalan masuk ke lantai pabrik tanpa peta klasifikasi mesin bisa terasa membingungkan karena setiap stasiun tampak berbeda. Dengan mengelompokkan mesin berdasarkan fungsinya, Anda langsung memahami peran sebuah mesin dalam hitungan detik.',
    ],
    glossary: [
      {
        term: 'Dedicated Machine (mesin khusus)',
        idMeaning: 'Mesin yang dirancang khusus untuk satu jenis proses atau produk tertentu dengan kecepatan tinggi.',
        example: 'Jig foaming kabinet dirancang khusus untuk dimensi model kulkas tertentu.',
      },
      {
        term: 'General-Purpose Machine',
        idMeaning: 'Mesin fleksibel yang dapat mengerjakan variasi tugas lebih luas lewat pergantian tooling.',
        example: 'Mesin press brake atau mesin potong standar yang dapat menyesuaikan ukuran.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Empat Kelompok Mesin di Manufaktur Peralatan Rumah Tangga',
        paragraphs: [
          'Pengelompokan berikut memetakan jenis mesin umum ke proses pembuatan kulkas tanpa menyebut merek spesifik:',
        ],
        comparisonTable: {
          headers: ['Kategori', 'Fungsi Utama', 'Contoh Relevan (Umum)'],
          rows: [
            ['Forming / Shaping', 'Mengubah bentuk plastik atau logam', 'Vacuum forming, shearing, bending, press'],
            ['Material Handling', 'Memindahkan atau menumpuk material', 'Belt/roller conveyor, lifter, troli'],
            ['Assembly & Joining', 'Menyatukan komponen menjadi sub/final', 'Fixture perakitan, fastening tool, PU foaming'],
            ['Inspection & Testing', 'Memverifikasi dimensi, fungsi, & keamanan', 'Alat uji listrik, ruang uji suhu/akustik'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Identifikasi Fungsi',
        input: 'Amati apa yang berubah pada material di stasiun tersebut.',
        process: 'Tentukan apakah berubah bentuk, berpindah tempat, menyatu, atau diuji.',
        output: 'Kategori mesin teridentifikasi.',
      },
      {
        step: '2',
        title: 'Identifikasi Mode Operasi',
        input: 'Amati peran operator terhadap mesin.',
        process: 'Kelompokkan sebagai manual, semi-otomatis, atau otomatis penuh.',
        output: 'Profil risiko, kebutuhan SDM, dan potensi bottleneck lebih jelas.',
      },
    ],
    machines: [
      {
        name: 'Klasifikasi Berdasarkan Tingkat Otomasi',
        function: 'Membantu menilai konsistensi output dan ketergantungan keterampilan operator.',
        principle: 'Semakin tinggi otomasi, semakin konsisten siklusnya namun semakin tinggi pula kebutuhan pemeliharaan kendali/sensor.',
        components: ['Manual tool', 'Semi-automatic jig', 'Automated station'],
        inputOutput: 'Input: klasifikasi stasiun → Output: strategi pemantauan yang sesuai.',
        considerations: 'Otomasi tidak selalu pilihan terbaik untuk semua model bila volume rendah atau variasi sangat sering berubah.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Pengelompokan mesin forming, handling, assembly, dan inspection adalah teori manufaktur umum. Tidak ada klaim mengenai rasio mesin otomatis vs manual di PMI.',
    },
    defects: [
      {
        name: 'Salah Fokus Prioritas Pemantauan',
        appearance: 'Waktu analisis habis di stasiun yang jarang bermasalah, sementara mesin kritis terlewat.',
        causes: 'Tidak membedakan mesin bottleneck / dedicated dari stasiun pendukung.',
        impact: 'Peningkatan produktivitas tidak terasa pada output akhir pabrik.',
        inspection: 'Tinjau urutan aliran dan data downtime per kategori mesin.',
        prevention: 'Prioritaskan observasi pada mesin khusus berisiko tinggi (seperti forming/foaming).',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Mesin khusus (dedicated) mengalami kerusakan tanpa cadangan setara',
        effect: 'Seluruh cabang produksi yang bergantung padanya langsung terhenti total.',
        detection: 'Antrean WIP membengkak di hulu dan lini hilir kosong (starvation).',
        peAnalysis: 'Tandai mesin kritis dalam daftar pemantauan agar jadwal preventive maintenance selalu terjaga.',
      },
    ],
    productionEngineering: {
      summary:
        'Mengklasifikasikan mesin membantu Production Engineer menentukan di mana risiko downtime paling tinggi dan indikator apa yang relevan untuk tiap stasiun.',
      coreQuestions: {
        howItWorks: 'Mesin dikelompokkan berdasarkan perubahan yang diberikan ke material (membentuk, memindah, merakit, menguji) serta tingkat otomasinya.',
        potentialIssues: 'Gangguan pada mesin khusus (dedicated) melumpuhkan aliran lebih cepat dibanding stasiun manual paralel.',
        howPeEvaluates: 'Memetakan mesin kritis terhadap output akhir, membandingkan variasi cycle time, dan memprioritaskan data pada stasiun bottleneck.',
      },
      pillars: [
        { label: 'Criticality', insight: 'Mesin tanpa cadangan paralel menuntut disiplin maintenance lebih ketat.' },
        { label: 'Flexibility', insight: 'Mesin fleksibel memudahkan perubahan model tetapi perlu kontrol changeover.' },
        { label: 'Automation Fit', insight: 'Nilai tambah otomasi bergantung pada stabilitas volume dan kualitas input.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Memetakan Stasiun Kritis Lini Baru',
        situation: 'Pembimbing meminta Anda mencatat daftar mesin utama beserta perannya dalam aliran produksi.',
        steps: [
          'Berjalan mengikuti aliran material dari awal hingga akhir (dengan pendampingan).',
          'Catat nama umum, fungsi utama, dan input/output tiap mesin.',
          'Tandai mesin yang tidak memiliki jalur cadangan paralel.',
          'Gunakan peta sederhana tersebut sebagai dasar pengumpulan data cycle time atau downtime.',
        ],
      },
    },
    takeaways: [
      'Empat kategori fungsional utama: Forming, Material Handling, Assembly & Joining, serta Inspection & Testing.',
      'Mesin khusus (dedicated) beroutput tinggi namun lebih berisiko menjadi titik henti tunggal.',
      'Klasifikasi mesin mempermudah penentuan prioritas analisis Production Engineering.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa kerusakan pada mesin dedicated di jalur tunggal lebih berdampak parah terhadap output dibanding satu meja perakitan manual dari lima meja paralel?',
        hint: 'Bandingkan ketersediaan kapasitas cadangan (redundancy) pada kedua konfigurasi.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa sebuah stasiun dengan variasi model sangat tinggi tidak selalu cocok dijadikan mesin dedicated otomatis penuh?',
        hint: 'Pikirkan biaya investasi tooling dan waktu pergantian model (changeover).',
      },
    ],
  },
  {
    lessonId: 'm02-l03',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'power-transmission',
    diagramCaption:
      'Visualisasi interaktif aliran tenaga mekanis dari motor listrik → gearbox → pulley/belt → beban konveyor. Ubah rasio reduksi untuk melihat hubungan RPM dan torsi.',
    objectives: [
      'Menjelaskan fungsi sistem transmisi daya mekanis dalam meneruskan tenaga motor.',
      'Membedakan peran poros (shaft), coupling, belt & pulley, rantai, gear, dan bearing.',
      'Memahami hubungan dasar antara kecepatan putar (RPM) dan torsi pada gearbox reduksi.',
    ],
    introduction: [
      'Motor listrik umumnya berputar sangat cepat dengan torsi relatif kecil. Padahal konveyor yang mengangkut kabinet kulkas membutuhkan putaran lebih pelan namun tenaga dorong (torsi) yang kuat. Sistem transmisi daya mekanis menjembatani kebutuhan tersebut.',
    ],
    glossary: [
      {
        term: 'Torque (torsi)',
        idMeaning: 'Gaya putar yang diperlukan untuk mulai menggerakkan atau memutar suatu beban.',
        example: 'Konveyor yang penuh kabinet membutuhkan torsi lebih besar daripada konveyor kosong.',
      },
      {
        term: 'Gearbox / Reducer',
        idMeaning: 'Susunan roda gigi untuk menurunkan kecepatan putar sekaligus memperbesar torsi.',
        example: 'Rasio 1:4 menurunkan kecepatan hingga seperempatnya tetapi menaikkan torsi secara teoretis.',
      },
      {
        term: 'Bearing (bantalan)',
        idMeaning: 'Komponen penopang poros berputar untuk mengurangi gesekan dan menjaga sumbu tetap lurus.',
        example: 'Bearing yang mulai aus biasanya menimbulkan suara mendengung atau suhu panas.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbandingan Komponen Transmisi Umum',
        paragraphs: ['Masing-masing mekanisme dipilih sesuai jarak poros, beban, dan kebutuhan perawatan:'],
        comparisonTable: {
          headers: ['Komponen', 'Kelebihan', 'Hal yang Perlu Diamati'],
          rows: [
            ['Belt & Pulley', 'Halus, meredam kejut, cocok jarak agak jauh', 'Ketegangan sabuk, risiko slip, keausan tepi'],
            ['Chain & Sprocket', 'Kuat untuk beban berat tanpa slip', 'Pelumasan, peregangan rantai, kebisingan'],
            ['Gear / Gearbox', 'Presisi rasio reduksi & kompak', 'Kondisi oli, suhu rumah gear, suara'],
            ['Coupling & Shaft', 'Menghubungkan sumbu motor ke beban', 'Kelurusan sumbu (alignment) & getaran'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Sumber Putaran',
        input: 'Energi listrik masuk ke motor',
        process: 'Motor menghasilkan putaran awal ber-RPM relatif tinggi.',
        output: 'Daya mekanis di poros motor.',
      },
      {
        step: '2',
        title: 'Penyesuaian RPM & Torsi',
        input: 'Poros motor terhubung ke gearbox/pulley',
        process: 'Rasio reduksi menurunkan kecepatan dan meningkatkan torsi sesuai beban.',
        output: 'Kecepatan kerja stabil untuk konveyor atau mekanisme mesin.',
      },
      {
        step: '3',
        title: 'Penyaluran ke Beban',
        input: 'Putaran torsi tinggi dari output reducer',
        process: 'Belt/rantai/shaft menggerakkan roller konveyor atau mekanisme tekan.',
        output: 'Material berpindah stabil.',
      },
    ],
    machines: [
      {
        name: 'Unit Konveyor Berpenggerak Motor–Gearbox',
        function: 'Memindahkan kabinet/komponen antar stasiun dengan kecepatan stabil.',
        principle: 'Reduksi putaran motor melalui gearbox lalu diteruskan oleh belt/rantai ke roller.',
        components: ['Motor listrik', 'Gearbox', 'Coupling', 'Belt/rantai', 'Bearing'],
        inputOutput: 'Input: daya listrik → Output: gerak translasi konveyor.',
        considerations: 'Pengaman (belt/chain guard) wajib terpasang penuh saat beroperasi.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Prinsip transmisi daya mekanis berlaku universal untuk seluruh mesin produksi dan konveyor manufaktur. Tidak ada klaim merek gearbox atau tipe sabuk PMI.',
    },
    defects: [
      {
        name: 'Belt Slip (Sabuk Selip) atau Kendor',
        appearance: 'Kecepatan konveyor tidak stabil atau melambat saat beban bertambah.',
        causes: 'Sabuk mulai memanjang, aus, atau terkena oli/kotoran.',
        impact: 'Cycle time meningkat dan jarak antar unit tidak teratur.',
        inspection: 'Pengamatan visual kecepatan, suara decit, dan laporan operator.',
        prevention: 'Pemeriksaan ketegangan belt dalam jadwal preventive maintenance oleh teknisi berwenang.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Bearing aus atau pelumasan rantai kering',
        effect: 'Gesekan meningkat → suara kasar, panas naik, beban arus motor membesar, hingga potensi macet mendadak.',
        detection: 'Indikator suara tidak normal, bau panas ringan, atau tren peningkatan arus motor.',
        peAnalysis: 'Catat gejala sejak dini untuk menjadwalkan pemeriksaan PM sebelum berubah menjadi breakdown stop.',
      },
    ],
    productionEngineering: {
      summary:
        'Ketidakstabilan mekanis pada sistem transmisi sering menjadi alasan tersembunyi mengapa sebuah konveyor "terasa lebih lambat" atau sering memicu henti singkat.',
      coreQuestions: {
        howItWorks: 'Putaran motor berkecepatan tinggi diubah oleh gearbox, belt/pulley, atau rantai agar menghasilkan kecepatan dan torsi yang cocok dengan beban.',
        potentialIssues: 'Belt slip, rantai kendor, keausan bearing, misalignment poros, dan panas/suara berlebih.',
        howPeEvaluates: 'Mengukur kestabilan waktu tempuh konveyor (cycle time), mencatat perubahan suara/getaran, serta meninjau riwayat pelumasan/PM bersama maintenance.',
      },
      pillars: [
        { label: 'Speed Stability', insight: 'Kecepatan konveyor yang goyah merusak irama kerja antar stasiun.' },
        { label: 'Early Symptoms', insight: 'Suara, getaran, dan panas adalah sinyal awal sebelum kerusakan total.' },
        { label: 'Guard Safety', insight: 'Dilarang memeriksa sabuk atau rantai saat mesin masih berputar.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Konveyor Tidak Berjalan Stabil Saat Beban Penuh',
        situation: 'Saat kabinet padat di atas konveyor, laju transfer sedikit melambat dibanding kondisi kosong.',
        steps: [
          'Ukur waktu tempuh satu titik referensi saat konveyor kosong vs penuh dari luar guard.',
          'Catat apakah terdengar bunyi decit belt atau hentakan rantai.',
          'Laporkan data perbandingan tersebut ke supervisor dan tim maintenance — jangan menyentuh sabuk atau guard sendiri.',
          'Verifikasi kembali kestabilan waktu tempuh setelah pengecekan resmi selesai.',
        ],
      },
    },
    takeaways: [
      'Transmisi daya mekanis menyesuaikan kecepatan putar (RPM) dan torsi dari motor menuju beban.',
      'Rasio reduksi lebih besar = putaran lebih lambat tetapi torsi dorong lebih kuat.',
      'Gejala seperti slip, suara kasar, dan getaran adalah indikator penting bagi pemeliharaan preventif.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Jika sebuah konveyor penuh beban tiba-tiba melambat namun motor listriknya tetap berputar normal, komponen transmisi mana yang paling mungkin mengalami slip?',
        hint: 'Perhatikan komponen fleksibel yang mengandalkan gesekan di antara dua pulley.',
      },
      {
        kind: 'Diagnosis',
        question: 'Mengapa membiarkan bearing yang mulai berdengung terus bekerja hingga macet jauh lebih merugikan dibanding menjadwalkan pemeriksaan PM?',
        hint: 'Bandingkan unplanned breakdown saat shift produksi versus perbaikan terencana singkat.',
      },
    ],
  },
];

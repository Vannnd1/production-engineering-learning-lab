import type { LessonContent } from '../../types/learning';

export const MODULE_02_PART_4: LessonContent[] = [
  {
    lessonId: 'm02-l10',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-plcopen', 'ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
    diagramKey: 'automation-layers',
    diagramCaption:
      'Visualisasi integrasi lapisan lapangan (sensor/tombol), kendali (logika PLC), dan output aktuator dalam satu sistem otomasi.',
    objectives: [
      'Menjelaskan hierarki umum sistem otomasi (piramida otomasi sederhana).',
      'Memahami perbedaan sistem kendali open-loop dan closed-loop.',
      'Melihat bagaimana data dari lantai produksi naik ke sistem pemantauan manajemen.',
    ],
    introduction: [
      'Sekarang Anda sudah mengenal motor, pneumatik, hidrolik, sensor, PLC, dan HMI. Materi ini menyatukan semuanya menjadi satu gambaran utuh: bagaimana perangkat-perangkat tersebut membentuk sistem otomasi dan kendali industri.',
    ],
    glossary: [
      {
        term: 'Closed-Loop Control',
        idMeaning: 'Sistem kendali yang memakai umpan balik (feedback) sensor untuk memastikan output sesuai target.',
        example: 'Menjaga suhu ruang atau memastikan silinder sudah mencapai posisi ujung sebelum tahap berikutnya jalan.',
      },
      {
        term: 'Open-Loop Control',
        idMeaning: 'Sistem kendali yang memberi perintah tanpa mengecek kembali hasil fisiknya lewat sensor.',
        example: 'Timer sederhana yang menggerakkan kipas 10 detik tanpa memastikan kecepatannya.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Tiga Lapisan Sederhana yang Paling Relevan bagi Intern',
        paragraphs: ['Tidak perlu menghafal seluruh piramida pabrik dulu — pahami tiga lapisan inti ini:'],
        comparisonTable: {
          headers: ['Lapisan', 'Contoh Perangkat', 'Peran'],
          rows: [
            ['Field Layer (Lapangan)', 'Sensor, tombol, motor, silinder, katup', 'Berinteraksi langsung dengan material fisik'],
            ['Control Layer (Kendali)', 'PLC, relay, VFD, safety controller', 'Mengatur urutan logika, waktu, & keselamatan'],
            ['Monitoring Layer (Pantau)', 'HMI, Andon, sistem pelaporan', 'Menampilkan status, alarm, & data produksi'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Sinyal dari Field Layer',
        input: 'Kondisi fisik material / mesin',
        process: 'Sensor membaca posisi/keadaan dan mengirim sinyal.',
        output: 'Masukan ke lapisan kendali.',
      },
      {
        step: '2',
        title: 'Keputusan di Control Layer',
        input: 'Data sensor + aturan logika',
        process: 'PLC memutuskan aksi berikutnya dan memastikan interlock aman.',
        output: 'Perintah ke aktuator & pembaruan status.',
      },
      {
        step: '3',
        title: 'Informasi di Monitoring Layer',
        input: 'Status, alarm, & jumlah output',
        process: 'HMI menampilkan informasi untuk operator dan bahan evaluasi PE.',
        output: 'Keputusan cepat & perbaikan berkelanjutan.',
      },
    ],
    machines: [
      {
        name: 'Arsitektur Otomasi Terintegrasi (Umum)',
        function: 'Menghubungkan proses fisik dengan visibilitas data.',
        principle: 'Koordinasi terstruktur lintas lapisan lapangan, kendali, dan monitoring.',
        components: ['Field devices', 'Controller (PLC)', 'Jaringan komunikasi', 'HMI / Monitoring'],
        inputOutput: 'Input: kondisi fisik → Output: operasi otomatis + informasi status.',
        considerations: 'Gangguan komunikasi atau sensor memengaruhi lapisan di atasnya secara berantai.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Materi menggunakan kerangka arsitektur otomasi umum (PLCopen, Siemens SCE, Rockwell). Tidak mengasumsikan konfigurasi jaringan atau SCADA di PMI.',
    },
    defects: [
      {
        name: 'Data Monitoring Tidak Sesuai Kondisi Lapangan',
        appearance: 'Tampilan layar menunjukkan output atau status yang berbeda dari fisik.',
        causes: 'Sensor menghitung ganda, sinyal komunikasi putus, atau reset counter tidak sesuai shift.',
        impact: 'Laporan produktivitas dan evaluasi KPI menjadi keliru.',
        inspection: 'Bandingkan hitungan fisik sampel dengan angka tampilan layar.',
        prevention: 'Verifikasi akurasi penghitung secara berkala bersama tim terkait.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Sistem hanya memakai open-loop (timer) padahal tekanan/beban berubah-ubah',
        effect: 'Saat silinder melambat sedikit, langkah berikutnya terlanjur berjalan sebelum part terjepit penuh → cacat rakitan.',
        detection: 'Cacat posisi meningkat terutama saat tekanan udara atau beban berfluktuasi.',
        peAnalysis: 'Evaluasi apakah konfirmasi sensor (closed-loop) dibutuhkan di titik kritis bersama tim otomasi.',
      },
    ],
    productionEngineering: {
      summary:
        'Ini adalah titik temu terkuat antara latar belakang Informatika dan Production Engineering: membaca alur data dari fisik hingga layar pelaporan agar keputusan perbaikan akurat.',
      coreQuestions: {
        howItWorks: 'Sensor lapangan mengirim sinyal ke PLC yang menjalankan logika closed-loop, menggerakkan aktuator, dan meneruskan data ke lapisan monitoring.',
        potentialIssues: 'Putusnya umpan balik (open-loop di titik kritis), ketidaksesuaian angka counter, atau keterlambatan informasi gangguan.',
        howPeEvaluates: 'Memverifikasi kesesuaian data fisik vs laporan HMI, melacak titik blind-spot sensor, dan memetakan peluang visibilitas data.',
      },
      pillars: [
        { label: 'Data Integrity', insight: 'Analisis KPI hanya sebaik akurasi sinyal sensor di bawahnya.' },
        { label: 'Closed-Loop Mindset', insight: 'Selalu tanyakan: bagaimana mesin tahu aksi sebelumnya benar-benar selesai?' },
        { label: 'IT–OT Bridge', insight: 'Pemahaman sistem & data memberi nilai tambah besar bagi lulusan Informatika.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Selisih Angka Output Layar vs Fisik',
        situation: 'Hitungan fisik akhir shift tercatat 180 unit, sedangkan tampilan HMI menulis 186 unit.',
        steps: [
          'Cek apakah ada unit yang dihitung ulang saat pengujian/rework atau sensor terpicu dua kali.',
          'Dokumentasikan waktu dan lokasi sensor penghitung.',
          'Laporkan selisih kepada pembimbing dan tim otomasi untuk pengecekan.',
        ],
      },
    },
    takeaways: [
      'Tiga lapisan inti otomasi: Field Layer, Control Layer, dan Monitoring Layer.',
      'Closed-loop memakai feedback sensor untuk memastikan proses selesai sebelum lanjut.',
      'Akurasi data KPI bergantung pada kesehatan sensor dan disiplin pencatatan.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa sistem open-loop berbasis waktu tetap berbahaya untuk langkah penjepitan kabinet yang kadang mengalami perlambatan silinder?',
        hint: 'Jika tidak ada sensor konfirmasi posisi, tahap berikutnya akan berjalan walau penjepitan belum selesai.',
      },
      {
        kind: 'Diagnosis',
        question: 'Jika output layar selalu lebih tinggi dari hitungan fisik karton akhir lini, kemungkinan masalah di lapisan mana yang paling wajar dicek pertama?',
        hint: 'Periksa sensor penghitung (double counting) dan prosedur pencatatan unit rework/hold.',
      },
    ],
  },
  {
    lessonId: 'm02-l11',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-iso-12100', 'ref-general-theory'],
    diagramKey: 'machine-safety',
    diagramCaption:
      'Simulasi edukasi rantai Safety Interlock: mesin hanya diizinkan berjalan jika seluruh syarat pengaman (Guard, Light Curtain, E-Stop) bernilai aman.',
    objectives: [
      'Memahami hierarki pengurangan risiko ISO 12100 (desain aman, guard/interlock, informasi penggunaan).',
      'Menjelaskan fungsi safety interlock, light curtain, fixed/interlocked guard, dan emergency stop.',
      'Menegaskan larangan mutlak mem-bypass perangkat keselamatan mesin.',
    ],
    introduction: [
      'Tidak ada target output atau efisiensi yang lebih penting daripada keselamatan manusia. Mesin press, konveyor, dan aktuator bergerak dengan tenaga besar yang dapat mencederai seketika bila tidak dilindungi sistem pengaman yang andal.',
    ],
    glossary: [
      {
        term: 'Safety Interlock',
        idMeaning: 'Mekanisme pengunci keselamatan yang otomatis menghentikan atau mencegah mesin berjalan bila pintu pelindung terbuka.',
        example: 'Membuka pintu guard pada area press langsung memutus izin gerak mesin.',
      },
      {
        term: 'Light Curtain (tirai cahaya keselamatan)',
        idMeaning: 'Barisan berkas sinar inframerah tak terlihat yang memicu penghentian aman bila terhalang tangan atau tubuh.',
        example: 'Melindungi area kerja yang membutuhkan akses pemuatan manual.',
      },
      {
        term: 'LOTO (Lockout / Tagout)',
        idMeaning: 'Prosedur penguncian dan pelabelan sumber energi mesin agar tidak menyala tidak sengaja selama perawatan.',
        example: 'Wajib dilakukan teknisi berwenang sebelum masuk ke area mekanis/listrik.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Tiga Langkah Pengurangan Risiko (ISO 12100)',
        paragraphs: ['Standar induk keselamatan mesin internasional menetapkan prioritas berurutan:'],
        comparisonTable: {
          headers: ['Prioritas', 'Pendekatan', 'Contoh Penerapan'],
          rows: [
            ['1 (Tertinggi)', 'Desain Aman Secara Bawaan', 'Menghilangkan tepi tajam, memperkecil celah jepit'],
            ['2', 'Pelindung & Pengaman (Safeguarding)', 'Guard ber-interlock, light curtain, tombol E-Stop'],
            ['3', 'Informasi Penggunaan & APD', 'Rambu bahaya, SOP tertulis, pelatihan & APD'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pemeriksaan Rantai Pengaman',
        input: 'Status pintu guard, light curtain, & E-Stop',
        process: 'Rangkaian keselamatan mengecek semua perangkat dalam kondisi aman.',
        output: 'Sinyal izin operasi diberikan.',
      },
      {
        step: '2',
        title: 'Pemutusan Seketika Saat Bahaya',
        input: 'Salah satu pengaman terbuka/terhalang',
        process: 'Interlock segera menghentikan gerak berbahaya mesin.',
        output: 'Mesin terkunci aman (Safe Stop).',
      },
      {
        step: '3',
        title: 'Reset Terkontrol',
        input: 'Area sudah dipastikan bebas & aman',
        process: 'Operator/teknisi menutup guard lalu menekan reset sesuai SOP.',
        output: 'Mesin siap beroperasi kembali.',
      },
    ],
    machines: [
      {
        name: 'Perangkat Safety Interlock & E-Stop (Umum)',
        function: 'Melindungi manusia dari titik jepit, potong, benturan, atau sengatan listrik.',
        principle: 'Desain fail-safe (jika kabel putus atau tombol ditekan, mesin langsung berhenti).',
        components: ['Guard interlock switch', 'Light curtain', 'Emergency Stop button', 'Safety relay/controller'],
        inputOutput: 'Input: status fisik pengaman → Output: izin jalan / henti aman.',
        considerations: 'Dilarang keras mengganjal, mem-bypass, atau melepas perangkat pengaman.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Materi merujuk pada standar internasional ISO 12100. Prosedur keselamatan dan aturan LOTO aktual wajib mengikuti ketentuan resmi lokasi pabrik.',
    },
    defects: [
      {
        name: 'Upaya Bypass Pengaman (Pelanggaran Kritis)',
        appearance: 'Pintu guard diganjal atau switch pengaman dimanipulasi agar mesin terus jalan.',
        causes: 'Tekanan target produksi atau kurangnya kesadaran risiko.',
        impact: 'Risiko cedera fatal bagi operator dan pelanggaran keselamatan berat.',
        inspection: 'Audit visual kondisi guard dan kepatuhan standar keselamatan harian.',
        prevention: 'Budaya STOP–CALL–WAIT, perbaikan akar masalah mesin yang sering macet, dan edukasi keselamatan.',
        sourceLabel: 'Technical Documentation',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Light curtain terlalu sering terpicu akibat posisi material menjulur keluar batas aman',
        effect: 'Mesin berhenti berulang kali (nuisance stop) sehingga menggoda pelanggaran pengaman jika tidak ditangani.',
        detection: 'Catatan alarm keselamatan berulang di satu stasiun.',
        peAnalysis: 'Evaluasi tata letak jig/jalur material agar aman dan ergonomis tanpa pernah mengurangi fungsi pengaman.',
      },
    ],
    productionEngineering: {
      summary:
        'Production Engineer yang baik tidak pernah memilih produktivitas dengan mengorbankan keselamatan. Jika pengaman sering mengganggu alur, yang diperbaiki adalah tata letak/ergonomi prosesnya — bukan mematikan pengamannya.',
      coreQuestions: {
        howItWorks: 'Rangkaian pengaman (guard, light curtain, E-Stop) bekerja fail-safe memutus izin gerak bila satu syarat keamanan hilang.',
        potentialIssues: 'Henti akibat pelanggaran zona aman, guard longgar, atau godaan bypass saat mengejar target.',
        howPeEvaluates: 'Memantau frekuensi penghentian terkait pengaman, menilai ergonomi akses material, dan berkoordinasi dengan tim K3/EHS.',
      },
      pillars: [
        { label: 'Zero Bypass', insight: 'Mem-bypass interlock adalah pelanggaran fatal tanpa pengecualian.' },
        { label: 'Design Out Hazard', insight: 'Perbaiki posisi kerja agar aman sekaligus nyaman dioperasikan.' },
        { label: 'Stop–Call–Wait', insight: 'Bila menemukan kondisi tidak aman, hentikan dan lapor ke pembimbing.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Light Curtain Sering Terpicu Saat Muat Part',
        situation: 'Mesin berhenti beberapa kali karena siku operator sesekali melintasi berkas light curtain.',
        steps: [
          'Amati dari luar zona bahaya tanpa menyentuh perangkat pengaman.',
          'Catat posisi meja material dan postur gerak operator yang memicu gangguan.',
          'Diskusikan bersama pembimbing dan tim EHS apakah penempatan baki part bisa diperbaiki agar lebih ergonomis.',
        ],
      },
    },
    takeaways: [
      'ISO 12100 mengutamakan desain aman, disusul guard/interlock, lalu peringatan/APD.',
      'Rangkaian safety interlock dirancang fail-safe: bila satu syarat hilang, mesin berhenti aman.',
      'Safety interlock tidak pernah boleh di-bypass untuk alasan produktivitas apa pun.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Sebuah mesin sering berhenti karena siku operator menyentuh zona light curtain saat mengambil part. Solusi mana yang sesuai prinsip ISO 12100?',
        hint: 'Perbaiki posisi baki/ergonomi area kerja bersama tim EHS — jangan mematikan atau mempersempit pengaman sendiri.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa tombol E-Stop dirancang berprinsip normally-closed / fail-safe?',
        hint: 'Pikirkan apa yang terjadi bila kabel tombol E-Stop putus: mesin harus langsung berhenti, bukan tetap berjalan tanpa rem.',
      },
    ],
  },
  {
    lessonId: 'm02-l12',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-siemens-sce', 'ref-festo-pneumatics', 'ref-iso-12100', 'ref-general-theory'],
    diagramKey: 'troubleshooting-compare',
    diagramCaption:
      'Gunakan pola alarm dan indikator HMI sebagai titik awal dokumentasi saat mendampingi proses troubleshooting dasar.',
    objectives: [
      'Memahami langkah sistematis troubleshooting dasar tanpa langsung menebak-nebak.',
      'Membedakan peran Preventive, Corrective, dan Breakdown Maintenance dalam menjaga keandalan mesin.',
      'Mengetahui batas kewenangan tegas peserta magang selama investigasi gangguan.',
    ],
    introduction: [
      'Mesin di pabrik mana pun pasti pernah mengalami penurunan performa atau berhenti mendadak. Perbedaan antara pabrik yang efisien dan yang sering kewalahan terletak pada disiplin troubleshooting berbasis fakta dan perawatan rutin.',
    ],
    glossary: [
      {
        term: 'Preventive Maintenance (PM)',
        idMeaning: 'Perawatan terjadwal (cek, bersih, lumasi, ganti part aus) sebelum terjadi kerusakan.',
        example: 'Menguras air filter FRL dan mengecek ketegangan belt setiap minggu.',
      },
      {
        term: 'Corrective / Breakdown Maintenance',
        idMeaning: 'Corrective: perbaikan terencana saat gejala awal terdeteksi. Breakdown: tindakan darurat setelah mesin berhenti total.',
        example: 'Memperbaiki kebocoran selang sebelum mesin mati termasuk tindakan preventif/korektif.',
      },
      {
        term: 'MTTR & MTBF',
        idMeaning: 'MTTR = rata-rata waktu perbaikan hingga jalan lagi; MTBF = rata-rata waktu antar kerusakan.',
        example: 'Semakin tinggi MTBF dan semakin rendah MTTR, semakin andal mesin tersebut.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Urutan 5 Langkah Troubleshooting Dasar (Berbasis Observasi)',
        paragraphs: ['Hindari kebiasaan "coba ganti komponen dulu" tanpa data. Gunakan urutan sistematis ini:'],
        bullets: [
          '1. Pastikan Keselamatan & Status: amati dari luar area bahaya, catat kondisi lampu/alarm.',
          '2. Kumpulkan Fakta (Gejala vs Waktu): apa yang berubah? Kapan mulai terjadi? Model mana?',
          '3. Periksa Penyebab Sederhana di Luar Panel (bersama operator): material habis/nyangkut, sensor kotor, guard terbuka.',
          '4. Eskalasi ke Teknisi Berwenang: sampaikan fakta ringkas untuk pemeriksaan mekanis, fluida, atau listrik/PLC.',
          '5. Dokumentasikan & Cegah Berulang: catat akar masalah dan tindakan dalam log perawatan.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Deteksi & Pengamatan Aman',
        input: 'Mesin berhenti / output melenceng',
        process: 'Catat waktu, alarm HMI, dan gejala visual/suara dari zona aman.',
        output: 'Data fakta awal.',
      },
      {
        step: '2',
        title: 'Koordinasi & Perbaikan Berwenang',
        input: 'Laporan fakta awal',
        process: 'Teknisi maintenance menjalankan LOTO dan perbaikan sesuai SOP.',
        output: 'Mesin pulih ke kondisi aman.',
      },
      {
        step: '3',
        title: 'Evaluasi & Pencegahan',
        input: 'Catatan riwayat kerusakan',
        process: 'Tim PE & maintenance mengevaluasi pola berulang untuk mencegah kejadian serupa.',
        output: 'Pembaruan checklist PM / perbaikan proses.',
      },
    ],
    machines: [
      {
        name: 'Sistem Pencatatan & Checklist PM (Umum)',
        function: 'Menjaga jejak riwayat gangguan, penggantian part, dan tren keandalan.',
        principle: 'Dokumentasi konsisten memudahkan analisis 5 Whys / Pareto.',
        components: ['Log downtime harian', 'Checklist PM', 'Riwayat work order'],
        inputOutput: 'Input: kejadian lapangan → Output: data keandalan mesin.',
        considerations: 'Catatan yang kabur seperti "mesin error" tidak membantu mencegah masalah terulang.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Prinsip troubleshooting dasar dan klasifikasi maintenance berlaku umum di seluruh industri manufaktur (tidak merinci CMMS atau SOP internal PMI).',
    },
    defects: [
      {
        name: 'Dokumentasi Gangguan Tidak Lengkap',
        appearance: 'Catatan hanya menulis "stop" atau "reset done" tanpa penyebab nyata.',
        causes: 'Tergesa-gesa mengembalikan produksi tanpa sempat mencatat fakta penting.',
        impact: 'Masalah sama berulang tiap minggu dan sulit dianalisis akar penyebabnya.',
        inspection: 'Tinjau kualitas kelengkapan log downtime mingguan.',
        prevention: 'Gunakan kategori kode gangguan yang sederhana dan jelas.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Fokus hanya pada perbaikan cepat (temporary fix) tanpa mencari akar masalah',
        effect: 'Kerusakan yang sama terulang kembali → MTBF turun dan beban kerja tim maintenance menumpuk.',
        detection: 'Satu mesin muncul berulang kali di posisi teratas daftar downtime bulanan.',
        peAnalysis: 'Ajak tim berwenang melakukan 5 Whys menggunakan data riwayat gangguan yang rapi.',
      },
    ],
    productionEngineering: {
      summary:
        'Materi penutup Modul 02 ini merangkum sikap terbaik seorang Production Engineering Intern: sistematis, berbasis data, kooperatif dengan operator/teknisi, dan disiplin pada keselamatan.',
      coreQuestions: {
        howItWorks: 'Troubleshooting sistematis dimulai dari keselamatan, pengumpulan fakta gejala, eskalasi ke teknisi berwenang, hingga dokumentasi pencegahan.',
        potentialIssues: 'Perbaikan tambal sulam tanpa akar masalah, catatan downtime kabur, dan intervensi di luar kewenangan.',
        howPeEvaluates: 'Menganalisis pola MTBF/MTTR sederhana, menyusun ringkasan gangguan berulang, dan membantu menyempurnakan checklist PM.',
      },
      pillars: [
        { label: 'Facts First', insight: 'Catatan yang rapi ("kapan, di mana, berapa lama") menghemat jam investigasi.' },
        { label: 'Boundary Respect', insight: 'Observasi & analisis = tugas intern; perbaikan panel/mesin = teknisi berwenang.' },
        { label: 'Prevent Recurrence', insight: 'Tujuan akhir analisis adalah mencegah kejadian yang sama terulang.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Cycle Time Meningkat di Akhir Minggu',
        situation: 'Catatan shift menunjukkan satu stasiun mulai lebih lambat 4 detik dari awal minggu.',
        steps: [
          'Kumpulkan data waktu siklus harian selama 5 hari terakhir.',
          'Tinjau log alarm HMI dan catatan pembersihan/PM stasiun tersebut.',
          'Sampaikan ringkasan tren kepada pembimbing untuk evaluasi bersama operator & teknisi.',
          'Pantau apakah perbaikan mengembalikan waktu siklus ke nilai standar.',
        ],
      },
    },
    takeaways: [
      'Gunakan urutan fakta → gejala → eskalasi → dokumentasi saat menghadapi gangguan mesin.',
      'PM mencegah kerusakan, Corrective memperbaiki gejala awal, Breakdown menangani henti total.',
      'Intern fokus pada observasi, pengumpulan data, dan analisis di bawah arahan pembimbing.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Sebuah catatan downtime hanya menulis "Stasiun 3 error — sudah di-reset". Informasi apa yang kurang agar PE dapat mencegah masalah berulang?',
        hint: 'Tambahkan waktu kejadian, durasi henti, kode alarm spesifik, kondisi material/model saat itu, dan gejala fisik yang teramati.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Jika sebuah lini sering mengalami gangguan berulang yang cepat di-reset, mengapa hal itu tetap berbahaya bagi target produksi bulanan?',
        hint: 'Akumulasi puluhan henti singkat (minor stop) diam-diam menurunkan MTBF dan memangkas jam operasi efektif.',
      },
    ],
  },
];

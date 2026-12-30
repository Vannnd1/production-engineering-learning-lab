import type { LessonContent } from '../../types/learning';

export const MODULE_03_PART_4: LessonContent[] = [
  {
    lessonId: 'm03-l10',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'hmi-monitoring',
    diagramCaption:
      'Kumpulan KPI produksi yang sehat menyeimbangkan output, kecepatan, waktu henti, dan kualitas.',
    objectives: [
      'Mengenali 7 KPI produksi utama: Output/shift, Defect Rate, Downtime, Availability, OEE, Cycle Time, dan Productivity.',
      'Memahami hubungan saling memengaruhi antar indikator.',
      'Menghindari keputusan sempit yang hanya mengejar satu KPI.',
    ],
    introduction: [
      'Key Performance Indicator (KPI) adalah angka ringkas yang membantu tim menilai kesehatan lantai produksi secara cepat. Tanpa KPI yang seimbang, mudah sekali terjadi keputusan yang "terlihat bagus di satu metrik tetapi merusak metrik lain".',
    ],
    glossary: [
      {
        term: 'Defect Rate (tingkat cacat)',
        idMeaning: 'Persentase unit cacat dibanding total unit yang diproduksi.',
        example: '17 reject dari 425 total unit = (17 / 425) × 100% = 4,0%.',
      },
      {
        term: 'Leading vs Lagging Indicator',
        idMeaning: 'Lagging mengukur hasil akhir (OEE bulanan); Leading memantau gejala dini (peringatan suhu/cycle time harian).',
        example: 'Kenaikan minor stop adalah indikator dini sebelum target output gagal.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Ringkasan 7 KPI Produksi Inti & Keterkaitannya',
        paragraphs: ['Tidak ada satu KPI pun yang berdiri sendiri — baca selalu secara berpasangan:'],
        comparisonTable: {
          headers: ['KPI', 'Rumus / Ukuran', 'Fungsi Evaluasi'],
          rows: [
            ['Output per Shift', 'Jumlah unit baik / shift', 'Pencapaian rencana harian'],
            ['Defect Rate', '(Reject / Total) × 100%', 'Kualitas & pemborosan rework'],
            ['Downtime', 'Total menit berhenti', 'Kerugian waktu operasi'],
            ['Availability', 'Operating / Planned × 100%', 'Keandalan ketersediaan mesin'],
            ['OEE', 'A × P × Q', 'Efektivitas aset menyeluruh'],
            ['Cycle Time', 'Waktu aktual / unit', 'Kecepatan & identifikasi bottleneck'],
            ['Productivity', 'Good Output / Input', 'Efisiensi penggunaan sumber daya'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pilih KPI Sesuai Tujuan',
        input: 'Pertanyaan manajemen/lini',
        process: 'Padukan minimal metrik output, kualitas, dan keselamatan.',
        output: 'Set KPI seimbang.',
      },
      {
        step: '2',
        title: 'Baca Tren, Bukan Satu Angka',
        input: 'Data harian/mingguan',
        process: 'Amati apakah performa membaik, stabil, atau memburuk.',
        output: 'Prioritas tindak lanjut jelas.',
      },
    ],
    machines: [
      {
        name: 'Papan KPI Harian (Daily Management Board)',
        function: 'Membuat kondisi produksi terlihat jelas oleh seluruh tim shift.',
        principle: 'Hijau = sesuai target, Merah = perlu analisis & tindakan.',
        components: ['Grafik output per jam', 'Defect & downtime top 3', 'Status tindakan'],
        inputOutput: 'Input: rekap shift → Output: keselarasan fokus tim.',
        considerations: 'KPI dipakai untuk memperbaiki proses, bukan menyalahkan operator.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Daftar 7 KPI di atas adalah praktik umum industri manufaktur. Target angka resmi internal masing-masing perusahaan tidak diasumsikan.',
    },
    defects: [
      {
        name: 'Sub-Optimasi KPI Tunggal',
        appearance: 'Output kotor memecahkan rekor, namun angka rework dan komplain melonjak.',
        causes: 'Hanya memberi penekanan pada kecepatan tanpa mengawal Defect Rate.',
        impact: 'Biaya total pabrik membengkak meski angka output tampak tinggi.',
        inspection: 'Tinjau selalu grafik output berdampingan dengan Defect Rate.',
        prevention: 'Gunakan scorecard seimbang (SQCD).',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Kemampuan membaca kombinasi KPI adalah pembeda utama seorang engineer yang memahami dinamika pabrik secara utuh.',
      coreQuestions: {
        howItWorks: 'Tujuh KPI inti saling terhubung: kenaikan Downtime menurunkan Availability & OEE; kenaikan Defect Rate menurunkan Quality & Productivity baik.',
        potentialIssues: 'Terobsesi satu angka saja, data terlambat diperbarui, atau definisi berbeda antar shift.',
        howPeEvaluates: 'Membaca tren berpasangan (output vs kualitas, CT vs downtime) dan menyusun visualisasi yang jujur.',
      },
      pillars: [
        { label: 'Balanced View', insight: 'Output selalu dilihat bersama kualitas dan keselamatan.' },
        { label: 'Trend Matters', insight: 'Tren 7 hari lebih bermakna daripada lonjakan 1 hari.' },
        { label: 'Shared Definition', insight: 'Samakan rumus agar antar shift sebanding.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Defect Rate Naik Saat Kecepatan Ditingkatkan',
        situation: 'Output total naik 5%, tetapi Defect Rate melonjak dari 1,5% ke 5,0%.',
        steps: [
          'Hitung Good Output bersih! Contoh: dari 400 unit (6 cacat → 394 baik) menjadi 420 unit (21 cacat → 399 baik).',
          'Tunjukkan bahwa kenaikan output bersih hanya +5 unit tetapi biaya scrap/rework naik lebih dari 3 kali lipat.',
          'Diskusikan data tersebut bersama pembimbing dan QC.',
        ],
      },
    },
    takeaways: [
      'Defect Rate = (Reject / Total) × 100%; pastikan tidak tercampur dalam angka Good Output.',
      'Jangan pernah menilai kinerja lini dari satu KPI tunggal.',
      'Kenaikan tipis output kotor bisa merugikan bila disertai lonjakan Defect Rate.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Jika Output Total naik dari 400 ke 420 unit, tetapi Reject naik dari 8 ke 28 unit, apakah Good Output shift tersebut benar-benar bertambah?',
        hint: '400 − 8 = 392 unit baik vs 420 − 28 = 392 unit baik! Tidak bertambah sama sekali, malah membuang bahan 20 unit.',
      },
      {
        kind: 'Skenario PE',
        question: 'Pasangan dua indikator apa yang wajib Anda tampilkan berdampingan saat mengevaluasi peningkatan kecepatan konveyor?',
        hint: 'Gabungkan indikator kecepatan/output dengan indikator kualitas (Defect Rate) atau keamanan.',
      },
    ],
  },
  {
    lessonId: 'm03-l11',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'quality-testing',
    diagramCaption:
      'Root Cause Analysis menghubungkan temuan cacat atau downtime berulang ke akar penyebab sejati agar tidak terulang.',
    objectives: [
      'Menjelaskan dan mempraktikkan metode 5 Whys secara berurutan berbasis fakta.',
      'Mengelompokkan kemungkinan penyebab menggunakan Fishbone Diagram (4M/6M).',
      'Membedakan Corrective Action (tindakan korektif) dan Preventive Action (tindakan pencegahan), serta peran Pareto Analysis.',
    ],
    introduction: [
      'Saat mesin berhenti atau cacat muncul, memperbaiki gejala saja hanya memberi kelegaan sementara. Root Cause Analysis (RCA) adalah disiplin mencari "akar sebenarnya" supaya masalah yang sama tidak terus kembali.',
    ],
    glossary: [
      {
        term: 'Pareto Analysis (Aturan 80/20)',
        idMeaning: 'Mengurutkan jenis masalah dari yang paling sering/besar dampaknya agar fokus tim tertuju pada prioritas utama.',
        example: 'Jika 2 dari 8 jenis downtime menyumbang 75% total menit henti, selesaikan 2 masalah itu dulu.',
      },
      {
        term: '5 Whys',
        idMeaning: 'Teknik menanyakan "Mengapa?" berulang kali (tidak harus persis lima kali) hingga mencapai penyebab sistemik yang dapat diperbaiki.',
        example: 'Sensor gagal → lensa kotor → debu masuk → pelindung lepas → baut tidak masuk checklist PM.',
      },
      {
        term: 'Fishbone Diagram (Ishikawa / 4M)',
        idMeaning: 'Diagram tulang ikan untuk memetakan dugaan penyebab dalam kategori Man, Machine, Method, Material (dan opsional Measurement, Environment).',
        example: 'Membantu tim tidak terpaku menyalahkan satu faktor saja.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Contoh Lengkap 5 Whys + Corrective vs Preventive Action',
        paragraphs: [
          'Masalah: Mesin transfer berhenti 12 menit akibat sensor gagal mendeteksi panel.',
          'Why 1: Mengapa berhenti? Karena sensor tidak mengirim sinyal ON saat panel lewat.',
          'Why 2: Mengapa tidak mengirim sinyal? Karena posisi braket sensor miring 5 mm.',
          'Why 3: Mengapa miring? Karena baut pengikat braket kendur akibat getaran.',
          'Why 4: Mengapa bisa kendur tak terdeteksi? Karena titik tersebut belum ada penanda garis (torque mark) atau jadwal cek rutin.',
          'Corrective Action (mengatasi kejadian saat ini): Teknisi merapikan & mengencangkan braket sensor.',
          'Preventive Action (mencegah terulang): Tambahkan penanda visual dan masukkan pengecekan braket ke checklist PM berkala.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Prioritaskan dengan Pareto',
        input: 'Data cacat / downtime',
        process: 'Urutkan dari dampak terbesar.',
        output: '1–2 masalah fokus utama.',
      },
      {
        step: '2',
        title: 'Petakan dengan Fishbone & 5 Whys',
        input: 'Fakta lapangan & diskusi tim',
        process: 'Telusuri sebab–akibat hingga akar sistemik.',
        output: 'Akar masalah terverifikasi.',
      },
      {
        step: '3',
        title: 'Corrective + Preventive Action',
        input: 'Akar masalah',
        process: 'Tetapkan perbaikan langsung, pencegahan berulang, penanggung jawab, & evaluasi.',
        output: 'Masalah tidak kembali muncul.',
      },
    ],
    machines: [
      {
        name: 'Templat Analisis RCA (Umum)',
        function: 'Membantu tim lintas fungsi mendokumentasikan analisis secara runtut.',
        principle: 'Setiap jawaban "Mengapa" harus didukung bukti fisik atau data, bukan asumsi.',
        components: ['Grafik Pareto', 'Fishbone 4M/6M', 'Tabel 5 Whys & Action Plan'],
        inputOutput: 'Input: masalah berulang → Output: tindakan korektif & preventif terukur.',
        considerations: 'Jangan berhenti di jawaban "operator kurang teliti" — cari kelemahan sistemnya.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Pareto, Fishbone, dan 5 Whys adalah alat pemecahan masalah standar industri secara umum.',
    },
    defects: [
      {
        name: '5 Whys Terjebak Menyalahkan Orang',
        appearance: 'Akar masalah berhenti pada kalimat "operator lalai".',
        causes: 'Analisis terburu-buru tanpa menggali kondisi alat, panduan kerja, atau lingkungan.',
        impact: 'Masalah yang sama tetap terulang pada operator berikutnya.',
        inspection: 'Tanyakan: apakah sistem/tata letak membuat kesalahan mudah terjadi?',
        prevention: 'Fokus pada perbaikan proses, desain kerja, dan checklist.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'RCA mengubah masalah pabrik dari "saling menyalahkan" menjadi investigasi teknik yang tenang, logis, dan menghasilkan perbaikan permanen.',
      coreQuestions: {
        howItWorks: 'Pareto memilih masalah terbesar; Fishbone memetakan kandidat sebab; 5 Whys menggali hingga akar sistemik lalu ditutup dengan tindakan korektif & preventif.',
        potentialIssues: 'Berhenti pada gejala permukaan, tanpa bukti fakta, atau berhenti di "human error".',
        howPeEvaluates: 'Memverifikasi apakah masalah benar-benar tidak muncul kembali pada data minggu-minggu berikutnya.',
      },
      pillars: [
        { label: 'Pareto First', insight: 'Kerjakan yang dampaknya paling besar dulu.' },
        { label: 'Blameless RCA', insight: 'Perbaiki sistem dan proses, bukan menyalahkan manusia.' },
        { label: 'Close the Loop', insight: 'Selalu ukur ulang untuk membuktikan perbaikan berhasil.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Cacat Kemasan Menumpuk di Akhir Bulan',
        situation: 'Tiga jenis masalah tercatat: salah label (45 kejadian), karton lembap (10), sobek (5).',
        steps: [
          'Susun Pareto: salah label menyumbang 45/60 = 75% total masalah!',
          'Fokuskan Fishbone & 5 Whys bersama tim pada salah label.',
          'Usulkan pencegahan seperti disiplin line clearance dan verifikasi barcode.',
        ],
      },
    },
    takeaways: [
      'Pareto menentukan masalah mana yang paling penting diselesaikan dulu.',
      'Fishbone (4M/6M) dan 5 Whys menelusuri akar masalah berbasis bukti.',
      'Corrective memperbaiki kondisi saat ini; Preventive mencegah terulang di masa depan.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Dalam analisis 5 Whys, mengapa jawaban "Operator kurang fokus" hampir selalu belum merupakan akar masalah akhir?',
        hint: 'PE mencari faktor sistemik: apakah instruksi visual kurang jelas, komponen mirip, atau pencahayaan/ergonomi melelahkan?',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Apa beda utama antara Corrective Action dan Preventive Action pada contoh baut braket sensor yang kendur?',
        hint: 'Mengencangkan baut hari ini = Corrective; memberi torque mark & masuk checklist PM rutin = Preventive.',
      },
    ],
  },
  {
    lessonId: 'm03-l12',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'packing-flow',
    diagramCaption:
      'Kaizen dan siklus PDCA mengubah perbaikan kecil harian menjadi peningkatan keandalan jangka panjang.',
    objectives: [
      'Menjelaskan filosofi Continuous Improvement dan Kaizen.',
      'Menguraikan keempat tahap siklus PDCA (Plan–Do–Check–Act).',
      'Menghubungkan seluruh konsep Modul 01–03 ke peran nyata peserta magang PE.',
    ],
    introduction: [
      'Pabrik kelas dunia tidak selalu berubah melalui proyek besar berbiaya miliaran. Banyak peningkatan luar biasa justru lahir dari puluhan perbaikan kecil yang terukur, berkelanjutan, dan melibatkan semua orang di lini — itulah semangat Kaizen.',
    ],
    glossary: [
      {
        term: 'Kaizen (perbaikan berkelanjutan)',
        idMeaning: 'Pendekatan melakukan perbaikan kecil secara terus-menerus untuk menghilangkan pemborosan, mempermudah kerja, dan meningkatkan mutu.',
        example: 'Menata ulang posisi wadah sekrup 20 cm lebih dekat untuk memangkas gerak tak perlu.',
      },
      {
        term: 'PDCA (Plan–Do–Check–Act)',
        idMeaning: 'Siklus ilmiah empat tahap untuk memastikan setiap perbaikan terencana, diuji, dievaluasi datanya, dan dibakukan.',
        example: 'Plan: target turun 2 dtk; Do: uji coba 1 shift; Check: ukur aktual; Act: jadikan SOP baru bila terbukti.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Empat Tahap Siklus PDCA',
        paragraphs: ['PDCA menjaga perbaikan tetap disiplin dan tidak berhenti di tengah jalan:'],
        comparisonTable: {
          headers: ['Tahap', 'Aktivitas Utama', 'Pertanyaan Kunci'],
          rows: [
            ['Plan (Rencana)', 'Tetapkan masalah, baseline data, & target', 'Apa masalahnya dan berapa target terukurnya?'],
            ['Do (Laksanakan)', 'Uji coba terbatas sesuai izin pembimbing', 'Apakah perbaikan berjalan aman di uji coba?'],
            ['Check (Evaluasi)', 'Bandingkan data sesudah vs sebelum', 'Apakah target benar-benar tercapai tanpa efek samping?'],
            ['Act (Standarkan)', 'Bakukan jika berhasil atau ulangi siklus', 'Bagaimana menjaga hasil baik ini tidak kembali memburuk?'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Identifikasi Pemborosan Kecil',
        input: 'Observasi lantai pabrik (menunggu, gerak berlebih, salah letak)',
        process: 'Catat ide sederhana beserta foto/data awal (Plan).',
        output: 'Proposal Kaizen ringan.',
      },
      {
        step: '2',
        title: 'Uji Coba & Ukur Hasil',
        input: 'Persetujuan supervisor/pembimbing',
        process: 'Terapkan uji coba aman (Do) lalu ukur perbandingan sebelum–sesudah (Check).',
        output: 'Bukti dampak kuantitatif.',
      },
      {
        step: '3',
        title: 'Standarisasi (Act)',
        input: 'Hasil terbukti positif',
        process: 'Dokumentasikan ke instruksi kerja resmi dan lanjutkan perbaikan berikutnya.',
        output: 'Standar baru yang lebih baik.',
      },
    ],
    machines: [
      {
        name: 'Catatan Sebelum–Sesudah (Kaizen Sheet)',
        function: 'Mendokumentasikan ide, biaya, keselamatan, dan hasil terukur.',
        principle: 'Visualisasi sederhana memudahkan persetujuan & replikasi ke lini lain.',
        components: ['Data baseline', 'Deskripsi perubahan', 'Hasil evaluasi SQCD'],
        inputOutput: 'Input: ide lapangan → Output: perbaikan terstandar.',
        considerations: 'Setiap perubahan tetap wajib melalui persetujuan supervisor dan tim K3 bila relevan.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Konsep Kaizen dan PDCA merupakan warisan praktik manajemen kualitas manufaktur internasional yang berlaku luas.',
    },
    defects: [
      {
        name: 'Berhenti di Tahap "Do" Tanpa "Check" dan "Act"',
        appearance: 'Perubahan diterapkan sekali lalu perlahan kembali ke cara lama dalam beberapa minggu.',
        causes: 'Tidak mengukur hasil nyata dan tidak memperbarui standar kerja.',
        impact: 'Usaha tim sia-sia dan budaya perbaikan memudar.',
        inspection: 'Audit kembali area 2–4 minggu setelah implementasi.',
        prevention: 'Selesaikan siklus penuh PDCA hingga tahap standarisasi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Menyatukan Modul 01 (Proses Kulkas), Modul 02 (Mesin & Otomasi), dan Modul 03 (Metrik & Analisis), kini Anda memiliki fondasi lengkap untuk berpikir seperti Production Engineer yang tajam, aman, dan berbasis data.',
      coreQuestions: {
        howItWorks: 'Kaizen menjalankan perbaikan kecil berkelanjutan melalui siklus terukur Plan → Do → Check → Act.',
        potentialIssues: 'Perubahan tanpa data awal, tidak dievaluasi, atau tidak distandarkan sehingga kembali memburuk.',
        howPeEvaluates: 'Membandingkan metrik sebelum vs sesudah pada empat pilar SQCD dan memastikan standar baru dipahami tim.',
      },
      pillars: [
        { label: 'Start Small', insight: 'Perbaikan kecil yang selesai jauh lebih bernilai daripada ide besar yang tertahan.' },
        { label: 'Verify Impact', insight: 'Buktikan selalu hasil Check dengan angka, bukan perasaan.' },
        { label: 'Standardize', insight: 'Tanpa standar (Act), hasil baik cepat hilang.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Proyek Mini Magang (Penataan Baki Komponen)',
        situation: 'Operator sering menjangkau jauh mengambil sekrup dan klip, menambah waktu 3 detik/unit.',
        steps: [
          'Plan: Ukur waktu gerak rata-rata dan konfirmasi rasa tidak nyaman operator.',
          'Do: Ajukan ke pembimbing uji coba dudukan miring lebih dekat di zona ergonomis.',
          'Check: Ukur ulang waktu gerak dan pastikan tidak mengganggu keselamatan/akses.',
          'Act: Jika terbukti membantu, dokumentasikan sebagai laporan Kaizen magang.',
        ],
      },
    },
    takeaways: [
      'Kaizen berfokus pada perbaikan kecil berkelanjutan yang mudah dijalankan dan berdampak nyata.',
      'PDCA memastikan setiap ide diukur (Plan–Check) dan dipertahankan (Act).',
      'Kombinasi pemahaman proses (M01), mesin (M02), dan metrik (M03) adalah bekal kuat untuk magang PE.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Sebuah tim langsung memodifikasi posisi meja kerja tanpa mengukur kondisi awal. Tahap PDCA mana yang dilewati, dan apa risikonya saat laporan hasil?',
        hint: 'Tahap Plan (baseline data) dilewati — sehingga tim tidak bisa membuktikan secara objektif apakah perubahan benar-benar memberi perbaikan.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa sebuah ide Kaizen yang menghemat 2 detik/unit pada satu stasiun bottleneck jauh lebih berdampak dibanding menghemat 5 detik/unit pada stasiun non-bottleneck?',
        hint: 'Hubungkan kembali dengan pelajaran Bottleneck (03.07): output seluruh lini dikunci oleh stasiun paling lambat.',
      },
    ],
  },
];

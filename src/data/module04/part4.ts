import type { LessonContent } from '../../types/learning';

export const MODULE_04_PART_4: LessonContent[] = [
  {
    lessonId: 'm04-l10',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'mtbf-mttr-timeline',
    diagramCaption:
      'Data lengkap dari siklus hidup Work Order menjadi sumber perhitungan objektif MTBF, MTTR, PM Compliance, dan Downtime Rate.',
    objectives: [
      'Memahami rumus dan arti praktis MTBF, MTTR, PM Compliance, dan Downtime Rate.',
      'Mampu melakukan perhitungan indikator maintenance dengan satuan waktu yang konsisten.',
      'Menafsirkan kombinasi tren MTBF & MTTR untuk mendukung pengambilan keputusan PE.',
    ],
    introduction: [
      'Tanpa angka, diskusi keandalan mesin mudah terjebak opini seperti "mesin ini rasanya sering rusak". Indikator kinerja perawatan (Maintenance KPI) mengubah kesan subjektif menjadi metrik yang bisa dibandingkan antarbulan dan antarmesin.',
    ],
    glossary: [
      {
        term: 'MTBF (Mean Time Between Failures)',
        idMeaning: 'Rata-rata waktu operasi produktif sebuah mesin di antara dua kegagalan berturut-turut. Makin tinggi makin andal.',
        example: 'MTBF = Total Operating Time / Jumlah Kegagalan.',
      },
      {
        term: 'MTTR (Mean Time To Repair)',
        idMeaning: 'Rata-rata waktu yang dibutuhkan untuk memulihkan mesin dari gagal hingga kembali siap beroperasi. Makin rendah makin baik.',
        example: 'MTTR = Total Repair Time / Jumlah Kegagalan.',
      },
      {
        term: 'PM Compliance (%)',
        idMeaning: 'Persentase pekerjaan PM terjadwal yang selesai tepat waktu sesuai rencana.',
        example: 'PM Compliance = (PM Selesai Tepat Waktu / Total PM Terjadwal) × 100%.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Rumus Inti KPI Maintenance (Satuan Konsisten)',
        paragraphs: [
          'Selalu periksa satuan menit atau jam agar pembilang dan penyebut konsisten sebelum menghitung rasio:',
        ],
        comparisonTable: {
          headers: ['Indikator', 'Rumus', 'Arah yang Diharapkan'],
          rows: [
            ['MTBF', 'Total Operating Time / Jumlah Kegagalan', 'Makin TINGGI makin andal'],
            ['MTTR', 'Total Repair Time / Jumlah Kegagalan', 'Makin RENDAH makin cepat pulih'],
            ['PM Compliance', '(PM Tepat Waktu / PM Terjadwal) × 100%', 'Makin dekat 100% makin disiplin'],
            ['Downtime Rate', '(Unplanned Downtime / Planned Time) × 100%', 'Makin RENDAH makin baik'],
          ],
        },
      },
      {
        heading: 'Contoh Perhitungan Terverifikasi (Skenario Hipotetis)',
        paragraphs: [
          'Sebuah mesin memiliki Planned Production Time = 200 jam dalam sebulan. Selama bulan tersebut terjadi 4 kali breakdown dengan total waktu perbaikan (repair time) = 8 jam.',
          '1. Total Operating Time = 200 − 8 = 192 jam.',
          '2. MTBF = 192 jam / 4 kegagalan = 48,0 jam per kegagalan.',
          '3. MTTR = 8 jam / 4 kegagalan = 2,0 jam per kegagalan (120 menit).',
          '4. Downtime Rate = (8 / 200) × 100% = 4,0% (sehingga Availability = 96,0%).',
          '5. Jika dalam bulan yang sama dijadwalkan 20 tugas PM dan 17 selesai tepat waktu, maka PM Compliance = (17 / 20) × 100% = 85,0%.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Kumpulkan Data Dasar',
        input: 'Log operasi, log breakdown, & daftar jadwal PM',
        process: 'Pastikan satuan (jam/menit) seragam dan semua kejadian tercatat.',
        output: 'Dataset bulanan bersih.',
      },
      {
        step: '2',
        title: 'Hitung Empat KPI Utama',
        input: 'Dataset bulanan',
        process: 'Hitung MTBF, MTTR, Downtime Rate, dan PM Compliance.',
        output: 'Ringkasan angka objektif.',
      },
      {
        step: '3',
        title: 'Baca Kombinasi Tren',
        input: 'Perbandingan bulan ini vs bulan lalu',
        process: 'Lihat apakah masalah berada di frekuensi gagal (MTBF) atau lamanya pemulihan (MTTR).',
        output: 'Arah perbaikan tepat sasaran.',
      },
    ],
    machines: [
      {
        name: 'Kartu Skor KPI Maintenance (Konseptual)',
        function: 'Meringkas keandalan mesin dan kecepatan respons tim secara bulanan.',
        principle: 'Membaca MTBF dan MTTR secara berpasangan jauh lebih tajam daripada satu angka saja.',
        components: ['MTBF', 'MTTR', 'PM Compliance', 'Downtime Rate'],
        inputOutput: 'Input: log gangguan & jadwal PM → Output: prioritas peningkatan keandalan.',
        considerations: 'Target numerik spesifik tiap KPI berbeda di setiap pabrik tergantung jenis industri.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Rumus MTBF, MTTR, PM Compliance, dan Downtime Rate merupakan standar teori rekayasa keandalan umum. Angka 200 jam / 4 kejadian sepenuhnya hipotetis.',
    },
    defects: [
      {
        name: 'Menilai Keandalan Hanya dari MTTR',
        appearance: 'MTTR terlihat sangat cepat (10 menit), tetapi mesin gagal 20 kali seminggu.',
        causes: 'Lupa memantau MTBF dan jumlah total kejadian.',
        impact: 'Total waktu henti kumulatif tetap tinggi akibat minor stop berulang.',
        inspection: 'Selalu sandingkan grafik MTBF, MTTR, dan total frekuensi kejadian.',
        prevention: 'Gunakan paket lengkap empat KPI dalam tinjauan bulanan.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'MTBF turun dari 48 jam menjadi 24 jam, sementara MTTR tetap 2 jam',
        effect: 'Jumlah breakdown berlipat ganda sehingga total downtime dan kehilangan output meningkat dua kali lipat.',
        detection: 'Tren MTBF menurun dua bulan berturut-turut pada grafik keandalan.',
        peAnalysis: 'Fokus investigasi pada keandalan aset (kualitas PM, kondisi suku cadang, akar masalah gangguan), bukan kecepatan perbaikan teknisi.',
      },
    ],
    productionEngineering: {
      summary:
        'MTBF dan MTTR adalah kompas: MTBF rendah menunjuk ke masalah keandalan & pencegahan, sedangkan MTTR tinggi menunjuk ke masalah diagnosa, akses, atau ketersediaan suku cadang.',
      coreQuestions: {
        howItWorks: 'KPI maintenance mengukur jarak antar-kegagalan (MTBF), lama pemulihan (MTTR), kepatuhan PM, dan porsi downtime.',
        potentialIssues: 'Data kegagalan kecil (minor stop) tidak dicatat sehingga MTBF terlihat terlalu tinggi secara semu.',
        howPeEvaluates: 'Menjaga konsistensi pencatatan, menghitung KPI bulanan dengan satuan tepat, dan menganalisis perubahan tren.',
      },
      pillars: [
        { label: 'MTBF = Reliability', insight: 'Rendah berarti mesin terlalu sering rusak.' },
        { label: 'MTTR = Maintainability', insight: 'Tinggi berarti pemulihan terlalu lama (cek part/diagnosa).' },
        { label: 'Check Minor Stops', insight: 'Jangan abaikan henti singkat yang sering berulang.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Membandingkan Mesin A dan Mesin B',
        situation: 'Mesin A: MTBF 100 jam, MTTR 4 jam. Mesin B: MTBF 20 jam, MTTR 0,5 jam.',
        steps: [
          'Hitung estimasi downtime per 200 jam: Mesin A ≈ 2 kejadian × 4 jam = 8 jam; Mesin B ≈ 10 kejadian × 0,5 jam = 5 jam.',
          'Sadari strategi berbeda: Mesin A butuh percepatan diagnosa/part (turunkan MTTR), sedangkan Mesin B butuh pencegahan akar masalah gangguan berulang (naikkan MTBF).',
          'Presentasikan analisis komparatif tersebut kepada pembimbing.',
        ],
      },
    },
    takeaways: [
      'MTBF tinggi = mesin jarang rusak; MTTR rendah = pemulihan cepat.',
      'Pada contoh 200 jam planned, 4 gagal, 8 jam repair → Operating 192 jam, MTBF 48 jam, MTTR 2 jam, Downtime Rate 4,0%.',
      'Selalu baca MTBF, MTTR, PM Compliance, dan Downtime Rate secara bersama-sama.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Jika dalam 1 bulan Planned Time 200 jam terdapat 4 breakdown dengan total repair time 8 jam, berapa MTBF dan MTTR mesin tersebut?',
        hint: 'Operating Time = 200 − 8 = 192 jam. MTBF = 192 / 4 = 48 jam. MTTR = 8 / 4 = 2 jam.',
      },
      {
        kind: 'Diagnosis',
        question: 'Mesin X mengalami MTBF rendah (sering rusak) tetapi MTTR sangat singkat. Di mana fokus perbaikan PE yang paling tepat?',
        hint: 'Fokus menaikkan keandalan (MTBF) melalui RCA gangguan berulang dan evaluasi efektivitas PM, bukan sekadar mempercepat kerja teknisi.',
      },
    ],
  },
  {
    lessonId: 'm04-l11',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'maintenance-documentation-flow',
    diagramCaption:
      'Tahap Verified & Follow-up menutup siklus Work Order agar riwayat perawatan dan pembelajaran organisasi tetap utuh.',
    objectives: [
      'Menjelaskan mengapa dokumentasi perawatan krusial bagi analisis riwayat dan audit.',
      'Mengidentifikasi elemen penting dalam catatan riwayat mesin (machine history log).',
      'Menerapkan siklus follow-up setelah perbaikan agar hasil benar-benar permanen.',
    ],
    introduction: [
      'Sering kali masalah yang sama muncul lagi enam bulan kemudian, namun tidak ada catatan bagaimana dulu menyelesaikannya atau suku cadang apa yang diganti. Dokumentasi perawatan menjaga ingatan pabrik tetap utuh meskipun personel berganti shift atau pindah tugas.',
    ],
    glossary: [
      {
        term: 'Machine History Log',
        idMeaning: 'Catatan kronologis seluruh PM, CM, BM, penggantian suku cadang, dan modifikasi pada satu mesin.',
        example: 'Mengetahui bahwa sensor posisi yang sama sudah diganti 3 kali dalam 4 bulan.',
      },
      {
        term: 'Follow-up Verification',
        idMeaning: 'Pemantauan lanjutan beberapa hari/minggu setelah perbaikan untuk memastikan gangguan tidak kambuh.',
        example: 'Mengecek ulang log alarm mesin selama 7 hari setelah penyetelan selesai.',
      },
      {
        term: 'Handover Log (serah terima)',
        idMeaning: 'Catatan ringkas status pekerjaan dan perhatian khusus saat pergantian shift.',
        example: 'Menginformasikan shift berikutnya bahwa mesin B masih dalam pantauan pasca perbaikan.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Anatomi Dokumentasi Maintenance yang Bernilai Tinggi',
        paragraphs: [
          'Catatan yang baik ringkas namun menjawab pertanyaan inti 5W1H: apa yang terjadi, di mesin mana, kapan, apa akar dugaannya, tindakan apa yang diambil, dan bagaimana tindak lanjut verifikasinya.',
        ],
        comparisonTable: {
          headers: ['Bagian Catatan', 'Contoh Kurang Baik', 'Contoh Berkualitas'],
          rows: [
            ['Gejala', '"Mesin mati"', '"Alarm overload muncul saat siklus ke-45"'],
            ['Durasi', '"Lumayan lama"', '"Berhenti 10:12 – 10:47 (35 menit)"'],
            ['Tindakan', '"Sudah dibetulkan"', '"Cek arus & kencangkan terminal longgar oleh teknisi"'],
            ['Follow-up', '(kosong)', '"Pantau suhu & arus 7 hari; jadwalkan cek ulang di PM"'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Catat Segera Setelah Pekerjaan',
        input: 'Temuan & tindakan di lapangan',
        process: 'Isi gejala, waktu, komponen, dan tindakan dengan kalimat faktual.',
        output: 'Catatan riwayat mesin mutakhir.',
      },
      {
        step: '2',
        title: 'Serah Terima Lintas Shift',
        input: 'Catatan aktif',
        process: 'Sampaikan kondisi mesin yang perlu dipantau oleh shift berikutnya.',
        output: 'Transisi shift aman & minim salah paham.',
      },
      {
        step: '3',
        title: 'Verifikasi Follow-up',
        input: 'Operasi mesin beberapa hari pasca perbaikan',
        process: 'Periksa apakah alarm/defect/downtime kembali muncul.',
        output: 'Konfirmasi efektivitas perbaikan atau pembukaan RCA lanjutan.',
      },
    ],
    machines: [
      {
        name: 'Arsip Riwayat Mesin & Follow-up (Umum)',
        function: 'Menyediakan data historis tepercaya untuk analisis Pareto, MTBF, dan RCA.',
        principle: 'Dokumentasi yang singkat dan faktual lebih berguna daripada laporan panjang yang terlambat.',
        components: ['Log riwayat aset', 'Catatan serah terima', 'Daftar tindakan follow-up'],
        inputOutput: 'Input: hasil pekerjaan perawatan → Output: pembelajaran organisasi & tindak lanjut tuntas.',
        considerations: 'Jaga konsistensi penamaan mesin (asset ID) dan tanggal agar mudah dicari kembali.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Standar dokumentasi perawatan dan verifikasi tindak lanjut berlaku universal di lingkungan manufaktur modern.',
    },
    defects: [
      {
        name: 'Laporan Ditutup Tanpa Follow-up Efektivitas',
        appearance: 'Status WO sudah Closed, namun seminggu kemudian gejala yang sama kambuh lagi.',
        causes: 'Tidak ada langkah verifikasi pasca perbaikan untuk memastikan masalah benar-benar tuntas.',
        impact: 'Pekerjaan berulang membuang waktu teknisi dan menurunkan kepercayaan operator.',
        inspection: 'Tandai setiap perbaikan besar untuk ditinjau kembali 7–14 hari kemudian.',
        prevention: 'Tambahkan kolom tanggal & hasil follow-up pada rekap pemantauan PE.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Penggantian suku cadang tidak dicatat pada Machine History Log',
        effect: 'Pola kegagalan dini tidak terlihat → manajemen terus membeli suku cadang yang cepat rusak alih-alih mencari penyebab utamanya.',
        detection: 'Jumlah pembelian part naik drastis tanpa kecocokan pada riwayat perbaikan.',
        peAnalysis: 'Bantu merapikan pencatatan kode part pada log bulanan dan soroti anomali pemakaian.',
      },
    ],
    productionEngineering: {
      summary:
        'Kerapian dokumentasi dan ketekunan follow-up adalah nilai tambah besar yang langsung dapat diberikan seorang intern PE kepada tim produksi dan maintenance.',
      coreQuestions: {
        howItWorks: 'Setiap aktivitas perawatan didokumentasikan secara faktual lalu diverifikasi hasilnya dalam periode pemantauan.',
        potentialIssues: 'Catatan kosong, terlalu umum, tidak memuat durasi akurat, atau tidak ada tindak lanjut pasca perbaikan.',
        howPeEvaluates: 'Mengaudit kelengkapan arsip, melacak daftar tindakan follow-up yang jatuh tempo, dan mendeteksi pola gangguan berulang.',
      },
      pillars: [
        { label: 'Write Facts', insight: 'Gunakan waktu eksak, kode mesin, dan gejala terukur.' },
        { label: 'Close the Loop', insight: 'Perbaikan belum tuntas sampai terbukti tidak kambuh.' },
        { label: 'Enable Search', insight: 'Penamaan aset yang konsisten memudahkan analisis di masa depan.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Follow-up Mingguan 5 Mesin Prioritas',
        situation: 'Pembimbing meminta pelacakan status pasca perbaikan pada 5 mesin yang sempat breakdown minggu lalu.',
        steps: [
          'Cek log harian selama 5–7 hari terakhir untuk masing-masing mesin.',
          'Kelompokkan: 3 mesin stabil (tanpa alarm berulang), 1 masih muncul warning ringan, 1 belum selesai pengetesan.',
          'Laporkan daftar ringkas tersebut agar pembimbing & leader bisa segera mengeskalasi 2 mesin yang belum stabil.',
        ],
      },
    },
    takeaways: [
      'Dokumentasi faktual menjaga pengetahuan pabrik tetap utuh lintas shift dan waktu.',
      'Gunakan waktu eksak, gejala spesifik, tindakan jelas, dan rencana verifikasi.',
      'Follow-up pasca perbaikan memastikan masalah benar-benar selesai, bukan hanya tertutup sementara.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Apa kerugian jangka panjang bila teknisi selalu menuliskan "sudah diperbaiki" tanpa menyebut komponen atau durasi henti?',
        hint: 'Tim tidak dapat menghitung MTTR akurat, tidak bisa mengenali komponen yang berulang rusak, dan kehilangan pelajaran saat masalah kambuh.',
      },
      {
        kind: 'Skenario PE',
        question: 'Setelah perbaikan besar, mengapa PE tetap disarankan melakukan pemantauan follow-up selama 7 hari?',
        hint: 'Untuk memverifikasi secara objektif bahwa gejala dan downtime benar-benar hilang di kondisi operasi normal.',
      },
    ],
  },
  {
    lessonId: 'm04-l12',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-iso-12100', 'ref-osha-loto', 'ref-osha-loto-topic', 'ref-general-theory'],
    diagramKey: 'loto-concept',
    diagramCaption:
      'Ilustrasi konseptual 6 sumber energi berbahaya dan 6 tahap Lockout/Tagout (LOTO). Edukasi konseptual — BUKAN instruksi mandiri.',
    objectives: [
      'Menjelaskan tujuan Lockout/Tagout (LOTO) dan jenis-jenis energi berbahaya (hazardous energy).',
      'Memahami alur konseptual isolasi energi dan verifikasi kondisi nol energi (zero energy state).',
      'Memahami secara tegas perbedaan peran personel berwenang (authorized) vs terdampak (affected) serta batas keamanan intern.',
    ],
    introduction: [
      'Sebagian besar kecelakaan serius saat maintenance terjadi bukan saat mesin berproduksi normal, melainkan ketika mesin dikira "sudah mati" padahal masih menyimpan energi berbahaya atau tiba-tiba dinyalakan orang lain. Lockout/Tagout (LOTO) ada untuk memastikan mesin benar-benar aman selama perawatan berlangsung.',
    ],
    glossary: [
      {
        term: 'Lockout/Tagout (LOTO)',
        idMeaning: 'Sistem penguncian fisik (gembok/lock) dan penandaan peringatan (tag) pada alat isolasi energi agar mesin tidak dapat dinyalakan saat servis.',
        example: 'Gembok pribadi teknisi dipasang pada sakelar utama selama pemeriksaan bagian dalam mesin.',
      },
      {
        term: 'Hazardous Energy (energi berbahaya)',
        idMeaning: 'Setiap sumber energi yang berpotensi melukai manusia jika terlepas tanpa kendali.',
        example: 'Listrik, pneumatik (udara bertekanan), hidrolik (oli bertekanan), mekanis (pegas/gravitasi), dan termal (panas/dingin ekstrem).',
      },
      {
        term: 'Authorized vs Affected Employee',
        idMeaning: 'Authorized: personel terlatih & berizin resmi menerapkan LOTO. Affected: personel yang bekerja di area sekitar mesin dan wajib mematuhi tanda LOTO.',
        example: 'Intern PE selalu berada pada posisi pengamat yang mematuhi area aman — bukan pelaksana LOTO.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'PERINGATAN PENTING: Batas Edukasi Konseptual',
        paragraphs: [
          'Halaman ini menyajikan konsep keselamatan industri berdasarkan standar internasional ISO 12100 serta regulasi publik OSHA 29 CFR 1910.147. Materi ini BUKAN instruksi atau lisensi untuk melakukan LOTO, mengoperasikan sakelar isolasi, atau memasuki area bahaya mesin secara mandiri. Di lingkungan pabrik, seluruh pelaksanaan LOTO wajib mengikuti prosedur resmi perusahaan dan hanya boleh dilakukan oleh personel berwenang (authorized personnel) yang tersertifikasi.',
        ],
      },
      {
        heading: 'Enam Jenis Energi Berbahaya yang Wajib Diwaspadai',
        paragraphs: ['Listrik hanyalah salah satu sumber bahaya. Saat mesin mati pun energi tersimpan bisa tetap aktif:'],
        comparisonTable: {
          headers: ['Sumber Energi', 'Contoh di Manufaktur Kulkas', 'Risiko Bila Tidak Diisolasi'],
          rows: [
            ['Listrik', 'Panel motor, pemanas, pengendali', 'Sengatan listrik / start mendadak'],
            ['Pneumatik', 'Tangki & selang udara silinder', 'Silinder bergerak tiba-tiba & menjepit'],
            ['Hidrolik', 'Oli bertekanan pada mesin press', 'Hentakan keras / semburan oli panas'],
            ['Mekanis / Pegas', 'Pegas, roda gila, beban menggantung', 'Komponen terlepas atau jatuh (gravitasi)'],
            ['Termal', 'Pemanas vacuum forming, permukaan panas', 'Luka bakar serius'],
            ['Kimia', 'Sistem bahan kimia PU foaming', 'Iritasi, uap berbahaya, atau percikan'],
          ],
        },
      },
      {
        heading: 'Enam Tahap Konseptual LOTO (Ringkasan OSHA)',
        paragraphs: [
          '1. Persiapan & Identifikasi: personel berwenang mengenali seluruh sumber energi mesin dan memberi tahu operator terdampak.',
          '2. Shutdown: mesin dimatikan secara normal melalui kontrol operasi.',
          '3. Isolasi Energi: seluruh alat pemutus energi (sakelar, katup) diposisikan ke kondisi aman/terputus.',
          '4. Penerapan Lock & Tag: gembok pribadi dan label identifikasi dipasang agar tidak dapat dibuka pihak lain.',
          '5. Pengendalian Energi Tersimpan: tekanan sisa udara/oli dibuang dan bagian menggantung diamankan oleh teknisi berwenang.',
          '6. Verifikasi (Try-Out): memastikan mesin benar-benar berada pada kondisi nol energi dan tidak bisa menyala sebelum pekerjaan dimulai.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Koordinasi Sebelum Kerja',
        input: 'Work order & rencana pemeliharaan',
        process: 'Maintenance, produksi, dan pengawas menyepakati area serta pemberitahuan operator terdampak.',
        output: 'Seluruh pihak mengetahui mesin akan diisolasi.',
      },
      {
        step: '2',
        title: 'Pelaksanaan LOTO oleh Authorized Personnel',
        input: 'Prosedur spesifik mesin',
        process: 'Shutdown, isolasi, kunci/label, buang energi tersimpan, dan verifikasi aman.',
        output: 'Zona kerja terkunci aman.',
      },
      {
        step: '3',
        title: 'Perawatan & Pelepasan Terkendali',
        input: 'Pekerjaan selesai & area bersih dari alat/orang',
        process: 'Teknisi berwenang melepas LOTO miliknya, memberi tahu tim, lalu uji coba aman.',
        output: 'Mesin kembali ke operasi normal.',
      },
    ],
    machines: [
      {
        name: 'Sistem Keselamatan LOTO & Guarding (Konseptual)',
        function: 'Mencegah pelepasan energi berbahaya dan start-up tak terduga selama perawatan.',
        principle: 'Menekan tombol Emergency Stop saja TIDAK menggantikan isolasi energi LOTO.',
        components: ['Gembok pribadi (Lock)', 'Label identifikasi (Tag)', 'Pengunci katup/sakelar', 'Rambu area aman'],
        inputOutput: 'Input: disiplin prosedur keselamatan → Output: nol kecelakaan saat maintenance.',
        considerations: 'Satu gembok hanya boleh dibuka oleh pemiliknya sendiri sesuai prosedur keselamatan pabrik.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Prinsip pengurangan risiko mengacu ISO 12100 dan konsep LOTO mengacu OSHA 29 CFR 1910.147. Pelaksanaan nyata di PT Panasonic Manufacturing Indonesia wajib mengikuti pelatihan dan SOP K3 resmi perusahaan.',
    },
    defects: [
      {
        name: 'Mengandalkan Tombol Emergency Stop Sebagai Pengganti LOTO',
        appearance: 'Ada pihak yang masuk area mesin hanya karena tombol E-Stop sudah ditekan.',
        causes: 'Salah paham antara rangkaian kontrol (stop) dan pemutusan energi fisik (isolasi).',
        impact: 'Risiko cedera fatal akibat start-up tidak sengaja atau sisa energi tersimpan.',
        inspection: 'Audit kepatuhan keselamatan dan pelatihan penyegaran rutin oleh tim K3.',
        prevention: 'Pastikan selalu pembedaan jelas antara mode berhenti kontrol dan isolasi LOTO.',
        sourceLabel: 'Technical Documentation',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Label Tag dipasang tanpa gembok fisik (Tagout saja) padahal perangkat memungkinkan dikunci',
        effect: 'Sakelar masih dapat ditekan secara fisik oleh orang yang terburu-buru atau kurang fokus.',
        detection: 'Observasi area perawatan menemukan label menggantung tanpa pengunci mekanis.',
        peAnalysis: 'Laporkan potensi bahaya secara santun kepada pembimbing/K3 agar ditindaklanjuti sesuai prosedur resmi.',
      },
    ],
    productionEngineering: {
      summary:
        'Budaya keselamatan yang kuat adalah ciri khas Production Engineer yang matang. Saat mengoordinasikan jadwal perawatan atau memantau downtime, PE selalu memberi ruang waktu yang memadai agar prosedur LOTO tidak pernah dipangkas.',
      coreQuestions: {
        howItWorks: 'LOTO mengisolasi seluruh energi berbahaya dengan kunci fisik dan verifikasi nol energi sebelum perawatan dilakukan.',
        potentialIssues: 'Terburu-buru mengejar output sehingga timbul godaan melewati langkah keselamatan atau hanya menekan E-Stop.',
        howPeEvaluates: 'Mendukung koordinasi jadwal, memasukkan waktu aman LOTO ke estimasi Planned Downtime, dan melaporkan kondisi tak aman ke pembimbing/K3.',
      },
      pillars: [
        { label: 'Conceptual Learning Only', insight: 'Materi ini BUKAN izin melakukan LOTO sendiri.' },
        { label: 'Zero Shortcuts', insight: 'Masukkan waktu LOTO dalam rencana kerja agar tim tidak tergesa-gesa.' },
        { label: 'Speak Up Safely', insight: 'Jika melihat kondisi tak aman, lapor ke pembimbing atau petugas K3.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Menghormati Zona Aman LOTO Saat Observasi',
        situation: 'Saat mengobservasi perawatan conveyor, sebuah sakelar terpasang gembok dan label LOTO merah.',
        steps: [
          'JANGAN pernah menyentuh, memindahkan, atau melepas gembok maupun label tersebut.',
          'Tetap berdiri di jalur aman di luar garis pembatas sambil mengamati dari jarak aman.',
          'Catat waktu mulai & selesai henti untuk laporan PE, dan tunggu aba-aba resmi dari personel berwenang setelah area dinyatakan aman.',
        ],
      },
    },
    takeaways: [
      'Energi berbahaya mencakup listrik, pneumatik, hidrolik, mekanis/pegas, termal, dan kimia.',
      'Menekan tombol Emergency Stop TIDAK pernah menggantikan prosedur LOTO.',
      'Pembelajaran LOTO ini bersifat konseptual: pelaksanaan fisik hanya boleh dilakukan personel berwenang (authorized personnel).',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Mengapa menekan tombol Emergency Stop lalu langsung memeriksa bagian dalam mesin tetap berbahaya?',
        hint: 'E-Stop hanya menghentikan sinyal kontrol sementara; energi tersimpan (udara, oli, gravitasi, panas) masih bisa aktif dan belum terisolasi fisik dengan LOTO.',
      },
      {
        kind: 'Skenario PE',
        question: 'Sebagai intern yang sedang memantau produksi, Anda melihat gembok LOTO masih terpasang sementara target shift hampir terlewat. Apa sikap yang benar?',
        hint: 'Keselamatan selalu nomor satu. Jangan pernah menyentuh gembok atau mendesak pemangkasan prosedur; catat waktu aktual dan informasikan status ke pembimbing.',
      },
    ],
  },
];

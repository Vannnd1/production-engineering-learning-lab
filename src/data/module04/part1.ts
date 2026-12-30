import type { LessonContent } from '../../types/learning';

export const MODULE_04_PART_1: LessonContent[] = [
  {
    lessonId: 'm04-l01',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'production-control-cycle',
    diagramCaption:
      'Siklus tertutup Pengendalian Produksi: menyelaraskan rencana, pemantauan per jam, deteksi variance, serta tindak lanjut lintas shift.',
    objectives: [
      'Menjelaskan pengertian Production Control dan perannya di lantai produksi.',
      'Membedakan Production Planning (rencana) dengan Production Control (pemantauan & pengendalian).',
      'Mengenali peran intern dalam observasi, pencatatan, dan follow-up harian.',
    ],
    introduction: [
      'Rencana produksi terbaik di atas kertas pun dapat meleset begitu shift dimulai — material bisa terlambat, mesin bisa berhenti, atau jumlah cacat bisa naik. Di sinilah Production Control bekerja: memastikan pelaksanaan nyata tetap sejalan dengan rencana dan segera merespons bila muncul penyimpangan.',
    ],
    glossary: [
      {
        term: 'Production Control (pengendalian produksi)',
        idMeaning: 'Proses memantau, membandingkan rencana vs aktual, dan mengoordinasikan tindakan ketika produksi menyimpang dari jadwal.',
        example: 'Menindaklanjuti selisih output jam ke-3 yang tertinggal 12 unit dari target.',
      },
      {
        term: 'Production Variance (varians produksi)',
        idMeaning: 'Selisih antara hasil aktual dan target rencana (bisa bernilai positif atau negatif).',
        example: 'Target 500 unit, aktual 420 unit → varians = −80 unit.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Siklus Pengendalian Produksi Harian',
        paragraphs: ['Secara umum, fungsi pengendalian mengikuti alur tertutup yang sederhana namun disiplin:'],
        comparisonTable: {
          headers: ['Tahap', 'Aktivitas Utama', 'Contoh Keluaran'],
          rows: [
            ['Plan (Rencana)', 'Menerima target shift, model, & kebutuhan material', 'Jadwal produksi per jam'],
            ['Monitor (Pantau)', 'Mencatat aktual output, downtime, & reject', 'Papan status / dashboard'],
            ['Compare (Banding)', 'Menghitung selisih rencana vs aktual', 'Nilai variance & tren'],
            ['Follow-Up (Tindak Lanjut)', 'Mengoordinasikan eskalasi bila ada deviasi', 'Laporan & rencana pemulihan'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Mulai Shift & Cek Kesiapan',
        input: 'Target shift, daftar model, status mesin & material',
        process: 'Pastikan kesiapan 4M (Man, Machine, Material, Method) sebelum lini berjalan.',
        output: 'Lini siap mencapai target.',
      },
      {
        step: '2',
        title: 'Pemantauan Per Jam',
        input: 'Output aktual & gangguan lapangan',
        process: 'Bandingkan aktual vs target setiap jam dan catat alasan deviasi.',
        output: 'Visibilitas masalah secara dini.',
      },
      {
        step: '3',
        title: 'Tindak Lanjut & Serah Terima',
        input: 'Rekap variance shift',
        process: 'Dokumentasikan isu terbuka agar shift berikutnya langsung mengetahui konteksnya.',
        output: 'Laporan serah terima jelas.',
      },
    ],
    machines: [
      {
        name: 'Sistem Pengendalian Produksi Harian (Umum)',
        function: 'Menyatukan jadwal, realisasi, dan catatan gangguan.',
        principle: 'Menangkap penyimpangan lebih awal agar tidak menumpuk di akhir shift.',
        components: ['Jadwal harian', 'Checksheet per jam', 'Papan status / Andon'],
        inputOutput: 'Input: rencana & realisasi → Output: status variance & eskalasi.',
        considerations: 'Format sistem internal tiap perusahaan berbeda — selalu ikuti aturan pembimbing.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Materi membahas teori umum pengendalian produksi. Tidak menyatakan perangkat lunak, ERP, atau papan monitoring tertentu dipakai di PMI.',
    },
    defects: [
      {
        name: 'Keterlambatan Deteksi Penyimpangan',
        appearance: 'Kekurangan target 80 unit baru disadari saat shift hampir berakhir.',
        causes: 'Data hanya direkap sekali di akhir shift, bukan per jam.',
        impact: 'Tidak ada waktu tersisa untuk melakukan koreksi terkoordinasi.',
        inspection: 'Tinjau frekuensi pembaruan data produksi harian.',
        prevention: 'Pemantauan berkala per jam disertai catatan singkat alasan deviasi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Alasan penyimpangan tidak dicatat saat kejadian berlangsung',
        effect: 'Saat rapat evaluasi, tim hanya menebak penyebab sehingga masalah berulang di shift berikutnya.',
        detection: 'Laporan menunjukkan output kurang namun kolom keterangan kosong.',
        peAnalysis: 'Dorong pencatatan singkat & konsisten kode alasan setiap kali target jam meleset.',
      },
    ],
    productionEngineering: {
      summary:
        'Production Engineering mendukung Production Control dengan memastikan data akurat, mudah dibaca, dan terhubung ke akar masalah nyata di lantai produksi.',
      coreQuestions: {
        howItWorks: 'Production Control memantau aktual vs rencana per jam, menghitung variance, dan memicu eskalasi ketika deviasi muncul.',
        potentialIssues: 'Data terlambat direkap, alasan deviasi tidak tertulis, dan miskomunikasi antar shift.',
        howPeEvaluates: 'Meninjau tren variance per jam, memverifikasi kelengkapan log gangguan, dan menyusun ringkasan temuan bagi pembimbing.',
      },
      pillars: [
        { label: 'Real-Time Mindset', insight: 'Deteksi di jam ke-2 jauh lebih bernilai daripada laporan di jam ke-8.' },
        { label: 'Clear Handover', insight: 'Catatan serah terima yang rapi mencegah informasi hilang antar shift.' },
        { label: 'Team Coordination', insight: 'Intern berperan merangkum fakta & membantu follow-up.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Target Jam ke-4 Tertinggal 18 Unit',
        situation: 'Pada papan monitoring terlihat output aktual jam ke-4 hanya 42 dari target 60 unit.',
        steps: [
          'Konfirmasi dengan leader lini apakah ada downtime, kurang material, atau hold kualitas.',
          'Catat durasi serta waktu kejadian secara ringkas.',
          'Laporkan fakta ringkas kepada pembimbing untuk mendukung keputusan follow-up.',
        ],
      },
    },
    takeaways: [
      'Planning menyusun rencana; Control memastikan pelaksanaan nyata mengikuti rencana dan mengelola deviasi.',
      'Pemantauan per jam mencegah masalah baru terlihat di akhir shift.',
      'Peran intern berfokus pada observasi, pencatatan rapi, analisis awal, dan follow-up.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa merekap output hanya sekali di akhir shift jauh lebih berisiko dibanding pemantauan per jam?',
        hint: 'Jika masalah terjadi di jam ke-2, pemantauan per jam memungkinkan tim merespons segera sebelum kerugian membesar.',
      },
      {
        kind: 'Skenario PE',
        question: 'Pada serah terima shift, informasi apa yang paling wajib disampaikan bila target produksi shift sebelumnya meleset −80 unit?',
        hint: 'Sertakan jumlah variance, rincian penyebab utama (downtime/defect/material), dan isu yang masih terbuka.',
      },
    ],
  },
  {
    lessonId: 'm04-l02',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'production-control-cycle',
    diagramCaption:
      'Penjadwalan (Plan) menjadi titik awal siklus Pengendalian Produksi agar kapasitas, material, changeover, dan slot PM selaras.',
    objectives: [
      'Menjelaskan tujuan Production Planning dan Master Production Schedule (MPS) secara sederhana.',
      'Memahami peran urutan model (sequencing), kapasitas, dan kesiapan material.',
      'Mengenali dampak perubahan jadwal mendadak di lantai produksi.',
    ],
    introduction: [
      'Sebelum shift dimulai, pabrik harus menjawab tiga pertanyaan: model apa yang dibuat, berapa jumlahnya, dan dalam urutan seperti apa. Proses penjadwalan yang baik meminimalkan pergantian model (changeover) sekaligus menjaga ketepatan waktu kirim.',
    ],
    glossary: [
      {
        term: 'Scheduling (penjadwalan)',
        idMeaning: 'Penentuan urutan dan waktu pelaksanaan pekerjaan pada tiap lini atau mesin.',
        example: 'Mengelompokkan model warna serupa berurutan untuk menghemat waktu pembersihan.',
      },
      {
        term: 'Changeover (pergantian model)',
        idMeaning: 'Proses menyiapkan ulang mesin, tooling, dan label saat berganti dari satu model ke model lain.',
        example: 'Terlalu sering berganti model memangkas waktu produksi efektif.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Empat Pertimbangan Inti dalam Penjadwalan',
        paragraphs: ['Jadwal yang realistis selalu memperhitungkan batas fisik di lantai produksi:'],
        comparisonTable: {
          headers: ['Faktor', 'Pengaruh ke Jadwal', 'Risiko Jika Diabaikan'],
          rows: [
            ['Permintaan & Tenggat', 'Menentukan prioritas pengiriman', 'Keterlambatan kirim pelanggan'],
            ['Kapasitas Lini', 'Membatasi jumlah unit per shift', 'Lembur terus-menerus & target gagal'],
            ['Ketersediaan Material', 'Memastikan komponen cukup sebelum mulai', 'Lini berhenti menunggu komponen'],
            ['Frekuensi Changeover', 'Memengaruhi kehilangan waktu set-up', 'Availability turun drastis'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Terjemahkan Permintaan',
        input: 'Target mingguan/bulanan',
        process: 'Pecah menjadi target harian per lini & per shift.',
        output: 'Jadwal harian.',
      },
      {
        step: '2',
        title: 'Cek Kesiapan 4M',
        input: 'Jadwal harian',
        process: 'Konfirmasi material, tenaga kerja, mesin, dan jendela PM.',
        output: 'Jadwal layak eksekusi.',
      },
      {
        step: '3',
        title: 'Eksekusi & Umpan Balik',
        input: 'Realisasi produksi',
        process: 'Bandingkan aktual terhadap jadwal untuk penyesuaian shift berikutnya.',
        output: 'Jadwal tetap realistis.',
      },
    ],
    machines: [
      {
        name: 'Dokumen Jadwal & Rencana Produksi (Umum)',
        function: 'Menjadi acuan tunggal bagi produksi, material, dan kualitas.',
        principle: 'Menghindari instruksi lisan yang berbeda antar bagian.',
        components: ['Urutan model', 'Target kuantitas', 'Slot changeover & PM'],
        inputOutput: 'Input: rencana kebutuhan → Output: panduan kerja shift.',
        considerations: 'Perubahan jadwal mendadak wajib diinformasikan ke seluruh lini paralel.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Konsep perencanaan dan penjadwalan merujuk teori manufaktur umum. Sistem ERP/PPIC internal PMI tidak diasumsikan.',
    },
    defects: [
      {
        name: 'Perubahan Urutan Model Mendadak (Schedule Instability)',
        appearance: 'Operator bolak-balik mengganti tooling dan menyiapkan ulang label.',
        causes: 'Kurangnya komunikasi kapasitas efektif atau keterlambatan material.',
        impact: 'Waktu changeover membengkak dan risiko salah label/komponen naik.',
        inspection: 'Hitung jumlah perubahan jadwal per minggu.',
        prevention: 'Evaluasi kesiapan material sebelum jadwal dirilis ke lantai produksi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Jadwal dirilis tanpa memasukkan waktu changeover dan Preventive Maintenance',
        effect: 'Target tidak pernah tercapai di waktu normal → PM sering ditunda demi mengejar unit.',
        detection: 'PM terlambat berulang dan lembur meningkat.',
        peAnalysis: 'Bantu menghitung kebutuhan waktu changeover historis agar rencana berikutnya lebih realistis.',
      },
    ],
    productionEngineering: {
      summary:
        'PE memberi masukan berbasis data kapasitas aktual dan waktu changeover agar tim penjadwalan membuat rencana yang bisa dieksekusi dengan aman.',
      coreQuestions: {
        howItWorks: 'Penjadwalan menerjemahkan permintaan menjadi urutan model dan jumlah harian sesuai kapasitas, material, dan jendela PM.',
        potentialIssues: 'Jadwal terlalu optimistis, terlalu sering changeover, atau perubahan mendadak tanpa koordinasi cabang paralel.',
        howPeEvaluates: 'Mengumpulkan data aktual waktu changeover dan kapasitas efektif sebagai masukan perencanaan.',
      },
      pillars: [
        { label: 'Frozen Window', insight: 'Menjaga jadwal jangka pendek tetap stabil menurunkan kesalahan.' },
        { label: 'PM Respect', insight: 'Masukkan slot perawatan sejak tahap perencanaan.' },
        { label: 'Line Clearance', insight: 'Setiap pergantian model butuh disiplin pembersihan label/part lama.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Changeover Terjadi 5 Kali dalam 1 Shift',
        situation: 'Waktu ganti model rata-rata 15 menit (total 75 menit hilang dari 450 menit).',
        steps: [
          'Catat durasi tiap changeover dan elemen kerja yang paling memakan waktu.',
          'Hitung dampak kehilangan waktu: 75/450 = 16,7% kapasitas shift.',
          'Sampaikan fakta tersebut ke pembimbing sebagai bahan diskusi pengelompokan model (batching).',
        ],
      },
    },
    takeaways: [
      'Penjadwalan menyeimbangkan permintaan, kapasitas nyata, material, dan jendela PM.',
      'Terlalu sering changeover memangkas waktu efektif dan menaikkan risiko salah label.',
      'Data waktu changeover aktual membantu tim menyusun jadwal yang lebih akurat.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Jika satu shift memiliki 450 menit dan melakukan 5 changeover @ 15 menit, berapa persen waktu produksi tersedia yang hilang untuk ganti model?',
        hint: '5 × 15 = 75 menit → 75 / 450 × 100% = 16,7%.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa mengubah urutan model di lini kabinet tanpa memberi tahu lini pintu sangat berisiko?',
        hint: 'Ingat sifat jalur paralel: pintu dan kabinet yang tiba di Final Assembly tidak akan cocok varian modelnya.',
      },
    ],
  },
  {
    lessonId: 'm04-l03',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'production-control-cycle',
    diagramCaption:
      'Pemantauan visual (Monitor) dan deteksi deviasi (Detect Variance) menjaga eskalasi berjalan lebih cepat sebelum kerugian menumpuk.',
    objectives: [
      'Menjelaskan konsep monitoring vs control di lantai produksi.',
      'Mengenali metode pemantauan umum: papan per jam, Andon, dan meeting singkat harian.',
      'Memahami alur eskalasi masalah saat target tidak tercapai.',
    ],
    introduction: [
      'Memantau (monitoring) berarti melihat dan mencatat kondisi yang sedang terjadi. Mengendalikan (control) berarti mengambil langkah terkoordinasi ketika kondisi tersebut mulai keluar batas normal. Keduanya harus berjalan berpasangan.',
    ],
    glossary: [
      {
        term: 'Andon (sistem peringatan visual)',
        idMeaning: 'Penanda visual atau suara (mis. lampu hijau/kuning/merah) yang memberi tahu status stasiun dan kebutuhan bantuan segera.',
        example: 'Lampu kuning memberi sinyal operator butuh bantuan material sebelum lini berhenti total.',
      },
      {
        term: 'Escalation Flow (alur eskalasi)',
        idMeaning: 'Aturan jelas siapa yang harus dihubungi bila gangguan tidak selesai dalam batas waktu tertentu.',
        example: 'Operator → Leader → Teknisi Maintenance/PE → Supervisor.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbedaan Monitoring dan Control',
        paragraphs: ['Dashboard sebagus apa pun tidak akan memperbaiki produksi bila tidak ada tindak lanjut (control).'],
        comparisonTable: {
          headers: ['Aspek', 'Monitoring', 'Control'],
          rows: [
            ['Pertanyaan', 'Apa yang sedang terjadi sekarang?', 'Apa yang harus dilakukan meresponsnya?'],
            ['Aktivitas', 'Mencatat angka, melihat status, cek tren', 'Eskalasi, koordinasi perbaikan, verifikasi ulang'],
            ['Keluaran', 'Informasi status akurat', 'Proses kembali stabil ke target'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Tangkap Status Terkini',
        input: 'Lini aktif / output per jam',
        process: 'Baca indikator visual, HMI, atau catatan manual leader.',
        output: 'Status terpantau.',
      },
      {
        step: '2',
        title: 'Picu Eskalasi Sesuai Ambang',
        input: 'Penyimpangan melewati batas wajar',
        process: 'Sampaikan laporan singkat sesuai alur eskalasi.',
        output: 'Personel berwenang merespons lebih cepat.',
      },
      {
        step: '3',
        title: 'Verifikasi Pemulihan',
        input: 'Tindakan selesai dilakukan',
        process: 'Pastikan output per jam kembali ke irama target.',
        output: 'Loop kontrol tertutup.',
      },
    ],
    machines: [
      {
        name: 'Papan Kontrol Per Jam & Andon (Umum)',
        function: 'Menampilkan target vs aktual secara transparan.',
        principle: 'Visual management — masalah tampak dalam hitungan detik.',
        components: ['Target per jam', 'Aktual & kumulatif', 'Catatan gangguan', 'Penanggung jawab'],
        inputOutput: 'Input: progres produksi → Output: respons cepat tim.',
        considerations: 'Warna merah di papan adalah tanda butuh bantuan sistem, bukan untuk menyalahkan.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Konsep Andon dan visual management merupakan teori manajemen operasi umum.',
    },
    defects: [
      {
        name: 'Monitoring Tanpa Tindakan ("Report Only")',
        appearance: 'Angka merah terus tercatat di papan yang sama selama berhari-hari tanpa perubahan.',
        causes: 'Tidak ada pemilik tindak lanjut (PIC) atau tenggat evaluasi.',
        impact: 'Tim kehilangan kepercayaan pada manfaat pencatatan data.',
        inspection: 'Periksa persentase isu terbuka yang memiliki PIC dan tanggal follow-up.',
        prevention: 'Pastikan setiap anomali berulang memiliki catatan tindak lanjut.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Alur eskalasi tidak jelas saat mesin melambat',
        effect: 'Masalah dibiarkan hingga berubah menjadi henti total panjang (unplanned breakdown).',
        detection: 'Durasi menunggu bantuan lebih lama dibanding durasi perbaikan.',
        peAnalysis: 'Catat waktu mulai gangguan vs waktu respons untuk mengevaluasi kecepatan alur eskalasi.',
      },
    ],
    productionEngineering: {
      summary:
        'Peran PE dalam kontrol produksi adalah memastikan sinyal penyimpangan terbaca cepat dan setiap masalah berulang benar-benar punya follow-up sampai tuntas.',
      coreQuestions: {
        howItWorks: 'Status produksi dibandingkan ke target secara berkala; deviasi memicu eskalasi dan tindakan terkoordinasi.',
        potentialIssues: 'Monitoring pasif tanpa tindakan, eskalasi lambat, dan ketakutan melapor angka buruk.',
        howPeEvaluates: 'Mengukur ketepatan pencatatan per jam, waktu respons, dan status penutupan isu terbuka.',
      },
      pillars: [
        { label: 'See–Act–Verify', insight: 'Tutup selalu lingkaran dari temuan sampai verifikasi ulang.' },
        { label: 'Blameless Culture', insight: 'Lapor cepat lebih dihargai daripada menyembunyikan masalah.' },
        { label: 'Follow-Up Discipline', insight: 'Catat PIC dan tanggal evaluasi pada setiap temuan penting.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Masalah yang Sama Terulang Tiga Hari',
        situation: 'Catatan jam ke-6 selalu menunjukkan keterlambatan akibat menunggu suplai komponen kecil.',
        steps: [
          'Kumpulkan bukti 3 hari berturut-turut dari catatan per jam.',
          'Identifikasi jam pasti munculnya kekurangan material.',
          'Laporkan pola berulang kepada pembimbing dan tim material untuk perbaikan jadwal pengisian.',
        ],
      },
    },
    takeaways: [
      'Monitoring melihat kondisi; Control menindaklanjuti penyimpangan.',
      'Andon dan papan per jam membantu masalah muncul ke permukaan lebih cepat.',
      'Setiap anomali berulang membutuhkan PIC, tindak lanjut, dan verifikasi hasil.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Sebuah papan monitoring terisi angka rapi tiap jam, namun tidak pernah ada tindakan saat warnanya merah. Mengapa sistem ini baru menjalankan Monitoring dan belum menjalankan Control?',
        hint: 'Control membutuhkan respons, eskalasi, dan verifikasi sampai kinerja kembali normal.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa budaya "takut mencatat warna merah" justru merugikan perusahaan?',
        hint: 'Masalah menjadi tersembunyi sehingga tidak pernah mendapat perbaikan dan terus membocorkan efisiensi.',
      },
    ],
  },
];

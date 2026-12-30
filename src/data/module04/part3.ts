import type { LessonContent } from '../../types/learning';

export const MODULE_04_PART_3: LessonContent[] = [
  {
    lessonId: 'm04-l07',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'preventive-maintenance-map',
    diagramCaption:
      'Preventive Maintenance melindungi keandalan mesin melalui inspeksi, pembersihan, pelumasan, dan penggantian suku cadang terjadwal.',
    objectives: [
      'Menjelaskan pengertian, tujuan, dan jenis utama Preventive Maintenance (PM).',
      'Membedakan Time-Based Maintenance (TBM) dan Condition-Based Maintenance (CBM).',
      'Memahami peran PE dalam mengevaluasi efektivitas dan kepatuhan jadwal PM.',
    ],
    introduction: [
      'Preventive Maintenance (PM) adalah perawatan berkala yang direncanakan sebelum mesin mengalami kerusakan. Ibarat servis rutin kendaraan, mengganti oli atau filter lebih awal jauh lebih aman dan hemat dibandingkan menunggu mesin mogok di tengah jalan.',
    ],
    glossary: [
      {
        term: 'Time-Based Maintenance (TBM)',
        idMeaning: 'Perawatan terjadwal berdasarkan rentang waktu atau jumlah jam operasi/siklus tertentu.',
        example: 'Pemeriksaan ketegangan belt conveyor setiap bulan atau setiap 1.000 jam kerja.',
      },
      {
        term: 'Condition-Based Maintenance (CBM)',
        idMeaning: 'Perawatan yang dipicu oleh pembacaan kondisi aktual mesin seperti suhu, getaran, atau tekanan.',
        example: 'Mengganti bearing ketika tren getaran mulai naik melewati batas peringatan.',
      },
      {
        term: 'PM Checklist',
        idMeaning: 'Daftar pemeriksaan standar agar setiap item inspeksi diverifikasi secara konsisten.',
        example: 'Memastikan filter udara FRL bersih, selang tidak bocor, dan baut pengikat kencang.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Ruang Lingkup Aktivitas Preventive Maintenance',
        paragraphs: [
          'Di lingkungan manufaktur peralatan rumah tangga seperti lini perakitan kulkas, PM umumnya mencakup pembersihan, inspeksi visual, pelumasan, penyetelan ringan, dan penggantian komponen aus oleh teknisi berwenang.',
        ],
        comparisonTable: {
          headers: ['Kategori PM', 'Contoh Aktivitas', 'Tujuan Utama'],
          rows: [
            ['Cleaning & Inspection', 'Membersihkan debu sensor, cek selang udara', 'Mencegah salah deteksi & kebocoran dini'],
            ['Lubrication', 'Pelumasan rantai, guide rail, atau bearing', 'Mengurangi gesekan & keausan mekanis'],
            ['Tightening & Calibration', 'Cek kekencangan baut & verifikasi posisi sensor', 'Menjaga akurasi & kestabilan proses'],
            ['Scheduled Replacement', 'Ganti seal, filter, atau O-ring sesuai jadwal', 'Menghindari gagal fungsi mendadak'],
          ],
        },
      },
      {
        heading: 'TBM vs CBM Secara Ringkas',
        paragraphs: [
          'TBM cocok untuk komponen dengan pola keausan yang relatif terprediksi dan biaya suku cadang rendah. CBM cocok untuk mesin kritis yang gejalanya dapat dipantau lebih dini agar komponen tidak diganti terlalu cepat maupun terlambat.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Penyusunan Rencana PM',
        input: 'Manual mesin, riwayat gangguan, & jadwal produksi',
        process: 'Tetapkan item cek, frekuensi, serta kebutuhan suku cadang.',
        output: 'Kalender PM tahunan/bulanan dan PM checklist.',
      },
      {
        step: '2',
        title: 'Koordinasi Jendela Waktu',
        input: 'Jadwal PM & target produksi',
        process: 'Produksi dan maintenance menyepakati waktu berhenti terencana.',
        output: 'Planned downtime yang terkendali.',
      },
      {
        step: '3',
        title: 'Eksekusi oleh Teknisi Berwenang',
        input: 'Work order PM & prosedur keselamatan LOTO',
        process: 'Inspeksi, pelumasan, penggantian terencana, serta pencatatan temuan.',
        output: 'Checklist PM lengkap dan temuan lanjutan (bila ada).',
      },
      {
        step: '4',
        title: 'Evaluasi & Penyesuaian',
        input: 'Hasil PM & tren downtime mesin',
        process: 'Tinjau apakah frekuensi PM sudah memadai atau perlu diperketat.',
        output: 'Pembaruan rencana PM berkelanjutan.',
      },
    ],
    machines: [
      {
        name: 'Program PM Lini Produksi (Konseptual)',
        function: 'Menjaga performa peralatan kritis seperti conveyor, press, vacuum forming, dan foaming.',
        principle: 'Pencegahan dini menekan unplanned downtime dan fluktuasi kualitas.',
        components: ['Kalender PM', 'Checklist standar', 'Stok suku cadang kritis', 'Log temuan'],
        inputOutput: 'Input: rencana PM & jendela waktu → Output: mesin lebih stabil.',
        considerations: 'PM tidak boleh dijalankan dengan melewati prosedur keselamatan; intern hanya mengamati & mencatat.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Konsep PM, TBM, dan CBM merupakan teori umum manajemen perawatan industri. Frekuensi, item checklist, dan sistem penjadwalan aktual di PT Panasonic Manufacturing Indonesia bersifat internal perusahaan.',
    },
    defects: [
      {
        name: 'PM Hanya Menjadi "Centang Kertas" (Pencil Whipping)',
        appearance: 'Semua checklist ditandai OK, namun kerusakan ringan tetap muncul tidak lama setelah PM.',
        causes: 'Waktu PM terlalu mepet atau item pemeriksaan tidak jelas batas OK/NG-nya.',
        impact: 'Rasa aman palsu dan keandalan mesin tetap rendah.',
        inspection: 'Bandingkan hasil PM dengan kejadian breakdown dalam 7 hari berikutnya.',
        prevention: 'Gunakan kriteria pemeriksaan terukur (angka/kondisi jelas) dan tinjau temuan bersama leader.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Filter udara FRL tidak dibersihkan melewati jadwal PM bulanan',
        effect: 'Penurunan tekanan udara → silinder pneumatik melambat → Cycle Time meningkat dan target output tertekan.',
        detection: 'Indikator tekanan udara menurun & catatan waktu siklus naik di stasiun terkait.',
        peAnalysis: 'Cocokkan tren kenaikan Cycle Time dengan tanggal PM terakhir dan laporkan korelasinya ke pembimbing.',
      },
    ],
    productionEngineering: {
      summary:
        'Seorang PE memantau apakah PM benar-benar menghasilkan keandalan lebih baik, bukan sekadar terlaksana di atas kertas.',
      coreQuestions: {
        howItWorks: 'PM dijalankan terjadwal berdasarkan waktu (TBM) atau kondisi (CBM) mengikuti checklist standar.',
        potentialIssues: 'Jadwal sering ditunda, jendela waktu terlalu sempit, atau item PM tidak relevan dengan penyebab gangguan utama.',
        howPeEvaluates: 'Mengukur PM Compliance, mengecek rasio breakdown setelah PM, dan membandingkan tren unplanned downtime.',
      },
      pillars: [
        { label: 'Protect PM Window', insight: 'Koordinasikan waktu PM ke rencana produksi jauh sebelum hari-H.' },
        { label: 'Measure Effectiveness', insight: 'PM efektif bila breakdown mesin menurun dari waktu ke waktu.' },
        { label: 'Observation Only', insight: 'Intern tidak menjalankan inspeksi fisik di area berbahaya tanpa izin & pendampingan.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: PM Sudah 100% tapi Sensor Sering Error',
        situation: 'Pada mesin transfer kabinet, PM Compliance tercatat 100%, namun error sensor tetap terjadi 3 kali seminggu.',
        steps: [
          'Tinjau isi checklist PM: apakah pembersihan lensa dan verifikasi posisi sensor sudah termasuk?',
          'Kumpulkan jam kejadian error untuk melihat pola (mis. saat suhu naik atau debu menumpuk).',
          'Sampaikan temuan data kepada pembimbing agar tim maintenance mempertimbangkan pembaruan checklist PM.',
        ],
      },
    },
    takeaways: [
      'PM mencegah kerusakan dini melalui TBM (berbasis waktu) dan CBM (berbasis kondisi).',
      'Keberhasilan PM diukur dari menurunnya unplanned downtime, bukan sekadar centang checklist.',
      'PE membantu menjaga keseimbangan antara target output dan perlindungan jendela waktu PM.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Jika sebuah mesin sudah memiliki PM Compliance 100% selama 3 bulan tetapi tetap mengalami 5 kali breakdown yang sama, apa yang paling perlu dievaluasi?',
        hint: 'Periksa isi dan kualitas pelaksanaan checklist PM — bisa jadi komponen yang rusak belum tercakup atau frekuensi PM terlalu jarang.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa TBM sering dipasangkan dengan CBM pada mesin produksi kritis?',
        hint: 'TBM menangani tugas rutin sederhana, sedangkan CBM membantu mendeteksi anomali kondisi lebih dini sebelum batas waktu penggantian tercapai.',
      },
    ],
  },
  {
    lessonId: 'm04-l08',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-osha-loto', 'ref-general-theory'],
    diagramKey: 'corrective-maintenance-flow',
    diagramCaption:
      'Corrective Maintenance merespon gejala lebih awal secara terencana, sedangkan Breakdown Maintenance adalah tanggap darurat setelah mesin berhenti total.',
    objectives: [
      'Membedakan secara tajam antara Corrective Maintenance (CM) dan Breakdown Maintenance (BM).',
      'Menjelaskan tahapan respons aman ketika mesin berhenti mendadak di lantai produksi.',
      'Memahami kontribusi PE dalam dokumentasi kejadian dan pencegahan gangguan berulang.',
    ],
    introduction: [
      'Tidak semua gangguan dapat dicegah oleh PM. Ketika kejanggalan ditemukan sebelum mesin mati, tim melakukan Corrective Maintenance (CM). Namun jika mesin terlanjur berhenti mendadak di tengah shift, situasi tersebut berubah menjadi Breakdown Maintenance (BM) yang lebih mendesak.',
    ],
    glossary: [
      {
        term: 'Corrective Maintenance (CM)',
        idMeaning: 'Perbaikan atau penyetelan terencana yang dilakukan setelah anomali ditemukan sebelum menyebabkan henti total.',
        example: 'Menjadwalkan penggantian selang udara yang mulai retak halus saat pergantian shift.',
      },
      {
        term: 'Breakdown Maintenance (BM)',
        idMeaning: 'Perbaikan reaktif mendesak ketika mesin tiba-tiba berhenti atau kehilangan fungsi utamanya saat produksi berjalan.',
        example: 'Motor conveyor mati mendadak di tengah jam sibuk sehingga lini harus berhenti.',
      },
      {
        term: 'Temporary Countermeasure (tindakan sementara)',
        idMeaning: 'Langkah stabilisasi aman sementara agar situasi terkendali sambil menunggu perbaikan permanen.',
        example: 'Menandai area berbahaya dan menghentikan aliran unit menuju mesin bermasalah.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbedaan Kritis CM vs BM',
        paragraphs: [
          'Keduanya sama-sama bertujuan memulihkan fungsi mesin, tetapi berbeda dalam tingkat urgensi, dampak ke jadwal produksi, dan biaya penanganannya.',
        ],
        comparisonTable: {
          headers: ['Aspek', 'Corrective Maintenance (CM)', 'Breakdown Maintenance (BM)'],
          rows: [
            ['Pemicu', 'Temuan inspeksi / gejala awal', 'Kegagalan fungsi mendadak'],
            ['Perencanaan', 'Terjadwal (bisa siapkan part & izin)', 'Mendadak (darurat saat operasi)'],
            ['Dampak Output', 'Minim bila disisipkan saat jeda shift', 'Besar — memicu unplanned downtime'],
            ['Risiko Keselamatan', 'Lebih rendah karena situasi terkendali', 'Lebih tinggi jika tim terburu-buru'],
          ],
        },
      },
      {
        heading: 'Urutan Aman Saat Terjadi Breakdown',
        paragraphs: [
          '1. Utamakan keselamatan manusia: hentikan aliran berbahaya dan jauhkan tangan/tubuh dari area gerak mesin.',
          '2. Operator segera melapor ke leader dan tim maintenance sesuai jalur eskalasi pabrik.',
          '3. Teknisi berwenang menerapkan isolasi energi berbahaya (LOTO) sesuai OSHA 29 CFR 1910.147 dan prosedur pabrik sebelum melakukan pemeriksaan fisik.',
          '4. Setelah perbaikan selesai, dilakukan verifikasi fungsi dan kualitas awal sebelum lini kembali penuh.',
          '5. Kejadian dicatat lengkap untuk bahan analisis akar masalah (Root Cause Analysis).',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Deteksi & Eskalasi Cepat',
        input: 'Alarm mesin, suara abnormal, atau henti total',
        process: 'Operator melaporkan waktu kejadian, lokasi, dan gejala awal.',
        output: 'Permintaan kerja (notification / work order).',
      },
      {
        step: '2',
        title: 'Isolasi Aman & Diagnosa',
        input: 'Akses oleh teknisi berwenang + LOTO',
        process: 'Cek sumber gangguan tanpa mengorbankan keselamatan.',
        output: 'Identifikasi penyebab kerusakan fisik.',
      },
      {
        step: '3',
        title: 'Pemulihan & Verifikasi',
        input: 'Suku cadang & alat standar',
        process: 'Perbaikan, uji jalan, serta cek kualitas beberapa unit awal.',
        output: 'Mesin kembali aman & siap produksi.',
      },
      {
        step: '4',
        title: 'Tindak Lanjut Permanen',
        input: 'Log downtime & catatan teknisi',
        process: 'Tentukan apakah perlu pembaruan PM atau RCA untuk mencegah kejadian ulang.',
        output: 'Rencana tindakan korektif/preventif.',
      },
    ],
    machines: [
      {
        name: 'Prosedur Respons Gangguan (Konseptual)',
        function: 'Meminimalkan durasi henti sambil menjaga keselamatan penuh personel.',
        principle: 'Tidak ada target produksi yang lebih penting daripada keselamatan manusia.',
        components: ['Sistem pelaporan/eskalasi', 'Prosedur LOTO', 'Suku cadang kritis', 'Catatan riwayat BM'],
        inputOutput: 'Input: gangguan mesin → Output: pemulihan aman & data pembelajaran.',
        considerations: 'Intern DILARANG menyentuh panel, mereset pengaman, atau mencoba memperbaiki mesin sendiri.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Klasifikasi CM vs BM mengacu teori maintenance umum dan prinsip pengendalian energi berbahaya mengacu OSHA 29 CFR 1910.147. Alur eskalasi aktual di PMI mengikuti SOP internal perusahaan.',
    },
    defects: [
      {
        name: 'Menangani Gejala Tanpa Mencari Akar Masalah',
        appearance: 'Mesin cepat hidup kembali, namun gangguan serupa terulang beberapa hari kemudian.',
        causes: 'Tekanan mengejar output membuat tim melewatkan dokumentasi dan analisis akar masalah.',
        impact: 'Frekuensi breakdown meningkat dan kerugian kumulatif membesar.',
        inspection: 'Lacak kejadian berulang (repeat breakdown) pada mesin yang sama dalam 30 hari.',
        prevention: 'Wajibkan tindak lanjut RCA untuk setiap breakdown berulang atau berdurasi panjang.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Baut pengencang sedikit longgar (gejala CM) diabaikan karena mesin masih jalan',
        effect: 'Getaran meningkat → bracket patah → mesin berhenti mendadak (BM) selama beberapa jam.',
        detection: 'Muncul suara getaran baru saat pengecekan visual/pendengaran harian.',
        peAnalysis: 'Edukasi pentingnya menindaklanjuti laporan gejala ringan sebelum naik kelas menjadi BM.',
      },
    ],
    productionEngineering: {
      summary:
        'Saat terjadi BM, peran PE adalah menjadi pengamat objektif: mencatat linimasa waktu tunggu, memetakan bottleneck dampaknya, dan mengawal tindak lanjut setelah mesin pulih.',
      coreQuestions: {
        howItWorks: 'CM memulihkan anomali secara terencana; BM merespon kegagalan mendadak dengan prioritas keselamatan dan pemulihan aman.',
        potentialIssues: 'Waktu tunggu suku cadang lama, komunikasi lambat, atau perbaikan yang hanya sementara.',
        howPeEvaluates: 'Memecah durasi BM (deteksi, tunggu teknisi, diagnosa, tunggu part, perbaikan, uji jalan) untuk mencari hambatan terbesar.',
      },
      pillars: [
        { label: 'Safety First', insight: 'Tekanan target tidak pernah membenarkan pemangkasan langkah LOTO.' },
        { label: 'Time Breakdown', insight: 'Ukur bukan hanya lama perbaikan, tetapi juga lama waktu menunggu.' },
        { label: 'Prevent Repeat', insight: 'Setiap BM besar layak diakhiri dengan diskusi RCA bersama pembimbing.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Henti Mesin 90 Menit',
        situation: 'Sebuah mesin produksi berhenti 90 menit, namun perbaikan fisik teknisi ternyata hanya 20 menit.',
        steps: [
          'Susun linimasa: 10 mnt deteksi & lapor, 15 mnt tunggu teknisi, 45 mnt cari/ambil suku cadang, 20 mnt perbaikan & tes.',
          'Tunjukkan bahwa 45 menit terbesar justru berada di waktu tunggu suku cadang, bukan skill teknisi.',
          'Ajukan diskusi kepada pembimbing mengenai penataan stok suku cadang kritis (spare part criticality).',
        ],
      },
    },
    takeaways: [
      'CM menangani gejala dini secara terencana; BM menangani kegagalan mendadak.',
      'Di situasi BM, keselamatan dan isolasi energi LOTO selalu di atas kecepatan restart.',
      'Memecah linimasa BM sering mengungkap waktu tunggu (bukan waktu perbaikan) sebagai kerugian terbesar.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Dari total downtime 90 menit, 20 menit adalah perbaikan fisik dan 45 menit adalah mencari suku cadang. Di mana fokus perbaikan paling efektif?',
        hint: 'Periksa manajemen stok dan identifikasi suku cadang kritis — memotong waktu tunggu memberi dampak lebih besar daripada mempercepat kerja teknisi.',
      },
      {
        kind: 'Skenario PE',
        question: 'Seorang intern melihat teknisi sibuk dan ingin ikut membuka pelindung mesin agar breakdown lebih cepat selesai. Bagaimana seharusnya?',
        hint: 'Dilarang keras. Intern wajib tetap di luar zona bahaya, mencatat fakta/linimasa dari area aman, dan mengikuti arahan pembimbing.',
      },
    ],
  },
  {
    lessonId: 'm04-l09',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'maintenance-schedule-wo',
    diagramCaption:
      'Siklus hidup Work Order (WO) menghubungkan permintaan kerja, prioritas, penjadwalan, jalur Waiting Part, serta verifikasi selesai.',
    objectives: [
      'Memahami fungsi Maintenance Scheduling dan siklus hidup Work Order (WO).',
      'Mengidentifikasi informasi wajib di dalam satu Work Order yang berkualitas.',
      'Menjelaskan cara PE melakukan follow-up status backlog Work Order secara sistematis.',
    ],
    introduction: [
      'Bayangkan puluhan laporan kelainan masuk lewat obrolan lisan setiap hari — mudah sekali ada yang lupa, tertukar, atau dikerjakan dua kali. Work Order (WO) hadir sebagai dokumen resmi satu pintu agar setiap permintaan perawatan dapat diprioritaskan, dijadwalkan, dan dilacak sampai benar-benar tuntas.',
    ],
    glossary: [
      {
        term: 'Work Order (WO)',
        idMeaning: 'Perintah kerja resmi tertulis/digital yang mencatat pekerjaan perawatan mulai dari keluhan hingga verifikasi selesai.',
        example: 'WO-2026-0412: Pemeriksaan dan penyetelan sensor photoelektrik pada conveyor keluaran.',
      },
      {
        term: 'Backlog',
        idMeaning: 'Daftar Work Order terbuka yang sudah teridentifikasi tetapi belum selesai dikerjakan.',
        example: 'Menumpuknya WO prioritas tinggi menandakan beban kerja atau hambatan suku cadang.',
      },
      {
        term: 'CMMS',
        idMeaning: 'Computerized Maintenance Management System — perangkat lunak manajemen jadwal, WO, aset, dan riwayat perawatan.',
        example: 'Digunakan banyak pabrik modern untuk mengarsipkan WO secara digital (nama produk berbeda tiap perusahaan).',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Siklus Hidup Work Order (WO)',
        paragraphs: [
          'Agar tidak menggantung tanpa kejelasan, setiap WO bergerak melalui status baku yang mudah dipantau dalam rapat harian:',
        ],
        comparisonTable: {
          headers: ['Status WO', 'Arti Kondisi', 'Pihak Terkait'],
          rows: [
            ['Requested / Open', 'Laporan baru masuk, menunggu verifikasi', 'Operator / Leader'],
            ['Approved & Prioritized', 'Disetujui & diberi tingkat urgensi (P1/P2/P3)', 'Planner / Supervisor Maintenance'],
            ['Planned / Scheduled', 'Part siap & masuk jadwal pelaksanaan', 'Maintenance & Produksi'],
            ['In Progress', 'Sedang dikerjakan teknisi berwenang', 'Teknisi Maintenance'],
            ['Waiting Part / Hold', 'Tertunda menunggu suku cadang atau akses', 'Maintenance / Purchasing'],
            ['Completed & Verified', 'Selesai diuji aman & ditutup dengan catatan', 'Maintenance, Produksi, & PE'],
          ],
        },
      },
      {
        heading: 'Elemen Wajib dalam Work Order',
        paragraphs: [
          'Nomor WO, kode/nama mesin (asset ID), kategori (PM/CM/BM), prioritas, deskripsi gejala yang spesifik (bukan sekadar "rusak"), waktu kejadian, tindakan teknisi, suku cadang yang dipakai, dan tanda tangan/konfirmasi verifikasi.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pembuatan WO yang Jelas',
        input: 'Laporan gejala atau jadwal PM',
        process: 'Isi asset ID, gejala spesifik, dan tingkat urgensi.',
        output: 'WO berstatus Open.',
      },
      {
        step: '2',
        title: 'Prioritas & Penjadwalan',
        input: 'Daftar WO terbuka & ketersediaan part/teknisi',
        process: 'Urutkan berdasarkan risiko keselamatan, kualitas, dan dampak output.',
        output: 'Jadwal kerja mingguan/harian.',
      },
      {
        step: '3',
        title: 'Eksekusi & Pembaruan Status',
        input: 'WO terjadwal',
        process: 'Teknisi memperbarui status secara berkala bila ada kendala.',
        output: 'WO Completed atau Waiting Part.',
      },
      {
        step: '4',
        title: 'Review Backlog & Penutupan',
        input: 'Daftar WO mingguan',
        process: 'PE membantu merekap WO yang tertunda lama (aging backlog) untuk ditinjau bersama.',
        output: 'Status tertib dan riwayat mesin akurat.',
      },
    ],
    machines: [
      {
        name: 'Sistem Manajemen Work Order (Umum)',
        function: 'Mengubah permintaan perawatan acak menjadi antrean kerja terprioritas dan terukur.',
        principle: 'Tidak ada pekerjaan signifikan tanpa catatan status yang jelas.',
        components: ['Formulir/antarmuka WO', 'Kode prioritas', 'Status alur kerja', 'Rekap backlog'],
        inputOutput: 'Input: permintaan kerja → Output: riwayat perawatan lengkap & tertelusur.',
        considerations: 'Aplikasi CMMS spesifik berbeda di setiap pabrik; fokuslah memahami alur informasinya.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Struktur Work Order, prioritas, dan backlog merupakan praktik umum manajemen perawatan. Nama perangkat lunak CMMS maupun format kode WO internal PMI tidak diasumsikan di sini.',
    },
    defects: [
      {
        name: 'Work Order Terbuka Menumpuk Tanpa Pembaruan Status',
        appearance: 'Banyak WO tercatat Open selama berminggu-minggu padahal sebagian sudah dikerjakan.',
        causes: 'Disiplin penutupan WO rendah setelah perbaikan selesai di lapangan.',
        impact: 'Laporan backlog membengkak semu sehingga prioritas nyata tenggelam.',
        inspection: 'Audit WO berusia lebih dari 14 hari bersama leader maintenance.',
        prevention: 'Tetapkan tinjauan status singkat setiap rapat pagi atau mingguan.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Deskripsi WO hanya tertulis "mesin error" tanpa kode alarm atau gejala',
        effect: 'Teknisi datang tanpa alat/suku cadang yang tepat → harus bolak-balik → durasi perbaikan memanjang.',
        detection: 'Banyak WO dengan kolom deskripsi kurang dari 3 kata.',
        peAnalysis: 'Bantu buat contoh kalimat deskripsi gejala yang singkat tetapi informatif (apa, kapan, kondisi).',
      },
    ],
    productionEngineering: {
      summary:
        'Follow-up status Work Order adalah salah satu tugas sangat realistis bagi intern PE: menyaring mana WO paling lama tertunda, mengelompokkan penyebab tertahan (part/jadwal), lalu melaporkannya dengan rapi.',
      coreQuestions: {
        howItWorks: 'WO mencatat siklus lengkap permintaan perawatan mulai Open, Scheduled, In Progress, hingga Verified.',
        potentialIssues: 'Deskripsi kabur, backlog menua tanpa tindakan, atau status tidak sinkron dengan kondisi aktual.',
        howPeEvaluates: 'Mengelompokkan aging backlog, menghitung persentase WO selesai tepat waktu, dan memetakan hambatan suku cadang.',
      },
      pillars: [
        { label: 'Prioritize by Risk', insight: 'Keselamatan & kualitas selalu mendahului kenyamanan.' },
        { label: 'Track Aging', insight: 'Soroti WO terbuka > 7 atau > 14 hari agar tidak terlupakan.' },
        { label: 'Clear Descriptions', insight: 'Fakta gejala jelas mempercepat persiapan teknisi.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Rekap 18 Work Order Terbuka',
        situation: 'Pembimbing meminta ringkasan 18 WO yang masih berstatus terbuka minggu ini.',
        steps: [
          'Kelompokkan menurut status: 6 Scheduled, 5 Waiting Part, 4 In Progress, 3 Open belum diverifikasi.',
          'Tandai 2 WO berkategori prioritas tinggi yang tertahan lebih dari 10 hari karena suku cadang.',
          'Sajikan ringkasan satu tabel agar tim langsung bisa memfokuskan rapat pada hambatan terbesar.',
        ],
      },
    },
    takeaways: [
      'Work Order (WO) memastikan setiap pekerjaan perawatan terprioritas, terjadwal, dan tertelusur.',
      'Status "Waiting Part" dan aging backlog wajib disorot agar tidak berujung breakdown.',
      'Deskripsi gejala spesifik membantu teknisi bergerak lebih cepat dan tepat.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Dari 18 WO terbuka, 5 berstatus "Waiting Part" dan 2 di antaranya menyangkut mesin bottleneck. Bagaimana Anda memprioritaskan laporan ke pembimbing?',
        hint: 'Tempatkan 2 WO mesin bottleneck paling atas lengkap dengan lama penundaan dan perkiraan risiko bila mesin gagal saat produksi berjalan.',
      },
      {
        kind: 'Diagnosis',
        question: 'Mengapa deskripsi "mesin bunyi aneh saat start di sisi kanan motor" jauh lebih baik daripada sekadar "mesin rusak"?',
        hint: 'Gejala yang spesifik membantu teknisi menduga area pemeriksaan serta membawa alat/suku cadang yang relevan sejak awal.',
      },
    ],
  },
];

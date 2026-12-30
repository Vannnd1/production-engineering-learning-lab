import type { LessonContent } from '../../types/learning';

export const MODULE_03_PART_2: LessonContent[] = [
  {
    lessonId: 'm03-l04',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'cycle-takt-lead',
    diagramCaption:
      'Tiga metrik waktu produksi — Cycle Time, Takt Time, dan Lead Time — saling melengkapi untuk membaca kecepatan lini dan waktu tunggu.',
    objectives: [
      'Menghitung Cycle Time dan Takt Time dengan konversi satuan waktu yang konsisten.',
      'Membedakan Cycle Time, Takt Time, dan Lead Time beserta waktu pakainya.',
      'Menentukan apakah lini mampu memenuhi permintaan pelanggan berdasarkan perbandingan Cycle Time vs Takt Time.',
    ],
    introduction: [
      'Tiga istilah waktu yang paling sering ditanyakan dalam wawancara dan magang Production Engineering adalah Cycle Time, Takt Time, dan Lead Time. Salah memahami satu saja bisa membuat analisis target produksi meleset.',
    ],
    glossary: [
      {
        term: 'Cycle Time (CT)',
        idMeaning: 'Waktu aktual yang dibutuhkan suatu proses/lini untuk menghasilkan satu unit produk.',
        example: '420 menit menghasilkan 350 unit → CT = 1,2 menit/unit (72 detik/unit).',
      },
      {
        term: 'Takt Time (TT)',
        idMeaning: 'Irama waktu maksimum per unit yang dibutuhkan untuk memenuhi permintaan pelanggan.',
        example: '450 menit tersedia untuk 450 unit permintaan → TT = 1 menit/unit (60 detik/unit).',
      },
      {
        term: 'Lead Time (LT)',
        idMeaning: 'Total waktu dari bahan mulai masuk/dipesan hingga produk selesai keluar termasuk waktu tunggu.',
        example: 'Proses aktual mungkin hanya 45 menit, tetapi Lead Time bisa 2 hari karena antrean WIP.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Rumus & Perhitungan Terverifikasi',
        paragraphs: [
          'Cycle Time = Waktu Aktual Proses / Jumlah Unit Diproduksi',
          'Takt Time = Available Production Time / Customer Demand',
          'Contoh Cycle Time: Lini bekerja 420 menit dan menghasilkan 350 unit → CT = 420 / 350 = 1,2 menit/unit (72 detik/unit).',
          'Contoh Takt Time: Waktu tersedia bersih = 450 menit, permintaan pelanggan = 450 unit → TT = 450 / 450 = 1,0 menit/unit (60 detik/unit).',
          'Keputusan PE: Karena CT aktual (72 detik) > TT (60 detik), lini tidak akan mampu memenuhi target permintaan tanpa perbaikan proses atau penyesuaian kapasitas.',
        ],
        comparisonTable: {
          headers: ['Metrik', 'Diukur Dari', 'Makna Praktis'],
          rows: [
            ['Cycle Time', 'Kemampuan aktual mesin/lini', 'Seberapa cepat kita SAAT INI bisa membuat 1 unit'],
            ['Takt Time', 'Permintaan pelanggan & waktu tersedia', 'Seberapa cepat kita HARUS membuat 1 unit'],
            ['Lead Time', 'Awal sampai akhir (termasuk tunggu)', 'Berapa lama 1 unit menempuh perjalanan penuh'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Samakan Satuan Waktu',
        input: 'Data shift (jam/menit) & demand (unit)',
        process: 'Konversikan ke detik atau menit agar seluruh perhitungan seragam.',
        output: 'Waktu operasi dalam satuan tunggal.',
      },
      {
        step: '2',
        title: 'Bandingkan CT vs TT',
        input: 'Nilai CT aktual dan TT',
        process: 'Jika CT ≤ TT → target aman; jika CT > TT → risiko telat kirim.',
        output: 'Dasar penentuan tindakan penyeimbangan lini.',
      },
    ],
    machines: [
      {
        name: 'Pengukuran Waktu Kerja (Time Study)',
        function: 'Mengukur durasi aktual tiap elemen operasi pada stasiun kerja.',
        principle: 'Pengamatan berulang untuk menghindari angka ekstrem sesaat.',
        components: ['Stopwatch / timer', 'Lembar observasi', 'Persetujuan supervisor'],
        inputOutput: 'Input: pengamatan siklus → Output: Cycle Time aktual.',
        considerations: 'Lakukan secara etis dan transparan bersama operator.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Seluruh rumus dan angka merupakan definisi baku teknik industri umum, bukan angka Cycle Time atau Takt Time aktual PMI.',
    },
    defects: [
      {
        name: 'Salah Konversi Satuan (Menit vs Detik)',
        appearance: 'Hasil hitung meleset 60 kali lipat sehingga tampak mustahil.',
        causes: 'Membagi Available Time dalam menit lalu membandingkan langsung dengan CT dalam detik.',
        impact: 'Rekomendasi kapasitas salah total.',
        inspection: 'Cek ulang dimensi satuan di setiap baris perhitungan.',
        prevention: 'Selalu tuliskan satuan (mnt, dtk, unit) tepat di samping angka.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Perbandingan Cycle Time terhadap Takt Time adalah bahasa harian Production Engineering. Di sini angka langsung berbicara apakah pabrik siap memenuhi jadwal pengiriman.',
      coreQuestions: {
        howItWorks: 'Takt Time menetapkan irama target dari permintaan; Cycle Time menunjukkan kemampuan aktual; Lead Time mengukur total perjalanan termasuk waktu tunggu.',
        potentialIssues: 'CT > TT (gagal memenuhi demand), atau Lead Time membengkak meski CT cepat akibat antrean WIP.',
        howPeEvaluates: 'Mengonversi satuan secara konsisten, membandingkan CT tiap stasiun ke garis Takt Time, dan menelusuri porsi waktu tunggu.',
      },
      pillars: [
        { label: 'Unit Hygiene', insight: 'Detik dengan detik, menit dengan menit — selalu konsisten.' },
        { label: 'Demand Pulse', insight: 'Takt Time berubah setiap kali permintaan pelanggan berubah.' },
        { label: 'Wait Elimination', insight: 'Pangkas waktu tunggu untuk memperpendek Lead Time.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Target Demand Naik Tanpa Perubahan Lini',
        situation: 'Demand naik dari 400 ke 500 unit dalam waktu tersedia 450 menit.',
        steps: [
          'Hitung Takt Time baru: (450 × 60) / 500 = 54 detik/unit (sebelumnya 67,5 detik).',
          'Bandingkan seluruh stasiun terhadap garis 54 detik menggunakan Simulator Line Balancing (LAB-03).',
          'Tandai stasiun mana yang melampaui 54 detik sebagai fokus evaluasi pembimbing.',
        ],
      },
    },
    takeaways: [
      'Cycle Time = waktu aktual membuat 1 unit; Takt Time = irama target dari demand; Lead Time = total waktu masuk–keluar termasuk tunggu.',
      'Jika Cycle Time > Takt Time, lini berisiko tidak memenuhi permintaan pelanggan.',
      'Selalu samakan satuan sebelum membandingkan dua metrik waktu.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Waktu tersedia = 480 menit dan permintaan = 400 unit. Berapa Takt Time-nya? Jika satu stasiun punya Cycle Time 80 detik, apakah lini memenuhi target?',
        hint: 'TT = (480 × 60) / 400 = 72 detik/unit. Karena 80 detik > 72 detik, lini tidak memenuhi target.',
      },
      {
        kind: 'Diagnosis',
        question: 'Mengapa Lead Time satu kulkas bisa mencapai lebih dari 1 shift penuh padahal jumlah seluruh Cycle Time prosesnya kurang dari 1 jam?',
        hint: 'Ingat komponen waktu tunggu (antrean WIP) dan proses curing/pendinginan di antara stasiun.',
      },
    ],
  },
  {
    lessonId: 'm03-l05',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'capacity-utilization',
    diagramCaption:
      'Kapasitas aktual selalu lebih rendah dari kapasitas teoritis akibat downtime, perlambatan, dan unit cacat.',
    objectives: [
      'Membedakan kapasitas teoritis (design capacity) dan kapasitas aktual (effective/actual output).',
      'Menghitung Utilization Rate (%) dengan rumus sederhana.',
      'Menjelaskan risiko utilisasi terlalu rendah maupun terlalu dekat 100%.',
    ],
    introduction: [
      'Sebuah mesin mungkin diklaim mampu memproduksi 60 unit/jam di atas kertas, tetapi di lantai pabrik nyata hasilnya sering sekitar 50–54 unit/jam. Selisih tersebut adalah inti pemahaman kapasitas dan utilisasi.',
    ],
    glossary: [
      {
        term: 'Theoretical Capacity (kapasitas teoritis)',
        idMeaning: 'Output maksimum yang bisa dicapai bila mesin berjalan nonstop tanpa berhenti, tanpa lambat, dan tanpa cacat.',
        example: '480 menit / 1 menit per unit = 480 unit/shift.',
      },
      {
        term: 'Utilization (utilisasi)',
        idMeaning: 'Persentase kapasitas yang benar-benar terpakai untuk berproduksi.',
        example: 'Aktual 420 unit dari kapasitas 480 unit → Utilisasi = 420 / 480 × 100% = 87,5%.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Rumus & Contoh Perhitungan Terverifikasi',
        paragraphs: [
          'Theoretical Capacity = Available Time / Ideal Cycle Time',
          'Utilization (%) = (Actual Output / Theoretical Capacity) × 100%',
          'Contoh: Available Time = 480 menit, Ideal CT = 1 menit/unit → Kapasitas Teoritis = 480 unit. Jika Actual Output = 420 unit → Utilisasi = (420 / 480) × 100% = 87,5%.',
          'Catatan penting: Utilisasi yang terlalu dekat 100% tanpa ruang perawatan justru rawan membuat jadwal runtuh bila terjadi gangguan kecil sedikit saja.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Hitung Kapasitas Teoritis',
        input: 'Waktu jadwal & ideal CT',
        process: 'Bagi waktu tersedia dengan ideal CT.',
        output: 'Batas atas output di atas kertas.',
      },
      {
        step: '2',
        title: 'Bandingkan dengan Realisasi',
        input: 'Output aktual shift',
        process: 'Hitung persentase utilisasi dan gap unit.',
        output: 'Ruang perbaikan kapasitas terukur.',
      },
    ],
    machines: [
      {
        name: 'Perencanaan Kapasitas Shift',
        function: 'Menilai apakah mesin & tenaga kerja cukup menghadapi jadwal produksi.',
        principle: 'Memasukkan faktor jeda wajar, changeover, dan jadwal PM.',
        components: ['Kalender shift', 'Ideal CT', 'Histori downtime'],
        inputOutput: 'Input: target demand & waktu → Output: kebutuhan kapasitas.',
        considerations: 'Jangan menyusun jadwal berdasarkan 100% kapasitas teoritis tanpa cadangan.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Angka simulasi di atas bersifat edukatif dan tidak menggambarkan kapasitas produksi aktual pabrik PMI.',
    },
    defects: [
      {
        name: 'Penjadwalan Terlalu Optimistis (Over-Commitment)',
        appearance: 'Hampir setiap hari produksi berakhir lembur demi mengejar target.',
        causes: 'Menghitung jadwal dari kapasitas teoritis tanpa menyisakan ruang changeover dan PM.',
        impact: 'Kelelahan tim, kualitas menurun, dan keterlambatan kirim.',
        inspection: 'Bandingkan target rencana terhadap rata-rata output aktual 4 minggu terakhir.',
        prevention: 'Gunakan data kapasitas efektif historis dalam perencanaan produksi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Memahami kapasitas membantu PE menjawab pertanyaan paling sering dari manajemen: "Apakah kita benar-benar butuh mesin baru, atau cukup memulihkan kapasitas yang hilang di mesin lama?"',
      coreQuestions: {
        howItWorks: 'Kapasitas teoritis adalah batas ideal nonstop; utilisasi mengukur berapa persen batas tersebut terpakai secara nyata.',
        potentialIssues: 'Penjadwalan melampaui kapasitas efektif atau kehilangan utilisasi akibat henti/changeover panjang.',
        howPeEvaluates: 'Membandingkan output aktual terhadap kapasitas teoritis dan merinci penyebab gap (lost capacity).',
      },
      pillars: [
        { label: 'Hidden Capacity', insight: 'Memulihkan downtime sering lebih murah daripada membeli mesin baru.' },
        { label: 'PM Window', insight: 'Sisakan ruang waktu realistis untuk perawatan preventif.' },
        { label: 'Realistic Plan', insight: 'Rencana akurat mengurangi lembur tak terencana.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Usulan Penambahan Shift Lembur',
        situation: 'Tim berencana menambah lembur karena utilisasi lini tercatat hanya 70%.',
        steps: [
          'Cek dulu ke mana perginya 30% selisih kapasitas tersebut (downtime, changeover, atau kurang material).',
          'Laporkan rincian kehilangan kapasitas ke pembimbing.',
          'Pertimbangkan apakah perbaikan ringan lebih efektif daripada lembur terus-menerus.',
        ],
      },
    },
    takeaways: [
      'Kapasitas teoritis adalah batas ideal; utilisasi mengukur persentase aktual yang terpakai.',
      'Target 100% tanpa ruang perawatan justru rapuh terhadap gangguan kecil.',
      'Selalu periksa kapasitas tersembunyi (lost capacity) sebelum mengusulkan investasi mesin baru.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Sebuah mesin berkapasitas teoritis 500 unit/shift namun hanya menghasilkan 350 unit/shift (70%). Apa pertanyaan pertama PE sebelum menyetujui pembelian mesin kedua?',
        hint: 'Cari tahu penyebab kehilangan 150 unit (30%) tersebut — bisa jadi jauh lebih murah dipulihkan lewat perawatan/changeover.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa memaksa utilisasi mendekati 100% setiap hari bisa mengorbankan jadwal Preventive Maintenance?',
        hint: 'Tidak ada jendela waktu aman bagi teknisi untuk memeriksa mesin sehingga risiko breakdown naik.',
      },
    ],
  },
  {
    lessonId: 'm03-l06',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'downtime-timeline',
    diagramCaption:
      'Setiap menit downtime yang tercatat jelas di HMI/log menjadi dasar perhitungan Machine Availability.',
    objectives: [
      'Membedakan Planned Downtime dan Unplanned Downtime.',
      'Menghitung Operating Time dan Machine Availability (%).',
      'Mengenali dampak henti singkat berulang (minor stop) terhadap waktu jalan efektif.',
    ],
    introduction: [
      'Availability menjawab pertanyaan sederhana namun sangat kuat: dari seluruh waktu yang dijadwalkan untuk memproduksi barang, berapa persen mesin benar-benar berjalan?',
    ],
    glossary: [
      {
        term: 'Planned Downtime',
        idMeaning: 'Waktu berhenti yang sudah dijadwalkan sebelumnya (istirahat resmi, rapat keselamatan, PM terjadwal).',
        example: 'Umumnya dikeluarkan dari Planned Production Time saat menghitung OEE shift.',
      },
      {
        term: 'Unplanned Downtime',
        idMeaning: 'Waktu berhenti tak terduga saat produksi seharusnya jalan (kerusakan mesin, sensor error, material habis).',
        example: '45 menit kerusakan pada jadwal 450 menit langsung menurunkan Availability.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Rumus & Contoh Perhitungan Terverifikasi',
        paragraphs: [
          'Operating Time = Planned Production Time − Downtime',
          'Availability (%) = (Operating Time / Planned Production Time) × 100%',
          'Contoh: 1 shift total = 480 menit. Istirahat resmi (terjadwal) = 30 menit → Planned Production Time = 450 menit. Selama produksi terjadi Unplanned Downtime = 45 menit (mis. 25 menit gangguan sensor + 20 menit changeover panjang).',
          'Maka: Operating Time = 450 − 45 = 405 menit. Availability = (405 / 450) × 100% = 90,0%.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Catat Waktu & Alasan Henti',
        input: 'Setiap kejadian berhenti mesin',
        process: 'Catat jam mulai, jam selesai, durasi, dan kode penyebab.',
        output: 'Log downtime akurat.',
      },
      {
        step: '2',
        title: 'Pisahkan Terencana vs Tidak Terencana',
        input: 'Log downtime shift',
        process: 'Hitung Operating Time dan Availability (%).',
        output: 'Prioritas masalah Availability.',
      },
    ],
    machines: [
      {
        name: 'Log Downtime & Papan Andon',
        function: 'Mengubah waktu berhenti menjadi kategori masalah yang bisa ditindaklanjuti.',
        principle: 'Pencatatan cepat tanpa mengganggu pemulihan aman.',
        components: ['Kode alasan henti', 'Timer/durasi', 'Nama stasiun'],
        inputOutput: 'Input: kejadian stop → Output: nilai Availability & top loss.',
        considerations: 'Henti 30 detik yang terjadi 20 kali tetap hilang 10 menit — jangan diabaikan.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Pengelompokan planned vs unplanned downtime mengikuti teori umum TPM/OEE. Definisi kategori internal bisa berbeda antar pabrik.',
    },
    defects: [
      {
        name: 'Minor Stop Tidak Tercatat',
        appearance: 'Availability tampak 98%, tetapi output tetap meleset jauh dari target.',
        causes: 'Henti singkat di bawah 2 menit tidak ditulis di lembar manual.',
        impact: 'Kehilangan waktu tersembunyi berpindah ke penurunan Performance yang sulit dijelaskan.',
        inspection: 'Bandingkan output aktual vs durasi pencatatan downtime.',
        prevention: 'Sederhanakan cara pencatatan henti singkat bersama leader lini.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Downtime adalah kehilangan waktu paling mudah terlihat namun paling sering kurang rapi pencatatannya. Catatan kode alasan yang bersih mempercepat perbaikan berlipat ganda.',
      coreQuestions: {
        howItWorks: 'Availability mengukur rasio Operating Time terhadap Planned Production Time setelah dikurangi downtime.',
        potentialIssues: 'Breakdown berulang, changeover terlalu lama, kekurangan material, dan minor stop tak tercatat.',
        howPeEvaluates: 'Mengelompokkan durasi downtime berdasarkan kode penyebab (Pareto) dan melacak tren harian/mingguan.',
      },
      pillars: [
        { label: 'Honest Logging', insight: 'Data akurat jauh lebih berguna daripada angka "tampak bagus".' },
        { label: 'Time Units', insight: 'Selalu pisahkan istirahat resmi dari kerugian produksi.' },
        { label: 'Pareto Focus', insight: 'Selesaikan 2 penyebab downtime terbesar terlebih dahulu.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Downtime Naik dari 30 ke 70 Menit/Shift',
        situation: 'Availability turun drastis dari 93,3% menjadi 84,4% dalam satu minggu.',
        steps: [
          'Kumpulkan rincian 70 menit tersebut per kategori penyebab.',
          'Pisahkan apakah berasal dari satu kejadian breakdown panjang atau banyak henti kecil berulang.',
          'Serahkan ringkasan grafik sederhana kepada pembimbing dan maintenance.',
        ],
      },
    },
    takeaways: [
      'Operating Time = Planned Production Time − Downtime.',
      'Availability = (Operating Time / Planned Production Time) × 100%.',
      'Kejadian henti singkat yang tidak tercatat menyamarkan masalah nyata sebagai penurunan kecepatan.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Planned Production Time = 450 menit. Mesin mengalami 45 menit kerusakan dan 45 menit tunggu material. Berapa Operating Time dan Availability-nya?',
        hint: 'Operating = 450 − 90 = 360 menit. Availability = 360 / 450 × 100% = 80%.',
      },
      {
        kind: 'Diagnosis',
        question: 'Mengapa catatan "Downtime: 60 menit — Lain-lain" hampir tidak bisa digunakan untuk perbaikan teknik?',
        hint: 'Tanpa kode penyebab spesifik (sensor, pneumatik, material, changeover), tim tidak tahu sistem mana yang harus diperbaiki.',
      },
    ],
  },
];

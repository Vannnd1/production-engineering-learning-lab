import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-03',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'sheet-metal',
  diagramCaption:
    'Simulator siklus Sheet Metal & model 3D mesin: eksplorasi cutting (shear progresif), bending (overbend & springback), stamping (strip feed, pierce & emboss), mechanical press, serta hydraulic deep drawing.',
  visualGallery: [
    {
      key: 'sheet-metal',
      label: 'Simulator & Mesin 3D Sheet Metal',
      caption: 'Amati 5 mode siklus: Mechanical Press, Hydraulic Press, Cutting, Bending, dan Stamping.',
    },
  ],
  tldr: [
    'Sheet Metal Processing mengubah lembaran baja datar menjadi panel luar kabinet dan pintu lewat pembentukan dingin.',
    'Lima operasi intinya adalah cutting/shearing, notching, piercing, bending, dan stamping/pressing.',
    'Dua cacat klasik logam yang wajib diawasi adalah burr (pinggiran tajam) dan springback (sudut tekukan sedikit membal).',
  ],
  analogy: {
    title: 'Origami dari Karton Kaku',
    text: 'Bayangkan membuat kotak dari karton tebal: dipotong dulu sesuai ukuran (cutting), sudutnya dicoak agar tidak menumpuk saat dilipat (notching), diberi lubang pengait (piercing), lalu ditekuk rapi (bending).',
  },
  objectives: [
    'Membedakan operasi cutting/shearing, notching, piercing, bending, dan stamping/pressing.',
    'Menjelaskan tahapan siklus pada simulator: feed, clamp, forming/shear/punch, springback, dan retract/eject.',
    'Mengenali penyebab dan pencegahan burr serta penyimpangan sudut tekuk (springback).',
  ],
  introduction: [
    'Sementara jalur plastik membentuk bagian dalam kulkas, jalur Sheet Metal membentuk rangka luar dan panel pintu dari lembaran baja datar. Setiap lubang baut, lekukan pintu, dan sudut siku bodi harus presisi agar pas saat digabung nanti.',
    'Jalankan simulator di atas untuk membandingkan siklus Mechanical Press, Hydraulic Press, Cutting (Shear Progresif), Bending (termasuk efek springback), dan Stamping progresif.',
  ],
  glossary: [
    {
      term: 'Shearing / Cutting',
      idMeaning: 'Memotong lembaran baja lurus sesuai ukuran blank menggunakan pisau atas dan bawah.',
      example: 'Pada simulator cutting: feed backgauge → hold-down clamp → shear progresif → release & drop.',
    },
    {
      term: 'Notching & Piercing',
      idMeaning: 'Notching memotong coakan sudut; piercing melubangi pelat dengan punch & die.',
      example: 'Piercing membuat lubang engsel dan jalur pipa, sedangkan notching mencegah sudut bertumpuk saat ditekuk.',
    },
    {
      term: 'Springback',
      idMeaning: 'Kecenderungan pelat logam sedikit membal kembali setelah gaya tekuk dilepas.',
      example: 'Untuk mencapai sudut akhir 90°, press brake melakukan overbend sedikit lebih dalam lalu membiarkannya membal pas.',
    },
    {
      term: 'Burr',
      idMeaning: 'Tepi potongan bergerigi tajam akibat pisau atau die mulai tumpul maupun celah (clearance) terlalu lebar.',
      example: 'Burr membahayakan tangan operator dan dapat melukai kabel/gasket di dalam bodi.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Lima Operasi Dasar Pembentukan Logam',
      paragraphs: [
        'Hampir seluruh panel luar kulkas dibuat melalui urutan proses berikut secara cepat dan berulang:',
      ],
      comparisonTable: {
        headers: ['Operasi', 'Tahap Kunci (Lihat Simulator)', 'Fungsi pada Panel Kulkas'],
        rows: [
          ['Cutting / Shearing', 'Feed backgauge → hold-down clamp → shear progresif → drop', 'Memotong blank sesuai ukuran panel'],
          ['Notching', 'Coak sudut sebelum ditekuk', 'Agar lipatan sudut rapi tanpa tumpukan pelat'],
          ['Piercing / Punching', 'Feed blank → downstroke → punch & shear → return & eject', 'Membuat lubang sekrup, engsel, dan bukaan komponen'],
          ['Bending', 'Posisi blank → bend (overbend) → springback → unload', 'Membentuk dinding siku U-shell dan flensa panel'],
          ['Stamping / Pressing', 'Strip feed → close & stripper → pierce & emboss → strip & index', 'Membentuk kontur pintu dan penguat rangka berulang'],
        ],
      },
    },
    {
      heading: 'Mechanical vs Hydraulic Press',
      paragraphs: [
        'Pada mode simulator, Anda bisa melihat perbedaan cara kerja keduanya. Mechanical press memanfaatkan putaran crank (BDC/TDC) sehingga sangat cepat untuk piercing dan shearing massal. Hydraulic press menggunakan tekanan fluida untuk clamp turun lalu tarikan bertahap (deep drawing) yang lebih terkendali untuk bentuk dalam.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Cutting & Sizing (Blank Preparation)',
      input: 'Lembaran/gulungan baja datar',
      process: 'Posisikan terhadap backgauge, jepit dengan hold-down clamp, lalu lakukan shear progresif.',
      output: 'Blank logam sesuai ukuran desain.',
    },
    {
      step: '2',
      title: 'Notching & Piercing',
      input: 'Blank logam datar',
      process: 'Buat coakan sudut dan lubang perakitan melalui downstroke punch pada die.',
      output: 'Blank siap tekuk dengan lubang presisi.',
      note: 'Pastikan potongan scrap (slug) jatuh bersih tanpa menyangkut di die.',
    },
    {
      step: '3',
      title: 'Bending / Stamping (Forming)',
      input: 'Blank berlubang',
      process: 'Tekuk dengan kompensasi overbend untuk springback atau bentuk kontur melalui stamping/deep drawing.',
      output: 'Panel samping, U-shell kabinet, atau panel pintu.',
    },
    {
      step: '4',
      title: 'Inspeksi Dimensi & Tepi',
      input: 'Panel logam terbentuk',
      process: 'Cek sudut tekukan, posisi lubang, permukaan cat, dan kebersihan tepi dari burr.',
      output: 'Panel logam lolos menuju perakitan kabinet atau pintu.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'First-Piece Check (Awal Batch)',
      check: 'Panjang blank, posisi lubang piercing, dan sudut tekuk terhadap standar.',
      standard: 'Unit pertama wajib sesuai gambar kerja sebelum produksi massal dijalankan.',
    },
    {
      stage: 'Pasca Cutting & Piercing',
      check: 'Pemeriksaan tepi potong (burr) dan kelengkapan pembuangan slug.',
      standard: 'Tidak ada tepi tajam berbahaya atau slug menempel di permukaan panel.',
    },
    {
      stage: 'Pasca Bending / Stamping',
      check: 'Sudut tekuk (evaluasi springback) dan tampilan cat/lapisan pelindung.',
      standard: 'Sudut siku stabil, bebas penyok, retak, atau goresan dalam.',
    },
  ],
  machines: [
    {
      name: 'Guillotine Shear & CNC Press Brake',
      function: 'Memotong pelat lurus dan menekuk panel pada sudut terprogram.',
      principle: 'Pisau geser memotong progresif; punch dan V-die menekuk dengan kompensasi overbend terhadap springback.',
      components: ['Backgauge', 'Hold-Down Clamp', 'Pisau Shear / Punch & V-Die', 'Light Curtain'],
      inputOutput: 'Pelat datar → Blank terpotong & panel tertekuk siku.',
      considerations: 'Celah pisau (clearance) yang aus cepat memicu burr tajam.',
    },
    {
      name: 'Mechanical & Hydraulic Press',
      function: 'Melakukan piercing massal, stamping progresif, atau deep drawing kontur pintu.',
      principle: 'Crank-ram cepat (mekanis) atau tekanan fluida terkendali (hidrolik) menekan upper die ke lower die.',
      components: ['Ram & Die Set', 'Stripper Plate', 'Slug Chute', 'Two-Hand Control & Interlock'],
      inputOutput: 'Blank/strip → Panel berkontur dan berlubang.',
      considerations: 'Area die berisiko tinggi — pengaman light curtain dan interlock wajib aktif tanpa bypass.',
    },
  ],
  industrialApplication: [
    'Pemeriksaan unit pertama (first-piece inspection) mencegah puluhan panel cacat ketika baru selesai ganti cetakan (die changeover).',
    'Jumlah pukulan mesin (stroke count) dipakai tim tooling untuk menjadwalkan pengasahan pisau/die sebelum burr muncul.',
    'Kerapian sudut dan posisi lubang di area logam langsung memudahkan kecocokan rakit saat masuk jalur kabinet dan pintu.',
  ],
  panasonicContext: {
    pmiNote:
      'Operasi sheet metal memasok panel untuk tahap Cabinet Forming dan Door Manufacturing pada alur historis PMI (Hedi Nata, 2018/2019).',
    generalNote:
      'Siklus cutting, bending (overbend–springback), stamping progresif, dan perbedaan press mekanis/hidrolik bersumber dari teori pembentukan logam umum.',
    limitationNote:
      'Tonase mesin press, merek mesin, serta ketebalan baja spesifik PMI tidak tersedia secara publik dan tidak diasumsikan.',
  },
  defects: [
    {
      name: 'Burr (Tepi Logam Tajam)',
      appearance: 'Tepi potongan terasa kasar atau bergerigi saat diperiksa.',
      causes: 'Pisau potong/die mulai tumpul atau celah (clearance) terlalu lebar.',
      impact: 'Bahaya luka gores bagi operator dan risiko merusak kabel atau gasket saat dirakit.',
      inspection: 'Cek tepi sampel berkala setelah jumlah stroke tertentu.',
      prevention: 'Jadwalkan perawatan dan pengasahan die berbasis stroke count.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Penyimpangan Sudut (Springback Berlebih)',
      appearance: 'Panel tidak siku sehingga muncul celah saat dipadukan dengan inner liner.',
      causes: 'Variasi sifat material antar batch pelat atau setelan overbend belum sesuai.',
      impact: 'Kabinet miring, sulit dikunci di jig foaming, dan celah pintu melebar.',
      inspection: 'Ukur sudut menggunakan protractor atau checking fixture.',
      prevention: 'Lakukan first-piece check tiap ganti batch pelat atau pergantian die.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Di lini Sheet Metal, PE memantau umur pakai die (stroke count), waktu ganti cetakan (changeover), disiplin first-piece check, dan keselamatan area press.',
    pillars: [
      { label: 'First-Piece Check', insight: 'Mesin press bekerja cepat — cek 1 unit awal jauh lebih hemat daripada menyortir 100 panel cacat.' },
      { label: 'Keselamatan Die', insight: 'Light curtain dan interlock tidak boleh di-bypass dalam kondisi apa pun.' },
    ],
    scenario: {
      title: 'Skenario: Celah Sambungan Kabinet Melebar Setelah Ganti Batch Baja',
      situation: 'Tim kabinet melaporkan sudut tekukan panel samping sedikit membuka (lebih dari 90°) sejak batch pelat baru dipakai.',
      steps: [
        'Catat nomor batch pelat dan bandingkan hasil ukur sudut sampel terhadap standar.',
        'Periksa apakah penyimpangan konsisten di semua unit dari mesin press brake yang sama.',
        'Laporkan fakta tersebut ke leader & teknisi untuk penyesuaian kompensasi overbend.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Operasi Sheet Metal',
    instruction: 'Pilih jawaban paling tepat terkait proses pembentukan logam.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-03-p1',
        prompt: 'Pada proses Bending di simulator, mengapa punch menekuk pelat sedikit melewati sudut target (overbend)?',
        options: [
          { id: 'a', label: 'Untuk mengompensasi efek springback saat pelat membal kembali setelah gaya dilepas', feedback: 'Tepat! Logam elastis sedikit membal sehingga overbend membuat sudut akhir pas di target.' },
          { id: 'b', label: 'Supaya permukaan cat terkelupas lebih cepat', feedback: 'Salah — lapisan cat justru harus dijaga agar tidak rusak.' },
          { id: 'c', label: 'Untuk menggantikan proses piercing lubang engsel', feedback: 'Kurang tepat — piercing dan bending adalah dua operasi berbeda.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-03-p2',
        prompt: 'Apa perbedaan utama antara Notching dan Piercing?',
        options: [
          { id: 'a', label: 'Notching memotong coakan di tepi/sudut pelat, sedangkan Piercing membuat lubang di dalam bidang pelat', feedback: 'Benar! Coakan sudut mencegah pelat bertumpuk saat dilipat 90°.' },
          { id: 'b', label: 'Notching untuk memanaskan plastik, Piercing untuk menyedot vakum', feedback: 'Salah — keduanya adalah proses potong dingin lembaran logam.' },
          { id: 'c', label: 'Tidak ada perbedaan fungsi sama sekali', feedback: 'Kurang tepat — posisi potong dan fungsinya dalam perakitan berbeda.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Sheet Metal membentuk pelat baja datar lewat cutting, notching, piercing, bending, dan stamping/pressing.',
    'Springback diatasi dengan kompensasi overbend; burr dicegah lewat pengasahan pisau/die terjadwal.',
    'Mechanical press unggul di kecepatan langkah, sedangkan hydraulic press unggul di kontrol deep drawing.',
    'First-piece inspection dan keselamatan interlock area press wajib dijaga setiap shift.',
  ],
};

export default content;

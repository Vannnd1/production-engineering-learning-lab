import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-01',
  lessonType: 'technical',
  sourceLabels: ['General Manufacturing Theory', 'Technical Documentation'],
  sourceIds: ['ref-iso-12100', 'ref-general-theory'],
  diagramKey: 'machine-anatomy',
  diagramCaption:
    'Klik tiap blok anatomi mesin untuk memahami peran rangka, penggerak, tooling, kendali, dan pengaman.',
  secondaryDiagramKey: 'machine-classification',
  secondaryDiagramCaption:
    'Peta 4 kategori fungsi mesin (forming, handling, assembly, inspection) serta perbandingan dedicated vs fleksibel.',
  visualGallery: [
    {
      key: 'machine-anatomy',
      label: '5 Blok Mesin',
      caption:
        'Hampir semua mesin pabrik — sekecil atau sebesar apa pun — selalu tersusun dari 5 blok dasar ini.',
    },
    {
      key: 'machine-classification',
      label: 'Klasifikasi Mesin',
      caption:
        'Empat fungsi utama mesin di lantai pabrik serta perbedaan mesin dedicated dan mesin fleksibel.',
    },
  ],
  tldr: [
    'Jangan gentar melihat mesin besar di pabrik: semua mesin industri dapat dipecah menjadi 5 blok (Rangka, Penggerak, Tooling, Kendali, Pengaman).',
    'Dari sisi aliran sinyal dan tenaga, mesin bekerja lewat 3 subsistem: Input/Sensor, Kendali (Control), dan Aktuator/Mekanisme Kerja.',
    'Berdasarkan fungsinya ada 4 kelompok mesin: Forming, Material Handling, Assembly & Joining, serta Inspection & Testing — dengan pilihan dedicated vs fleksibel.',
  ],
  analogy: {
    title: 'Tubuh Manusia',
    text: 'Bayangkan mesin seperti tubuh kita: rangka adalah tulang penopang, penggerak (motor/silinder) adalah otot, tooling (pisau/cetakan) adalah tangan yang membentuk benda, kendali & sensor adalah otak dan indra, sedangkan pengaman (guard/E-Stop) adalah refleks pelindung bahaya.',
  },
  objectives: [
    'Membedah mesin asing di lantai pabrik menjadi 5 blok fungsional dan 3 subsistem kerja.',
    'Mengelompokkan mesin berdasarkan fungsinya (forming, handling, assembly, inspection) serta tingkat fleksibilitasnya.',
    'Menjelaskan mengapa klasifikasi mesin membantu prioritas pemeliharaan dan analisis PE.',
    'Menerapkan cara aman mengobservasi mesin baru sebagai PE Intern.',
  ],
  introduction: [
    'Hari pertama masuk pabrik, deretan mesin besar sering terasa rumit dan membingungkan. Rahasia engineer senior agar cepat paham adalah memecah mesin apa pun menjadi 5 blok dasar dan 3 subsistem kerjanya.',
    'Setelah mengenali anatominya, Anda juga bisa langsung mengelompokkan peran mesin tersebut di lini — apakah tugasnya membentuk, memindahkan, merakit, atau menguji produk.',
  ],
  glossary: [
    {
      term: 'Tooling (Die / Mold / Jig)',
      idMeaning:
        'Bagian ujung mesin yang langsung menyentuh, memotong, menjepit, atau membentuk material menjadi produk.',
      example:
        'Cetakan Vacuum Forming dan die tekuk pelat adalah contoh tooling yang diganti saat ganti model.',
    },
    {
      term: 'Machine Guarding',
      idMeaning:
        'Pagar fisik, penutup, atau perangkat pengaman yang memisahkan tubuh manusia dari bagian mesin yang bergerak, panas, atau bertekanan.',
      example:
        'Pintu pagar ber-interlock pada area mesin press mencegah tangan masuk saat siklus berjalan.',
    },
    {
      term: 'Dedicated Machine',
      idMeaning:
        'Mesin khusus yang dirancang untuk satu tugas atau satu ukuran model dengan kecepatan sangat tinggi.',
      example:
        'Jig foaming kabinet khusus untuk satu dimensi model kulkas tertentu.',
    },
    {
      term: 'Flexible / General-Purpose Machine',
      idMeaning:
        'Mesin serbaguna yang mudah menyesuaikan variasi model melalui pergantian tooling atau program.',
      example:
        'Mesin CNC press brake yang bisa berganti sudut tekuk lewat pengaturan program.',
    },
  ],
  technicalExplanation: [
    {
      heading: '5 Blok Utama & 3 Subsistem Mesin Industri',
      paragraphs: [
        'Meski ukuran dan mereknya beragam, hampir semua mesin otomatis di pabrik bekerja dari gabungan 5 blok fisik. Jika dilihat dari alur kerjanya, blok tersebut membentuk 3 subsistem inti: Input/Sensor (mendeteksi kondisi), Sistem Kendali (memutuskan urutan), dan Aktuator/Mekanisme Kerja (melakukan kerja fisik) yang ditenagai sumber energi.',
      ],
      comparisonTable: {
        headers: ['Blok Utama', 'Fungsi', 'Contoh Umum di Pabrik Kulkas'],
        rows: [
          ['Struktur / Rangka', 'Menopang beban & menjaga presisi', 'Frame konveyor, meja fixture perakitan'],
          ['Sistem Penggerak (Drive)', 'Menghasilkan gerak/tenaga mekanis', 'Motor listrik, silinder pneumatik/hidrolik'],
          ['Tooling / End-Effector', 'Membentuk, memotong, atau menahan part', 'Mold plastik, die tekuk, jig penahan'],
          ['Sistem Kendali (Control)', 'Mengatur urutan, waktu, dan logika', 'Sensor input, PLC, relay, HMI'],
          ['Pengaman (Safety)', 'Melindungi operator dari risiko bahaya', 'Guard, light curtain, tombol E-Stop'],
        ],
      },
    },
    {
      heading: '4 Kategori Fungsi & Pilihan Dedicated vs Fleksibel',
      paragraphs: [
        'Klasifikasi mesin penting bagi Production Engineer agar jadwal perawatan, prioritas KPI, dan kompetensi teknisi sesuai dengan mode kegagalan dominan tiap stasiun.',
      ],
      comparisonTable: {
        headers: ['Aspek / Kategori', 'Peran atau Keunggulan', 'Catatan Analisis PE'],
        rows: [
          ['Forming / Shaping', 'Mengubah bentuk plastik/logam (press, bending, vacuum forming)', 'Perlu pantau keausan tooling & stabilitas suhu/tekanan'],
          ['Material Handling', 'Memindahkan/menumpuk material (conveyor, lifter, troli)', 'Kecepatan goyah merusak irama antar stasiun'],
          ['Assembly & Joining', 'Menyatukan komponen (fixture, fastening, PU foaming)', 'Fokus pada presisi posisi & kerapatan sambungan'],
          ['Inspection & Testing', 'Memverifikasi ukuran, fungsi, & keamanan (uji listrik/suhu)', 'Pastikan standar pass/fail jelas & alat ukur terkalibrasi'],
          ['Dedicated vs Fleksibel', 'Dedicated cepat untuk 1 model massal; Fleksibel cepat ganti model', 'Dedicated di jalur tunggal berisiko jadi titik henti tunggal'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Kesiapan Energi & Pengaman',
      input: 'Daya listrik / fluida + pintu guard tertutup',
      process: 'Sistem kendali memeriksa seluruh syarat keselamatan sebelum mengizinkan siklus.',
      output: 'Mesin berstatus Ready / Standby.',
    },
    {
      step: '2',
      title: 'Eksekusi Kerja Tooling',
      input: 'Material / sub-komponen masuk posisi',
      process: 'Penggerak mengaktifkan tooling mengikuti urutan operasi standar.',
      output: 'Material berubah bentuk, berpindah, terakit, atau teruji.',
    },
    {
      step: '3',
      title: 'Deteksi & Umpan Balik',
      input: 'Sinyal posisi/status dari sensor',
      process: 'Kendali memverifikasi siklus selesai lalu mengirim status ke indikator atau HMI.',
      output: 'Produk siap lanjut ke stasiun berikutnya.',
    },
  ],
  machines: [
    {
      name: 'Struktur Mesin Diskrit Umum',
      function: 'Menjalankan satu siklus kerja terukur secara konsisten dan berulang.',
      principle: 'Koordinasi 3 subsistem: Input/Sensor → Sistem Kendali → Aktuator/Mekanisme Kerja.',
      components: ['Frame baja', 'Drive unit', 'Tooling/die/mold', 'Sensor & panel kendali', 'Safety guard'],
      inputOutput: 'Input: energi + material → Output: part terproses + data siklus.',
      considerations: 'Keausan kecil pada satu blok (mis. tooling) langsung mengubah mutu dan cycle time.',
    },
    {
      name: 'Profil Mesin Dedicated vs Fleksibel',
      function: 'Menyesuaikan strategi investasi lini dengan volume produksi dan variasi model.',
      principle: 'Dedicated memaksimalkan kecepatan untuk 1 varian; fleksibel memaksimalkan kelincahan ganti model.',
      components: ['Dedicated jig/press', 'CNC / robot terprogram', 'Sistem changeover tooling'],
      inputOutput: 'Input: kebutuhan volume & varian → Output: strategi prioritas pemantauan & PM.',
      considerations: 'Mesin dedicated tanpa jalur cadangan paralel adalah single point of failure yang wajib diprioritaskan.',
    },
  ],
  industrialApplication: [
    'Membaca profil mesin baru secara cepat pada minggu pertama penempatan di lini produksi.',
    'Menyusun daftar mesin kritis (tanpa cadangan paralel) untuk menentukan prioritas Preventive Maintenance.',
    'Menentukan apakah sebuah stasiun termasuk bottleneck forming, handling, assembly, atau inspection.',
    'Mempermudah komunikasi teknis antara operator, teknisi maintenance, dan engineer.',
  ],
  panasonicContext: {
    generalNote:
      'Kerangka 5 blok mesin, 3 subsistem, dan klasifikasi 4 kategori fungsi ini bersifat universal lintas pabrik (netral merek).',
    limitationNote:
      'Tidak menyatakan merek mesin tertentu, rasio otomasi vs manual, atau tata letak aktual lini di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Mesin Kritis Tanpa Prioritas Pantauan',
      appearance: 'Satu mesin tunggal berhenti dan langsung melumpuhkan seluruh lini hilir.',
      causes: 'Tidak mengklasifikasikan mana mesin dedicated kritis (tanpa cadangan) dan mana stasiun paralel.',
      impact: 'Downtime total lini melonjak drastis karena stasiun hilir kehabisan unit (starvation).',
      inspection: 'Petakan daftar mesin di sepanjang aliran yang tidak memiliki jalur alternatif.',
      prevention: 'Berikan prioritas PM, stok suku cadang, dan pemantauan downtime terketat pada mesin kritis.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Saat diminta mengamati mesin baru, jangan menghafal merek atau ukuran fisiknya — petakan 5 blok, kategori fungsinya, dan apakah mesin tersebut punya cadangan paralel.',
    coreQuestions: {
      howItWorks: 'Gabungan rangka, penggerak, tooling, kendali, dan pengaman bekerja lewat siklus Input → Kendali → Aktuator.',
      potentialIssues: 'Gangguan pada mesin dedicated tanpa cadangan langsung menghentikan aliran seluruh cabang produksi.',
      howPeEvaluates: 'Memetakan input–output, membandingkan kestabilan cycle time, dan menandai mesin kritis untuk prioritas PM.',
    },
    pillars: [
      { label: 'Peta 5 Blok', insight: 'Menyederhanakan mesin paling kompleks menjadi bahasa yang mudah didiskusikan.' },
      { label: 'Criticality', insight: 'Mesin tanpa jalur paralel menuntut disiplin pemantauan dan PM lebih ketat.' },
      { label: 'Safety First', insight: 'Observasi selalu dilakukan dari luar garis aman tanpa menyentuh panel atau guard.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Hari Pertama Observasi Mesin Asing',
      situation:
        'Pembimbing meminta Anda mencatat profil singkat sebuah mesin baru yang belum pernah Anda lihat sebelumnya.',
      steps: [
        'Berdiri di luar garis aman kuning dan amati satu siklus kerja penuh tanpa menyentuh tombol atau panel.',
        'Catat 5 blok utamanya: rangka, penggerak, tooling yang menyentuh produk, sensor/kendali, dan perangkat pengamannya.',
        'Kelompokkan fungsinya (forming, handling, assembly, atau inspection) serta catat apakah ada mesin cadangan paralel.',
        'Tanyakan kendala paling sering muncul kepada operator pada waktu jeda yang diizinkan.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Anatomi & Klasifikasi Mesin',
    instruction: 'Pilih jawaban paling tepat berdasarkan materi anatomi 5 blok dan klasifikasi mesin di atas.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-01-p1',
        prompt:
          'Ketika pabrik beralih memproduksi ukuran pintu kulkas baru, blok mesin mana yang paling sering harus diganti atau disesuaikan?',
        hint: 'Cari bagian yang langsung menyentuh dan menentukan bentuk/ukuran material.',
        options: [
          {
            id: 'a',
            label: 'Rangka baja utama (frame)',
            feedback: 'Kurang tepat. Rangka menopang beban dan jarang diganti hanya karena perubahan ukuran model.',
          },
          {
            id: 'b',
            label: 'Tooling (die / mold / jig)',
            feedback: 'Benar! Tooling adalah bagian yang langsung membentuk, memotong, atau menahan dimensi produk sehingga ikut disesuaikan saat ganti model.',
          },
          {
            id: 'c',
            label: 'Pagar pelindung luar (guard)',
            feedback: 'Kurang tepat. Pagar pengaman umumnya tetap terpasang untuk memisahkan operator dari zona gerak.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l2-01-p2',
        prompt:
          'Sebuah stasiun memindahkan bodi kulkas antar area menggunakan roller dan belt. Termasuk kategori fungsi mesin apakah itu?',
        options: [
          {
            id: 'a',
            label: 'Forming / Shaping',
            feedback: 'Kurang tepat. Forming mengubah bentuk material seperti stamping atau vacuum forming.',
          },
          {
            id: 'b',
            label: 'Material Handling',
            feedback: 'Tepat! Konveyor, lifter, dan troli masuk kategori Material Handling karena tugasnya memindahkan material.',
          },
          {
            id: 'c',
            label: 'Inspection & Testing',
            feedback: 'Kurang tepat. Inspection memverifikasi ukuran, fungsi, atau keamanan produk.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l2-01-p3',
        prompt:
          'Mengapa kerusakan pada satu mesin dedicated di jalur tunggal lebih berisiko dibanding satu meja perakitan manual dari lima meja paralel?',
        options: [
          {
            id: 'a',
            label: 'Karena mesin dedicated tidak memiliki jalur cadangan paralel sehingga langsung menghentikan aliran lini',
            feedback: 'Benar! Mesin dedicated tanpa redundansi menjadi single point of failure yang langsung memicu starvation di hilir.',
          },
          {
            id: 'b',
            label: 'Karena mesin manual tidak pernah menggunakan SOP kerja',
            feedback: 'Kurang tepat. Semua stasiun manual maupun otomatis tetap memakai standar kerja.',
          },
          {
            id: 'c',
            label: 'Karena mesin dedicated selalu tidak memakai listrik',
            feedback: 'Kurang tepat. Mesin dedicated justru umumnya bertenaga listrik, pneumatik, atau hidrolik.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Setiap mesin industri dapat dibedah menjadi 5 blok: Rangka, Penggerak, Tooling, Kendali, dan Pengaman.',
    'Secara fungsional, mesin bekerja melalui 3 subsistem: Input/Sensor → Sistem Kendali → Aktuator/Mekanisme Kerja.',
    'Klasifikasi Forming, Handling, Assembly, dan Inspection membantu PE menetapkan prioritas PM dan pemantauan.',
    'Mesin dedicated cepat untuk produksi massal, sedangkan mesin fleksibel unggul saat variasi model tinggi.',
  ],
};

export default content;

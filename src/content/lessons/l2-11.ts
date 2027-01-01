import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-11',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-siemens-sce', 'ref-festo-pneumatics', 'ref-iso-12100', 'ref-general-theory'],
  diagramKey: 'troubleshooting-compare',
  diagramCaption:
    'Bandingkan gejala mesin kondisi Normal vs Bermasalah (suara, suhu, getaran, tekanan, LED sensor) sebagai panduan observasi awal aman.',
  visualGallery: [
    {
      key: 'troubleshooting-compare',
      label: 'Normal vs Bermasalah',
      caption:
        'Tanda fisik dini yang membantu membedakan gangguan mekanis, fluida, kelistrikan, atau sinyal sensor.',
    },
  ],
  relatedLab: {
    label: 'LAB-06 Lab Diagnosis Masalah (Troubleshooting)',
    to: '/interactive-lab/troubleshooting',
    description:
      'Latih insting diagnosis berbasis fakta pada beberapa skenario gangguan mesin dan proses produksi.',
  },
  tldr: [
    'Troubleshooting sistematis selalu berbasis fakta (bukan menebak atau langsung ganti komponen): Keselamatan → Kumpulkan Gejala → Cek Luar Panel → Eskalasi Teknisi → Dokumentasi.',
    'Bedakan jenis gangguan dari gejalanya: Mekanis (suara kasar/panas/selip), Fluida (tekanan turun/desis/rembesan), atau Sinyal/Elektrik (LED sensor mati, interlock hold, kode alarm HMI).',
    'Batas kewenangan PE Intern tegas: mengamati dari zona aman, mencatat kronologi lengkap (5W1H), dan berkoordinasi — DILARANG membongkar panel atau menyetel mesin sendiri.',
  ],
  analogy: {
    title: 'Dokter Mendiagnosis Pasien',
    text: 'Dokter yang baik tidak langsung memberi obat atau operasi sebelum mengukur suhu, mendengar detak jantung, dan mencatat sejak kapan gejala muncul. Troubleshooting mesin pun sama: kumpulkan gejala dan riwayat faktanya dulu sebelum teknisi mengambil tindakan!',
  },
  objectives: [
    'Menerapkan urutan 5 langkah troubleshooting dasar berbasis observasi aman.',
    'Membedakan indikasi awal gangguan mekanis, fluida (pneumatik/hidrolik), dan elektrik/sinyal.',
    'Menyusun catatan gangguan yang jelas (kapan, di mana, durasi, gejala, kode alarm) agar tidak sekadar menulis "reset done".',
    'Memahami batas kewenangan PE Intern serta kaitan troubleshooting dengan PM, CM, dan Breakdown.',
  ],
  introduction: [
    'Ini adalah materi penutup Level 2 yang menyatukan seluruh pengetahuan mesin, transmisi, motor, fluida, sensor, PLC, HMI, dan keselamatan. Ketika sebuah mesin melambat atau berhenti mendadak, cara Anda mengamati dan mencatat fakta awal menentukan seberapa cepat akar masalahnya ditemukan.',
  ],
  glossary: [
    {
      term: 'Gejala vs Akar Masalah',
      idMeaning:
        'Gejala adalah tanda yang tampak (mis. mesin berhenti / alarm muncul); akar masalah adalah penyebab mendasar yang memicunya (mis. lensa sensor kotor atau belt kendur).',
      example:
        'Hanya menekan reset mengatasi gejala sementara, bukan akar masalahnya.',
    },
    {
      term: 'Dokumentasi 5W1H Gangguan',
      idMeaning:
        'Catatan ringkas fakta kejadian: What (kode/gejala), Where (mesin/stasiun), When (jam & durasi), Who (shift/operator), Why/How (kondisi beban/model saat itu).',
      example:
        'Mempermudah tim PE & Maintenance menjalankan 5 Whys dan Pareto.',
    },
    {
      term: 'PM, Corrective & Breakdown',
      idMeaning:
        'PM = perawatan rutin sebelum rusak; Corrective = perbaikan terencana saat gejala awal terdeteksi; Breakdown = perbaikan darurat setelah mesin mati mendadak.',
      example:
        'Temuan gejala dini dari troubleshooting mencegah breakdown mahal.',
    },
    {
      term: 'Temporary Fix vs Permanent Fix',
      idMeaning:
        'Perbaikan cepat sementara untuk memulihkan operasi vs perbaikan akar masalah agar gangguan tidak terulang.',
      example:
        'Jika hanya mengandalkan reset berulang, MTBF turun dan mesin selalu kembali macet.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Urutan 5 Langkah Troubleshooting Dasar (Aman untuk Intern)',
      paragraphs: [
        'Hindari kebiasaan "coba-coba sentuh atau ganti part dulu". Ikuti urutan terstruktur ini setiap kali menghadapi mesin bermasalah:',
      ],
      bullets: [
        '1. Pastikan Keselamatan & Status: berdiri di luar zona bahaya, cek apakah ada kondisi tidak aman, amati lampu Andon/HMI.',
        '2. Kumpulkan Fakta (Gejala & Waktu): catat jam mulai berhenti, kode alarm, model produk yang jalan, dan apakah ada perubahan baru.',
        '3. Cek Penyebab Sederhana di Luar Panel (bersama operator): material habis/nyangkut, guard belum rapat, LED sensor, atau jarum pressure gauge FRL.',
        '4. Eskalasi ke Teknisi Berwenang: sampaikan fakta ringkas untuk pemeriksaan mekanis, kelistrikan, atau PLC sesuai prosedur LOTO.',
        '5. Dokumentasikan & Cegah Berulang: tulis kronologi faktual (bukan "error — sudah reset") agar dapat ditinjau pada evaluasi PM/Pareto.',
      ],
    },
    {
      heading: 'Peta Cepat Membedakan Domain Gangguan',
      paragraphs: ['Gejala yang terlihat dari zona aman memberi petunjuk awal domain masalahnya:'],
      comparisonTable: {
        headers: ['Domain Gangguan', 'Gejala Fisik / Indikator Awal', 'Tindakan Observasi Intern'],
        rows: [
          ['Mekanis / Transmisi', 'Decit belt, dengung bearing, panas, unit tersangkut', 'Catat lokasi suara/panas visual & perubahan cycle time'],
          ['Fluida (Udara / Oli)', 'Silinder lambat, desis udara, jarum FRL turun, rembesan oli', 'Catat angka pressure gauge & tandai risiko licin'],
          ['Elektrik / Sinyal', 'LED sensor mati/kedip ganda, overload trip, interlock hold', 'Catat kode alarm HMI & syarat input mana yang FALSE'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Deteksi & Observasi Aman',
      input: 'Andon menyala / mesin melambat / berhenti',
      process: 'Catat jam kejadian, kode alarm HMI, dan gejala fisik dari luar zona bahaya.',
      output: 'Ringkasan fakta awal yang objektif.',
    },
    {
      step: '2',
      title: 'Eskalasi & Perbaikan Berwenang',
      input: 'Laporan fakta awal',
      process: 'Teknisi maintenance menerapkan prosedur aman (LOTO bila diperlukan) lalu memperbaiki sumber gangguan.',
      output: 'Mesin pulih dan lulus uji jalan aman.',
    },
    {
      step: '3',
      title: 'Dokumentasi & Tindak Lanjut',
      input: 'Riwayat penyebab & tindakan',
      process: 'Catat log lengkap untuk melihat tren berulang dan memperbarui checklist PM.',
      output: 'Akar masalah dicegah terulang kembali.',
    },
  ],
  machines: [
    {
      name: 'Sistem Log Downtime & Checklist PM (Umum)',
      function: 'Menyimpan riwayat gejala, durasi henti, penyebab, dan tindakan perbaikan.',
      principle: 'Catatan faktual 5W1H mengubah gangguan menjadi data keandalan mesin.',
      components: ['Log downtime harian', 'Riwayat alarm HMI', 'Checklist PM', 'Tiket Work Order'],
      inputOutput: 'Input: kejadian lapangan → Output: tren keandalan & prioritas pencegahan.',
      considerations: 'Catatan kabur seperti "mesin error — reset done" membuat masalah sama selalu berulang.',
    },
  ],
  industrialApplication: [
    'Membantu teknisi memangkas waktu diagnosis dengan membawa ringkasan gejala & kode alarm yang akurat.',
    'Membedakan apakah henti berulang berasal dari mekanis, tekanan udara, atau sinyal sensor.',
    'Membangun basis data riwayat downtime yang rapi untuk analisis Pareto dan jadwal PM.',
  ],
  panasonicContext: {
    generalNote:
      'Metodologi troubleshooting 5 langkah, pemisahan domain gangguan, dan batas kewenangan observasi bersifat universal lintas industri manufaktur.',
    limitationNote:
      'Prosedur perbaikan fisik, pembukaan panel listrik, dan LOTO hanya boleh dilakukan oleh personel maintenance berwenang.',
  },
  defects: [
    {
      name: 'Dokumentasi Gangguan Terlalu Singkat / Kabur',
      appearance: 'Log downtime hanya berisi kalimat "Stasiun 3 error — sudah di-reset".',
      causes: 'Tergesa-gesa menyalakan kembali produksi tanpa mencatat waktu, kode alarm, atau kondisi awal.',
      impact: 'Tim PE dan Maintenance kehilangan jejak pola masalah sehingga gangguan sama terus berulang tiap minggu.',
      inspection: 'Tinjau kelengkapan log downtime mingguan: apakah semua baris memuat jam, durasi, kode, dan gejala.',
      prevention: 'Gunakan format catatan ringkas 5W1H dan daftar kode alasan gangguan yang jelas.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Nilai tambah terbesar seorang PE Intern saat gangguan bukanlah "ikut membongkar mesin", melainkan membawa fakta yang rapi, aman, dan lengkap agar tim ahli cepat menemukan akar masalah.',
    coreQuestions: {
      howItWorks: 'Observasi sistematis mulai dari keselamatan, fakta gejala, pemeriksaan luar panel, eskalasi teknisi, hingga dokumentasi.',
      potentialIssues: 'Menebak penyebab tanpa data, perbaikan tambal sulam (reset berulang), catatan kabur, atau melampaui batas kewenangan.',
      howPeEvaluates: 'Menyusun rekap gangguan berulang dari log lengkap, memantau tren cycle time, dan membantu menyempurnakan checklist PM.',
    },
    pillars: [
      { label: 'Facts First', insight: 'Data "kapan, di mana, berapa lama, kode apa" menghemat berjam-jam investigasi.' },
      { label: 'Boundary Respect', insight: 'Observasi & analisis = intern; bongkar panel & setel mesin = teknisi berwenang.' },
      { label: 'Prevent Recurrence', insight: 'Tujuan akhir troubleshooting bukan sekadar jalan lagi, tapi tidak terulang lagi.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Cycle Time Stasiun Naik 4 Detik di Akhir Minggu',
      situation:
        'Catatan produksi menunjukkan satu stasiun mulai lebih lambat 4 detik dibanding awal minggu tanpa ada alarm merah.',
      steps: [
        'Kumpulkan data cycle time harian selama 5 hari terakhir dan pisahkan jam kejadiannya.',
        'Tinjau arsip Warning pada HMI serta catatan pembersihan/PM stasiun tersebut.',
        'Amati gejala fisik ringan dari zona aman (apakah silinder melambat, ada desis, atau bunyi transmisi kasar).',
        'Sampaikan ringkasan faktual kepada pembimbing dan teknisi untuk evaluasi sebelum berubah menjadi breakdown.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Dasar Troubleshooting',
    instruction: 'Pilih respons yang paling aman, sistematis, dan berbasis fakta.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-11-p1',
        prompt:
          'Sebuah catatan log hanya menulis "Stasiun 3 error — sudah di-reset". Informasi apa yang paling penting ditambahkan agar PE dapat mencegah gangguan terulang?',
        options: [
          {
            id: 'a',
            label: 'Waktu kejadian, durasi henti, kode alarm spesifik, gejala fisik, dan model yang sedang diproduksi',
            feedback: 'Benar! Detail 5W1H mengubah catatan kabur menjadi data bernilai untuk analisis akar masalah dan Pareto.',
          },
          {
            id: 'b',
            label: 'Warna baju operator saat itu saja',
            feedback: 'Kurang tepat. Fokuslah pada fakta teknis dan kronologi kejadian mesin.',
          },
          {
            id: 'c',
            label: 'Tidak perlu tambahan apa pun karena mesin sudah hidup lagi',
            feedback: 'Kurang tepat. Tanpa fakta detail, gangguan yang sama akan terus terulang tanpa terdiagnosis.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-11-p2',
        prompt:
          'Sebuah mesin tiba-tiba berhenti dengan suara decit belt dari balik guard. Apa tindakan yang SESUAI batas kewenangan PE Intern?',
        options: [
          {
            id: 'a',
            label: 'Membuka guard dan mengencangkan belt sendiri agar cepat selesai',
            feedback: 'Berbahaya dan melampaui kewenangan! Perbaikan mekanis dan isolasi energi hanya boleh dilakukan teknisi berwenang.',
          },
          {
            id: 'b',
            label: 'Tetap di luar zona aman, catat jam henti dan gejala suara decit, lalu laporkan kepada leader/teknisi maintenance',
            feedback: 'Tepat! Itu adalah sikap troubleshooting aman sesuai urutan fakta → eskalasi → dokumentasi.',
          },
          {
            id: 'c',
            label: 'Menekan Reset berulang kali tanpa memeriksa apa pun',
            feedback: 'Kurang tepat. Memaksa mesin jalan dengan gangguan mekanis berisiko merusak komponen lebih parah.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Gunakan 5 langkah aman: Keselamatan → Kumpulkan Fakta → Cek Luar Panel → Eskalasi Teknisi → Dokumentasi.',
    'Bedakan petunjuk gejala domain Mekanis, Fluida (udara/oli), dan Elektrik/Sinyal agar investigasi terarah.',
    'Dokumentasi 5W1H yang jelas mencegah kebiasaan "reset done" dan membantu mencegah kerusakan berulang.',
    'Latih analisis kasus Anda langsung di LAB-06 Lab Diagnosis Masalah (Troubleshooting).',
  ],
};

export default content;

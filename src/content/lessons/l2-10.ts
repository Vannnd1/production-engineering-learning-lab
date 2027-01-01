import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-10',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-iso-12100', 'ref-general-theory'],
  diagramKey: 'machine-safety',
  diagramCaption:
    'Simulasi interaktif Safety Interlock: uji membuka guard, memotong light curtain, atau menekan E-Stop untuk melihat penghentian aman fail-safe.',
  visualGallery: [
    {
      key: 'machine-safety',
      label: 'Simulasi Safety Interlock',
      caption:
        'Rangkaian pelindung aktif (Guard Switch, Light Curtain, E-Stop, Safety Relay) yang memutus tenaga berbahaya secara otomatis.',
    },
  ],
  tldr: [
    'Keselamatan selalu nomor satu (pilar S pada SQCD): mesin tidak boleh mencederai manusia meski terjadi kesalahan tidak sengaja.',
    'ISO 12100 menetapkan 3 langkah berurutan mengurangi risiko: (1) Desain aman dari awal, (2) Pelindung & interlock (guard, light curtain, E-Stop), (3) Peringatan, SOP, & APD.',
    'Aturan mutlak di seluruh pabrik: ZERO BYPASS — dilarang keras mengganjal saklar pintu atau mematikan pengaman demi mengejar target output.',
  ],
  analogy: {
    title: 'Pintu Microwave di Dapur',
    text: 'Coba buka pintu microwave saat sedang memanaskan makanan — seketika gelombang langsung berhenti. Itulah prinsip Safety Interlock: mesin dirancang otomatis berhenti aman begitu zona berbahaya terbuka, tanpa menunggu operator sadar menekan tombol mati.',
  },
  objectives: [
    'Mengenali perangkat keselamatan aktif pada mesin (guard ber-interlock, light curtain, two-hand control, E-Stop).',
    'Menjelaskan hierarki 3 langkah pengurangan risiko menurut standar ISO 12100.',
    'Memahami prinsip fail-safe dan aturan mutlak zero bypass.',
    'Menerapkan sikap STOP–CALL–WAIT saat melihat kondisi mesin tidak aman.',
  ],
  introduction: [
    'Di industri manufaktur, sehebat apa pun efisiensi atau penurunan cycle time yang Anda usulkan, semuanya dianggap GAGAL bila mengorbankan keselamatan kerja. Pelajaran ini membahas pengaman yang melindungi operator selama mesin beroperasi (prosedur penguncian energi perawatan LOTO dibahas khusus di Level 4).',
  ],
  glossary: [
    {
      term: 'Safety Interlock',
      idMeaning:
        'Saklar pengunci keselamatan yang otomatis menghentikan gerakan berbahaya begitu pintu/pagar pelindung dibuka.',
      example:
        'Membuka pintu pagar area press langsung memutus Safety Relay sehingga ram berhenti seketika.',
    },
    {
      term: 'Light Curtain',
      idMeaning:
        'Tirai berkas sinar inframerah tak kasat mata di depan bukaan kerja yang memicu henti aman jika terhalang tangan/tubuh.',
      example:
        'Melindungi operator pada stasiun pemuatan manual yang tidak bisa dipagar penuh.',
    },
    {
      term: 'Fail-Safe Design',
      idMeaning:
        'Prinsip rancangan yang membuat mesin berhenti ke kondisi aman ketika terjadi kerusakan seperti kabel putus atau listrik padam.',
      example:
        'Rangkaian E-Stop dan interlock umumnya berprinsip Normally Closed (NC).',
    },
    {
      term: 'Zero Bypass',
      idMeaning:
        'Larangan mutlak mengganjal, melepas, atau mengakali perangkat pengaman mesin dengan alasan apa pun.',
      example:
        'Mengganjal saklar pintu magnet agar mesin tetap jalan saat pintu terbuka adalah pelanggaran fatal.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Hierarki 3 Langkah Pengurangan Risiko (ISO 12100)',
      paragraphs: [
        'Insinyur keselamatan selalu mengendalikan bahaya mulai dari lapisan paling kuat hingga lapisan paling akhir:',
      ],
      comparisonTable: {
        headers: ['Prioritas', 'Pendekatan', 'Contoh Penerapan'],
        rows: [
          ['1 (Tertinggi)', 'Desain Aman dari Awal', 'Menghilangkan sudut tajam, mengurangi gaya/celah jepit'],
          ['2', 'Pelindung & Interlock (Safeguarding)', 'Pagar ber-interlock, light curtain, two-hand control, E-Stop'],
          ['3 (Terakhir)', 'Informasi, SOP & APD', 'Rambu bahaya, pelatihan, sarung tangan, kacamata pelindung'],
        ],
      },
    },
    {
      heading: 'Bila Pengaman Sering Mengganggu Alur, Apa yang Diubah?',
      paragraphs: [
        'APD (sarung tangan/kacamata) bukan pengganti pagar pelindung mesin. Begitu pula bila light curtain terlalu sering terpicu karena posisi material kurang pas (nuisance stop), solusi yang benar adalah memperbaiki tata letak dan ergonomi meja kerja — bukan mematikan atau mempersempit pengamannya.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Validasi Rantai Pengaman',
      input: 'Status pintu guard, light curtain, & tombol E-Stop',
      process: 'Safety relay memverifikasi seluruh perangkat berada dalam kondisi aman.',
      output: 'Sinyal izin operasi diberikan ke mesin.',
    },
    {
      step: '2',
      title: 'Henti Seketika (Safe Stop)',
      input: 'Pintu dibuka, sinar terhalang, atau E-Stop ditekan',
      process: 'Rangkaian fail-safe langsung memutus izin gerak berbahaya dalam milidetik.',
      output: 'Mesin berhenti aman sebelum mencederai manusia.',
    },
    {
      step: '3',
      title: 'Pemulihan & Reset Terkontrol',
      input: 'Zona bahaya dipastikan kosong & guard tertutup rapat',
      process: 'Operator/teknisi melakukan reset sesuai SOP sebelum siklus baru diizinkan.',
      output: 'Mesin kembali siap bekerja aman.',
    },
  ],
  machines: [
    {
      name: 'Rangkaian Safety Interlock & E-Stop (Umum)',
      function: 'Melindungi manusia dari titik jepit, potong, benturan, atau gerakan tak terduga.',
      principle: 'Rangkaian fail-safe terhubung ke safety relay/controller yang memutus daya gerak.',
      components: ['Guard interlock switch', 'Light curtain', 'Two-hand control', 'E-Stop button', 'Safety relay'],
      inputOutput: 'Input: status fisik pengaman → Output: izin jalan atau safe stop.',
      considerations: 'Dilarang keras mengganjal, mem-bypass, atau memodifikasi perangkat pengaman.',
    },
  ],
  industrialApplication: [
    'Melindungi zona gerak mesin press dan stamping dengan pagar ber-interlock dan light curtain.',
    'Menyediakan tombol Emergency Stop yang mudah dijangkau di sekitar konveyor panjang.',
    'Mewajibkan review keselamatan sebelum setiap usulan perbaikan PE diuji di lapangan.',
  ],
  panasonicContext: {
    generalNote:
      'Hierarki pengurangan risiko dan prinsip safety interlock mengacu pada standar keselamatan mesin internasional ISO 12100.',
    limitationNote:
      'Prosedur keselamatan fisik dan pelaporan aktual wajib mengikuti peraturan K3 resmi di masing-masing lokasi pabrik.',
  },
  defects: [
    {
      name: 'Bypass Perangkat Pengaman (Pelanggaran Kritis)',
      appearance: 'Pintu pelindung diganjal kayu/magnet atau sensor light curtain dimatikan sementara.',
      causes: 'Tekanan mengejar target output, komponen pengaman rusak belum diganti, atau ergonomi area kerja memicu nuisance stop.',
      impact: 'Risiko cedera berat/fatal yang tidak dapat ditoleransi dan pelanggaran keselamatan serius.',
      inspection: 'Audit visual kondisi guard dan verifikasi fungsi E-Stop/interlock sebelum operasi berjalan.',
      prevention: 'Budaya STOP–CALL–WAIT, perbaikan segera bila pengaman rusak, dan penataan ergonomi agar kerja nyaman tanpa bypass.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Output yang hilang hari ini masih bisa dikejar besok, tetapi keselamatan manusia tidak ada cadangannya. Zero bypass adalah batas moral dan teknis setiap PE.',
    coreQuestions: {
      howItWorks: 'Perangkat pengaman (guard, light curtain, E-Stop) bekerja secara fail-safe memutus gerak berbahaya begitu syarat aman hilang.',
      potentialIssues: 'Nuisance stop akibat tata letak buruk, sensor rusak, atau godaan bypass demi mengejar target.',
      howPeEvaluates: 'Memantau frekuensi penghentian terkait pengaman, mengevaluasi ergonomi akses material, dan berkoordinasi dengan tim K3/EHS.',
    },
    pillars: [
      { label: 'Zero Bypass', insight: 'Mem-bypass interlock adalah pelanggaran fatal tanpa pengecualian.' },
      { label: 'Design Out Hazard', insight: 'Perbaiki ergonomi dan jalur material, jangan pernah matikan pengaman.' },
      { label: 'Stop–Call–Wait', insight: 'Temukan kondisi tidak aman → jauhi zona → lapor pembimbing atau petugas K3.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Pintu Guard Terbuka Saat Mesin Tetap Jalan',
      situation:
        'Saat berjalan di koridor aman, Anda melihat sebuah mesin tetap beroperasi meski pintu pelindungnya diganjal agar sedikit terbuka.',
      steps: [
        'JANGAN mencoba melepas ganjal atau menyentuh mesin yang sedang menyala.',
        'Jauhi zona bahaya dan segera laporkan temuan tersebut kepada pembimbing, supervisor area, atau petugas K3.',
        'Catat lokasi dan waktu temuan sebagai prioritas keselamatan agar interlock diperbaiki sebelum mesin digunakan lagi.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Keselamatan Mesin (ISO 12100)',
    instruction: 'Pilih keputusan yang selaras dengan prinsip zero bypass dan ISO 12100.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-10-p1',
        prompt:
          'Menurut hierarki 3 langkah ISO 12100, berada di urutan manakah APD (sarung tangan/kacamata) dan stiker peringatan bahaya?',
        options: [
          {
            id: 'a',
            label: 'Prioritas 1 (paling kuat), menggantikan pagar pelindung',
            feedback: 'Kurang tepat. APD tidak bisa mencegah tangan terjepit oleh mesin bertenaga besar.',
          },
          {
            id: 'b',
            label: 'Prioritas 2, setara dengan light curtain',
            feedback: 'Kurang tepat. Light curtain dan pagar interlock adalah perlindungan aktif di prioritas 2.',
          },
          {
            id: 'c',
            label: 'Prioritas 3 (lapis terakhir), melengkapi desain aman dan safeguarding',
            feedback: 'Benar! Desain aman adalah prioritas 1, guard/interlock prioritas 2, sedangkan peringatan & APD adalah lapis terakhir.',
          },
        ],
        correctOptionId: 'c',
      },
      {
        kind: 'choice',
        id: 'l2-10-p2',
        prompt:
          'Sebuah mesin sering berhenti (nuisance stop) karena siku operator menyentuh berkas light curtain saat mengambil komponen. Solusi PE mana yang benar?',
        options: [
          {
            id: 'a',
            label: 'Mematikan sementara light curtain supaya target tercapai',
            feedback: 'Dilarang! Itu adalah bypass pengaman yang membahayakan keselamatan operator.',
          },
          {
            id: 'b',
            label: 'Meninjau ulang posisi rak komponen dan ergonomi area kerja bersama tim EHS tanpa mengurangi fungsi pengaman',
            feedback: 'Tepat! Perbaiki penyebab ergonomisnya, bukan menghilangkan pelindung keselamatannya.',
          },
          {
            id: 'c',
            label: 'Menyuruh operator bekerja lebih cepat saja',
            feedback: 'Kurang tepat. Bekerja tergesa-gesa di dekat zona bahaya justru meningkatkan risiko cedera.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'ISO 12100 mengurutkan pengurangan risiko: Desain Aman → Guard/Interlock → Peringatan, SOP & APD.',
    'Safety interlock, light curtain, dan E-Stop dirancang fail-safe untuk berhenti otomatis saat bahaya muncul.',
    'Zero bypass adalah aturan mutlak tanpa kompromi target atau cycle time.',
    'Jika menemukan pengaman rusak atau diganjal, ikuti sikap STOP–CALL–WAIT dan segera laporkan.',
  ],
};

export default content;

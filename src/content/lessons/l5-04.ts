import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l5-04',
  lessonType: 'workplace',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-monitoring-board',
  diagramCaption:
    'Ritme pemantauan harian di lantai pabrik: sambungkan target shift, catatan observasi, tindak lanjut WO, hingga handover sore yang jujur.',
  visualGallery: [
    {
      key: 'production-monitoring-board',
      label: 'Papan Monitoring Harian',
      caption:
        'Visualisasi pencatatan target vs aktual per jam sebagai dasar briefing pagi, evaluasi siang, dan handover akhir shift.',
    },
  ],
  relatedLab: {
    label: 'Buka Simulasi Daily Work',
    to: '/work-simulation/daily-work',
    description:
      'Ikuti timeline 8 langkah harian PE Intern (08:00–16:00) dan latih 3 keputusan prioritas serta handover.',
  },
  tldr: [
    'Ritme kerja PE Intern mengikuti 8 langkah harian: Briefing → Receiving Task → Review Data → Observation → Follow-up WO → Analyze → Reporting → Daily Handover.',
    'Ketika dua tugas datang bersamaan, prioritaskan isu berdampak keselamatan/lini (seperti WO overdue Conveyor Line A) lewat komunikasi terbuka dengan pembimbing.',
    'Handover sore wajib jujur memisahkan status selesai, isu tertunda, PIC terakhir yang dihubungi, dan rencana pertama esok pagi.',
  ],
  analogy: {
    title: 'Estafet Lari 4 × 100 Meter',
    text: 'Secepat apa pun pelari pertama berlari, tim akan kalah jika tongkat estafet jatuh saat serah terima. Di pabrik, Daily Handover adalah momen mengoper tongkat: catatan jelas tentang apa yang selesai dan apa yang masih menunggu PIC memastikan tim tidak kehilangan waktu keesokan paginya.',
  },
  objectives: [
    'Mengurutkan ritme kerja harian PE Intern dari briefing pagi hingga serah terima sore.',
    'Menyusun ringkasan data pagi yang padat dan jujur terhadap data yang belum lengkap.',
    'Menentukan prioritas tugas berdasarkan risiko serta menulis handover yang transparan.',
  ],
  introduction: [
    'Mengetahui teori dan rumus saja belum cukup jika Anda bingung mengatur waktu saat hari pertama magang. Simulasi Daily Work memetakan alur delapan langkah kerja dari pukul 08:00 hingga 16:00 beserta tiga situasi nyata yang sering dialami intern.',
    'Jalani simulasi harian tersebut untuk melihat batas wewenang di tiap slot waktu, lalu perkuat pemahaman Anda lewat pertanyaan debrief.',
  ],
  glossary: [
    {
      term: 'Daily Briefing',
      idMeaning:
        'Pertemuan singkat pagi untuk mendengar target shift, pengingat keselamatan, dan isu terbuka dari hari sebelumnya.',
      example:
        'Slot 08:00–08:15: catat poin utama dan tanyakan hal yang masih belum jelas.',
    },
    {
      term: 'Prioritas Berbasis Risiko',
      idMeaning:
        'Mengurutkan tugas berdasarkan dampak terhadap keselamatan, kualitas, dan output bottleneck — bukan sekadar yang paling mudah.',
      example:
        'TASK-02: menindaklanjuti WO overdue Conveyor Line A didahulukan sebelum merapikan rekap mingguan.',
    },
    {
      term: 'Daily Handover',
      idMeaning:
        'Catatan serah terima akhir hari yang memisahkan pekerjaan tuntas, pekerjaan tertunda, PIC terakhir, dan tindak lanjut berikutnya.',
      example:
        'TASK-03: 4 area observasi selesai, 1 dijadwalkan besok, WO Conveyor masih menunggu balasan PIC.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Timeline 8 Langkah Harian PE Intern (Simulasi)',
      paragraphs: [
        'Struktur waktu ini memberi gambaran bagaimana data, lapangan, komunikasi, dan laporan saling terhubung dalam satu hari kerja:',
      ],
      comparisonTable: {
        headers: ['Langkah & Waktu', 'Aktivitas Utama', 'Batas Kewenangan Intern'],
        rows: [
          ['1–2 · 08:00–08:30', 'Daily Briefing & Receiving Task', 'Catat target, tenggat, format & izin area'],
          ['3 · 08:30–09:30', 'Reviewing Production Data', 'Cek satuan & konsistensi; jangan tebak angka hilang'],
          ['4 · 09:30–11:00', 'Factory Observation', 'Amati dari jalur aman; dilarang sentuh mesin/guard'],
          ['5 · 11:00–12:00', 'Following Up Maintenance', 'Koordinasi status WO; bukan instruksi teknis'],
          ['6 · 13:00–14:30', 'Analyzing Findings', 'Pisahkan fakta terukur dari dugaan awal'],
          ['7–8 · 14:30–16:00', 'Reporting & Daily Handover', 'Kirim draf ringkas & simpan data tertunda rapi'],
        ],
      },
    },
    {
      heading: 'Tiga Ujian Sikap Profesional (TASK-01 s.d. TASK-03)',
      paragraphs: [
        'Pembimbing tidak mengharapkan intern langsung tahu segalanya — yang dinilai adalah kejujuran data, kepekaan prioritas, dan kerapian komunikasi. Pada TASK-01, ringkasan KPI yang jujur soal data kurang jauh lebih berharga daripada menyalin angka mentah atau mengarang OEE.',
        'Pada TASK-02, ketika tugas mingguan bertabrakan dengan WO overdue Conveyor Line A, konfirmasikan urutan prioritas kepada pembimbing secara proaktif. Pada TASK-03, jangan pernah menandai semua tugas selesai bila sebagian masih menunggu balasan PIC.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Mulai dengan Konteks Jelas',
      input: 'Briefing pagi & arahan pembimbing',
      process: 'Pastikan tenggat, format laporan, dan batas izin area sudah dipahami.',
      output: 'Rencana kerja harian yang terarah.',
    },
    {
      step: '2',
      title: 'Eksekusi Terukur & Adaptif',
      input: 'Data shift, observasi aman, dan daftar WO',
      process: 'Validasi angka, amati lapangan, dan eskalasi perubahan prioritas jika muncul isu overdue kritis.',
      output: 'Temuan objektif dan pembaruan status yang akurat.',
    },
    {
      step: '3',
      title: 'Tutup dengan Handover Transparan',
      input: 'Status semua tugas pukul 15:45',
      process: 'Pisahkan Selesai vs Menunggu Konfirmasi, cantumkan jam dan PIC terakhir, serta rencana besok.',
      output: 'Kesinambungan kerja yang mulus ke hari berikutnya.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Membawa ringkasan 1 halaman (KPI utama, data yang kurang, usulan titik konfirmasi) membantu pembimbing mengambil keputusan lebih cepat saat rapat siang.',
    'Menyertakan jam follow-up terakhir dan nama PIC dalam handover mencegah pekerjaan dilakukan dua kali keesokan paginya.',
    'Menanyakan izin area dan format laporan di awal pagi menghindari kesalahan atau pemborosan waktu revisi di sore hari.',
  ],
  panasonicContext: {
    generalNote:
      'Timeline 8 langkah dan skenario TASK-01 sampai TASK-03 merupakan simulasi ritme kerja umum PE Intern untuk latihan kesiapan profesional.',
    limitationNote:
      'Jam kerja, jadwal rapat, dan pembagian tugas aktual di PT Panasonic Manufacturing Indonesia dapat berbeda mengikuti arahan pembimbing setempat.',
  },
  defects: [
    {
      name: 'Handover Tidak Jujur atau Tanpa Status Terbuka',
      appearance: 'Semua tugas ditulis "Selesai" atau ditinggal pulang tanpa catatan meski masih menunggu konfirmasi suku cadang.',
      causes: 'Takut terlihat belum tuntas atau mengira akan mudah diingat sendiri besok pagi.',
      impact: 'Isu kritis terhenti semalaman, detail jam dan PIC hilang, serta kepercayaan tim menurun.',
      inspection: 'Periksa apakah handover membedakan item selesai, item tertunda, PIC terakhir, dan langkah lanjut.',
      prevention: 'Biasakan mencatat fakta status apa adanya 15 menit sebelum jam pulang.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Keandalan kerja seorang PE Intern dibangun dari kebiasaan kecil setiap hari: cek konsistensi data, komunikasikan prioritas berbasis risiko, dan serah terima tanpa celah.',
    pillars: [
      {
        label: 'Honest Reporting',
        insight: 'Menyatakan "data X belum tersedia" jauh lebih profesional daripada angka tebakan yang menyesatkan.',
      },
      {
        label: 'Seamless Handover',
        insight: 'Isu tertunda tetap terkendali bila PIC, waktu update terakhir, dan rencana besok tertulis jelas.',
      },
    ],
    scenario: {
      title: 'Kasus Sore: 4 dari 5 Area Selesai & WO Belum Terjawab',
      situation:
        'Pukul 15:45, baru 4 dari 5 area observasi selesai dicatat dan balasan Maintenance tentang suku cadang Conveyor Line A belum tiba.',
      steps: [
        'Tulis jelas 4 area yang sudah selesai diamati beserta 1 area yang dijadwalkan besok pagi.',
        'Cantumkan bahwa WO Conveyor Line A masih menunggu balasan PIC disertai jam follow-up terakhir.',
        'Sampaikan ringkasan singkat tersebut kepada pembimbing sebelum jam pulang.',
      ],
    },
  },
  guidedPractice: {
    title: 'Simulasi & Debrief: Daily Work',
    instruction:
      'Buka simulasi Daily Work untuk menelusuri 8 slot waktu harian dan 3 skenario tugas, lalu jawab debrief.',
    steps: [
      {
        kind: 'confirm',
        id: 'gp-l5-04-sim',
        prompt:
          'Buka simulasi Daily Work dan pelajari alur 08:00–16:00 beserta skenario TASK-01, TASK-02, dan TASK-03.',
        simulationRoute: '/work-simulation/daily-work',
        simulationLabel: 'Buka Simulasi Daily Work',
        simulationKey: 'dailyWork',
        checklist: [
          'Tinjau batas kewenangan intern di setiap langkah (terutama langkah 3, 4, dan 5).',
          'Periksa alasan mengapa TASK-02 memprioritaskan WO overdue Conveyor Line A.',
          'Pelajari elemen wajib handover yang jujur pada TASK-03.',
        ],
        reflectionPrompt:
          'Kebiasaan mana dari timeline 8 langkah yang menurut Anda paling penting dibangun di minggu pertama magang?',
      },
      {
        kind: 'choice',
        id: 'gp-l5-04-q1',
        prompt:
          'Pada TASK-02, Anda punya rekap mingguan (tenggat minggu depan) sekaligus WO overdue prioritas tinggi Conveyor Line A. Apa sikap paling tepat?',
        options: [
          {
            id: 'a',
            label: 'Tetap mengerjakan rekap mingguan dulu karena tabelnya lebih mudah dirapikan.',
            feedback:
              'Menunda isu kritis yang berdampak langsung ke output harian lini.',
          },
          {
            id: 'b',
            label: 'Mengonfirmasi urutan prioritas kepada pembimbing sambil menyoroti status overdue & dampak lini Conveyor Line A.',
            feedback:
              'Tepat! Komunikasi proaktif berbasis risiko mencegah pekerjaan mendesak terlambat ditangani.',
          },
          {
            id: 'c',
            label: 'Menolak salah satu tugas secara sepihak tanpa berdiskusi.',
            feedback:
              'Kurang kolaboratif; sampaikan pertimbangan beban dan risiko dengan santun.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'gp-l5-04-q2',
        prompt:
          'Bagaimana cara menyusun Daily Handover sore pada TASK-03 agar mudah dilanjutkan besok?',
        options: [
          {
            id: 'a',
            label: 'Menulis semua tugas "Selesai" supaya tidak ditanya lagi besok pagi.',
            feedback:
              'Informasi palsu merusak koordinasi dan berpotensi memperburuk masalah operasional.',
          },
          {
            id: 'b',
            label: 'Rangkum jelas: 4 area selesai, 1 area jadwal besok, dan WO Conveyor Line A menunggu balasan PIC (lengkap dengan jam follow-up terakhir).',
            feedback:
              'Tepat! Handover transparan menjaga kesinambungan tim dan membangun kepercayaan pembimbing.',
          },
          {
            id: 'c',
            label: 'Tidak menulis catatan karena merasa besok masih ingat semuanya.',
            feedback:
              'Detail jam, angka, dan status PIC sangat mudah terlupakan saat pergantian hari atau shift.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Delapan langkah harian menjaga keseimbangan antara analisis data, observasi lapangan, koordinasi, dan dokumentasi.',
    'Ringkasan pagi harus memuat KPI faktual, data yang belum tersedia, dan titik konfirmasi — bukan tebakan.',
    'Prioritas selalu mengikuti risiko keselamatan, kualitas, dan output bottleneck melalui komunikasi terbuka.',
    'Handover transparan memisahkan pekerjaan selesai dari isu tertunda lengkap dengan PIC dan waktu update.',
  ],
};

export default content;

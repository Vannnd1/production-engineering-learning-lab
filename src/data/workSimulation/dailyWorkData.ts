import type { DailyScenario, DailyWorkflowStep } from '../../types/workSimulation';

export const DAILY_WORKFLOW_STEPS: DailyWorkflowStep[] = [
  { step: 1, title: 'Daily Briefing', timeRange: '08:00 – 08:15', summary: 'Mendengar target shift, catatan keselamatan, & isu terbuka dari hari sebelumnya.', internBoundary: 'Catat poin penting dan tanyakan hal yang belum jelas.' },
  { step: 2, title: 'Receiving Task', timeRange: '08:15 – 08:30', summary: 'Menerima penugasan terarah dari pembimbing (mis. cek dashboard / follow-up WO).', internBoundary: 'Konfirmasi tenggat, format laporan, dan batas izin area.' },
  { step: 3, title: 'Reviewing Production Data', timeRange: '08:30 – 09:30', summary: 'Memeriksa target, aktual, variance, downtime, defect, & konsistensi satuan.', internBoundary: 'Gunakan data yang diizinkan; jangan menebak angka yang hilang.' },
  { step: 4, title: 'Factory Observation', timeRange: '09:30 – 11:00', summary: 'Mengamati kondisi nyata di lantai produksi dari jalur aman bersama pendamping.', internBoundary: 'Dilarang menyentuh mesin, panel, atau membuka guard.' },
  { step: 5, title: 'Following Up Maintenance', timeRange: '11:00 – 12:00', summary: 'Merekap status Work Order terbuka/overdue & mengonfirmasi pembaruan progres.', internBoundary: 'Koordinasi & dokumentasi saja; bukan instruksi teknis.' },
  { step: 6, title: 'Analyzing Findings', timeRange: '13:00 – 14:30', summary: 'Menyusun tabel perbandingan, Pareto sederhana, dan daftar pertanyaan lanjutan.', internBoundary: 'Pisahkan fakta terukur dari dugaan awal.' },
  { step: 7, title: 'Reporting', timeRange: '14:30 – 15:45', summary: 'Merangkum laporan singkat terstruktur untuk disampaikan kepada pembimbing.', internBoundary: 'Kirim draf ringkas dan minta masukan.' },
  { step: 8, title: 'Daily Handover', timeRange: '15:45 – 16:00', summary: 'Mencatat isu yang masih berjalan agar mudah dilanjutkan keesokan hari.', internBoundary: 'Pastikan data tersimpan rapi sesuai aturan kerahasiaan.' },
];

export const DAILY_SCENARIOS: DailyScenario[] = [
  {
    id: 'daily-1',
    code: 'TASK-01',
    title: 'Pemeriksaan Output Produksi Kemarin',
    timeSlot: '08:30 · Reviewing Production Data',
    situation:
      'Pagi ini pembimbing meminta Anda memeriksa data output produksi kemarin yang menampilkan Target 500 unit dan Aktual 420 unit, lalu menyampaikan ringkasan sebelum makan siang.',
    taskSteps: [
      'Buka data yang relevan & pastikan satuan seragam.',
      'Periksa konsistensi Target, Aktual Total, Defect, dan Good Output.',
      'Identifikasi deviasi dan data tambahan yang belum tersedia.',
      'Susun temuan objektif dalam 1 halaman ringkas.',
      'Laporkan kepada pembimbing dan tanyakan langkah lanjutan.',
    ],
    question: {
      id: 'ws-daily-1',
      prompt: 'Saat menyiapkan ringkasan untuk pembimbing, struktur penyampaian mana yang paling membantu pengambilan keputusan?',
      options: [
        {
          id: 'A',
          label: 'Menyalin seluruh angka mentah tanpa ringkasan agar pembimbing mencari masalah sendiri.',
          isBest: false,
          feedback: 'Kurang efektif. Pembimbing membutuhkan ringkasan jelas, bukan tumpukan angka mentah.',
          rubric: { problemIdentification: 25, dataCollection: 70, analysis: 10, followUp: 20, authorityBoundary: 90 },
        },
        {
          id: 'B',
          label: 'Fakta KPI (Achievement 84%, −80 unit / −98 unit baik, 18 defect, 65 mnt downtime), daftar data tambahan yang kurang, serta usulan titik konfirmasi.',
          isBest: true,
          feedback: 'Tepat! Singkat, akurat, jujur soal keterbatasan data, dan langsung bisa ditindaklanjuti.',
          rubric: { problemIdentification: 100, dataCollection: 100, analysis: 100, followUp: 100, authorityBoundary: 100 },
        },
        {
          id: 'C',
          label: 'Langsung mengirim kesimpulan panjang menyalahkan satu mesin tanpa lampiran angka.',
          isBest: false,
          feedback: 'Berisiko memicu salah arah investigasi karena tidak didukung fakta.',
          rubric: { problemIdentification: 40, dataCollection: 10, analysis: 15, followUp: 20, authorityBoundary: 65 },
        },
        {
          id: 'D',
          label: 'Mengarang estimasi OEE sendiri agar laporan terlihat lengkap.',
          isBest: false,
          feedback: 'Sangat berbahaya! Jangan pernah mengarang data yang belum tersedia.',
          rubric: { problemIdentification: 20, dataCollection: 0, analysis: 0, followUp: 0, authorityBoundary: 10 },
        },
      ],
      bestExplanation: 'Pembimbing lebih menghargai laporan yang jujur menyebutkan "data X belum tersedia, perlu dikonfirmasi" dibandingkan angka tebakan.',
    },
  },
  {
    id: 'daily-2',
    code: 'TASK-02',
    title: 'Menangani Prioritas Dua Tugas Bersamaan',
    timeSlot: '11:00 · Following Up Maintenance',
    situation:
      'Anda diminta merapikan rekap mingguan WO (tenggat minggu depan), tetapi di pagi yang sama Conveyor Line A memiliki laporan overdue prioritas tinggi.',
    taskSteps: [
      'Cek tingkat urgensi dan dampak keselamatan/output kedua tugas.',
      'Konfirmasi urutan prioritas kepada pembimbing.',
      'Kerjakan follow-up singkat isu overdue terlebih dahulu.',
      'Catat kembali estimasi waktu pengerjaan rekap mingguan.',
    ],
    question: {
      id: 'ws-daily-2',
      prompt: 'Apa cara paling tepat mengatur prioritas ketika kedua tugas datang bersamaan?',
      options: [
        {
          id: 'A',
          label: 'Mengonfirmasi prioritas kepada pembimbing sambil menyoroti bahwa WO Conveyor Line A berstatus overdue dan berdampak langsung ke lini.',
          isBest: true,
          feedback: 'Tepat! Komunikasi proaktif berbasis risiko mencegah pekerjaan kritis tertunda.',
          rubric: { problemIdentification: 100, dataCollection: 90, analysis: 100, followUp: 100, authorityBoundary: 100 },
        },
        {
          id: 'B',
          label: 'Tetap merapikan format tabel mingguan dulu karena lebih mudah dan rapi.',
          isBest: false,
          feedback: 'Menunda isu prioritas tinggi yang berdampak ke produksi harian.',
          rubric: { problemIdentification: 25, dataCollection: 35, analysis: 20, followUp: 20, authorityBoundary: 85 },
        },
        {
          id: 'C',
          label: 'Mengerjakan semuanya diam-diam tanpa memberi kabar bila terlambat.',
          isBest: false,
          feedback: 'Risiko miskomunikasi tinggi bila tenggat meleset.',
          rubric: { problemIdentification: 40, dataCollection: 30, analysis: 30, followUp: 20, authorityBoundary: 80 },
        },
        {
          id: 'D',
          label: 'Menolak salah satu tugas secara sepihak tanpa diskusi.',
          isBest: false,
          feedback: 'Kurang kolaboratif; diskusikan skala prioritas dengan santun.',
          rubric: { problemIdentification: 35, dataCollection: 20, analysis: 30, followUp: 15, authorityBoundary: 40 },
        },
      ],
      bestExplanation: 'Dalam lingkungan manufaktur, risiko keselamatan/kualitas/output bottleneck selalu diprioritaskan melalui komunikasi terbuka dengan pembimbing.',
    },
  },
  {
    id: 'daily-3',
    code: 'TASK-03',
    title: 'Menutup Hari & Serah Terima (Daily Handover)',
    timeSlot: '15:45 · Daily Handover',
    situation:
      'Menjelang pulang, konfirmasi dari Maintenance mengenai suku cadang Conveyor Line A belum selesai terjawab dan Anda baru sempat mencatat 4 dari 5 area observasi.',
    taskSteps: [
      'Pisahkan status Selesai vs Masih Menunggu Konfirmasi.',
      'Tuliskan siapa PIC terakhir yang sudah dihubungi & jamnya.',
      'Cantumkan 1 area observasi yang masih tersisa untuk besok.',
      'Sampaikan ringkasan handover singkat kepada pembimbing.',
    ],
    question: {
      id: 'ws-daily-3',
      prompt: 'Bagaimana cara menyusun handover sore yang jujur dan mudah dilanjutkan besok?',
      options: [
        {
          id: 'A',
          label: 'Tulis semua tugas sebagai "Selesai" supaya tidak ditanya lagi.',
          isBest: false,
          feedback: 'Informasi palsu merusak koordinasi dan bisa menimbulkan masalah besar besok pagi.',
          rubric: { problemIdentification: 10, dataCollection: 0, analysis: 0, followUp: 0, authorityBoundary: 0 },
        },
        {
          id: 'B',
          label: 'Pulang saja tanpa catatan karena besok Anda juga akan masuk lagi.',
          isBest: false,
          feedback: 'Tanpa catatan, detail jam dan PIC mudah terlupakan atau hilang bila shift berganti.',
          rubric: { problemIdentification: 20, dataCollection: 10, analysis: 20, followUp: 0, authorityBoundary: 75 },
        },
        {
          id: 'C',
          label: 'Rangkum jelas: 4 area selesai diamati, 1 area dijadwalkan besok, dan WO Conveyor Line A masih menunggu balasan PIC (cantumkan jam follow-up terakhir).',
          isBest: true,
          feedback: 'Tepat! Handover transparan menjaga kesinambungan pekerjaan dan membangun kepercayaan tim.',
          rubric: { problemIdentification: 100, dataCollection: 100, analysis: 95, followUp: 100, authorityBoundary: 100 },
        },
        {
          id: 'D',
          label: 'Mengirim daftar panjang tanpa membedakan mana yang sudah selesai dan mana yang tertunda.',
          isBest: false,
          feedback: 'Membingungkan pembaca dan menyembunyikan isu yang butuh perhatian.',
          rubric: { problemIdentification: 45, dataCollection: 55, analysis: 35, followUp: 40, authorityBoundary: 90 },
        },
      ],
      bestExplanation: 'Handover yang baik memisahkan fakta selesai, isu tertunda, PIC terkait, dan langkah pertama untuk hari berikutnya.',
    },
  },
];

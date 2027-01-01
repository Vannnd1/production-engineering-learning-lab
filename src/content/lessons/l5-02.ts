import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l5-02',
  lessonType: 'workplace',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'work-order-lifecycle',
  diagramCaption:
    'Siklus hidup Work Order: dari permintaan perbaikan, review prioritas, eksekusi aman oleh teknisi berwenang, hingga verifikasi dan dokumentasi.',
  visualGallery: [
    {
      key: 'work-order-lifecycle',
      label: 'Siklus Work Order',
      caption:
        'Alur 8 tahap pengelolaan Work Order umum: Request → Initial Review → Priority → Assignment → Execution → Verification → Completion → Documentation.',
    },
  ],
  relatedLab: {
    label: 'Buka Simulasi System Maintenance',
    to: '/work-simulation/maintenance',
    description:
      'Tinjau 7 Work Order sintetis (WO-SIM-001 s.d. WO-SIM-007), filter tiket overdue, dan pelajari jadwal PM.',
  },
  tldr: [
    'Simulasi berisi 7 Work Order sintetis dengan tiga kategori: PM (Preventive), CM (Corrective), dan BM (Breakdown).',
    'Dua tiket kritis berstatus OVERDUE: WO-SIM-001 (Conveyor Line A, BM, High) dan WO-SIM-003 (Foaming Machine #1, CM, High).',
    'PE Intern hanya memantau status, mengonfirmasi hambatan, dan mendokumentasikan catatan — dilarang menutup tiket tanpa bukti atau memberi perintah teknis kepada teknisi.',
  ],
  analogy: {
    title: 'Meja Pelacak Tiket Dukungan IT',
    text: 'Seperti ticket tracker pada sistem IT, setiap masalah mesin memiliki nomor tiket, prioritas, pemilik (PIC), dan tenggat. Tugas analis bukan diam-diam menutup tiket agar papan tampak bersih, melainkan mengejar kepastian hambatan dan memastikan perbaikan benar-benar terverifikasi.',
  },
  objectives: [
    'Membedakan kategori Work Order (PM, CM, BM) dan status siklus hidupnya.',
    'Mengidentifikasi tiket OVERDUE prioritas tinggi yang perlu di-follow up lebih dulu.',
    'Menjalankan follow-up maintenance yang transparan sambil menghormati batas wewenang PE Intern.',
  ],
  introduction: [
    'Di balik angka downtime dashboard, selalu ada daftar tiket perbaikan mesin (Work Order) yang perlu dipantau. Jika status tiket dibiarkan basi atau melewati tenggat tanpa kabar, gangguan kecil bisa berkembang menjadi penghentian lini panjang.',
    'Masuk ke simulasi System Maintenance untuk membaca riwayat setiap WO, membedakan yang masih aman dari yang overdue, lalu uji keputusan Anda di tahap debrief.',
  ],
  glossary: [
    {
      term: 'BM (Breakdown Maintenance)',
      idMeaning:
        'Perbaikan darurat karena mesin sudah mengalami gangguan atau henti fungsi saat beroperasi.',
      example:
        'WO-SIM-001: sensor Conveyor Line A terlambat membaca dan memicu henti sementara.',
    },
    {
      term: 'CM (Corrective Maintenance)',
      idMeaning:
        'Perbaikan terencana atas gejala abnormal sebelum mesin berhenti total.',
      example:
        'WO-SIM-003: fluktuasi tekanan selang kontrol Foaming Machine #1 atau rembesan oli WO-SIM-004.',
    },
    {
      term: 'PM (Preventive Maintenance)',
      idMeaning:
        'Perawatan berkala terjadwal untuk mencegah kerusakan sebelum terjadi.',
      example:
        'WO-SIM-002: pemeriksaan berkala elemen pemanas dan pembersihan lubang vakum mold.',
    },
    {
      term: 'OVERDUE',
      idMeaning:
        'Status tiket yang telah melewati tanggal tenggat (due date) namun belum tuntas/terverifikasi.',
      example:
        'WO-SIM-001 (due 2026-12-29) dan WO-SIM-003 (due 2026-12-28) membutuhkan konfirmasi segera.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Peta Work Order Simulasi (Sampel Utama)',
      paragraphs: [
        'Tinjau bagaimana kombinasi tipe (BM/CM/PM), prioritas, dan tanggal jatuh tempo menentukan urutan perhatian:',
      ],
      comparisonTable: {
        headers: ['ID / Aset', 'Tipe · Prioritas', 'Status & Catatan Kunci'],
        rows: [
          ['WO-SIM-001 · Conveyor Line A', 'BM · High', 'In Progress — OVERDUE (due 2026-12-29), tunggu verifikasi sensor'],
          ['WO-SIM-003 · Foaming Machine #1', 'CM · High', 'Initial Review — OVERDUE (due 2026-12-28), tunggu jadwal henti aman'],
          ['WO-SIM-004 · Hydraulic Press #3', 'CM · Medium', 'Verification — seal diganti (LOTO), uji jalan 7 hari'],
          ['WO-SIM-002 · Vacuum Forming #2', 'PM · Medium', 'Open — due 2026-12-31, pastikan tidak bentrok target shift'],
          ['WO-SIM-005 · Air Compressor Main', 'PM · Medium', 'Completed — selesai tepat waktu (dukung PM Compliance)'],
        ],
      },
    },
    {
      heading: 'Batas Wewenang PE Intern dalam Maintenance',
      paragraphs: [
        'PE Intern tidak berwenang mengoperasikan mesin, melakukan perbaikan fisik, membuka pengaman/LOTO, mengubah status tiket menjadi Completed tanpa verifikasi teknisi, maupun memberi perintah teknis langsung kepada tim Maintenance.',
        'Kontribusi bernilai dari seorang intern adalah ketelitian memantau riwayat, menanyakan progres aktual dan hambatan (mis. suku cadang atau jendela henti aman), mencatat pembaruan dengan jam jelas, serta mengeskalasi tiket overdue kepada pembimbing.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Triage Overdue & Prioritas',
      input: 'Daftar Work Order di sistem simulasi',
      process: 'Filter tiket yang sudah melewati due date dan berprioritas High (BM/CM berdampak lini).',
      output: 'Daftar fokus follow-up harian (WO-SIM-001 dan WO-SIM-003).',
    },
    {
      step: '2',
      title: 'Konfirmasi Hambatan & Progres',
      input: 'Riwayat catatan WO & departemen PIC',
      process: 'Tanyakan secara sopan apakah hambatan ada pada suku cadang, jadwal aman K3, atau durasi pengerjaan.',
      output: 'Informasi faktual terbaru beserta estimasi tindak lanjut.',
    },
    {
      step: '3',
      title: 'Dokumentasi & Eskalasi Pembimbing',
      input: 'Hasil konfirmasi lapangan',
      process: 'Catat jam update, PIC yang dihubungi, dan sampaikan ke pembimbing tanpa mengubah status palsu.',
      output: 'Jejak tindak lanjut transparan yang siap diserahterimakan.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Pada WO-SIM-004 (Hydraulic Press #3), status "Verification" berarti perbaikan fisik selesai oleh teknisi berwenang dengan LOTO, namun masih dipantau 7 hari sebelum dinyatakan benar-benar tuntas.',
    'WO-SIM-006 (kalibrasi torsi obeng pneumatik) memperlihatkan keterkaitan antara jadwal PM kecil dengan pencegahan defect kualitas seperti gasket miring.',
    'Menjaga catatan WO-SIM-005 & WO-SIM-007 tetap rapi membantu perhitungan akurat PM Compliance dan analisis masalah berulang.',
  ],
  panasonicContext: {
    generalNote:
      'Alur 8 tahap Work Order, kategori PM/CM/BM, serta prinsip batas kewenangan keselamatan merupakan praktik umum manajemen perawatan industri.',
    limitationNote:
      'Seluruh ID tiket (WO-SIM-001 s.d. WO-SIM-007), nama area, dan tanggal pada simulasi bersifat fiktif/sintetis dan bukan data CMMS PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Menutup Tiket Overdue Tanpa Verifikasi Aktual',
      appearance: 'Daftar overdue terlihat kosong, tetapi Conveyor Line A masih berhenti berulang keesokan harinya.',
      causes: 'Mengubah status WO menjadi Completed hanya demi merapikan laporan tanpa uji jalan/konfirmasi teknisi.',
      impact: 'Merusak integritas data MTBF/MTTR dan menyembunyikan risiko breakdown besar di lantai pabrik.',
      inspection: 'Periksa apakah setiap tiket Completed memiliki catatan tindakan teknisi dan bukti verifikasi.',
      prevention: 'Laporkan status apa adanya (termasuk OVERDUE) lengkap dengan hambatan nyatanya.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Pengelolaan Work Order yang disiplin menjembatani data downtime produksi dengan tindakan pencegahan yang terukur.',
    pillars: [
      {
        label: 'Transparansi Status',
        insight: 'Tiket OVERDUE yang jujur dan terpantau jauh lebih aman daripada tiket yang ditutup semu.',
      },
      {
        label: 'Hormati Batas Wewenang',
        insight: 'Intern mendukung koordinasi dan dokumentasi; diagnosa teknis dan eksekusi LOTO tetap di tangan personel berwenang.',
      },
    ],
    scenario: {
      title: 'Kasus Kritis: WO-SIM-001 Conveyor Line A Melewati Tenggat',
      situation:
        'WO-SIM-001 (BM, High) masih berstatus In Progress melewati due date 2026-12-29 karena posisi bracket & debu sensor perlu diverifikasi ulang.',
      steps: [
        'Tandai WO sebagai OVERDUE dan periksa berapa tambahan menit downtime yang sudah terjadi sejak laporan pertama.',
        'Konfirmasi progres aktual serta kebutuhan suku cadang sensor kepada Maintenance Listrik & Leader Lini.',
        'Catat jam update terakhir secara rapi dan laporkan ringkasannya kepada pembimbing untuk penentuan langkah berikutnya.',
      ],
    },
  },
  guidedPractice: {
    title: 'Simulasi & Debrief: System Maintenance',
    instruction:
      'Buka simulasi Work Order terlebih dahulu, tinjau tiket overdue dan jadwal PM, lalu jawab pertanyaan debrief.',
    steps: [
      {
        kind: 'confirm',
        id: 'gp-l5-02-sim',
        prompt:
          'Buka simulasi System Maintenance dan periksa seluruh tiket WO-SIM-001 sampai WO-SIM-007 beserta jadwal PM mendatang.',
        simulationRoute: '/work-simulation/maintenance',
        simulationLabel: 'Buka Simulasi Maintenance',
        simulationKey: 'maintenance',
        checklist: [
          'Identifikasi dua Work Order yang berstatus OVERDUE beserta tipe (BM/CM) dan prioritasnya.',
          'Bedakan tiket yang sedang dalam tahap Verification (WO-SIM-004) dengan yang sudah Completed.',
          'Periksa jadwal PM mendatang agar tidak bentrok dengan target produksi shift.',
        ],
        reflectionPrompt:
          'Mengapa tiket CM/BM berstatus OVERDUE pada mesin bottleneck lebih mendesak ditindaklanjuti dibanding WO PM berprioritas Low?',
      },
      {
        kind: 'choice',
        id: 'gp-l5-02-q1',
        prompt:
          'Conveyor Line A (WO-SIM-001) berstatus In Progress dan sudah melewati due date. Langkah follow-up PE Intern paling tepat adalah?',
        options: [
          {
            id: 'a',
            label: 'Langsung mengubah status WO menjadi Completed supaya laporan tampak bersih.',
            feedback:
              'Tidak etis dan berbahaya karena merusak data keandalan mesin dan membiarkan masalah berlanjut.',
          },
          {
            id: 'b',
            label: 'Memerintahkan teknisi mengganti motor conveyor hari ini juga.',
            feedback:
              'Melampaui batas kewenangan. Intern tidak mendiagnosa sendiri atau memberi instruksi teknis kepada teknisi.',
          },
          {
            id: 'c',
            label: 'Memeriksa keterlambatan & riwayat, mengonfirmasi progres serta hambatan ke PIC terkait, mencatat follow-up, dan melapor ke pembimbing.',
            feedback:
              'Tepat! Sikap ini menjaga transparansi status sekaligus menghormati batas kewenangan.',
          },
        ],
        correctOptionId: 'c',
      },
      {
        kind: 'choice',
        id: 'gp-l5-02-q2',
        prompt:
          'Apa arti status "Verification" pada WO-SIM-004 (Hydraulic Press #3) setelah seal diganti oleh teknisi berwenang?',
        options: [
          {
            id: 'a',
            label: 'Pekerjaan belum dimulai sama sekali.',
            feedback:
              'Keliru. Seal sudah diganti dengan prosedur LOTO; sekarang masuk tahap pemantauan hasil.',
          },
          {
            id: 'b',
            label: 'Perbaikan selesai dilakukan, tetapi masih dipantau lewat uji jalan dan kualitas sebelum ditutup permanen.',
            feedback:
              'Tepat! Pemantauan uji jalan (mis. 7 hari bebas tetesan oli) memastikan perbaikan benar-benar efektif.',
          },
          {
            id: 'c',
            label: 'PE Intern harus membuka pelindung mesin untuk memeriksa seal secara langsung.',
            feedback:
              'Berbahaya dan melanggar aturan keselamatan. Observasi hanya dilakukan dari jalur aman.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Bedakan selalu tipe tiket PM (cegah berkala), CM (perbaiki gejala terencana), dan BM (gangguan darurat).',
    'Prioritaskan follow-up pada tiket OVERDUE berdampak tinggi seperti WO-SIM-001 dan WO-SIM-003.',
    'Tahap Verification penting untuk memastikan perbaikan bertahan dan tidak memicu masalah berulang.',
    'PE Intern fokus pada keakuratan status, konfirmasi hambatan, dokumentasi, dan eskalasi sopan — bukan eksekusi teknis.',
  ],
};

export default content;

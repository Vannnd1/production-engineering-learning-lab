import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l5-05',
  lessonType: 'workplace',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'maintenance-documentation-flow',
  diagramCaption:
    'Alur dokumentasi teknis terstruktur: ubah pengamatan dan data shift menjadi laporan objektif yang siap ditindaklanjuti.',
  visualGallery: [
    {
      key: 'maintenance-documentation-flow',
      label: 'Alur Dokumentasi',
      caption:
        'Keterkaitan antara pencatatan fakta lapangan, verifikasi data, template laporan TPL-A sampai TPL-D, dan arsip tindak lanjut.',
    },
  ],
  relatedLab: {
    label: 'Buka Simulasi Reporting Practice',
    to: '/work-simulation/reporting',
    description:
      'Latih pengisian 4 template laporan (TPL-A Daily Activity, TPL-B Observation, TPL-C Maintenance Follow-up, TPL-D Performance Summary).',
  },
  tldr: [
    'Empat template utama sesuai kebutuhan: TPL-A (aktivitas harian), TPL-B (observasi lapangan), TPL-C (follow-up WO), dan TPL-D (ringkasan performa shift).',
    'Setiap laporan wajib ringkas, terukur, memuat waktu/lokasi/PIC jelas, serta memisahkan fakta dari dugaan awal.',
    'Selalu sertakan keterbatasan data (mis. OEE belum dihitung pasti) dan siapa pihak yang perlu memverifikasi langkah lanjutan.',
  ],
  analogy: {
    title: 'Log Insiden pada Pengembangan Perangkat Lunak',
    text: 'Saat menulis bug report yang baik, developer tidak cukup menulis "aplikasi error". Mereka menulis waktu kejadian, langkah reproduksi, data aktual, dan langkah pengecekan berikutnya. Laporan TPL-A hingga TPL-D bekerja dengan prinsip persis sama di lantai pabrik.',
  },
  objectives: [
    'Memilih template laporan yang tepat (TPL-A, TPL-B, TPL-C, atau TPL-D) sesuai konteks komunikasi.',
    'Menyusun isi laporan yang faktual, lengkap dengan satuan angka, dan memisahkan fakta dari asumsi.',
    'Menulis tindak lanjut (Next Action / Further Verification) yang jelas beserta pihak terkait.',
  ],
  introduction: [
    'Analisis yang tajam akan kehilangan nilainya jika dilaporkan secara bertele-tele, tanpa angka pasti, atau mencampur fakta dengan opini. Pembimbing membutuhkan laporan singkat yang langsung dapat dibaca dan ditindaklanjuti.',
    'Buka simulasi Reporting Practice untuk mencoba mengisi keempat template TPL-A sampai TPL-D berdasarkan data sintetis sebelumnya, lalu uji ketepatan pemilihan format di debrief.',
  ],
  glossary: [
    {
      term: 'TPL-A · Daily Activity Report',
      idMeaning:
        'Ringkasan aktivitas harian PE Intern untuk briefing dan handover sore (Date, Activity, Objective, Result, Issue, Follow-up).',
      example:
        'Merangkum pemeriksaan shift pagi 420/500 dan follow-up WO-SIM-001.',
    },
    {
      term: 'TPL-B · Production Observation Report',
      idMeaning:
        'Dokumentasi temuan hasil observasi aman di lantai pabrik lengkap dengan lokasi, waktu, data, temuan, dan pihak verifikasi.',
      example:
        'Mencatat 3 henti singkat di Zona A Conveyor Line A pukul 09:30–10:15.',
    },
    {
      term: 'TPL-C · Maintenance Follow-up Report',
      idMeaning:
        'Laporan pemantauan status Work Order, pembaruan terakhir, hambatan, dan jadwal cek ulang berikutnya.',
      example:
        'Melaporkan status In Progress (OVERDUE) untuk WO-SIM-001 dan rencana cek ulang pukul 09:00.',
    },
    {
      term: 'TPL-D · Production Performance Summary',
      idMeaning:
        'Ringkasan KPI produksi per shift beserta analisis keterbatasan data dan rekomendasi awal.',
      example:
        'Target 500, Actual 420, Good 402, Defect 18 (4,29%), Downtime 65 mnt, catatan OEE belum lengkap.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Panduan Memilih Template TPL-A sampai TPL-D',
      paragraphs: [
        'Gunakan tabel pemetaan ini agar tidak salah format ketika diminta mengirim laporan:',
      ],
      comparisonTable: {
        headers: ['Kode', 'Jenis Laporan', 'Isi Kunci Wajib'],
        rows: [
          ['TPL-A', 'Daily Activity Report', 'Tanggal, aktivitas, tujuan, hasil angka, kendala & follow-up'],
          ['TPL-B', 'Observation Report', 'Lokasi, proses, waktu, kondisi aktual, data, temuan & verifikasi'],
          ['TPL-C', 'Maintenance Follow-up', 'WO Ref, peralatan, isu, status, last update, catatan & next action'],
          ['TPL-D', 'Performance Summary', 'Target, actual/good, achievement, variance, defect, downtime, analisis & rekomendasi'],
        ],
      },
    },
    {
      heading: 'Tiga Ciri Laporan Teknik yang Baik',
      paragraphs: [
        'Pertama, objektif dan spesifik: tulis "Achievement 84,0% (420/500), Good Output 402, 18 defect (4,29%)" daripada "produksi agak jelek". Kedua, jujur terhadap batasan: nyatakan bila Planned Production Time dan Ideal Cycle Time belum tersedia sehingga OEE belum dihitung.',
        'Ketiga, menghormati batas wewenang: pada kolom verifikasi/rekomendasi TPL-B atau TPL-D, tulis "perlu verifikasi teknis sensor oleh teknisi berwenang" alih-alih memerintahkan penggantian komponen.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pilih Template Sesuai Tujuan',
      input: 'Permintaan pembimbing & jenis informasi yang ada',
      process: 'Tentukan apakah ini rekap harian (A), observasi lapangan (B), pantauan WO (C), atau ringkasan KPI (D).',
      output: 'Struktur laporan tepat guna.',
    },
    {
      step: '2',
      title: 'Isi Fakta & Satuan Konsisten',
      input: 'Data terverifikasi dari dashboard, catatan lapangan, atau sistem WO',
      process: 'Masukkan angka lengkap dengan satuan (unit, %, menit, tanggal/jam) dan pisahkan asumsi.',
      output: 'Draf laporan faktual bebas angka tebakan.',
    },
    {
      step: '3',
      title: 'Tutup dengan Follow-up Jelas',
      input: 'Keterbatasan data & daftar pihak terkait',
      process: 'Tuliskan siapa yang perlu memverifikasi dan kapan pengecekan ulang dilakukan.',
      output: 'Laporan siap ditinjau dan ditindaklanjuti.',
    },
  ],
  machines: [],
  industrialApplication: [
    'TPL-B dipakai setelah turun ke Zona A–D untuk memastikan bukti observasi (jam, frekuensi, kode alarm) tidak hilang sebelum rapat sore.',
    'TPL-C mempermudah handover tiket OVERDUE antar shift karena langsung menyoroti WO Ref, Last Update, dan Next Action.',
    'TPL-D menyatukan angka produksi, defect, dan downtime ke dalam satu ringkasan eksekutif yang cepat dibaca supervisor.',
  ],
  panasonicContext: {
    generalNote:
      'Empat format TPL-A sampai TPL-D merupakan template edukatif standar yang disusun untuk melatih komunikasi teknis berbasis data dan 5W1H.',
    limitationNote:
      'Format laporan resmi, kop dokumen, dan kebijakan kerahasiaan data di PT Panasonic Manufacturing Indonesia wajib mengikuti ketentuan internal perusahaan.',
  },
  defects: [
    {
      name: 'Laporan Kabur Tanpa Angka atau Mencampur Opini dengan Fakta',
      appearance: 'Tulis "mesin sepertinya rusak parah dan output kurang bagus hari ini" tanpa satuan, jam, maupun WO Ref.',
      causes: 'Terburu-buru mengisi laporan tanpa merujuk ke template dan data terverifikasi.',
      impact: 'Pembimbing tidak dapat mengambil keputusan cepat dan berpotensi memicu salah eskalasi.',
      inspection: 'Periksa apakah setiap klaim di laporan memiliki angka, waktu, satuan, dan pemisahan fakta vs verifikasi.',
      prevention: 'Gunakan kolom terpisah pada TPL-A..D (Actual Condition vs Findings vs Further Verification).',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Laporan yang baik mengubah pengamatan lapangan menjadi keputusan tim yang cepat, tepat, dan dapat dipertanggungjawabkan.',
    pillars: [
      {
        label: 'Right Format',
        insight: 'Pilih TPL-A..D sesuai audiens agar informasi kunci langsung menonjol di pandangan pertama.',
      },
      {
        label: 'Fact vs Verification',
        insight: 'Catat apa yang benar-benar terlihat dan serahkan verifikasi penyebab teknis kepada pihak berwenang.',
      },
    ],
    scenario: {
      title: 'Kasus Penulisan: Melaporkan Henti Sensor Zona A',
      situation:
        'Usai mengamati 3 kali henti singkat Conveyor Line A pukul 09:30–10:15, pembimbing meminta laporan tertulis singkat yang tidak mencampur opini.',
      steps: [
        'Pilih TPL-B (Production Observation Report) karena fokusnya dokumentasi hasil observasi area.',
        'Isi Actual Condition & Data Collected dengan jam, frekuensi (3 kali), durasi (±30 mnt kumulatif), dan dampak output jam 10:00 (38/65 unit).',
        'Isi kolom Further Verification: usulkan pemeriksaan posisi/kebersihan sensor oleh teknisi berwenang di bawah arahan pembimbing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Simulasi & Debrief: Reporting Practice',
    instruction:
      'Buka simulasi Reporting Practice untuk mencoba mengisi template TPL-A hingga TPL-D, lalu jawab debrief.',
    steps: [
      {
        kind: 'confirm',
        id: 'gp-l5-05-sim',
        prompt:
          'Buka simulasi Reporting Practice dan bandingkan struktur field pada TPL-A, TPL-B, TPL-C, serta TPL-D.',
        simulationRoute: '/work-simulation/reporting',
        simulationLabel: 'Buka Simulasi Reporting',
        simulationKey: 'reporting',
        checklist: [
          'Coba lengkapi minimal satu draf laporan menggunakan angka konsisten (500/420/402/18/65 mnt).',
          'Pastikan kolom Further Verification / Next Action menyebutkan PIC dan tidak memberi perintah teknis.',
          'Periksa apakah keterbatasan data OEE sudah ditulis secara jujur pada TPL-D.',
        ],
        reflectionPrompt:
          'Template mana yang menurut Anda paling rawan tercampur antara fakta dan asumsi? Bagaimana cara mencegahnya?',
      },
      {
        kind: 'choice',
        id: 'gp-l5-05-q1',
        prompt:
          'Anda baru selesai memantau progres WO-SIM-001 Conveyor Line A yang berstatus OVERDUE dan ingin mengirim pembaruan beserta rencana cek ulang besok jam 09:00. Template mana yang paling tepat?',
        options: [
          {
            id: 'a',
            label: 'TPL-C (Maintenance Follow-up Report).',
            feedback:
              'Tepat! TPL-C menyediakan kolom khusus WO Ref, Equipment, Status, Last Update, Follow-up Notes, dan Next Action.',
          },
          {
            id: 'b',
            label: 'TPL-D (Production Performance Summary).',
            feedback:
              'Kurang sesuai karena TPL-D fokus pada ringkasan KPI shift (target, actual, defect, downtime).',
          },
          {
            id: 'c',
            label: 'TPL-B (Production Observation Report).',
            feedback:
              'TPL-B dipakai untuk mendokumentasikan hasil pengamatan langsung proses di lantai pabrik.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'gp-l5-05-q2',
        prompt:
          'Manakah kalimat kolom "Analysis" pada TPL-D yang paling sesuai standar laporan teknik objektif?',
        options: [
          {
            id: 'a',
            label: 'Mesin lini A pasti rusak parah sehingga OEE hari ini jatuh ke 84%.',
            feedback:
              'Salah: menyamakan OEE dengan Achievement dan menyimpulkan kerusakan berat tanpa bukti teknisi.',
          },
          {
            id: 'b',
            label: 'Penurunan output didorong kombinasi 65 mnt downtime dan 18 defect (4,29%). OEE belum dihitung pasti karena Planned Time & Ideal CT belum tersedia.',
            feedback:
              'Tepat! Faktual, ringkas, menyebutkan kedua faktor kerugian, dan jujur atas keterbatasan data.',
          },
          {
            id: 'c',
            label: 'Shift pagi kurang bersemangat dibanding biasanya sehingga target tidak tercapai.',
            feedback:
              'Opini subjektif yang tidak didukung data dan tidak dapat ditindaklanjuti.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Pilih template sesuai konteks: TPL-A (aktivitas harian), TPL-B (observasi), TPL-C (WO maintenance), TPL-D (KPI shift).',
    'Selalu sertakan satuan lengkap, tanggal/jam, dan sumber angka agar laporan dapat diverifikasi.',
    'Pisahkan fakta terukur dari dugaan awal, dan sebutkan secara jujur data apa yang belum tersedia.',
    'Tutup setiap laporan dengan tindak lanjut yang realistis dan sesuai batas kewenangan intern.',
  ],
};

export default content;

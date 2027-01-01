import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-07',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'preventive-maintenance-map',
  diagramCaption:
    'Peta area inspeksi Preventive Maintenance: pembersihan, pelumasan, kekencangan mekanis, sistem fluida, sensor, dan kelistrikan.',
  tldr: [
    'Preventive Maintenance (PM) adalah perawatan berkala sebelum mesin rusak — terbagi menjadi Time-Based (TBM) dan Condition-Based (CBM).',
    'Keberhasilan PM diukur dari menurunnya unplanned downtime (efektivitas), bukan sekadar jumlah kertas checklist yang tercentang (kepatuhan).',
    'Checklist PM yang efektif selalu mencantumkan angka batas OK/NG yang jelas (mis. tekanan udara 5–6 bar), bukan sekadar "cek baik".',
  ],
  analogy: {
    title: 'Jadwal Servis Berkala vs Cek Kesehatan Fisik',
    text: 'Ganti filter udara tiap 30 hari adalah TBM (mengikuti kalender). Mengganti bearing lebih awal saat getaran mulai melewati ambang peringatan adalah CBM (mengikuti gejala kondisi aktual).',
  },
  objectives: [
    'Membedakan pendekatan Time-Based Maintenance (TBM) dan Condition-Based Maintenance (CBM).',
    'Mengenali empat kategori aktivitas PM harian/mingguan di lantai pabrik.',
    'Mengevaluasi kualitas PM checklist agar tidak terjebak sekadar "centang kertas" (pencil whipping).',
  ],
  introduction: [
    'Di pabrik manufaktur peralatan rumah tangga, kerusakan kecil seperti lensa sensor berdebu atau filter FRL tersumbat bisa diam-diam memperlambat Cycle Time dan memicu minor stop berulang.',
    'Preventive Maintenance (PM) hadir untuk menemukan dan merawat titik keausan tersebut secara terjadwal sebelum berkembang menjadi henti total mendadak.',
  ],
  glossary: [
    {
      term: 'Time-Based Maintenance (TBM)',
      idMeaning: 'Perawatan terjadwal berdasarkan rentang waktu kalender, jam operasi, atau jumlah siklus mesin.',
      example: 'Pemeriksaan ketegangan belt conveyor setiap bulan atau setiap 1.000 jam kerja.',
    },
    {
      term: 'Condition-Based Maintenance (CBM)',
      idMeaning: 'Perawatan yang dipicu oleh pembacaan kondisi fisik aktual seperti suhu, getaran, bunyi, atau tekanan.',
      example: 'Menjadwalkan penggantian bearing ketika tren getaran mulai naik melewati ambang batas.',
    },
    {
      term: 'PM Checklist',
      idMeaning: 'Daftar pemeriksaan standar dengan kriteria OK/NG terukur agar inspeksi konsisten di semua shift.',
      example: 'Memastikan tidak ada desis kebocoran selang udara dan filter FRL berada di rentang tekanan kerja.',
    },
    {
      term: 'Pencil Whipping',
      idMeaning: 'Kebiasaan mencentang semua kotak checklist PM sebagai "OK" tanpa pemeriksaan fisik memadai.',
      example: 'Semua kolom bertanda centang, namun mesin tetap mengalami breakdown serupa dua hari kemudian.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Empat Kategori Aktivitas Preventive Maintenance',
      paragraphs: ['Setiap titik inspeksi pada peta PM umumnya jatuh ke salah satu dari empat kelompok berikut:'],
      comparisonTable: {
        headers: ['Kategori PM', 'Contoh Aktivitas', 'Tujuan Utama'],
        rows: [
          ['Cleaning & Inspection', 'Membersihkan debu sensor, cek selang pneumatik', 'Mencegah salah deteksi & kebocoran dini'],
          ['Lubrication', 'Pelumasan rantai, guide rail, atau bearing', 'Mengurangi gesekan & keausan mekanis'],
          ['Tightening & Calibration', 'Cek kekencangan baut & posisi braket sensor', 'Menjaga presisi & stabilitas gerak'],
          ['Scheduled Replacement', 'Ganti seal, filter, atau O-ring sesuai jadwal', 'Mencegah kegagalan fungsi mendadak'],
        ],
      },
    },
    {
      heading: 'Kapan Memakai TBM vs CBM?',
      paragraphs: [
        'TBM tepat untuk komponen sederhana yang umur pakainya relatif dapat diprediksi. CBM ideal untuk aset kritis agar suku cadang tidak diganti terlalu cepat (boros) maupun terlalu lambat (telanjur rusak).',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Susun Rencana & Checklist PM',
      input: 'Manual mesin, riwayat gangguan, dan daftar suku cadang',
      process: 'Tetapkan item cek spesifik, frekuensi (TBM/CBM), serta batas kriteria OK/NG terukur.',
      output: 'Kalender PM dan PM Checklist standar.',
    },
    {
      step: '2',
      title: 'Koordinasi Jendela Waktu Produksi',
      input: 'Kalender PM dan jadwal produksi (Gantt)',
      process: 'Sepakati slot berhenti terencana antara Produksi dan Maintenance sebelum hari pelaksanaan.',
      output: 'Slot Planned Downtime yang terlindungi.',
    },
    {
      step: '3',
      title: 'Eksekusi Aman oleh Teknisi Berwenang',
      input: 'Work Order PM dan prosedur keselamatan LOTO',
      process: 'Lakukan pembersihan, pelumasan, inspeksi, penggantian terencana, serta catat temuan keausan.',
      output: 'Checklist terisi lengkap + daftar temuan lanjutan.',
    },
    {
      step: '4',
      title: 'Evaluasi Efektivitas PM',
      input: 'Hasil PM & tren unplanned downtime',
      process: 'Cek apakah kerusakan berulang benar-benar menurun; perbarui isi checklist atau frekuensi jika perlu.',
      output: 'Program PM yang terus membaik.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Perancangan Checklist PM',
      check: 'Keberadaan standar angka atau kondisi fisik terukur',
      standard: 'Setiap item memiliki batas OK/NG yang objektif, bukan kalimat umum seperti "cek kondisi"',
    },
    {
      stage: 'Pasca Eksekusi PM',
      check: 'Pemantauan breakdown 7 hari setelah PM',
      standard: 'Tidak terjadi kegagalan berulang pada komponen yang baru saja diinspeksi PM',
    },
  ],
  machines: [
    {
      name: 'Program PM Lini Produksi (Konseptual)',
      function: 'Menjaga stabilitas peralatan kritis seperti conveyor, press, vacuum forming, dan foaming.',
      principle: 'Pencegahan dini meminimalkan variasi proses dan unplanned downtime.',
      components: ['Kalender PM', 'Checklist terukur', 'Stok suku cadang PM', 'Log temuan anomali'],
      inputOutput: 'Input: jadwal PM & jendela waktu → Output: mesin lebih andal dan stabil.',
      considerations: 'PE Intern hanya mengamati dari area aman dan membantu evaluasi data PM, bukan melakukan servis fisik.',
    },
  ],
  industrialApplication: [
    'Mencocokkan riwayat error sensor dengan tanggal pembersihan PM terakhir untuk menilai apakah interval PM sudah tepat.',
    'Membantu mengubah item checklist yang kabur menjadi format kriteria OK/NG yang lebih mudah diverifikasi.',
    'Memantau PM Compliance berdampingan dengan grafik unplanned downtime bulanan.',
  ],
  panasonicContext: {
    generalNote:
      'Konsep PM, TBM, dan CBM adalah teori pemeliharaan industri umum. Interval perawatan dan isi checklist aktual di PMI bersifat internal perusahaan.',
  },
  defects: [
    {
      name: 'PM Compliance 100% Tanpa Penurunan Kerusakan',
      appearance: 'Seluruh kotak PM bertanda centang, namun kerusakan sensor atau selang yang sama tetap muncul rutin.',
      causes: 'Item penyebab belum masuk checklist, kriteria OK/NG kabur, atau terjadi pencil whipping karena waktu PM terlalu sempit.',
      impact: 'Rasa aman semu dan biaya perawatan tidak menurunkan unplanned downtime.',
      inspection: 'Audit kualitas checklist dan bandingkan hasil PM dengan kejadian breakdown dalam 7 hari berikutnya.',
      prevention: 'Sederhanakan item menjadi fokus titik kritis dengan standar terukur dan lindungi durasi jendela PM.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE berperan menilai apakah program PM benar-benar efektif meningkatkan keandalan mesin, bukan hanya terlihat rapi pada persentase kepatuhan jadwal.',
    pillars: [
      { label: 'Effectiveness > Paperwork', insight: 'Ukur penurunan unplanned downtime, bukan cuma jumlah centang.' },
      { label: 'Clear Criteria', insight: 'Batas angka/kondisi menghilangkan tafsir ganda antar teknisi.' },
      { label: 'Protect Window', insight: 'Selaraskan slot PM dengan PPIC sejak awal perencanaan.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: PM Compliance 100% Tapi Error Sensor Tetap Berulang',
      situation: 'Pada conveyor transfer, PM tercatat 100% selama tiga bulan, tetapi error deteksi sensor masih muncul 4 kali sebulan.',
      steps: [
        'Tinjau isi checklist PM: apakah pembersihan lensa dan pengecekan kekencangan braket sensor sudah tercantum?',
        'Periksa catatan jam kejadian error untuk melihat pola penumpukan debu atau getaran.',
        'Sampaikan temuan data ke pembimbing agar tim Maintenance meninjau ulang isi dan frekuensi PM.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Mengevaluasi Program PM',
    instruction: 'Pilih jawaban terbaik terkait TBM, CBM, dan efektivitas PM.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-07-p1',
        prompt: 'Mengganti bearing motor ketika tren getaran mulai melewati ambang peringatan (meski jadwal tahunan belum tiba) merupakan contoh?',
        options: [
          { id: 'a', label: 'Condition-Based Maintenance (CBM)', feedback: 'Tepat! CBM dipicu oleh kondisi aktual mesin yang diukur (getaran, suhu, tekanan).' },
          { id: 'b', label: 'Time-Based Maintenance (TBM)', feedback: 'Kurang tepat. TBM mengacu pada kalender atau jam operasi tetap.' },
          { id: 'c', label: 'Breakdown Maintenance (BM)', feedback: 'Kurang tepat. Mesin belum berhenti mendadak; ini pencegahan terencana.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-07-p2',
        prompt: 'Jika PM Compliance sudah 100% tetapi gangguan komponen yang sama terus terulang, apa tindakan evaluasi paling tepat?',
        options: [
          { id: 'a', label: 'Menghentikan seluruh program PM', feedback: 'Kurang tepat. Tanpa PM, jumlah breakdown justru akan melesat naik.' },
          { id: 'b', label: 'Mengevaluasi isi checklist PM, kriteria OK/NG, dan kecukupan frekuensi PM', feedback: 'Tepat! Fokus pada efektivitas cakupan PM terhadap akar gangguan nyata.' },
          { id: 'c', label: 'Cukup merayakan angka PM Compliance 100%', feedback: 'Kurang tepat. Kepatuhan tinggi tidak otomatis berarti mesin andal.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'PM terbagi menjadi Time-Based (TBM, berbasis jadwal) dan Condition-Based (CBM, berbasis kondisi aktual).',
    'Checklist PM yang efektif selalu memakai batas OK/NG yang terukur.',
    'Keberhasilan PM diukur dari turunnya unplanned downtime, bukan sekadar PM Compliance 100%.',
  ],
  knowledgePreview: [
    {
      kind: 'Pemahaman Konsep',
      question: 'Apa beda utama TBM dan CBM dalam Preventive Maintenance?',
      hint: 'TBM mengacu pada kalender/jam operasi, sedangkan CBM dipicu pembacaan kondisi aktual mesin.',
    },
  ],
};

export default content;

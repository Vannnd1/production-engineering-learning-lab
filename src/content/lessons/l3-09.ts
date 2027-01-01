import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-09',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'kpi-map',
  diagramCaption:
    'Kumpulan KPI produksi harus dibaca secara berpasangan agar mengejar satu angka tidak diam-diam merusak aspek lain.',
  visualGallery: [
    {
      key: 'kpi-map',
      label: 'Peta KPI Produksi',
      caption: 'Hubungan antara Output, Achievement, Defect Rate, Downtime, Availability, OEE, Cycle Time, dan WIP.',
    },
  ],
  tldr: [
    'Jangan pernah membaca satu KPI sendirian: selalu pasangkan metrik kuantitas (Achievement/Output) dengan kualitas (Defect Rate) dan kesehatan proses (OEE/Downtime).',
    'Bedakan Achievement (420 ÷ 500 = 84,0%) dengan OEE (74,4%) karena keduanya mengukur hal yang berbeda.',
    'Padukan leading indicator (tren harian/minor stops) dan lagging indicator (OEE/output bulanan) agar masalah terdeteksi sebelum akhir periode.',
  ],
  analogy: {
    title: 'Dasbor Mobil Tidak Hanya Punya Spidometer',
    text: 'Bayangkan menyetir hanya melihat spidometer (Output) tanpa melihat indikator bensin (WIP/Material) dan suhu mesin (Defect/Downtime). Bisa saja Anda melaju kencang tapi mesin terbakar di tengah jalan. KPI berpasangan menjaga seluruh sistem tetap sehat.',
  },
  objectives: [
    'Mengenali pasangan KPI produksi inti: Achievement, Defect Rate, OEE, Downtime, Cycle Time, Productivity, dan WIP.',
    'Membedakan Production Achievement dari OEE serta leading vs lagging indicator.',
    'Menghindari jebakan sub-optimasi akibat hanya mengejar satu angka tunggal.',
  ],
  introduction: [
    'KPI (Key Performance Indicator) membantu tim menilai kesehatan lini dalam sekejap. Namun satu indikator tunggal sangat mudah menipu bila dilepaskan dari pasangan penyeimbangnya.',
  ],
  glossary: [
    {
      term: 'Production Achievement',
      idMeaning: '(Actual Production ÷ Production Target) × 100%. Mengukur pencapaian terhadap rencana shift.',
      example: '420 ÷ 500 × 100% = 84,0% (berbeda dari OEE 74,4%).',
    },
    {
      term: 'Defect Rate',
      idMeaning: '(Defect Count ÷ Actual Production) × 100%. Persentase produk cacat terhadap total produksi.',
      example: '18 ÷ 420 × 100% = 4,29%.',
    },
    {
      term: 'Leading vs Lagging Indicator',
      idMeaning: 'Leading memantau gejala dini (minor stops, lonjakan CT); Lagging merekam hasil akhir (OEE bulanan, keluhan pelanggan).',
      example: 'Menaikkan pengecekan minor stops membantu menyelamatkan target output akhir shift.',
    },
    {
      term: 'Sub-Optimasi',
      idMeaning: 'Kondisi ketika satu KPI naik bagus tetapi merusak KPI lain atau performa keseluruhan pabrik.',
      example: 'Output 105% tercapai, tetapi Defect Rate melonjak dari 1% menjadi 9%.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Cara Membaca KPI Secara Berpasangan',
      paragraphs: [
        'Gunakan aturan sederhana ini saat membaca papan produksi harian atau dashboard: setiap kali melihat satu angka hijau, cari pasangannya untuk memastikan angka lain tidak ikut memerah.',
      ],
      comparisonTable: {
        headers: ['KPI Utama', 'Pasangan Wajib', 'Risiko Jika Dibaca Sendiri'],
        rows: [
          ['Production Achievement (84,0%)', 'Defect Rate (4,29%)', 'Target tercapai tapi penuh rework/scrap'],
          ['Output Total (420 unit)', 'OEE (74,4%) & Downtime (65 mnt)', 'Mesin sebenarnya tidak efisien atau sering berhenti'],
          ['Cycle Time (60 dtk)', 'WIP (60 unit) & Lead Time (3,0 jam)', 'Proses cepat tapi antrean tetap membengkak'],
          ['Productivity (30 unit/op)', 'Safety & Beban Kerja', 'Kerja terburu-buru rawan cedera atau cacat'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pilih Pasangan KPI Seimbang',
      input: 'Tujuan evaluasi lini',
      process: 'Padukan minimal metrik kuantitas, kualitas, dan waktu/keselamatan.',
      output: 'Set KPI bebas sub-optimasi.',
    },
    {
      step: '2',
      title: 'Baca Tren, Bukan Sekadar Satu Hari',
      input: 'Catatan harian dan mingguan',
      process: 'Amati pola naik/turun berulang sebelum mengambil kesimpulan.',
      output: 'Prioritas investigasi yang lebih tajam.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Menampilkan Achievement berdampingan dengan Defect Rate dan Downtime pada papan harian lini.',
    'Memantau perubahan tren minor stops sebagai leading indicator sebelum target pengiriman meleset.',
    'Memastikan definisi rumus KPI seragam antar shift agar perbandingan adil dan konsisten.',
  ],
  panasonicContext: {
    generalNote:
      'Kumpulan KPI dan angka contoh (84,0%, 4,29%, 74,4%) merupakan ilustrasi teori manufaktur umum, bukan target internal resmi PMI.',
  },
  defects: [
    {
      name: 'Sub-Optimasi KPI Tunggal',
      appearance: 'Satu angka terlihat memecahkan rekor, sementara biaya rework dan waktu lembur diam-diam naik.',
      causes: 'Penekanan hanya pada satu metrik (mis. Output) tanpa mengawal metrik penyeimbang (Defect Rate/Safety).',
      impact: 'Kinerja keseluruhan pabrik menurun meski laporan terlihat "hijau".',
      inspection: 'Periksa selalu KPI berpasangan di setiap rapat evaluasi shift.',
      prevention: 'Gunakan scorecard seimbang berbasis SQCD.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Seorang Production Engineer yang matang tidak pernah terpukau oleh satu angka tinggi — ia langsung mengecek metrik pasangannya dan tren beberapa hari terakhir.',
    coreQuestions: {
      howItWorks: 'KPI saling terhubung: kenaikan Downtime menurunkan Availability & OEE; kenaikan Defect Rate menurunkan Quality & Good Output.',
      potentialIssues: 'Terobsesi satu KPI, definisi berbeda antar shift, atau salah menyamakan Achievement dengan OEE.',
      howPeEvaluates: 'Membaca KPI berpasangan (kuantitas vs kualitas, hasil akhir vs gejala dini) secara objektif.',
    },
    pillars: [
      { label: 'Paired Metrics', insight: 'Output wajib selalu didampingi Defect Rate.' },
      { label: 'Achievement ≠ OEE', insight: 'Pencapaian rencana target berbeda dari efektivitas mesin.' },
      { label: 'Watch the Trend', insight: 'Satu angka hari ini perlu dibaca bersama tren mingguan.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Output Shift A 105% dengan Defect Rate 9%',
      situation: 'Shift A dipuji karena melampaui target 105%, tetapi catatan QC menunjukkan lonjakan defect dari 1% menjadi 9%.',
      steps: [
        'Hitung dampak nyata: dari 105% output kasar, hanya ~95,6% (105% × 91%) yang benar-benar bagus!',
        'Tampilkan keduanya berdampingan di laporan evaluasi agar tim melihat trade-off kualitas.',
        'Fokuskan observasi bersama QC pada penyebab lonjakan defect tersebut, bukan menurunkan standar inspeksi.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Membaca KPI Berpasangan',
    instruction: 'Pilih interpretasi paling sehat dari skenario KPI berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-09-p1',
        prompt: 'Shift A mencapai 105% dari target produksi, tetapi Defect Rate melonjak dari 1% menjadi 9%. Pelajaran KPI apa yang paling tepat?',
        options: [
          {
            id: 'a',
            label: 'Cukup laporkan output 105% karena target sudah terlampaui',
            feedback: 'Berbahaya! Laporan itu menyembunyikan pemborosan material dan biaya rework yang melonjak.',
          },
          {
            id: 'b',
            label: 'KPI harus dibaca berpasangan (kuantitas vs kualitas) agar kinerja nyata terlihat jujur',
            feedback: 'Benar! Output tinggi dengan cacat tinggi sebenarnya menurunkan efektivitas dan merugikan pabrik.',
          },
          {
            id: 'c',
            label: 'Longgarkan standar QC supaya Defect Rate turun lagi ke 1%',
            feedback: 'Tidak boleh! Melonggarkan inspeksi hanya memindahkan produk cacat ke tangan pelanggan.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l3-09-p2',
        prompt: 'Manakah yang merupakan pasangan contoh Leading Indicator vs Lagging Indicator yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Kenaikan minor stops harian (Leading) vs Skor OEE bulanan (Lagging)',
            feedback: 'Tepat! Minor stops adalah sinyal dini yang bisa dicegah sebelum menyeret turun OEE bulanan.',
          },
          {
            id: 'b',
            label: 'OEE bulanan (Leading) vs Keluhan pelanggan tahun lalu (Lagging)',
            feedback: 'Kurang tepat. Keduanya sudah mengukur hasil setelah periode berakhir (lagging).',
          },
          {
            id: 'c',
            label: 'Tidak ada bedanya karena semua KPI hanya dibaca setahun sekali',
            feedback: 'Salah. Leading indicator justru dipantau lebih sering agar tindakan koreksi cepat dilakukan.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-09-p3',
        prompt: 'Mengapa Production Achievement (84,0%) tidak boleh dianggap sama dengan OEE (74,4%)?',
        options: [
          {
            id: 'a',
            label: 'Achievement membandingkan aktual terhadap target rencana, sedangkan OEE mengukur efektivitas mesin terhadap kondisi ideal',
            feedback: 'Benar! Jika target rencana dipasang rendah, Achievement bisa 100% meski OEE mesin sebenarnya masih rendah.',
          },
          {
            id: 'b',
            label: 'Karena Achievement hanya dipakai untuk produk cacat',
            feedback: 'Keliru. Achievement mengukur pencapaian terhadap rencana produksi.',
          },
          {
            id: 'c',
            label: 'Karena OEE selalu harus lebih besar daripada Achievement',
            feedback: 'Tidak selalu — hubungan keduanya bergantung pada seberapa tinggi target dibanding kapasitas ideal.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Jangan pernah membaca satu KPI sendirian — pasangkan kuantitas, kualitas, waktu, dan keselamatan.',
    'Achievement mengukur pencapaian target rencana, sedangkan OEE mengukur efektivitas mesin terhadap kapasitas ideal.',
    'Padukan leading indicator (tindakan dini) dengan lagging indicator (evaluasi hasil).',
  ],
  knowledgePreview: [
    {
      kind: 'Skenario PE',
      question: 'Pasangan dua KPI apa yang wajib Anda tampilkan berdampingan saat mengevaluasi peningkatan kecepatan konveyor?',
      hint: 'Gabungkan kecepatan/output dengan Defect Rate (kualitas) atau catatan keselamatan/downtime.',
    },
  ],
};

export default content;

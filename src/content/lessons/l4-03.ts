import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-03',
  lessonType: 'technical',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-control-dashboard',
  diagramCaption:
    'Dashboard pengendalian produksi menyatukan metrik output, defect, dan downtime (kasus edukatif sintetis: Target 500 vs Aktual 420 unit).',
  relatedLab: {
    label: 'Simulasi Kerja: Production Control Dashboard',
    to: '/work-simulation/dashboard',
    description: 'Latih membaca grafik shift, menghitung KPI turunan, dan menyusun rekomendasi prioritas PE.',
  },
  tldr: [
    'Pada kasus sintetis Target 500, Aktual Total 420, Defect 18, Downtime 65 mnt: Achievement = 84,0%, Variance = −80 unit total (−98 unit baik), Defect Rate = 4,29%.',
    'Angka dashboard adalah awal penyelidikan, bukan vonis akhir — jangan menyimpulkan "operator lambat" sebelum memeriksa rincian downtime dan defect.',
    'Jangan menebak nilai OEE jika data Planned Production Time dan Ideal Cycle Time belum tersedia di layar ringkas.',
  ],
  analogy: {
    title: 'Dashboard Mobil & Peringatan Mesin',
    text: 'Saat lampu indikator di dashboard mobil menyala merah, Anda tidak langsung menuduh ban bocor atau mengganti aki tanpa mengecek. Anda membaca indikator pendukungnya dulu, lalu memeriksa bagian yang paling mungkin bermasalah.',
  },
  objectives: [
    'Mengenali sembilan indikator utama yang umum tampil pada Production Control Dashboard.',
    'Menghitung Achievement, Variance, Good Output, dan Defect Rate dari kasus sintetis 500 vs 420 unit.',
    'Menentukan data tambahan yang wajib diminta sebelum menghitung OEE atau menyimpulkan penyebab utama.',
  ],
  introduction: [
    'Sebagai PE Intern dengan latar Informatika, membaca dashboard dan mengolah datanya adalah keunggulan alami Anda. Namun kekuatan utamanya bukan sekadar merapikan grafik, melainkan menerjemahkan angka menjadi pertanyaan penyelidikan yang tajam.',
    'Pelajaran ini membedah kasus sintetis standar yang juga akan Anda temui di simulasi kerja Level 5: Target 500 unit, Aktual Total 420 unit, Defect 18 unit, dan Downtime 65 menit.',
  ],
  glossary: [
    {
      term: 'Production Achievement (%)',
      idMeaning: 'Persentase pencapaian jumlah aktual terhadap target rencana shift.',
      example: '(420 ÷ 500) × 100% = 84,0%.',
    },
    {
      term: 'Production Variance',
      idMeaning: 'Selisih unit aktual dikurangi target. Bedakan variance total vs variance unit baik (Good Output).',
      example: 'Total: 420 − 500 = −80 unit; Good Output: 402 − 500 = −98 unit baik.',
    },
    {
      term: 'Defect Rate (%)',
      idMeaning: 'Persentase unit cacat dibandingkan total unit aktual yang diproses.',
      example: '(18 ÷ 420) × 100% = 4,29%.',
    },
    {
      term: 'Good Output',
      idMeaning: 'Jumlah unit aktual yang lolos kualitas dan layak dikirim (Actual − Defect).',
      example: '420 − 18 = 402 unit baik.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Sembilan Indikator Utama pada Kasus Target 500 vs Aktual 420',
      paragraphs: ['Berikut cara membaca setiap indikator secara terstruktur (seluruh angka bersifat sintetis untuk latihan):'],
      comparisonTable: {
        headers: ['Indikator', 'Arti Singkat', 'Nilai Kasus (Sintetis)'],
        rows: [
          ['Production Target', 'Rencana unit yang harus dicapai', '500 unit'],
          ['Actual Production', 'Total unit selesai diproses', '420 unit'],
          ['Production Variance', 'Aktual − Target', '−80 unit (−16,0%)'],
          ['Production Achievement', '(Aktual ÷ Target) × 100%', '84,0%'],
          ['Good Output', 'Aktual Total − Defect', '402 unit baik (−98 vs target)'],
          ['Cycle Time Aktual', 'Waktu operasi ÷ Aktual', 'Perlu data waktu operasi bersih'],
          ['Downtime', 'Total menit henti tak terencana', '65 menit'],
          ['Defect Rate', '(Defect ÷ Aktual) × 100%', '(18 ÷ 420) × 100% = 4,29%'],
          ['OEE', 'Availability × Performance × Quality', 'Belum pasti — butuh Planned Time & Ideal CT'],
        ],
      },
    },
    {
      heading: 'Tiga Langkah Investigasi PE dari Layar Dashboard',
      paragraphs: ['Setelah membaca angka dasar, hindari mengambil kesimpulan tunggal terlalu cepat:'],
      bullets: [
        '1. Pisahkan total vs unit baik: selisih siap kirim sebenarnya −98 unit (bukan hanya −80), karena 18 unit berstatus defect.',
        '2. Hubungkan downtime ke kehilangan unit: kehilangan 65 menit dalam shift 450–480 menit adalah porsi besar yang harus dirinci per mesin dan kode alasan.',
        '3. Daftar data tambahan wajib: Planned Production Time, Ideal Cycle Time, rincian output per jam, Pareto 65 menit downtime, dan Pareto jenis 18 unit defect.',
      ],
    },
  ],
  workflow: [],
  machines: [
    {
      name: 'Dashboard Monitoring Produksi (Konseptual)',
      function: 'Menyatukan metrik output, waktu henti, kualitas, dan tren per jam dalam satu tampilan.',
      principle: 'Satu angka tidak cukup; baca kuantitas, kualitas, dan downtime secara berpasangan.',
      components: ['Kartu KPI utama', 'Grafik target vs aktual per jam', 'Top loss downtime & defect'],
      inputOutput: 'Input: log lantai pabrik tervalidasi → Output: prioritas investigasi shift.',
      considerations: 'Jangan pernah menebak nilai OEE jika Planned Production Time atau Ideal Cycle Time tidak tercantum.',
    },
  ],
  industrialApplication: [
    'Mendeteksi jam spesifik jatuhnya output pada grafik per jam untuk mencocokkannya dengan log alarm mesin.',
    'Menyusun ringkasan 1 halaman shift dengan alur: Fakta Angka → Deviasi → Data Kurang → Rekomendasi Follow-up.',
    'Menjadi dasar penentuan prioritas antara investigasi Maintenance (downtime) dan QC (defect).',
  ],
  panasonicContext: {
    generalNote:
      'Angka kasus (Target 500, Aktual 420, Defect 18, Downtime 65 mnt) adalah data sintetis edukatif untuk melatih penalaran Production Control — bukan data operasional PMI.',
  },
  defects: [
    {
      name: 'Salah Membaca Total Output Sebagai Good Output',
      appearance: 'Laporan hanya menyebut kekurangan −80 unit, padahal unit layak kirim kurang −98 unit.',
      causes: 'Mengabaikan 18 unit defect saat membandingkan hasil terhadap target pengiriman.',
      impact: 'Rencana pengiriman gudang menjadi meleset dan keputusan perbaikan kurang tajam.',
      inspection: 'Tampilkan selalu kolom Actual Total, Defect, dan Good Output secara berdampingan.',
      prevention: 'Standarkan definisi angka pada header dashboard dan laporan shift.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Keahlian utama membaca dashboard adalah tahu keterbatasan data di layar dan merumuskan permintaan data lanjutan yang paling relevan.',
    pillars: [
      { label: 'Good vs Total', insight: 'Pelanggan hanya menerima unit baik; pisahkan selalu unit defect.' },
      { label: 'Never Guess OEE', insight: 'Nyatakan secara jujur jika Planned Time atau Ideal CT belum tersedia.' },
      { label: 'Drill Down First', insight: 'Minta Pareto downtime & defect sebelum mengusulkan solusi.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Presentasi Singkat Shift 500 vs 420 Unit',
      situation: 'Pembimbing meminta ringkasan lisan 2 menit mengenai kinerja shift dari dashboard tersebut.',
      steps: [
        'Sebutkan fakta terukur: Achievement 84,0%, Good Output 402 (−98 unit baik), Defect Rate 4,29%, Downtime 65 menit.',
        'Jelaskan keterbatasan data: OEE belum dapat dihitung pasti karena Planned Production Time dan Ideal CT belum tercantum.',
        'Usulkan langkah berikutnya: verifikasi rincian 65 menit downtime bersama leader/maintenance dan Pareto 18 defect bersama QC.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Membaca Kasus Dashboard 500 vs 420',
    instruction: 'Evaluasi angka kasus sintetis dan tentukan langkah PE yang akurat.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-03-p1',
        prompt: 'Dari Target 500 unit, Aktual Total 420 unit, dan Defect 18 unit, berapa Good Output dan selisih efektif unit baik terhadap target?',
        options: [
          { id: 'a', label: 'Good Output 420 unit; selisih −80 unit', feedback: 'Kurang tepat. Itu masih Total Output sebelum dikurangi 18 unit defect.' },
          { id: 'b', label: 'Good Output 402 unit; selisih efektif −98 unit baik', feedback: 'Tepat! 420 − 18 = 402 unit baik, sehingga 402 − 500 = −98 unit baik terhadap target.' },
          { id: 'c', label: 'Good Output 438 unit; selisih −62 unit', feedback: 'Kurang tepat. Unit defect mengurangi, bukan menambah Good Output.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l4-03-p2',
        prompt: 'Data tambahan apa yang WAJIB diminta sebelum Anda menghitung nilai OEE secara pasti?',
        options: [
          { id: 'a', label: 'Jumlah operator istirahat dan merek cat panel', feedback: 'Kurang tepat. Data tersebut tidak masuk ke dalam rumus OEE.' },
          { id: 'b', label: 'Planned Production Time dan Ideal Cycle Time', feedback: 'Tepat! Planned Production Time dibutuhkan untuk Availability, sedangkan Ideal Cycle Time untuk Performance.' },
          { id: 'c', label: 'Hanya total unit defect minggu lalu', feedback: 'Kurang tepat. Quality sudah bisa dihitung dari 402 ÷ 420, tetapi A dan P belum lengkap.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Target 500, Aktual 420, Defect 18 → Achievement 84,0%, Good Output 402 (−98 unit baik), Defect Rate 4,29%.',
    'Jangan menebak nilai OEE tanpa Planned Production Time dan Ideal Cycle Time.',
    'Selalu tindak lanjuti angka dashboard dengan rincian per jam, Pareto downtime, dan Pareto defect.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Mengapa selisih efektif pengiriman pada kasus 500 vs 420 (defect 18) adalah −98 unit, bukan −80 unit?',
      hint: 'Good Output = 420 − 18 = 402 unit layak kirim; 402 − 500 = −98.',
    },
  ],
};

export default content;

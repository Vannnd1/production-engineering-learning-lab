import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l5-01',
  lessonType: 'workplace',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-control-dashboard',
  diagramCaption:
    'Tampilan konseptual dashboard pengendalian produksi: hubungkan target, aktual, defect, dan downtime sebelum menyimpulkan masalah.',
  visualGallery: [
    {
      key: 'production-control-dashboard',
      label: 'Dashboard Produksi',
      caption:
        'Struktur metrik kasus Target 500 vs Aktual 420, Defect 18 unit, dan Downtime 65 menit (data sintetis).',
    },
  ],
  relatedLab: {
    label: 'Buka Simulasi Production Control Dashboard',
    to: '/work-simulation/dashboard',
    description:
      'Latih analisis 3 skenario shift sintetis (Below Target, High Downtime, High Defect) lengkap dengan rincian per jam.',
  },
  tldr: [
    'Tiga skenario simulasi menyoroti masalah berbeda: Skenario A (500 vs 420, data OEE belum lengkap), Skenario B (115 mnt downtime), dan Skenario C (41 unit defect / 8,6%).',
    'Jangan pernah menebak angka OEE jika Planned Production Time atau Ideal Cycle Time belum tersedia di layar ringkas.',
    'Selalu pisahkan Actual Output dari Good Output (Actual − Defect) agar dampak kerugian terhadap target pengiriman terlihat jujur.',
  ],
  analogy: {
    title: 'Dokter yang Membaca Hasil Lab Sebelum Meresepkan Obat',
    text: 'Saat seorang pasien demam, dokter tidak langsung menebak penyebabnya hanya dari satu angka suhu. Ia mengecek hasil lab pelengkap dan gejala lain terlebih dahulu. Begitu pula PE: saat Achievement turun ke 84%, periksa dulu apakah kerugian datang dari downtime, defect, atau keduanya — dan minta data yang kurang sebelum menghitung OEE.',
  },
  objectives: [
    'Menghitung Achievement Rate, Variance, Good Output, dan Defect Rate dari data sintetis shift.',
    'Mengidentifikasi data tambahan yang wajib dikonfirmasi sebelum menghitung OEE pasti.',
    'Memprioritaskan tindak lanjut yang sesuai batas kewenangan PE Intern pada Skenario A, B, dan C.',
  ],
  introduction: [
    'Pada simulasi ini Anda akan masuk ke dashboard produksi sintetis yang berisi tiga skenario nyata di lantai pabrik: produksi di bawah target (kasus utama 500 vs 420), downtime tinggi (115 menit), dan lonjakan cacat kualitas (41 unit defect).',
    'Baca panduan singkat di bawah, lalu buka simulasi dashboard untuk mengeksplorasi angka per jam dan rincian Pareto sebelum menjawab debrief.',
  ],
  glossary: [
    {
      term: 'Achievement Rate',
      idMeaning:
        'Persentase capaian aktual terhadap target produksi: (Actual ÷ Target) × 100%.',
      example:
        'Pada Skenario A Shift A: 420 ÷ 500 × 100% = 84,0% (selisih −80 unit total).',
    },
    {
      term: 'Good Output',
      idMeaning:
        'Jumlah unit layak kirim setelah dikurangi produk cacat (Actual − Defect).',
      example:
        '420 − 18 = 402 unit baik, sehingga selisih efektif terhadap target 500 adalah −98 unit.',
    },
    {
      term: 'Defect Rate',
      idMeaning:
        'Persentase produk cacat terhadap total aktual: (Defect ÷ Actual) × 100%.',
      example:
        'Pada Skenario C Shift A: 41 ÷ 476 × 100% = 8,61%, didominasi celah gasket miring (22 unit).',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Ringkasan Tiga Skenario Dashboard (Shift A)',
      paragraphs: [
        'Bandingkan profil angka dari tiga skenario sintetis berikut untuk melatih kepekaan membaca metrik berpasangan:',
      ],
      comparisonTable: {
        headers: ['Skenario', 'Target / Actual', 'Defect (Rate)', 'Downtime & Fokus'],
        rows: [
          ['A · Below Target', '500 / 420 (84,0%)', '18 (4,29%)', '65 mnt · Data Planned Time & Ideal CT belum tersedia'],
          ['B · High Downtime', '480 / 370 (77,1%)', '6 (1,62%)', '115 mnt · Availability turun tajam (sensor & tunggu part)'],
          ['C · High Defect Rate', '500 / 476 (95,2%)', '41 (8,61%)', '18 mnt · Good Output 435 (−65), gasket miring 22 unit'],
        ],
      },
    },
    {
      heading: 'Aturan Penting Sebelum Menyimpulkan Penyebab',
      paragraphs: [
        'Pada Skenario A Shift A, Planned Production Time dan Ideal Cycle Time sengaja tidak dilampirkan di layar ringkas awal. PE Intern yang disiplin tidak mengarang angka OEE, melainkan menuliskan status "data belum tersedia" dan memintanya kepada leader atau PPIC.',
        'Rincian waktu per jam juga penting: pada Skenario A, penurunan tajam terjadi pukul 10:00 (38 dari 65 unit, 30 mnt stop sensor conveyor) dan 13:00 (46 dari 65 unit, 20 mnt tunggu area foaming). Pada Skenario C, lonjakan cacat gasket baru muncul setelah pergantian batch pukul 11:00.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Baca KPI Utama & Good Output',
      input: 'Angka Target, Actual, Defect, dan Downtime',
      process: 'Hitung Achievement, Variance total, Good Output, dan Defect Rate untuk melihat ukuran celah.',
      output: 'Gambaran besar kerugian output dan kualitas.',
    },
    {
      step: '2',
      title: 'Periksa Kelengkapan Data & Pola Per Jam',
      input: 'Grafik per jam dan ketersediaan Planned Time / Ideal CT',
      process: 'Tandai jam anjlok, Pareto kategori terbesar, dan data yang masih kosong.',
      output: 'Daftar pertanyaan konfirmasi yang terarah (tanpa menebak OEE).',
    },
    {
      step: '3',
      title: 'Susun Rekomendasi Aman untuk Pembimbing',
      input: 'Temuan objektif dan konteks WO/QC',
      process: 'Tentukan prioritas (mis. Availability di B atau Quality di C) tanpa melampaui wewenang intern.',
      output: 'Ringkasan siap diskusi bersama leader dan pembimbing.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Pada Skenario B (High Downtime), fokus energi pada rincian 115 menit downtime (58 mnt sensor stop, 37 mnt tunggu part/teknisi, 20 mnt setel ulang) dan tindak lanjut WO-SIM-001.',
    'Pada Skenario C (High Defect Rate), angka Actual 476 terlihat aman, tetapi Good Output hanya 435 — memetakan Pareto membantu mengarahkan tim QC ke 22 unit celah gasket miring.',
    'Memeriksa selisih per jam mencegah rata-rata harian menyembunyikan jam kritis tempat masalah benar-benar terjadi.',
  ],
  panasonicContext: {
    generalNote:
      'Seluruh angka pada simulasi dashboard (Target 500 vs 420, rincian downtime, dan defect) adalah data sintetis untuk latihan analisis Production Engineering.',
    limitationNote:
      'Data ini bukan catatan produksi aktual PT Panasonic Manufacturing Indonesia dan tidak mencerminkan target atau performa lini sebenarnya.',
  },
  defects: [
    {
      name: 'Menebak OEE Tanpa Data Lengkap atau Hanya Membaca Actual',
      appearance: 'Laporan menyebut OEE = Achievement (84%) atau menyatakan Skenario C aman karena Actual 95,2%.',
      causes: 'Tidak memeriksa apakah Planned Production Time & Ideal CT tersedia, serta mengabaikan pengurangan Defect.',
      impact: 'Pembimbing menerima informasi keliru dan fokus perbaikan meleset dari kerugian terbesar.',
      inspection: 'Cek dua hal: apakah data input OEE lengkap, dan berapa selisih Target vs Good Output.',
      prevention: 'Tulis eksplisit data yang belum tersedia dan selalu sertakan Good Output berdampingan dengan Actual.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Dashboard bukan pajangan angka — nilainya muncul saat PE mampu menghubungkan deviasi ke sumber kerugian utama (Availability vs Quality) secara jujur dan faktual.',
    pillars: [
      {
        label: 'No Guessing Rule',
        insight: 'Jika data pembagi OEE belum ada, minta ke leader/PPIC daripada mengisi angka tebakan.',
      },
      {
        label: 'Paired Metrics',
        insight: 'Selalu baca Achievement bersama Defect Rate dan Downtime agar gambar tidak menipu.',
      },
    ],
    scenario: {
      title: 'Debrief Kasus Utama: Shift A 500 vs 420',
      situation:
        'Actual Output 420 unit (Achievement 84,0%), Defect 18 unit (4,29%), Downtime 65 menit, sedangkan Planned Time dan Ideal CT belum tertera.',
      steps: [
        'Hitung Good Output = 420 − 18 = 402 unit (defisit efektif −98 unit baik).',
        'Catat dua penurunan jam terbesar: 10:00 (30 mnt sensor conveyor) dan 13:00 (20 mnt tunggu foaming).',
        'Laporkan fakta tersebut beserta permintaan data OEE kepada leader/PPIC dan pembimbing — tanpa menyetel mesin sendiri.',
      ],
    },
  },
  guidedPractice: {
    title: 'Simulasi & Debrief: Production Control Dashboard',
    instruction:
      'Selesaikan eksplorasi pada simulasi dashboard terlebih dahulu, kemudian jawab dua pertanyaan debrief berbasis data skenario.',
    steps: [
      {
        kind: 'confirm',
        id: 'gp-l5-01-sim',
        prompt:
          'Buka simulasi Production Control Dashboard dan telusuri Skenario A, B, serta C (termasuk rincian per jam dan tab data tambahan).',
        simulationRoute: '/work-simulation/dashboard',
        simulationLabel: 'Buka Simulasi Dashboard',
        simulationKey: 'dashboard',
        checklist: [
          'Bandingkan Target, Actual, Good Output, dan Defect Rate pada Skenario A, B, dan C.',
          'Identifikasi data apa yang belum tersedia pada Skenario A Shift A sebelum menghitung OEE.',
          'Catat jam terjadinya lonjakan downtime terbesar di Skenario A dan perubahan batch pada Skenario C.',
        ],
        reflectionPrompt:
          'Dari ketiga skenario, mana yang paling mudah menipu pembaca jika hanya melihat angka Achievement Rate? Jelaskan singkat.',
      },
      {
        kind: 'choice',
        id: 'gp-l5-01-q1',
        prompt:
          'Pada Skenario A Shift A (Target 500, Actual 420, Defect 18, Planned Time & Ideal CT belum tersedia), tindakan PE Intern yang paling tepat adalah?',
        options: [
          {
            id: 'a',
            label: 'Langsung menulis OEE = 84% karena Achievement Rate bernilai 84%.',
            feedback:
              'Keliru. Achievement tidak sama dengan OEE, dan mengarang OEE tanpa Planned Time serta Ideal CT melanggar integritas data.',
          },
          {
            id: 'b',
            label: 'Melaporkan Achievement 84% (Good Output 402, −98 unit baik), menandai data OEE belum lengkap, lalu meminta kelengkapan ke leader/PPIC.',
            feedback:
              'Tepat! Jujur tentang keterbatasan data dan memisahkan Good Output adalah praktik PE Intern yang profesional.',
          },
          {
            id: 'c',
            label: 'Mengubah setting kecepatan conveyor sendiri agar kekurangan −80 unit cepat terkejar.',
            feedback:
              'Tidak aman dan melanggar batas kewenangan PE Intern.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'gp-l5-01-q2',
        prompt:
          'Pada Skenario C (Target 500, Actual 476, Defect 41, Downtime hanya 18 mnt), apa fokus penelusuran terbaik?',
        options: [
          {
            id: 'a',
            label: 'Meminta standar inspeksi dilonggarkan agar Good Output terlihat mendekati 476.',
            feedback:
              'Berbahaya bagi kualitas pelanggan dan tidak menyelesaikan akar masalah cacat gasket.',
          },
          {
            id: 'b',
            label: 'Memetakan Pareto defect (gasket miring 22 unit / 54%) dan melacak waktu mulai lonjakan (pukul 11:00 setelah ganti batch) bersama QC.',
            feedback:
              'Tepat! Data menunjukkan kerugian terbesar ada pada Quality setelah pergantian batch pintu.',
          },
          {
            id: 'c',
            label: 'Menyatakan performa shift sudah sangat baik karena downtime hanya 18 menit.',
            feedback:
              'Kurang tepat. Good Output sebenarnya hanya 435 unit (−65 unit layak kirim).',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Selalu hitung Good Output (Actual − Defect) selain Achievement Rate agar dampak cacat tidak tersembunyi.',
    'Jangan menebak OEE ketika Planned Production Time atau Ideal Cycle Time belum tersedia.',
    'Skenario B menuntut fokus Availability (downtime & WO), sedangkan Skenario C menuntut fokus Quality (Pareto & batch).',
    'Setiap rekomendasi PE Intern harus berbasis bukti terverifikasi dan dikonfirmasi kepada pembimbing.',
  ],
};

export default content;

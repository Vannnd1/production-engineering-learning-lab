import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-03',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'cycle-takt-lead',
  diagramCaption:
    'Bandingkan kecepatan aktual stasiun (Cycle Time), irama permintaan pelanggan (Takt Time), dan waktu total awal–akhir (Lead Time).',
  visualGallery: [
    {
      key: 'cycle-takt-lead',
      label: 'Timeline CT vs TT vs LT',
      caption: 'Pastikan satuan selalu seragam (menit dengan menit atau detik dengan detik) saat membandingkan CT dan TT.',
    },
  ],
  tldr: [
    'Cycle Time (CT) adalah kecepatan aktual menyelesaikan 1 unit; diukur di lantai pabrik.',
    'Takt Time (TT) adalah ritme permintaan pelanggan (Available Time ÷ Demand); dihitung dari jadwal.',
    'Lead Time (LT) adalah total waktu dari bahan masuk hingga produk selesai termasuk antrean (Little’s Law: WIP ÷ Throughput).',
  ],
  analogy: {
    title: 'Kedai Kopi Saat Jam Ramai',
    text: 'Dalam 60 menit datang 30 pembeli, jadi barista harus menghasilkan 1 kopi tiap 2 menit (Takt Time). Jika mesin espresso butuh 2,5 menit (CT > TT), antrean pasti memanjang! Total waktu pembeli sejak antre sampai memegang kopi adalah Lead Time.',
  },
  objectives: [
    'Membedakan fungsi dan cara memperoleh Cycle Time, Takt Time, serta Lead Time.',
    'Menghitung ketiga metrik waktu tersebut dengan konversi satuan menit ↔ detik yang benar.',
    'Menilai apakah lini sanggup memenuhi target permintaan dengan aturan emas CT ≤ TT.',
  ],
  introduction: [
    'Tiga metrik waktu ini paling sering muncul dalam evaluasi produksi harian maupun wawancara magang Production Engineering. Memahami perbedaannya membantu Anda langsung tahu apakah masalah berada di kecepatan mesin, target terlalu padat, atau antrean WIP.',
  ],
  glossary: [
    {
      term: 'Cycle Time (CT)',
      idMeaning: 'Waktu aktual rata-rata yang dibutuhkan proses untuk menghasilkan 1 unit produk.',
      example: '420 menit menghasilkan 420 unit → CT = 1,0 mnt/unit (60 dtk/unit).',
    },
    {
      term: 'Takt Time (TT)',
      idMeaning: 'Batas waktu maksimum per unit agar permintaan pelanggan terpenuhi pada waktu kerja tersedia.',
      example: '450 menit ÷ 300 unit = 1,5 mnt/unit (90 dtk/unit).',
    },
    {
      term: 'Lead Time (LT)',
      idMeaning: 'Total durasi satu unit menempuh lini dari awal sampai selesai, termasuk seluruh waktu antre.',
      example: '60 unit WIP ÷ 20 unit/jam = 3,0 jam.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Aturan Emas: CT ≤ TT & Disiplin Satuan',
      paragraphs: [
        'Takt Time tidak diukur dengan stopwatch — ia dihitung dari Available Time ÷ Customer Demand. Cycle Time-lah yang diukur dari proses aktual. Jika CT ≤ TT, lini memiliki kapasitas cukup memenuhi permintaan; jika CT > TT, target pasti meleset tanpa perbaikan proses atau penyesuaian kapasitas.',
        'Kesalahan paling umum pemula adalah membandingkan waktu tersedia dalam menit langsung dengan CT dalam detik. Selalu konversikan dulu (1 menit = 60 detik) sebelum membagi atau membandingkan.',
      ],
      comparisonTable: {
        headers: ['Metrik', 'Cara Didapat', 'Makna Praktis'],
        rows: [
          ['Cycle Time (CT)', 'Diukur di proses / waktu ÷ unit', 'Seberapa cepat kita SAAT INI'],
          ['Takt Time (TT)', 'Dihitung dari waktu ÷ demand', 'Seberapa cepat kita HARUS bekerja'],
          ['Lead Time (LT)', 'Total awal–akhir (atau WIP ÷ Throughput)', 'Berapa lama 1 unit selesai total'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Samakan Satuan Waktu',
      input: 'Available Time (mnt) & data observasi (dtk)',
      process: 'Konversikan seluruh waktu ke satu satuan seragam (detik atau menit).',
      output: 'Parameter hitung bebas galat satuan.',
    },
    {
      step: '2',
      title: 'Hitung & Bandingkan CT vs TT',
      input: 'Nilai CT aktual dan TT',
      process: 'Cek apakah CT ≤ TT dan hitung Lead Time untuk melihat panjang antrean.',
      output: 'Status kesiapan lini terhadap permintaan.',
    },
  ],
  machines: [],
  formulas: [
    {
      name: 'Cycle Time (CT)',
      expression: 'Waktu Aktual Proses ÷ Jumlah Unit',
      variables: ['Waktu Aktual Proses = durasi kerja bersih proses', 'Jumlah Unit = output unit selama durasi tersebut'],
      unitNote: 'Satuan: menit/unit atau detik/unit (× 60 dari menit).',
    },
    {
      name: 'Takt Time (TT)',
      expression: 'Available Production Time ÷ Customer Demand',
      variables: ['Available Production Time = waktu kerja tersedia (tidak termasuk istirahat resmi)', 'Customer Demand = target unit permintaan'],
      unitNote: 'Samakan satuan waktu sebelum membandingkan dengan CT.',
    },
    {
      name: 'Lead Time (LT)',
      expression: 'WIP ÷ Throughput (Little’s Law)',
      variables: ['WIP = jumlah unit sedang berada dalam proses/antrean', 'Throughput = kecepatan keluar unit per jam/hari'],
      unitNote: 'Satuan: jam atau hari mengikuti satuan Throughput.',
    },
  ],
  workedExample: {
    title: 'Contoh Kasus Lengkap: CT, TT, dan LT',
    given: [
      'Waktu Aktual = 420 menit untuk 420 unit',
      'Available Production Time = 450 menit, Demand = 300 unit',
      'Rata-rata WIP = 60 unit, Throughput = 20 unit/jam',
    ],
    steps: [
      'CT = 420 mnt ÷ 420 unit = 1,0 mnt/unit = 60 dtk/unit.',
      'TT = 450 mnt ÷ 300 unit = 1,5 mnt/unit = 90 dtk/unit.',
      'Evaluasi: CT (60 dtk) ≤ TT (90 dtk) → lini sanggup mengejar permintaan 300 unit/shift.',
      'LT = 60 unit ÷ 20 unit/jam = 3,0 jam.',
    ],
    result: 'CT = 1,0 mnt/unit (60 dtk/unit); TT = 1,5 mnt/unit (90 dtk/unit); LT = 3,0 jam.',
  },
  inlineCalculator: 'ct-tt-lt',
  industrialApplication: [
    'Menentukan ritme lini perakitan harian setiap kali target permintaan pelanggan berubah.',
    'Mendeteksi apakah keterlambatan terjadi karena proses melambat (CT naik) atau antrean membengkak (WIP tinggi menaikkan LT).',
    'Mengambil minimal 10–20 sampel waktu saat melakukan time study agar angka CT mewakili kondisi nyata, bukan satu kali kebetulan.',
  ],
  panasonicContext: {
    generalNote:
      'Definisi Takt Time, Cycle Time, dan Lead Time adalah standar Lean Manufacturing global. Angka contoh bersifat edukatif.',
  },
  defects: [
    {
      name: 'Salah Konversi Satuan Menit vs Detik',
      appearance: 'Rekomendasi kapasitas meleset 60× lipat dan terasa tidak masuk akal.',
      causes: 'Membandingkan TT dalam menit langsung dengan CT dalam detik tanpa konversi.',
      impact: 'Kesalahan penentuan kebutuhan operator atau jam lembur.',
      inspection: 'Periksa kembali label satuan pada setiap baris perhitungan.',
      prevention: 'Selalu tulis satuan (mnt, dtk, unit) tepat di samping angka dan uji dengan kalkulator di bawah.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Tiga angka waktu ini adalah bahasa bersama antara perencana jadwal (PPIC), lini produksi, dan manajemen. Selalu pastikan satuannya sama sebelum menyimpulkan.',
    coreQuestions: {
      howItWorks: 'CT mengukur kecepatan aktual; TT menetapkan batas irama permintaan; LT merangkum total durasi perjalanan produk.',
      potentialIssues: 'CT > TT memicu defisit output, sedangkan salah satuan dan sampel tunggal mengacaukan analisis.',
      howPeEvaluates: 'Membandingkan CT aktual terhadap TT dan melacak tren LT melalui pengamatan WIP.',
    },
    pillars: [
      { label: 'CT ≤ TT', insight: 'Syarat dasar agar lini mampu memenuhi permintaan tepat waktu.' },
      { label: 'Unit Hygiene', insight: 'Samakan detik dengan detik sebelum membandingkan angka.' },
      { label: 'Multi-Sample', insight: 'Ukur CT berulang kali agar variasi alami ikut terlihat.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Demand Naik dari 300 ke 540 Unit/Shift',
      situation: 'Available Time tetap 450 menit (27.000 detik), sedangkan CT stasiun terlama saat ini 55 detik/unit.',
      steps: [
        'Hitung Takt Time baru: 27.000 dtk ÷ 540 unit = 50 dtk/unit.',
        'Bandingkan: CT aktual (55 dtk) > TT baru (50 dtk) → defisit 5 detik per unit.',
        'Usulkan analisis keseimbangan ulang (Line Balancing) atau pemangkasan gerak tak perlu di stasiun 55 dtk.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Konversi & Evaluasi Waktu Produksi',
    instruction: 'Selesaikan hitungan waktu berikut dengan satuan yang diminta.',
    steps: [
      {
        kind: 'numeric',
        id: 'l3-03-p1',
        prompt: 'Available Production Time satu shift adalah 450 menit dan Customer Demand 500 unit. Berapa Takt Time dalam satuan DETIK per unit?',
        answer: 54,
        tolerance: 0.5,
        unit: 'dtk/unit',
        hint: 'Konversi dulu 450 menit ke detik (× 60), lalu bagi dengan 500 unit.',
        solution: [
          'Available Time = 450 × 60 = 27.000 detik.',
          'Takt Time = 27.000 ÷ 500 = 54 detik/unit.',
        ],
      },
      {
        kind: 'choice',
        id: 'l3-03-p2',
        prompt: 'Jika hasil Takt Time adalah 54 dtk/unit sementara Cycle Time aktual stasiun terlama 60 dtk/unit, apa kesimpulan yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Lini aman karena angka 60 lebih besar dari 54',
            feedback: 'Keliru. Cycle Time lebih besar berarti proses LEBIH LAMBAT dari ritme yang dibutuhkan.',
          },
          {
            id: 'b',
            label: 'Lini tidak sanggup memenuhi target tanpa perbaikan karena CT > TT',
            feedback: 'Tepat! Dalam 27.000 detik lini maksimal menghasilkan 27.000 ÷ 60 = 450 unit (kurang 50 unit dari target 500).',
          },
          {
            id: 'c',
            label: 'Turunkan standar QC agar Cycle Time otomatis turun',
            feedback: 'Tidak boleh! Keselamatan dan kualitas (SQ) selalu lebih utama dari kecepatan.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'numeric',
        id: 'l3-03-p3',
        prompt: 'Rata-rata WIP di area perakitan adalah 45 unit dan throughput lini 15 unit/jam. Berapa estimasi Lead Time dalam JAM?',
        answer: 3,
        tolerance: 0.1,
        unit: 'jam',
        hint: 'Gunakan Little’s Law: Lead Time = WIP ÷ Throughput.',
        solution: [
          'Lead Time = 45 unit ÷ 15 unit/jam = 3,0 jam.',
        ],
      },
    ],
  },
  takeaways: [
    'Cycle Time = kecepatan aktual (diukur); Takt Time = ritme permintaan (dihitung); Lead Time = total waktu awal–akhir.',
    'Selalu konversi menit ↔ detik sebelum membandingkan CT dan TT.',
    'Syarat dasar memenuhi permintaan adalah Cycle Time ≤ Takt Time.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Mengapa Lead Time satu produk bisa mencapai 3 jam padahal jumlah seluruh Cycle Time kerjanya kurang dari 45 menit?',
      hint: 'Sebagian besar Lead Time berasal dari waktu tunggu di antrean WIP antar stasiun.',
    },
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-08',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'oee-dashboard',
  diagramCaption:
    'OEE mengalikan tiga faktor kerugian utama — Availability × Performance × Quality — untuk melihat seberapa efektif waktu terjadwal menghasilkan unit baik.',
  visualGallery: [
    {
      key: 'oee-dashboard',
      label: 'Dashboard OEE (A × P × Q)',
      caption: 'Contoh kasus: A = 85,6% × P = 90,9% × Q = 95,7% = OEE 74,4%.',
    },
  ],
  tldr: [
    'OEE (Overall Equipment Effectiveness) = Availability × Performance × Quality — dikalikan dalam desimal, bukan dirata-rata!',
    'OEE ≠ Production Achievement: Achievement membandingkan aktual vs target, sedangkan OEE mengukur efektivitas mesin terhadap kapasitas ideal.',
    'Selalu bedah ketiga komponen (A, P, Q) secara terpisah untuk menemukan kebocoran terbesar (Six Big Losses).',
  ],
  analogy: {
    title: 'Rapor Nilai Gabungan: Hadir × Kecepatan × Akurasi',
    text: 'Bayangkan sebuah mesin mengikuti ujian selama 1 shift: berapa persen waktu ia benar-benar hadir kerja tanpa mogok (Availability), seberapa cepat ia bekerja dibanding kecepatan idealnya (Performance), dan berapa persen hasilnya benar tanpa cacat (Quality). Kalikan ketiganya — itulah OEE!',
  },
  relatedLab: {
    label: 'LAB-04 Kalkulator OEE Interaktif',
    to: '/interactive-lab/oee-calculator',
    description: 'Uji berbagai skenario downtime, kecepatan, dan defect lalu lihat langsung grafik A, P, Q, dan OEE.',
  },
  objectives: [
    'Menghitung Availability, Performance, Quality, dan OEE dengan satuan waktu yang konsisten.',
    'Membedakan OEE dari Production Achievement agar tidak salah tafsir di laporan shift.',
    'Menentukan prioritas perbaikan pertama berdasarkan komponen A, P, atau Q terendah dan Six Big Losses.',
  ],
  introduction: [
    'OEE adalah salah satu indikator paling populer di lantai pabrik modern. Karena sifatnya yang multiplikatif (A × P × Q), tiga skor yang terdengar "lumayan bagus" seperti 90% × 90% × 90% ternyata hanya menghasilkan OEE 72,9%!',
  ],
  glossary: [
    {
      term: 'Availability (A)',
      idMeaning: 'Operating Time ÷ Planned Production Time. Mengukur kerugian waktu berhenti (breakdown, changeover).',
      example: '385 ÷ 450 = 85,6%.',
    },
    {
      term: 'Performance (P)',
      idMeaning: '(Ideal Cycle Time × Total Count) ÷ Operating Time. Mengukur kerugian kecepatan lambat dan minor stops.',
      example: '(50 × 420) ÷ (385 × 60) = 90,9%.',
    },
    {
      term: 'Quality (Q)',
      idMeaning: 'Good Output ÷ Total Count. Mengukur kerugian produk cacat (scrap/rework).',
      example: '402 ÷ 420 = 95,7%.',
    },
    {
      term: 'Six Big Losses',
      idMeaning: 'Enam sumber kerugian OEE: Breakdown & Setup (A), Minor Stops & Reduced Speed (P), Process Defects & Startup Rejects (Q).',
      example: 'Memetakan masalah ke salah satu dari 6 kerugian mempermudah pemilihan tim perbaikan.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'OEE ≠ Production Achievement & Mengapa Tidak Boleh Membulatkan Terlalu Dini',
      paragraphs: [
        'Production Achievement hanya menjawab "berapa % target tercapai" (misal 420 ÷ 500 = 84,0%). Sementara OEE menjawab "berapa % waktu terjadwal yang benar-benar berubah menjadi unit baik pada kecepatan ideal" (74,4%).',
        'Saat menghitung OEE manual, gunakan pecahan atau minimal 4 angka desimal pada A, P, dan Q sebelum mengalikannya agar hasil akhir tidak meleset akibat pembulatan dini. Trik cek cepat: (Good Output × Ideal CT) ÷ Planned Time harus menghasilkan angka OEE yang sama persis!',
      ],
      comparisonTable: {
        headers: ['Komponen', 'Six Big Losses Terkait', 'Fokus Investigasi PE'],
        rows: [
          ['Availability (A)', 'Breakdown, Setup/Changeover', 'Downtime & koordinasi Maintenance'],
          ['Performance (P)', 'Minor stops, Reduced speed', 'Kecepatan mesin & sensor macet singkat'],
          ['Quality (Q)', 'Process defects, Startup rejects', 'Akar cacat & koordinasi QC'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Kumpulkan & Validasi 6 Input Dasar',
      input: 'Planned Time, Downtime, Ideal CT, Total Count, Defect',
      process: 'Pastikan Good = Total − Defect dan samakan satuan waktu (detik atau menit).',
      output: 'Dataset shift bersih dan terverifikasi.',
    },
    {
      step: '2',
      title: 'Hitung A, P, Q, lalu OEE',
      input: 'Data valid',
      process: 'Hitung masing-masing faktor lalu kalikan dalam desimal dan tandai skor terendah.',
      output: 'Skor OEE dan arah perbaikan pertama.',
    },
  ],
  machines: [],
  formulas: [
    {
      name: 'Availability (A)',
      expression: '(Operating Time ÷ Planned Production Time) × 100%',
      variables: ['Operating Time = Planned Production Time − Downtime'],
      unitNote: 'Samakan satuan waktu (menit atau detik).',
    },
    {
      name: 'Performance (P)',
      expression: '(Ideal CT × Total Count) ÷ Operating Time × 100%',
      variables: ['Ideal CT = waktu siklus ideal (detik/unit)', 'Total Count = seluruh unit diproduksi (baik + cacat)'],
      unitNote: 'Konversi Operating Time ke detik (× 60) bila Ideal CT dalam detik.',
    },
    {
      name: 'Quality (Q)',
      expression: '(Good Output ÷ Total Count) × 100%',
      variables: ['Good Output = Total Count − Defect'],
      unitNote: 'Hasil dalam persen (%).',
    },
    {
      name: 'OEE',
      expression: 'A × P × Q',
      variables: ['Kalikan A, P, dan Q dalam bentuk desimal (mis. 0,8556 × 0,9091 × 0,9571)'],
      unitNote: 'Cek cepat: (Good Output × Ideal CT) ÷ Planned Time.',
    },
  ],
  workedExample: {
    title: 'Contoh Kasus Lengkap OEE Shift (74,4%)',
    given: [
      'Planned Production Time = 450 menit, Downtime = 65 menit',
      'Ideal Cycle Time = 50 detik/unit',
      'Actual Total Count = 420 unit, Defect = 18 unit',
    ],
    steps: [
      'Operating Time = 450 − 65 = 385 menit (= 385 × 60 = 23.100 detik).',
      'Good Output = 420 − 18 = 402 unit.',
      'Availability (A) = 385 ÷ 450 = 0,8556 (85,6%).',
      'Performance (P) = (50 × 420) ÷ 23.100 = 21.000 ÷ 23.100 = 0,9091 (90,9%).',
      'Quality (Q) = 402 ÷ 420 = 0,9571 (95,7%).',
      'OEE = (385 ÷ 450) × (21.000 ÷ 23.100) × (402 ÷ 420) = 67 ÷ 90 = 0,7444 → 74,4%.',
      'Cek cepat: (402 × 50) ÷ (450 × 60) = 20.100 ÷ 27.000 = 74,4%! Komponen terendah adalah Availability (85,6%).',
    ],
    result: 'A = 85,6%, P = 90,9%, Q = 95,7%, OEE = 74,4%.',
    calculatorLink: {
      label: 'Buka LAB-04 Kalkulator OEE',
      to: '/interactive-lab/oee-calculator',
    },
  },
  inlineCalculator: 'oee',
  industrialApplication: [
    'Membandingkan penyebab kerugian antar lini: lini dengan A rendah ditangani bersama Maintenance, sementara Q rendah bersama QC.',
    'Mendeteksi kesalahan data bila Performance muncul di atas 100% (tanda Ideal CT terlalu longgar atau salah catat unit/waktu).',
    'Menghindari manipulasi target karena OEE berpijak pada Ideal CT dan waktu tersedia nyata.',
  ],
  panasonicContext: {
    generalNote:
      'Angka contoh 74,4% serta standar umum TPM/OEE merupakan referensi teori manufaktur umum, BUKAN data OEE aktual PMI.',
  },
  defects: [
    {
      name: 'Performance Muncul > 100% atau Ideal CT Diperlambat',
      appearance: 'OEE tampak tinggi secara kosmetik, padahal target pengiriman tetap tidak tercapai.',
      causes: 'Ideal CT yang dipakai terlalu lambat dibanding kemampuan asli mesin, atau ada kesalahan pencatatan jumlah unit/downtime.',
      impact: 'Kerugian kecepatan dan minor stops menjadi tersembunyi.',
      inspection: 'Audit kembali definisi Ideal CT dan cocokkan total count dengan data QC.',
      prevention: 'Gunakan definisi baku dan validasi seluruh input sebelum melaporkan OEE.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Satu angka OEE tunggal (74,4%) belum memberi tahu langkah berikutnya — ketiga pecahannya (A, P, Q) lah yang menunjuk langsung ke mana fokus perbaikan harus diarahkan.',
    coreQuestions: {
      howItWorks: 'OEE mengalikan Availability, Performance, dan Quality untuk mengukur efektivitas waktu terjadwal menghasilkan produk baik.',
      potentialIssues: 'Kerugian downtime (A), gerak lambat/minor stops (P), produk cacat (Q), atau salah input Ideal CT.',
      howPeEvaluates: 'Memecah OEE ke A–P–Q menggunakan kalkulator/LAB-04 lalu menyelidiki faktor dengan skor terendah.',
    },
    pillars: [
      { label: 'Multiply Effect', insight: '90% × 90% × 90% bukan 90%, melainkan 72,9%.' },
      { label: 'OEE ≠ Achievement', insight: 'Achievement membandingkan target; OEE menilai efektivitas aset.' },
      { label: 'Lowest First', insight: 'Arahkan investigasi awal pada komponen terendah di antara A, P, dan Q.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Dua Mesin Sama-Sama Ber-OEE ~70%',
      situation: 'Mesin A memiliki Availability 75% (banyak breakdown), sedangkan Mesin B memiliki Quality 78% (banyak reject).',
      steps: [
        'Jangan memberikan rekomendasi yang sama untuk keduanya meski skor OEE totalnya mirip.',
        'Untuk Mesin A, telusuri Pareto downtime bersama tim Maintenance.',
        'Untuk Mesin B, telusuri jenis cacat terbesar bersama tim QC.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Menghitung & Membaca OEE',
    instruction: 'Selesaikan perhitungan komponen OEE dan tafsirkan hasilnya.',
    steps: [
      {
        kind: 'numeric',
        id: 'l3-08-p1',
        prompt: 'Diketahui Availability = 80%, Performance = 90%, dan Quality = 95%. Berapa nilai OEE (%) mesin tersebut?',
        answer: 68.4,
        tolerance: 0.5,
        unit: '%',
        hint: 'Kalikan dalam desimal: 0,80 × 0,90 × 0,95 lalu ubah ke persen.',
        solution: [
          'OEE = 0,80 × 0,90 × 0,95',
          '0,80 × 0,90 = 0,72',
          '0,72 × 0,95 = 0,684 → 68,4%.',
        ],
      },
      {
        kind: 'numeric',
        id: 'l3-08-p2',
        prompt: 'Sebuah mesin memproduksi 400 total unit dengan 20 unit defect. Berapa nilai Quality (%) untuk perhitungan OEE?',
        answer: 95,
        tolerance: 0.5,
        unit: '%',
        hint: 'Good Output = 400 − 20. Lalu bagi dengan Total Count (400) × 100%.',
        solution: [
          'Good Output = 400 − 20 = 380 unit.',
          'Quality = (380 ÷ 400) × 100% = 95,0%.',
        ],
      },
      {
        kind: 'choice',
        id: 'l3-08-p3',
        prompt: 'Pada contoh shift (A = 85,6%, P = 90,9%, Q = 95,7%, OEE = 74,4%), faktor mana yang memberi peluang perbaikan terbesar terlebih dahulu?',
        options: [
          {
            id: 'a',
            label: 'Availability (85,6%) — selidiki penyebab 65 menit downtime',
            feedback: 'Benar! Availability adalah komponen terendah sehingga mengurangi downtime memberi dampak OEE paling besar.',
          },
          {
            id: 'b',
            label: 'Quality (95,7%) saja karena pasti paling penting',
            feedback: 'Kualitas memang penting, namun pada data ini ruang kerugian terbesar secara angka berada pada Availability (14,4% hilang).',
          },
          {
            id: 'c',
            label: 'Tidak perlu diperbaiki karena rata-rata A, P, Q sudah di atas 90%',
            feedback: 'Keliru! OEE dihitung dengan perkalian (74,4%), bukan rata-rata aritmetika.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'OEE = Availability × Performance × Quality (dikalikan dalam desimal, bukan dirata-rata).',
    'OEE berbeda dari Production Achievement karena mengukur efektivitas terhadap kondisi ideal.',
    'Selalu pecah kembali OEE ke A, P, dan Q untuk menemukan prioritas perbaikan dari Six Big Losses.',
  ],
  knowledgePreview: [
    {
      kind: 'Diagnosis',
      question: 'Mengapa Performance sebesar 108% di Kalkulator OEE menjadi tanda peringatan untuk memeriksa ulang data?',
      hint: 'Kemungkinan Ideal Cycle Time yang dimasukkan terlalu lambat atau ada kesalahan pencatatan jumlah unit/Operating Time.',
    },
  ],
};

export default content;

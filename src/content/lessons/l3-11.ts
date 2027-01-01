import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-11',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'kaizen-pdca',
  diagramCaption:
    'Kaizen menjalankan perbaikan kecil berkelanjutan secara disiplin melalui siklus Plan → Do → Check → Act lalu standarisasi.',
  visualGallery: [
    {
      key: 'kaizen-pdca',
      label: 'Kaizen & Siklus PDCA',
      caption: 'Plan (baseline & rencana) → Do (uji coba aman) → Check (ukur before/after) → Act (standarisasi).',
    },
  ],
  tldr: [
    'Kaizen berfokus pada perbaikan kecil berkelanjutan yang cepat diuji, rendah biaya, dan nyata dampaknya di lantai kerja.',
    'Siklus PDCA (Plan–Do–Check–Act) memastikan ide diuji berbasis data awal dan dibandingkan hasilnya sebelum dibakukan.',
    'Tanpa tahap Check (bukti angka) dan Act (standarisasi), perbaikan mudah kembali ke kebiasaan lama dalam hitungan minggu.',
  ],
  analogy: {
    title: 'Merapikan Meja Kerja Selangkah demi Selangkah',
    text: 'Alih-alih menunggu renovasi besar setahun sekali, Kaizen seperti menggeser tempat pulpen 20 cm lebih dekat hari ini, mengukur apakah pekerjaan terasa lebih cepat, lalu menempelkan tanda posisi tetap supaya tetap rapi besok dan seterusnya.',
  },
  relatedLab: {
    label: 'PE Improvement Simulator',
    to: '/improvement-simulator',
    description: 'Simulasikan seluruh alur perbaikan from baseline hingga evaluasi before/after pada beberapa skenario lini.',
  },
  objectives: [
    'Menjelaskan filosofi Kaizen dan mengapa perbaikan kecil yang tuntas sangat bernilai di pabrik.',
    'Menguraikan keempat tahap siklus PDCA beserta risiko jika satu tahap dilewati.',
    'Menghubungkan hasil evaluasi perbaikan dengan kerangka SQCD dan standarisasi kerja.',
  ],
  introduction: [
    'Setelah memahami aliran produksi, metrik waktu, bottleneck, OEE, dan Root Cause Analysis, langkah terakhir di Level 3 adalah mengubah temuan data menjadi perbaikan nyata yang bisa bertahan jangka panjang.',
  ],
  glossary: [
    {
      term: 'Kaizen',
      idMeaning: 'Perubahan menuju lebih baik — filosofi perbaikan kecil berkelanjutan oleh seluruh tim.',
      example: 'Menata ulang posisi baki sekrup agar menghemat 3 detik/unit di stasiun bottleneck.',
    },
    {
      term: 'PDCA',
      idMeaning: 'Plan (rencana berbasis data awal), Do (uji coba terkendali), Check (ukur hasil before/after), Act (standarisasi & tindak lanjut).',
      example: 'Tahap Act menjaga agar hasil baik tidak merosot kembali ke kebiasaan lama.',
    },
    {
      term: 'Standarisasi',
      idMeaning: 'Membakukan cara kerja baru yang terbukti berhasil ke dalam instruksi kerja, checklist, atau penanda visual.',
      example: 'Memasang garis batas posisi komponen dan memperbarui lembar kerja standar.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Empat Tahap PDCA & Pertanyaan Kuncinya',
      paragraphs: [
        'Setiap proyek mini magang Production Engineering biasanya jauh lebih meyakinkan bila dirangkai rapi mengikuti empat langkah PDCA:',
      ],
      comparisonTable: {
        headers: ['Tahap', 'Aktivitas Utama', 'Pertanyaan Kunci'],
        rows: [
          ['Plan', 'Kumpulkan baseline data & analisis akar masalah', 'Apa angkanya sekarang dan target perbaikannya?'],
          ['Do', 'Jalankan uji coba skala kecil atas izin pembimbing', 'Apakah uji coba aman dan sesuai rencana?'],
          ['Check', 'Bandingkan data sebelum vs sesudah (SQCD)', 'Apakah metrik benar-benar membaik tanpa efek samping?'],
          ['Act', 'Standarisasi bila berhasil; revisi bila belum tercapai', 'Bagaimana memastikan hasil baik ini bertahan?'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Identifikasi & Plan',
      input: 'Temuan observasi atau Pareto/RCA',
      process: 'Catat angka awal (baseline), risiko keselamatan, dan usulan perubahan sederhana.',
      output: 'Proposal Kaizen singkat berbasis data.',
    },
    {
      step: '2',
      title: 'Do & Check',
      input: 'Persetujuan supervisor/pembimbing',
      process: 'Uji perubahan pada lingkup terbatas lalu ukur ulang hasilnya.',
      output: 'Bukti kuantitatif before vs after.',
    },
    {
      step: '3',
      title: 'Act (Standarisasi)',
      input: 'Hasil terbukti positif pada SQCD',
      process: 'Dokumentasikan menjadi standar baru dan jadwalkan pengecekan ulang 2–4 minggu kemudian.',
      output: 'Perbaikan stabil dan berkelanjutan.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Menyusun laporan proyek mini magang berformat 1–4 halaman: Baseline → RCA → Uji Coba → Before/After.',
    'Memilih ide Kaizen yang menyentuh stasiun bottleneck karena setiap detik yang dihemat berdampak ke output seluruh lini.',
    'Meninjau kembali area kerja 2–4 minggu pasca-perbaikan untuk memastikan standar baru tetap dijalankan.',
  ],
  panasonicContext: {
    generalNote:
      'Filosofi Kaizen dan siklus PDCA merupakan praktik manajemen kualitas manufaktur internasional yang berlaku lintas industri.',
  },
  defects: [
    {
      name: 'Melewati Tahap Plan atau Check–Act',
      appearance: 'Perubahan diterapkan terburu-buru lalu perlahan kembali ke cara lama dalam beberapa minggu.',
      causes: 'Tidak mencatat baseline data di awal, tidak mengukur dampak nyata, dan tidak memperbarui standar kerja.',
      impact: 'Tidak bisa membuktikan keberhasilan perbaikan dan usaha tim terbuang.',
      inspection: 'Audit apakah ada angka before/after dan pembaruan dokumen/visual kerja.',
      prevention: 'Lengkapi seluruh putaran P → D → C → A secara berurutan.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Kaizen adalah titik temu seluruh fondasi Level 3: data aliran, waktu, bottleneck, OEE, KPI berpasangan, dan RCA akhirnya bermuara pada satu perbaikan kecil yang teruji, aman, dan terstandar.',
    coreQuestions: {
      howItWorks: 'Perbaikan kecil berkelanjutan diuji lewat siklus Plan → Do → Check → Act hingga menjadi standar baru.',
      potentialIssues: 'Berubah tanpa baseline data, tidak dievaluasi dampaknya, atau tidak distandarkan sehingga kambuh.',
      howPeEvaluates: 'Membandingkan metrik before vs after pada pilar SQCD dan memeriksa ketahanan standar kerja.',
    },
    pillars: [
      { label: 'Start Small', insight: 'Perbaikan kecil yang selesai lebih bernilai dari ide besar yang tertahan.' },
      { label: 'Verify Impact', insight: 'Buktikan keberhasilan tahap Check memakai angka, bukan opini.' },
      { label: 'Standardize (Act)', insight: 'Tanpa standar baru, hasil baik mudah menguap.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Penataan Baki Komponen di Stasiun Bottleneck',
      situation: 'Operator di stasiun bottleneck harus menjangkau jauh mengambil sekrup dan klip, menambah waktu 3 detik/unit.',
      steps: [
        'Plan: Ukur waktu gerak awal dan konfirmasi kenyamanan operator (baseline).',
        'Do: Ajukan uji coba rak miring lebih dekat di zona ergonomis atas izin supervisor.',
        'Check: Ukur ulang waktu siklus dan pastikan keselamatan serta kualitas tidak terganggu.',
        'Act: Dokumentasikan perubahan ke instruksi kerja dan sajikan laporan before/after.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Disiplin Kaizen & PDCA',
    instruction: 'Evaluasi keputusan perbaikan berikut berdasarkan siklus PDCA.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-11-p1',
        prompt: 'Sebuah tim langsung menggeser posisi meja kerja tanpa mengukur kondisi awal. Tahap PDCA mana yang terlewat dan apa risikonya?',
        options: [
          {
            id: 'a',
            label: 'Tahap Plan terlewat — tim tidak punya baseline data untuk membuktikan apakah perubahan benar-benar membantu',
            feedback: 'Tepat! Tanpa angka awal, klaim perbaikan hanya berdasarkan perasaan subjektif.',
          },
          {
            id: 'b',
            label: 'Tahap Do terlewat sehingga perubahan belum dijalankan',
            feedback: 'Justru perubahan sudah dijalankan (Do), yang terlewat adalah perencanaan dan baseline (Plan).',
          },
          {
            id: 'c',
            label: 'Tidak ada risiko karena semua perubahan tata letak pasti lebih cepat',
            feedback: 'Keliru. Perubahan tanpa kajian bisa memicu masalah baru pada keselamatan atau waktu gerak.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-11-p2',
        prompt: 'Mengapa tahap Check dan Act tidak boleh dilewati setelah uji coba Kaizen selesai?',
        options: [
          {
            id: 'a',
            label: 'Check membuktikan dampak dengan angka; Act membakukan hasil baik jadi standar agar tidak kembali ke cara lama',
            feedback: 'Benar! Keduanya mengunci nilai perbaikan agar benar-benar bertahan lama.',
          },
          {
            id: 'b',
            label: 'Hanya sebagai formalitas tanda tangan di akhir bulan',
            feedback: 'Salah. Evaluasi dan standarisasi adalah inti agar perbaikan berkelanjutan berjalan.',
          },
          {
            id: 'c',
            label: 'Supaya ide operator dibatasi maksimal satu kali setahun',
            feedback: 'Sebaliknya, Kaizen mendorong siklus perbaikan kecil secara rutin.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-11-p3',
        prompt: 'Mengapa ide Kaizen yang menghemat 2 detik/unit di stasiun bottleneck jauh lebih berdampak dibanding menghemat 5 detik/unit di stasiun tercepat?',
        options: [
          {
            id: 'a',
            label: 'Karena output seluruh lini serial dikunci oleh stasiun bottleneck',
            feedback: 'Tepat! Menghemat 2 detik di bottleneck langsung menambah kapasitas seluruh pabrik, sedangkan di non-bottleneck tidak menambah output.',
          },
          {
            id: 'b',
            label: 'Karena angka 2 selalu lebih besar daripada 5 dalam laporan KPI',
            feedback: 'Tentu tidak — yang membuat berdampak adalah posisi stasiun tersebut sebagai bottleneck.',
          },
          {
            id: 'c',
            label: 'Karena stasiun tercepat tidak menggunakan komponen atau alat bantu',
            feedback: 'Tidak relevan. Perbedaan dampaknya murni ditentukan oleh batasan aliran (Theory of Constraints).',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Kaizen menekankan perbaikan kecil berkelanjutan yang terukur dan aman.',
    'Jalankan siklus penuh Plan → Do → Check → Act agar hasil teruji dan tidak kembali memburuk.',
    'Prioritaskan ide Kaizen pada stasiun bottleneck dan evaluasi dampaknya memakai SQCD.',
  ],
  knowledgePreview: [
    {
      kind: 'Skenario PE',
      question: 'Dua minggu setelah perbaikan dilakukan, waktu siklus mulai melambat kembali ke angka semula. Tahap PDCA mana yang paling mungkin lemah?',
      hint: 'Kemungkinan tahap Act (standarisasi, pembaruan instruksi kerja, dan audit tindak lanjut) belum tuntas.',
    },
  ],
};

export default content;

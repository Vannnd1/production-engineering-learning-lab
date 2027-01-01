import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l0-01',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'pe-sqcd',
  diagramCaption:
    'Posisi Production Engineering di antara tim Produksi, QC, dan Maintenance dengan prioritas kerja SQCD.',
  visualGallery: [
    {
      key: 'pe-sqcd',
      label: 'Peran PE & Pilar SQCD',
      caption:
        'Kerangka prioritas lantai pabrik: Safety (selamat), Quality (bermutu), Cost (hemat), dan Delivery (tepat waktu).',
    },
  ],
  tldr: [
    'Production Engineer (PE) berperan sebagai perancang dan pemantau sistem proses — bukan operator yang mengejar target unit dengan tangan sendiri.',
    'Urutan prioritas di lantai pabrik selalu SQCD: Safety → Quality → Cost → Delivery.',
    'Setiap kesimpulan PE harus berangkat dari fakta dan data terukur (Genba), bukan asumsi pribadi.',
  ],
  analogy: {
    title: 'Pelatih Tim vs Pemain di Lapangan',
    text: 'Operator seperti pemain yang menjalankan strategi setiap menit agar mencetak poin. Production Engineer seperti analis taktik di pinggir lapangan: mengamati alur permainan, mencatat statistik keterlambatan, dan mengusulkan penyesuaian formasi supaya seluruh tim bermain lebih aman dan efisien.',
  },
  objectives: [
    'Membedakan peran Production Engineering dengan tim Produksi, QC, dan Maintenance.',
    'Mengurutkan prioritas keputusan menggunakan kerangka SQCD.',
    'Membedakan fakta terukur dengan asumsi saat mengamati masalah di lantai pabrik.',
  ],
  introduction: [
    'Saat pertama kali masuk ke lingkungan manufaktur, banyak mahasiswa bertanya: "Sebenarnya apa yang dikerjakan Production Engineer setiap hari?" Jawabannya bukan menyetel mesin secara acak atau menggantikan operator, melainkan memastikan sistem produksi berjalan aman, stabil, dan terus membaik berdasarkan data.',
    'Pahami dulu posisi PE dan kerangka SQCD di bawah ini — dua hal ini akan menjadi kompas untuk seluruh materi dari Level 0 sampai simulasi kerja Level 5.',
  ],
  glossary: [
    {
      term: 'SQCD',
      idMeaning:
        'Urutan prioritas keputusan manufaktur: Safety (Keselamatan), Quality (Kualitas), Cost (Biaya), dan Delivery (Ketepatan Pengiriman).',
      example:
        'Ide percepatan lini yang membahayakan tangan operator otomatis ditolak karena melanggar Safety.',
    },
    {
      term: 'Genba',
      idMeaning:
        'Tempat nyata terjadinya proses kerja (lantai produksi), tempat PE mengumpulkan fakta langsung.',
      example:
        'Melihat sendiri antrean unit di conveyor lebih akurat daripada menebak dari ruang rapat.',
    },
    {
      term: 'Fakta vs Asumsi',
      idMeaning:
        'Fakta adalah kondisi/angka yang benar-benar teramati; asumsi adalah dugaan yang belum diverifikasi.',
      example:
        '"Conveyor berhenti 3 kali selama 30 menit" adalah fakta; "pasti motornya rusak" adalah asumsi.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Pembagian Peran Empat Tim Inti Pabrik',
      paragraphs: [
        'Agar tidak bingung ketika berkoordinasi saat magang, kenali batas tanggung jawab empat fungsi utama di lantai produksi:',
      ],
      comparisonTable: {
        headers: ['Tim', 'Fokus Utama', 'Contoh Aktivitas'],
        rows: [
          ['Produksi / Operator', 'Menjalankan proses harian sesuai SOP & target', 'Merakit komponen, mencatat output per jam'],
          ['Quality Control (QC)', 'Memastikan mutu produk sesuai standar', 'Inspeksi visual, menahan unit cacat'],
          ['Maintenance', 'Menjaga keandalan & perbaikan fisik mesin', 'Preventive Maintenance, memperbaiki sensor/motor'],
          ['Production Engineering (PE)', 'Mengukur, menganalisis & meningkatkan sistem proses', 'Analisis bottleneck, balancing, evaluasi KPI, Kaizen'],
        ],
      },
    },
    {
      heading: 'Mengapa Urutan SQCD Tidak Boleh Dibalik?',
      paragraphs: [
        'Safety selalu berada di urutan pertama: tidak ada target pengiriman atau penghematan biaya yang sebanding dengan risiko cedera. Quality berada di posisi kedua karena mengejar banyak unit cacat justru membuang biaya material dan merusak kepercayaan pelanggan.',
        'Cost dan Delivery dioptimalkan setelah Safety dan Quality terkendali. Khusus bagi PE Intern, peran utama adalah mengamati dari jalur aman, memvalidasi data, mendokumentasikan temuan objektif, dan berdiskusi dengan pembimbing sebelum mengusulkan perubahan.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Amati (Observe)',
      input: 'Kondisi aktual di lantai produksi dari zona aman',
      process: 'Perhatikan aliran kerja, antrean, lampu indikator, dan pesan alarm tanpa menyentuh mesin.',
      output: 'Catatan gejala awal yang objektif.',
    },
    {
      step: '2',
      title: 'Ukur & Verifikasi (Collect Data)',
      input: 'Catatan gejala, papan output, logsheet',
      process: 'Catat angka waktu, jumlah unit, defect, dan durasi berhenti serta konfirmasi data yang hilang.',
      output: 'Data fakta yang konsisten dan siap dianalisis.',
    },
    {
      step: '3',
      title: 'Analisis & Eskalasi (Analyze & Discuss)',
      input: 'Data fakta terverifikasi',
      process: 'Bandingkan terhadap standar atau kerangka SQCD lalu bahas bersama pembimbing dan tim terkait.',
      output: 'Rekomendasi tindak lanjut yang aman dan berbasis bukti.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Saat output shift turun, PE memeriksa apakah kerugian berasal dari downtime mesin, waktu siklus melambat, atau produk cacat — bukan langsung menyuruh operator bekerja lebih cepat.',
    'Sebelum mengusulkan tata letak meja baru untuk menghemat jarak jalan (Cost/Delivery), PE memastikan jalur aman tidak menyempit (Safety) dan urutan perakitan tidak memicu salah pasang (Quality).',
    'Dalam laporan harian, PE Intern memisahkan kalimat fakta ("18 unit defect tercatat") dari dugaan awal ("perlu verifikasi jig bersama QC").',
  ],
  panasonicContext: {
    generalNote:
      'Konsep peran Production Engineering, kerangka prioritas SQCD, dan pendekatan berbasis fakta (Genba) merupakan prinsip universal teknik industri dan manufaktur modern lintas perusahaan.',
    limitationNote:
      'Materi ini tidak merujuk pada struktur organisasi, job description resmi, atau SOP internal tertentu di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Keputusan Terburu-buru Berbasis Asumsi',
      appearance: 'Laporan langsung menunjuk satu mesin atau operator sebagai penyebab tanpa lampiran angka.',
      causes: 'Melewati tahap observasi dan validasi data karena terdesak waktu.',
      impact: 'Investigasi salah arah, waktu teknisi terbuang, dan akar masalah tetap terulang.',
      inspection: 'Periksa apakah setiap pernyataan penyebab didukung data waktu, frekuensi, atau hasil cek QC.',
      prevention: 'Selalu pisahkan bagian "Fakta Terukur" dan "Dugaan Awal (Perlu Verifikasi)" dalam catatan.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE yang efektif tidak menebak dan tidak melampaui wewenang: ia menerjemahkan gejala di lantai pabrik menjadi data yang jelas agar tim dapat mengambil keputusan terbaik sesuai SQCD.',
    pillars: [
      {
        label: 'Safety First',
        insight: 'Observasi dan pengumpulan data selalu dilakukan dari jalur aman tanpa menyentuh panel atau mesin.',
      },
      {
        label: 'Data Over Opinion',
        insight: 'Angka aktual yang jujur — termasuk mengakui data yang belum lengkap — jauh lebih bernilai daripada tebakan.',
      },
    ],
    scenario: {
      title: 'Kasus Awal: Diminta Mempercepat Lini dengan Melewati Pengecekan',
      situation:
        'Target shift terancam meleset 30 unit. Seseorang mengusulkan agar pemeriksaan visual di stasiun tengah dilewati sementara supaya unit mengalir lebih cepat.',
      steps: [
        'Evaluasi usulan memakai SQCD: melewati inspeksi melanggar pilar Quality demi mengejar Delivery jangka pendek.',
        'Catat potensi dampaknya: cacat dari hulu bisa lolos hingga perakitan akhir dan menambah biaya rework jauh lebih besar.',
        'Sampaikan fakta kondisi saat ini kepada pembimbing dan fokus mencari sumber perlambatan yang aman diperbaiki.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Konsep: Peran PE & SQCD',
    instruction:
      'Pilih jawaban paling tepat berdasarkan prinsip peran Production Engineering dan urutan prioritas SQCD.',
    steps: [
      {
        kind: 'choice',
        id: 'gp-l0-01-1',
        prompt:
          'Sebuah usulan perbaikan dapat mempercepat waktu perakitan 10%, tetapi membuat operator harus melepas penutup pengaman (guard) mesin sementara. Bagaimana sikap PE sesuai SQCD?',
        options: [
          {
            id: 'a',
            label: 'Menyetujui usulan selama hanya dipakai saat mengejar lembur.',
            feedback:
              'Tidak tepat. Risiko cedera tidak pernah dibenarkan hanya karena target jangka pendek.',
          },
          {
            id: 'b',
            label: 'Menolak usulan karena melanggar prioritas pertama (Safety) dan mencari alternatif yang aman.',
            feedback:
              'Tepat! Safety selalu menjadi syarat mutlak sebelum Quality, Cost, maupun Delivery.',
          },
          {
            id: 'c',
            label: 'Mencobanya dulu satu jam lalu melihat apakah ada kecelakaan.',
            feedback:
              'Sangat berbahaya. Pengujian di lantai pabrik tidak boleh mengorbankan keselamatan operator.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'gp-l0-01-2',
        prompt:
          'Manakah pernyataan yang merupakan FAKTA terukur untuk ditulis dalam catatan observasi PE Intern?',
        options: [
          {
            id: 'a',
            label: 'Mesin sepertinya sudah terlalu tua sehingga sering berhenti.',
            feedback:
              'Ini adalah asumsi/opini umum, bukan fakta yang bisa diverifikasi atau ditindaklanjuti.',
          },
          {
            id: 'b',
            label: 'Operator shift pagi terlihat kurang fokus bekerja hari ini.',
            feedback:
              'Menilai orang tanpa data melanggar prinsip objektivitas PE.',
          },
          {
            id: 'c',
            label: 'Conveyor berhenti 3 kali antara pukul 10:00–10:45 dengan total durasi tercatat 30 menit.',
            feedback:
              'Tepat! Pernyataan tersebut spesifik, terukur, memuat waktu dan durasi, sehingga dapat diverifikasi tim.',
          },
        ],
        correctOptionId: 'c',
      },
    ],
  },
  takeaways: [
    'PE berfokus pada analisis dan peningkatan sistem proses, berbeda dari Produksi, QC, dan Maintenance.',
    'Urutan SQCD tidak boleh dibalik: Safety → Quality → Cost → Delivery.',
    'Selalu pisahkan fakta terukur dari asumsi saat mencatat atau melaporkan masalah.',
    'PE Intern bekerja melalui observasi aman, validasi data, dokumentasi rapi, dan diskusi bersama pembimbing.',
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l3-10',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'fishbone-pareto',
  diagramCaption:
    'Prioritaskan masalah terbesar dengan Pareto (80/20), petakan kandidat sebab lewat Fishbone 4M1E, lalu gali akar masalah dengan 5 Whys.',
  visualGallery: [
    {
      key: 'fishbone-pareto',
      label: 'Pareto & Fishbone 4M1E',
      caption: 'Urutan pemecahan masalah terstruktur agar energi tim fokus pada akar yang paling berdampak.',
    },
  ],
  tldr: [
    'Gunakan Pareto (80/20) terlebih dahulu untuk memilih 1–2 masalah terbesar sebelum menghabiskan waktu menyelidiki semuanya.',
    'Petakan kandidat penyebab dengan Fishbone 4M1E (Man, Machine, Method, Material, Environment) agar sudut pandang tidak sempit.',
    'Gali akar dengan 5 Whys berbasis fakta dan pisahkan Corrective Action (atasi sekarang) vs Preventive Action (cegah terulang).',
  ],
  analogy: {
    title: 'Dokter Mengobati Gejala vs Sumber Infeksi',
    text: 'Memberi obat penurun panas hanya meredakan gejala sementara (Corrective). Memeriksa hasil lab, menemukan sumber infeksi (Root Cause), dan memperbaiki pola hidup agar tidak kambuh lagi (Preventive) — itulah disiplin Root Cause Analysis.',
  },
  relatedLab: {
    label: 'LAB-02 Troubleshooting & RCA',
    to: '/interactive-lab/troubleshooting',
    description: 'Latih diagnosis gejala hingga akar masalah berbasis fakta pada skenario gangguan lini.',
  },
  objectives: [
    'Menggunakan prinsip Pareto (80/20) untuk menentukan prioritas investigasi masalah.',
    'Memetakan kemungkinan penyebab menggunakan diagram Fishbone (4M1E / 6M).',
    'Menyusun 5 Whys berbasis bukti sistemik serta membedakan Corrective Action dan Preventive Action.',
  ],
  introduction: [
    'Di pabrik, masalah hampir selalu lebih banyak daripada waktu yang tersedia. Engineer yang efektif tidak sibuk memadamkan 15 masalah kecil sekaligus, melainkan menuntaskan 1–2 akar masalah terbesar hingga tidak kambuh lagi.',
  ],
  glossary: [
    {
      term: 'Pareto Analysis (80/20)',
      idMeaning: 'Grafik batang terurut dari dampak terbesar ke terkecil untuk fokus pada ~20% penyebab yang memicu ~80% kerugian.',
      example: 'Gores pintu dan celah gasket menyumbang 82% dari seluruh reject shift.',
    },
    {
      term: 'Fishbone (Ishikawa / 4M1E)',
      idMeaning: 'Diagram tulang ikan untuk mengelompokkan dugaan sebab: Man, Machine, Method, Material, Environment (plus Measurement bila memakai 6M).',
      example: 'Membantu tim melihat melampaui dugaan pertama semata.',
    },
    {
      term: '5 Whys',
      idMeaning: 'Pertanyaan "Mengapa?" berulang berbasis fakta lapangan hingga menemukan kelemahan sistemik (tidak harus persis 5 kali).',
      example: 'Sensor gagal → braket miring → baut kendur → belum ada penanda garis & cek PM rutin.',
    },
    {
      term: 'Corrective vs Preventive Action',
      idMeaning: 'Corrective memperbaiki masalah yang sudah terjadi; Preventive mengubah sistem agar masalah serupa tidak terulang.',
      example: 'Mengencangkan baut hari ini = Corrective; memberi torque mark & masuk checklist PM = Preventive.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Contoh Lengkap 5 Whys Berbasis Sistem (Bukan Menyalahkan Orang)',
      paragraphs: [
        'Gejala: Mesin transfer berhenti 12 menit karena sensor tidak mendeteksi panel. Why 1: Sensor tidak mengirim sinyal ON. Why 2: Posisi braket sensor miring 5 mm. Why 3: Baut pengikat kendur akibat getaran. Why 4: Tidak terdeteksi lebih awal karena belum ada penanda visual (torque mark) dan belum masuk checklist PM rutin.',
        'Corrective Action: Teknisi meluruskan dan mengencangkan braket sensor. Preventive Action: Tambahkan torque mark pada baut dan masukkan pengecekan braket ke checklist PM berkala.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Prioritaskan dengan Pareto',
      input: 'Data frekuensi atau durasi masalah',
      process: 'Urutkan dari kontribusi terbesar dan pilih 1–2 masalah fokus.',
      output: 'Fokus investigasi bernilai dampak tinggi.',
    },
    {
      step: '2',
      title: 'Petakan & Verifikasi Akar Masalah',
      input: 'Fakta lapangan & diskusi lintas tim',
      process: 'Gunakan Fishbone 4M1E lalu gali dengan 5 Whys yang didukung bukti fisik.',
      output: 'Akar masalah sistemik terkonfirmasi.',
    },
    {
      step: '3',
      title: 'Tetapkan Corrective & Preventive Action',
      input: 'Akar masalah terverifikasi',
      process: 'Pisahkan tindakan pemulihan cepat dan tindakan pencegahan permanen lengkap dengan PIC.',
      output: 'Rencana perbaikan tuntas.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Menggunakan Pareto downtime mingguan untuk memilih satu gangguan utama yang dibahas bersama Maintenance.',
    'Menghindari kesimpulan dangkal "human error" dengan selalu memeriksa kelemahan alat, metode, atau penanda visual.',
    'Meninjau kembali data beberapa minggu setelah tindakan preventif untuk memastikan masalah tidak kambuh.',
  ],
  panasonicContext: {
    generalNote:
      'Pareto, Fishbone (Ishikawa), 5 Whys, serta konsep Corrective/Preventive Action adalah metodologi pemecahan masalah industri universal.',
  },
  defects: [
    {
      name: '5 Whys Berhenti di "Operator Kurang Teliti"',
      appearance: 'Solusi hanya berupa peringatan lisan, lalu masalah yang sama kembali minggu depan.',
      causes: 'Analisis berhenti terlalu cepat dan menyalahkan individu tanpa mengecek metode, alat, atau lingkungan.',
      impact: 'Masalah kronis terus berulang pada siapa pun yang bertugas.',
      inspection: 'Periksa apakah tindakan akhir mengubah alat/proses/checklist atau hanya mengimbau orang.',
      prevention: 'Tanyakan selalu: "Bagaimana sistem atau alat bantu bisa dibuat agar kesalahan sulit terjadi?"',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'RCA mengubah suasana rapat dari saling menyalahkan menjadi investigasi teknik yang tenang, berbasis fakta, dan menghasilkan pencegahan jangka panjang.',
    coreQuestions: {
      howItWorks: 'Pareto memilih masalah terbesar; Fishbone memetakan kandidat sebab; 5 Whys menggali hingga akar sistemik.',
      potentialIssues: 'Berhenti pada gejala permukaan, tanpa bukti lapangan, atau berhenti pada kesalahan manusia.',
      howPeEvaluates: 'Memastikan setiap jawaban "Mengapa" berbukti fakta dan memantau apakah masalah hilang di minggu berikutnya.',
    },
    pillars: [
      { label: 'Pareto First', insight: 'Selesaikan kontributor terbesar sebelum mengejar hal kecil.' },
      { label: 'Blameless System', insight: 'Perbaiki sistem dan alat bantu, bukan menyalahkan manusia.' },
      { label: 'Evidence Based', insight: 'Setiap cabang sebab wajib diverifikasi dengan fakta lapangan.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: 100 Unit Reject Tersebar di 5 Jenis Cacat',
      situation: 'Data akhir shift mencatat: Gores pintu (54), Celah gasket (28), Label miring (7), Baut kendor (5), Lain-lain (6).',
      steps: [
        'Susun Pareto: Gores pintu + Celah gasket menyumbang 82 dari 100 reject (82%).',
        'Ajak leader produksi & QC menyusun Fishbone 4M1E khusus untuk masalah Gores pintu.',
        'Lakukan 5 Whys berbasis fakta pada kandidat terkuat lalu pisahkan tindakan korektif dan preventifnya.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Prioritas Pareto & 5 Whys',
    instruction: 'Pilih pendekatan analisis akar masalah yang paling tepat.',
    steps: [
      {
        kind: 'choice',
        id: 'l3-10-p1',
        prompt: 'Mengapa Pareto Analysis sebaiknya dilakukan sebelum menyusun Fishbone dan 5 Whys?',
        options: [
          {
            id: 'a',
            label: 'Untuk memfokuskan penyelidikan pada sedikit penyebab dominan yang memberi dampak terbesar (80/20)',
            feedback: 'Tepat! Energi tim langsung tertuju pada masalah yang paling merugikan terlebih dahulu.',
          },
          {
            id: 'b',
            label: 'Untuk menghapus seluruh data masalah kecil agar laporan terlihat bersih',
            feedback: 'Salah. Data tetap disimpan, hanya urutan prioritas penyelesaiannya yang difokuskan.',
          },
          {
            id: 'c',
            label: 'Karena diagram Fishbone tidak boleh digunakan pada masalah produksi',
            feedback: 'Keliru. Fishbone justru sangat kuat dipakai pada masalah produksi setelah prioritas dipilih.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-10-p2',
        prompt: 'Dalam analisis 5 Whys, mengapa jawaban "Operator kurang fokus" hampir tidak pernah cukup sebagai akar masalah akhir?',
        options: [
          {
            id: 'a',
            label: 'Karena PE perlu menggali faktor sistemik seperti kejelasan panduan visual, alat bantu, atau ergonomi kerja',
            feedback: 'Benar! Menyalahkan individu tidak mencegah kesalahan serupa terulang pada operator lain.',
          },
          {
            id: 'b',
            label: 'Karena manusia tidak mungkin melakukan kesalahan di pabrik',
            feedback: 'Justru karena manusia bisa lelah atau lupa, sistem kerja dan poka-yoke harus dirancang melindungi mereka.',
          },
          {
            id: 'c',
            label: 'Karena aturan 5 Whys mewajibkan kata "mesin" di jawaban terakhir',
            feedback: 'Tidak selalu harus mesin — akar bisa berada di Method, Material, Measurement, atau Environment.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l3-10-p3',
        prompt: 'Pada kasus baut braket sensor kendur karena getaran, manakah yang merupakan Preventive Action?',
        options: [
          {
            id: 'a',
            label: 'Mengencangkan kembali baut saat mesin sedang berhenti hari ini',
            feedback: 'Itu adalah Corrective Action — mengatasi kejadian yang sedang berlangsung.',
          },
          {
            id: 'b',
            label: 'Memberi tanda garis (torque mark) dan memasukkan pengecekan braket ke checklist PM berkala',
            feedback: 'Tepat! Langkah ini mengubah sistem agar masalah serupa tidak terulang lagi.',
          },
          {
            id: 'c',
            label: 'Mengabaikan getaran karena mesin masih bisa jalan setelah direset',
            feedback: 'Ini justru membiarkan gangguan berkembang menjadi breakdown lebih besar.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Pareto (80/20) memilih masalah paling berdampak; Fishbone 4M1E memetakan kandidat sebab; 5 Whys menggali akar sistemik.',
    'Jangan berhenti pada "human error" — cari celah metode, alat, atau lingkungan.',
    'Corrective Action memulihkan kondisi saat ini; Preventive Action mencegah masalah terulang.',
  ],
  knowledgePreview: [
    {
      kind: 'Diagnosis',
      question: 'Dari 60 kejadian masalah label: salah label (45), karton lembap (10), sobek (5). Masalah mana yang seharusnya dikaji Fishbone terlebih dahulu?',
      hint: 'Salah label menyumbang 45 ÷ 60 = 75% total masalah — prioritas mutlak nomor satu.',
    },
  ],
};

export default content;

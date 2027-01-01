import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l0-03',
  lessonType: 'conceptual',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'learning-roadmap',
  diagramCaption:
    'Peta navigasi belajar: mulai dari orientasi, bangun teori inti di Level 1–4, lalu praktikkan di simulasi Level 5.',
  visualGallery: [
    {
      key: 'learning-roadmap',
      label: 'Peta Belajar 6 Level',
      caption:
        'Keterkaitan antara lesson teori, latihan interaktif (Practice Lab), Assessment, dan Pocket Guide.',
    },
  ],
  tldr: [
    'Setiap lesson dirancang ringkas dengan alur belajar terstruktur (dari TL;DR, analogi, visual, penjelasan inti, konteks industri, hingga latihan terpandu).',
    'Progres Anda dihitung berdasarkan pemahaman nyata: latihan di dalam lesson serta evaluasi Assessment dengan ambang lulus 70%.',
    'Gunakan Practice Lab untuk simulasi interaktif, Flashcards untuk hafalan cepat, dan Pocket Guide saat butuh ringkasan rumus.',
  ],
  analogy: {
    title: 'Manual Kendaraan Sebelum Perjalanan Jauh',
    text: 'Meluangkan 4 menit untuk mengenali fungsi tombol dasbor membuat perjalanan jauh jauh lebih lancar dan aman. Begitu pula orientasi ini: setelah tahu letak simulasi, kalkulator, dan evaluasi, waktu belajar Anda di Level 1–5 menjadi jauh lebih fokus.',
  },
  objectives: [
    'Mengenali struktur penyajian setiap lesson agar belajar lebih efisien.',
    'Memahami fungsi utama Practice Lab, Assessment (ambang 70%), Flashcards, dan Pocket Guide.',
    'Mengenali arti status progres belajar sehingga tidak sekadar membaca cepat.',
  ],
  introduction: [
    'Production Engineering Learning Lab bukan sekadar kumpulan bacaan panjang. Platform ini dirancang menyerupai alur magang terarah: Anda memahami konsep, mencoba visualisasi atau hitungan, lalu langsung menguji keputusan dalam skenario kerja.',
    'Luangkan beberapa menit untuk mengenali komponen utama platform sebelum mulai masuk ke materi inti.',
  ],
  glossary: [
    {
      term: 'Practice Lab',
      idMeaning:
        'Kumpulan simulasi dan alat bantu interaktif (seperti kalkulator OEE, Line Balancing, Conveyor PLC, dan Data Sandbox).',
      example:
        'Saat belajar menghitung OEE di Level 3, Anda dapat langsung mencoba mengubah downtime dan defect di kalkulator.',
    },
    {
      term: 'Ambang Lulus 70%',
      idMeaning:
        'Batas nilai minimum pada evaluasi pemahaman (Assessment) agar materi dinilai dikuasai dengan baik.',
      example:
        'Jika menjawab benar 7 dari 10 soal (70%), pemahaman level dinilai memenuhi ambang; bila di bawahnya, ulangi bagian yang keliru.',
    },
    {
      term: 'Pocket Guide',
      idMeaning:
        'Halaman referensi saku berisi rangkuman rumus inti, istilah, dan pengingat keselamatan untuk dilihat cepat kapan saja.',
      example:
        'Buka Pocket Guide ketika lupa perbedaan rumus Takt Time vs Cycle Time sebelum memulai simulasi.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Fitur Utama di Dalam Platform',
      paragraphs: [
        'Supaya belajar tidak terasa berat, gunakan setiap menu sesuai tujuannya:',
      ],
      comparisonTable: {
        headers: ['Fitur / Halaman', 'Kapan Dipakai', 'Manfaat Utama'],
        rows: [
          ['Lesson Terstruktur', 'Saat mempelajari topik baru', 'Ringkas: TL;DR, analogi, diagram, penjelasan, skenario PE & latihan'],
          ['Practice Lab', 'Setelah memahami rumus atau alur', 'Eksperimen visual dengan slider, simulator proses & PLC'],
          ['Work Simulation (Level 5)', 'Setelah teori Level 3–4 selesai', 'Latihan keputusan nyata: Dashboard, WO, Observasi, Laporan & Kaizen'],
          ['Assessment & Review', 'Setelah menyelesaikan level', 'Menguji penguasaan konsep dengan target ≥ 70% & ulasan jawaban salah'],
          ['Pocket Guide & Flashcards', 'Saat mengulang cepat', 'Pengingat rumus, singkatan KPI, dan istilah manufaktur'],
        ],
      },
    },
    {
      heading: 'Cara Belajar Paling Efektif (Anti-Pasif)',
      paragraphs: [
        'Hindari membaca sepintas dari atas ke bawah tanpa mencoba interaksi di dalam lesson. Luangkan waktu untuk membaca kotak Analogi, klik tab pada Diagram, dan jawab Guided Practice secara jujur — umpan balik langsung di tiap opsi justru menjadi titik penguatan ingatan paling besar.',
        'Jika sebuah konsep terasa asing atau jawaban latihan meleset, tandai untuk diulas kembali lewat halaman Review Jawaban Salah atau Flashcards sebelum lanjut ke level berikutnya.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pahami Inti & Visual',
      input: 'TL;DR, Analogi, dan Diagram Interaktif lesson',
      process: 'Tangkap gambaran besar dan keterkaitan komponen sebelum menghafal rumus.',
      output: 'Peta mental awal yang kuat.',
    },
    {
      step: '2',
      title: 'Coba Latihan & Simulasi',
      input: 'Guided Practice dan tautan Practice Lab / Work Simulation',
      process: 'Jawab skenario pilihan atau hitungan dan pelajari alasan dari tiap umpan balik.',
      output: 'Pemahaman terapan, bukan sekadar hafalan.',
    },
    {
      step: '3',
      title: 'Evaluasi & Ulas Ulang',
      input: 'Quiz / Assessment level dan Pocket Guide',
      process: 'Pastikan skor mencapai ≥ 70% dan pelajari ulang konsep pada nomor yang keliru.',
      output: 'Kesiapan kuat menuju level berikutnya.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Pola belajar "Pahami → Coba → Evaluasi" meniru siklus kerja PE di pabrik: pelajari standar, ukur kondisi aktual, lalu evaluasi hasilnya.',
    'Meninjau kembali jawaban salah di Review halaman serupa dengan membuat catatan lesson-learned agar kesalahan analisis tidak terulang di laporan nyata.',
    'Pocket Guide berfungsi mirip lembar contekan (one-point lesson) yang biasa terpasang di area kerja untuk mengingatkan rumus dan prioritas SQCD.',
  ],
  panasonicContext: {
    generalNote:
      'Orientasi ini menjelaskan cara penggunaan Production Engineering Learning Lab sebagai sarana belajar mandiri berbasis teori manufaktur umum dan simulasi sintetis.',
    limitationNote:
      'Skor, progres, dan data simulasi di dalam platform tersimpan untuk latihan belajar pribadi dan bukan merupakan penilaian resmi perusahaan.',
  },
  defects: [
    {
      name: 'Belajar Pasif Tanpa Mencoba Latihan',
      appearance: 'Lesson ditandai selesai sangat cepat, tetapi kebingungan saat menghadapi kasus angka di Level 3–5.',
      causes: 'Hanya menggulir teks tanpa memeriksa diagram atau mengerjakan Guided Practice.',
      impact: 'Skor Assessment di bawah 70% dan kesulitan mengambil keputusan saat simulasi kerja.',
      inspection: 'Periksa apakah seluruh langkah Guided Practice dan kuis level sudah dikerjakan dengan benar.',
      prevention: 'Kerjakan minimal satu interaksi visual dan seluruh soal latihan sebelum berpindah lesson.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Seperti sistem produksi yang baik, proses belajar juga membutuhkan umpan balik cepat agar kekurangan pemahaman terdeteksi sejak dini.',
    pillars: [
      {
        label: 'Active Recall',
        insight: 'Menjawab latihan langsung dan mengulang lewat Flashcards lebih efektif daripada membaca ulang berulang kali.',
      },
      {
        label: 'Mastery Check (70%)',
        insight: 'Target minimal 70% memastikan fondasi teori cukup kuat sebelum masuk ke simulasi kasus kerja.',
      },
    ],
    scenario: {
      title: 'Kasus Belajar: Skor Quiz Pertama 50%',
      situation:
        'Setelah menyelesaikan beberapa lesson, Anda mencoba kuis evaluasi dan baru memperoleh skor 50% (belum mencapai ambang 70%).',
      steps: [
        'Jangan panik atau menebak ulang secara acak — buka ulasan jawaban yang keliru.',
        'Kembali ke ringkasan TL;DR, diagram, atau Pocket Guide pada topik yang masih meleset.',
        'Ulangi latihan dan evaluasi sampai pemahaman terasa mantap dan skor melampaui 70%.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Konsep: Cara Memakai Platform',
    instruction:
      'Pastikan Anda tahu fitur mana yang tepat dipakai pada setiap situasi belajar.',
    steps: [
      {
        kind: 'choice',
        id: 'gp-l0-03-1',
        prompt:
          'Anda ingin segera mengingat kembali perbedaan rumus Cycle Time dan Takt Time tanpa membaca ulang seluruh bab. Halaman apa yang paling tepat dibuka?',
        options: [
          {
            id: 'a',
            label: 'Pocket Guide (referensi saku rumus dan istilah).',
            feedback:
              'Tepat! Pocket Guide dirancang khusus sebagai ringkasan cepat untuk rumus dan istilah penting.',
          },
          {
            id: 'b',
            label: 'Halaman Settings.',
            feedback:
              'Settings hanya mengatur preferensi tampilan dan tema, bukan rangkuman materi.',
          },
          {
            id: 'c',
            label: 'Langsung melompat ke simulasi Work Order.',
            feedback:
              'Simulasi Work Order melatih pengelolaan tiket perawatan, bukan rangkuman rumus waktu siklus.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'gp-l0-03-2',
        prompt:
          'Bagaimana sikap terbaik ketika skor Assessment sebuah level masih di bawah 70%?',
        options: [
          {
            id: 'a',
            label: 'Mengabaikannya dan langsung melompat ke Level 5.',
            feedback:
              'Tidak disarankan. Simulasi Level 5 membutuhkan penguasaan konsep dari Level 1–4.',
          },
          {
            id: 'b',
            label: 'Memeriksa ulasan jawaban salah, membaca ulang bagian terkait, lalu mengulang evaluasi.',
            feedback:
              'Tepat! Umpan balik dari jawaban keliru membantu menambal celah pemahaman sebelum melangkah lebih jauh.',
          },
          {
            id: 'c',
            label: 'Menghafal huruf pilihan jawaban (A/B/C) tanpa membaca alasannya.',
            feedback:
              'Menghafal huruf tidak berguna ketika urutan atau skenario soal berubah di dunia kerja.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Gunakan struktur ringkas lesson secara aktif: pahami TL;DR, eksplorasi diagram, lalu kerjakan Guided Practice.',
    'Manfaatkan Practice Lab untuk eksperimen interaktif dan Pocket Guide sebagai referensi saku cepat.',
    'Ambang 70% pada Assessment membantu memastikan konsep benar-benar dipahami sebelum lanjut.',
    'Seluruh data latihan di platform bersifat edukatif dan sintetis untuk membangun kesiapan berpikir PE.',
  ],
};

export default content;

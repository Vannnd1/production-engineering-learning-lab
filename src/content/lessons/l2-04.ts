import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-04',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-festo-pneumatics', 'ref-general-theory'],
  diagramKey: 'pneumatic-system',
  diagramCaption:
    'Diagram interaktif sistem pneumatik: Kompresor → Unit FRL → Katup 5/2 Solenoid → Silinder Kerja Ganda. Amati perubahan jalur udara saat tombol ditekan.',
  visualGallery: [
    {
      key: 'pneumatic-system',
      label: 'Sistem Pneumatik (Udara)',
      caption:
        'Alur udara bertekanan melalui Filter–Regulator–Lubricator (FRL) menuju katup pengarah dan silinder kerja ganda.',
    },
  ],
  tldr: [
    'Pneumatik memanfaatkan udara bertekanan untuk menghasilkan gerakan lurus yang cepat, ringan, dan bersih (tanpa tetesan oli).',
    'Unit FRL (Filter–Regulator–Lubricator) wajib menjaga udara tetap kering, bersih dari debu/air, dan bertekanan stabil.',
    'Katup 5/2 solenoid mengarahkan aliran udara ke salah satu sisi silinder kerja ganda (extend/retract); suara desis kebocoran adalah pemborosan energi dan penyebab silinder melambat.',
  ],
  analogy: {
    title: 'Pompa Ban Cepat dan Ringan',
    text: 'Bayangkan mendorong benda menggunakan pompa ban sepeda: gerakannya cepat, enteng, dan bersih, tetapi sedikit "membal" seperti pegas karena udara bisa dimampatkan. Cocok untuk menjepit barang ringan atau menaik-turunkan stopper konveyor puluhan kali per menit!',
  },
  objectives: [
    'Menjelaskan mengapa udara bertekanan cocok untuk gerakan cepat, ringan, dan bersih.',
    'Mengidentifikasi fungsi kompresor, unit FRL, katup 5/2 solenoid, dan silinder kerja ganda.',
    'Menganalisis dampak kebocoran udara dan air kondensasi terhadap cycle time dan biaya energi.',
    'Mengetahui pemeriksaan visual aman saat silinder pneumatik melambat.',
  ],
  introduction: [
    'Saat melihat lengan penjepit (clamp), pendorong barang (pusher), atau stopper konveyor bergerak gesit "tek-tek!" di pabrik, besar kemungkinan penggeraknya adalah sistem pneumatik.',
    'Karena menggunakan udara terkompresi yang mudah didapat dan bersih bila bocor, pneumatik menjadi andalan di stasiun perakitan maupun packing peralatan rumah tangga.',
  ],
  glossary: [
    {
      term: 'Unit FRL',
      idMeaning:
        'Filter (menyaring air & debu), Regulator (menjaga tekanan kerja tetap stabil), dan Lubricator (memberi kabut pelumas bila diperlukan).',
      example:
        'Air yang lolos dari filter penuh dapat membuat katup macet dan seal silinder cepat rusak.',
    },
    {
      term: 'Katup 5/2 Solenoid',
      idMeaning:
        'Katup pengarah dengan 5 lubang (suplai, 2 keluaran, 2 exhaust) dan 2 posisi yang digerakkan koil listrik.',
      example:
        'Saat PLC mengirim sinyal 24V ke solenoid, katup bergeser dan mengarahkan udara agar silinder maju.',
    },
    {
      term: 'Double-Acting Cylinder',
      idMeaning:
        'Silinder kerja ganda yang menggunakan tekanan udara untuk kedua arah gerak: maju (extend) dan mundur (retract).',
      example:
        'Digunakan untuk stopper konveyor atau penjepit jig yang butuh tenaga dorong dan tarik terkendali.',
    },
    {
      term: 'Speed Controller & Exhaust Silencer',
      idMeaning:
        'Pengatur debit udara pembuangan untuk mengendalikan kecepatan silinder, serta peredam suara angin keluar.',
      example:
        'Silencer yang kotor tersumbat membuat udara sulit keluar sehingga langkah silinder ikut melambat.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Pneumatik Cepat Tapi Tidak Untuk Press Raksasa?',
      paragraphs: [
        'Udara bersifat dapat dimampatkan (compressible). Sifat ini membuat gerakan pneumatik sangat gesit, ramah beban kejut, dan bersih — tidak meninggalkan oli bila selang bocor.',
        'Namun justru karena udara bisa memampat, gaya dorongnya terbatas (umumnya bekerja di rentang tekanan pabrik ~4–7 bar) dan kurang kaku untuk menahan tekanan logam puluhan hingga ratusan ton.',
      ],
    },
    {
      heading: 'Dampak Tersembunyi Kebocoran Udara & Kualitas FRL',
      paragraphs: [
        'Udara bertekanan adalah utilitas mahal karena kompresor pabrik mengonsumsi daya listrik besar terus-menerus. Kebocoran kecil di sambungan selang yang terdengar seperti desis ringan berlangsung tanpa henti selama 24 jam dan menurunkan tekanan kerja efektif di stasiun lain.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pengolahan Udara (Unit FRL)',
      input: 'Udara tekan dari jaringan kompresor pabrik',
      process: 'Filter membuang air/debu, Regulator menstabilkan tekanan sesuai standar mesin.',
      output: 'Udara bersih, kering, dan bertekanan stabil.',
    },
    {
      step: '2',
      title: 'Pengarahan Aliran (Katup 5/2)',
      input: 'Sinyal listrik kontrol dari PLC ke koil solenoid',
      process: 'Katup bergeser membuka jalur tekan ke satu ruang piston dan jalur buang (exhaust) di sisi lawan.',
      output: 'Perbedaan tekanan pada dua sisi piston.',
    },
    {
      step: '3',
      title: 'Gerak Kerja Silinder',
      input: 'Udara masuk ruang piston',
      process: 'Piston bergerak maju (extend) atau mundur (retract) dan terdeteksi sensor posisi.',
      output: 'Aksi menjepit, mendorong, atau menahan unit selesai.',
    },
  ],
  machines: [
    {
      name: 'Sub-Sistem Pneumatik Stasiun Kerja',
      function: 'Menjalankan gerak lurus cepat untuk stopper, clamp, dan pusher beban ringan–menengah.',
      principle: 'Perbedaan tekanan udara terolah melalui katup 5/2 solenoid pada silinder kerja ganda.',
      components: ['Unit FRL + pressure gauge', 'Selang & fitting', 'Katup 5/2 solenoid', 'Speed controller', 'Silinder kerja ganda'],
      inputOutput: 'Input: udara bertekanan + sinyal solenoid → Output: gerak linier cepat.',
      considerations: 'Jangan memutar knob regulator tekanan sendiri; laporkan bila jarum di luar batas hijau.',
    },
  ],
  industrialApplication: [
    'Stopper konveyor yang naik-turun cepat menahan unit kulkas di tiap stasiun.',
    'Penjepit (clamp) pada jig perakitan ringan dan pendorong (pusher) jalur sortir.',
    'Peniup pembersih debu ringan atau penggerak lengan pick-and-place sederhana.',
  ],
  panasonicContext: {
    generalNote:
      'Konsep unit FRL, katup 5/2, dan silinder pneumatik mengacu pada referensi edukasi Festo Didactic dan teori fluida industri umum.',
    limitationNote:
      'Tidak menyatakan merek komponen pneumatik atau nilai tekanan kerja bar aktual di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Silinder Lambat & Suara Desis Kebocoran',
      appearance: 'Gerakan stopper atau clamp melambat sehingga cycle time stasiun naik dan terdengar desis angin.',
      causes: 'Tekanan suplai turun akibat selang/fitting bocor, mangkuk filter FRL penuh air, atau silencer exhaust tersumbat.',
      impact: 'Keterlambatan siklus, risiko unit lolos stopper, serta pemborosan listrik kompresor.',
      inspection: 'Amati jarum pressure gauge FRL dan dengarkan sumber desis dari luar zona bahaya.',
      prevention: 'Kuras air pada filter FRL rutin dan jadwalkan audit kebocoran udara (air leak audit) pada PM.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Bagi PE, kebocoran udara adalah "uang yang mendesis keluar" sekaligus pencuri cycle time yang sering dianggap sepele.',
    coreQuestions: {
      howItWorks: 'Kompresor → FRL (bersihkan & stabilkan) → Katup 5/2 (arahkan) → Silinder kerja ganda (gerakkan beban).',
      potentialIssues: 'Kebocoran fitting, tekanan regulator turun, air kondensasi masuk katup, dan silencer exhaust buntu.',
      howPeEvaluates: 'Membandingkan kecepatan langkah silinder terhadap standar, memeriksa log desis bocor, dan memantau stabilitas tekanan FRL.',
    },
    pillars: [
      { label: 'Energy Waste', insight: 'Desis kecil di banyak stasiun membebani listrik kompresor sepanjang shift.' },
      { label: 'Cycle Time', insight: 'Selinder melambat 0,5 detik/unit berdampak besar pada ribuan unit per hari.' },
      { label: 'Clean Dry Air', insight: 'Air kondensasi adalah musuh utama katup solenoid dan seal silinder.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Stopper Konveyor Pneumatik Terlambat Naik',
      situation:
        'Beberapa unit kulkas sempat lolos melewati stopper karena batang silinder naik lebih lambat dibanding hari kemarin.',
      steps: [
        'Dari zona aman, baca indikator jarum tekanan pada unit FRL mesin — apakah turun di bawah batas normal?',
        'Periksa secara visual apakah mangkuk filter penuh air dan dengarkan apakah ada suara desis di selang menuju katup 5/2.',
        'Jangan memutar knob regulator sendiri; laporkan temuan tekanan/desis tersebut kepada teknisi maintenance.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Sistem Pneumatik',
    instruction: 'Pilih jawaban paling tepat tentang fungsi FRL, katup 5/2, dan gejala gangguan pneumatik.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-04-p1',
        prompt: 'Apa tiga fungsi utama dari unit FRL yang terpasang sebelum katup dan silinder pneumatik?',
        options: [
          {
            id: 'a',
            label: 'Filter (saring air/debu), Regulator (atur tekanan stabil), dan Lubricator (pelumasan bila perlu)',
            feedback: 'Benar! FRL memastikan udara yang masuk katup dan silinder bersih, kering, dan bertekanan stabil.',
          },
          {
            id: 'b',
            label: 'Fuse, Relay, dan Lampu indikator',
            feedback: 'Kurang tepat. Itu komponen kelistrikan, bukan penyiap udara bertekanan.',
          },
          {
            id: 'c',
            label: 'Fan, Radiator, dan Level sensor',
            feedback: 'Kurang tepat. Itu istilah sistem pendingin mesin.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-04-p2',
        prompt:
          'Silinder stopper pneumatik mendadak bergerak lambat. Pemeriksaan awal apa yang paling masuk akal dilakukan PE Intern dari zona aman?',
        options: [
          {
            id: 'a',
            label: 'Menambahkan oli hidrolik ke selang udara',
            feedback: 'Salah fatal! Jangan mencampur oli hidrolik ke jalur udara pneumatik.',
          },
          {
            id: 'b',
            label: 'Membaca indikator tekanan pada unit FRL dan mendengarkan suara desis kebocoran udara',
            feedback: 'Tepat! Penurunan tekanan akibat bocor atau filter kotor adalah penyebab paling umum gerak silinder melambat.',
          },
          {
            id: 'c',
            label: 'Memutar penuh knob regulator sampai tekanan maksimal',
            feedback: 'Tidak aman dan di luar wewenang intern. Pengaturan tekanan hanya dilakukan teknisi berwenang.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Pneumatik memakai udara bertekanan untuk gerak lurus cepat, ringan, dan bersih.',
    'Unit FRL menjaga udara tetap kering, bersih, dan bertekanan stabil sebelum masuk ke katup 5/2.',
    'Katup 5/2 solenoid mengarahkan tekanan udara dan jalur exhaust untuk gerak maju–mundur silinder.',
    'Desis kebocoran udara bukan masalah sepele: ia membuang energi kompresor dan memperlambat cycle time.',
  ],
};

export default content;

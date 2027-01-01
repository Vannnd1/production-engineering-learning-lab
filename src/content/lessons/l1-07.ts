import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-07',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  sourceIds: [
    'ref-pmi-gunadarma',
    'ref-panasonic-global-fridge',
    'ref-panasonic-kusatsu',
    'ref-general-theory',
  ],
  diagramKey: 'pu-foaming',
  diagramCaption:
    'Animasi proses Urethane Foaming: injeksi campuran cairan PU ke rongga kabinet, ekspansi mengisi setiap sudut, curing dalam jig, dan perbandingan dinding normal vs cacat void.',
  visualGallery: [
    {
      key: 'pu-foaming',
      label: 'Animasi PU Foaming',
      caption: 'Tahap mixing → injection → expansion → curing di dalam foaming jig hingga busa mengeras.',
    },
  ],
  tldr: [
    'Rongga dinding kabinet disuntik campuran bahan kimia Polyurethane (polyol + MDI) yang mengembang cepat lalu mengeras (curing).',
    'Busa PU memiliki dua peran sekaligus: penghambat panas utama (insulasi termal) dan perekat struktural yang menguatkan dinding.',
    'Void (rongga kosong), blister/adhesi lemah, dan bodi menggembung karena buka jig terlalu cepat adalah cacat paling kritis.',
  ],
  analogy: {
    title: 'Termos Panas + Lem Mengembang',
    text: 'Busa PU bekerja seperti lapisan dalam termos yang menjaga suhu tetap awet sekaligus seperti lem mengembang yang mengikat pelat baja luar dan plastik dalam menjadi satu struktur kokoh.',
  },
  objectives: [
    'Mengurutkan lima langkah utama proses Urethane Foaming: loading jig, mixing, injection, expansion & curing, dan demolding.',
    'Menjelaskan lima sifat kualitas foam: density, distribution, thermal insulation, adhesion, dan dimensional stability.',
    'Menganalisis dampak cacat void, excess flash, dan curing kurang terhadap efisiensi kulkas serta waktu siklus lini.',
  ],
  introduction: [
    'Jika Anda mengetuk dinding samping kulkas, rasanya padat dan kokoh — tidak kosong seperti kaleng. Rahasianya ada di proses Urethane Foaming, ketika campuran cair disuntikkan ke rongga dinding lalu mengembang menjadi ribuan sel mikro tertutup yang menahan panas.',
    'Tahap ini adalah "point of no return": begitu busa mengeras, semua komponen di dalam dinding terkunci permanen.',
  ],
  glossary: [
    {
      term: 'Polyurethane (PU) Foam',
      idMeaning: 'Busa insulasi kaku hasil reaksi polyol dan MDI (isocyanate) yang mengembang mengisi rongga tertutup.',
      example: 'Struktur sel tertutupnya menghambat perpindahan panas dari luar ke dalam kulkas.',
    },
    {
      term: 'Foaming Jig',
      idMeaning: 'Cetakan penahan kokoh yang mengunci kabinet dari sisi luar dan dalam selama busa mengembang.',
      example: 'Tanpa jepitan jig yang kuat, tekanan busa membuat dinding kulkas melengkung.',
    },
    {
      term: 'Curing Time',
      idMeaning: 'Durasi pengerasan di dalam jig sebelum kabinet boleh dilepas agar tidak mengembang susulan.',
      example: 'Membuka jig sebelum waktunya menyebabkan post-expansion (dinding menggembung).',
    },
    {
      term: 'Void (Rongga Kosong)',
      idMeaning: 'Area di dalam dinding yang tidak terisi busa PU secara penuh.',
      example: 'Menciptakan jembatan termal (thermal bridge) yang memicu embun di dinding luar.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Reaksi Dasar & Lima Karakteristik Kualitas PU Foam',
      paragraphs: [
        'Secara teori umum, campuran cair polyol dan MDI (bersama bahan pendukung proses) bereaksi secara eksotermik menghasilkan gelembung gas mikro, mengembang mengisi seluruh sudut rongga sempit, lalu mengeras (curing). Mutunya dinilai melalui lima sifat utama:',
      ],
      comparisonTable: {
        headers: ['Sifat Kualitas', 'Makna Sederhana', 'Dampak ke Produk'],
        rows: [
          ['Foam Density', 'Kepadatan massa per volume busa', 'Keseimbangan kekuatan struktur, bobot, dan biaya bahan'],
          ['Distribution', 'Kerataan aliran ke seluruh sudut dinding', 'Mencegah titik kosong (void) di area atas/pojok'],
          ['Thermal Insulation', 'Kemampuan menghambat panas masuk', 'Hemat listrik dan mencegah kondensasi luar'],
          ['Adhesion', 'Kekuatan rekat busa ke logam & plastik', 'Dinding terasa solid tanpa menggelembung (blister)'],
          ['Dimensional Stability', 'Bentuk tetap rata setelah jig dibuka', 'Mencegah dinding menggembung sehingga rak pas'],
        ],
      },
    },
    {
      heading: 'Kenapa Tidak Boleh Memangkas Waktu Curing?',
      paragraphs: [
        'Durasi injeksi dan curing di dalam jig sering membuat stasiun foaming menjadi titik penentu kecepatan lini (bottleneck). Meski tergoda mempercepat bukaan jig demi menambah output, tindakan itu berbahaya: busa yang belum mengeras tuntas akan terus mendorong dinding (post-expansion), merusak dimensi kabinet, dan justru menaikkan scrap.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Loading ke Foaming Jig',
      input: 'Kabinet pra-foaming yang lulus inspeksi',
      process: 'Masukkan dan kunci rapat kabinet di dalam foaming jig agar bentuk dinding tertahan kokoh.',
      output: 'Kabinet terkunci siap injeksi.',
    },
    {
      step: '2',
      title: 'Dosing & Mixing',
      input: 'Komponen cairan polyol & MDI',
      process: 'Pompa takar mengalirkan kedua bahan menuju mixing head untuk dicampur seragam.',
      output: 'Campuran reaksi cair siap disuntikkan.',
    },
    {
      step: '3',
      title: 'Injection',
      input: 'Campuran cair PU',
      process: 'Suntikkan takaran tepat (shot weight) ke rongga kabinet melalui lubang injeksi.',
      output: 'Rongga mulai terisi busa yang bereaksi.',
    },
    {
      step: '4',
      title: 'Expansion & Curing',
      input: 'Busa mengembang di dalam jig terkunci',
      process: 'Biarkan gas mengalir keluar lewat lubang venting sementara busa mengisi sudut dan mengeras penuh.',
      output: 'Busa kaku merekat kuat ke outer & inner wall.',
    },
    {
      step: '5',
      title: 'Demolding & Inspection',
      input: 'Kabinet pasca-curing',
      process: 'Buka jig setelah waktu curing tercapai, periksa kebocoran busa (flash), kerataan dinding, dan berat unit.',
      output: 'Kabinet berinsulasi siap ke Final Assembly.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Sebelum Injeksi',
      check: 'Penguncian foaming jig dan kebersihan lubang udara (venting).',
      standard: 'Jig terkunci rapat dan jalur venting tidak tersumbat sisa busa.',
    },
    {
      stage: 'Saat Injeksi & Curing',
      check: 'Konsistensi berat tembakan (shot weight) dan pemenuhan waktu curing.',
      standard: 'Sesuai rentang proses; tidak membuka jig sebelum waktu curing selesai.',
    },
    {
      stage: 'Pasca Demolding',
      check: 'Kerataan permukaan dinding (bebas blister/gembung), tidak ada excess flash, dan berat akhir.',
      standard: 'Tidak terdengar area kopong pada uji ketuk maupun deformasi bukaan rak.',
    },
  ],
  machines: [
    {
      name: 'PU Foaming Machine & Foaming Jig Press',
      function: 'Menakar, mencampur, dan menyuntikkan PU ke kabinet sambil menahan dimensi saat curing.',
      principle: 'Pompa takar bertekanan mencampur polyol–MDI di mixing head; rangka jig menahan gaya dorong ekspansi.',
      components: ['Tangki & Pompa Takar', 'Mixing Head', 'Foaming Jig (Outer & Inner Plug)', 'Sistem Venting & Kontrol Suhu'],
      inputOutput: 'Kabinet kosong + bahan PU → Kabinet padat berinsulasi.',
      considerations: 'Waktu curing dalam jig membatasi kapasitas per jam sehingga disiplin perawatan jig sangat penting.',
    },
  ],
  industrialApplication: [
    'Pemantauan shot weight (berat hasil injeksi) menjadi indikator cepat mendeteksi kurang isi (incomplete filling) sebelum muncul keluhan embun.',
    'Karena hasil foaming bersifat permanen, cacat void atau deformasi berpotensi menjadi scrap berbiaya tinggi.',
    'Kebersihan area nozzle dan lubang venting membantu mencegah penyumbatan aliran busa antar siklus.',
  ],
  panasonicContext: {
    pmiNote:
      'Pengisian insulasi urethane adalah bagian inti Tahap 3 (Cabinet Forming & Assembly) pada dokumentasi historis PMI (Hedi Nata, 2018/2019).',
    globalNote:
      'Liputan pabrik induk Panasonic di Kusatsu, Jepang (Mynavi News) menyoroti inovasi penipisan lapisan urethane (dicontohkan 16 mm pada model mutakhir di pabrik Jepang tersebut) untuk memperbesar ruang dalam. Angka tersebut BUKAN parameter terverifikasi PMI.',
    generalNote:
      'Penjelasan reaksi polyol–MDI, lima sifat kualitas foam, dan kategori cacat merujuk pada teori umum manufaktur peralatan rumah tangga.',
    limitationNote:
      'Formulasi kimia, rasio campuran, tekanan injeksi, serta suhu jig aktual PMI bersifat rahasia dan tidak dicantumkan.',
  },
  defects: [
    {
      name: 'Void / Incomplete Filling (Rongga Kosong)',
      appearance: 'Terdengar kopong saat diketuk atau muncul embun (kondensasi) di dinding luar saat uji dingin.',
      causes: 'Takaran cairan kurang, lubang venting tersumbat, atau aliran busa terhambat sebelum mengeras.',
      impact: 'Jembatan termal membuat panas masuk, kompresor boros listrik, dan dinding berembun.',
      inspection: 'Pantauan shot weight, uji ketuk, atau pemeriksaan termografi sampel.',
      prevention: 'Jaga konsistensi takaran, bersihkan venting berkala, dan pantau suhu proses.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Deformation / Excess Flash / Blister',
      appearance: 'Dinding menggembung, busa meluap keluar celah, atau kulit dinding menggelembung terpisah (poor adhesion).',
      causes: 'Jig dibuka sebelum curing selesai, penguncian longgar, atau segel pra-foaming bocor.',
      impact: 'Rak tidak muat dipasang, pembersihan lama, atau kelemahan struktur dinding.',
      inspection: 'Pemeriksaan visual dan ukur bukaan kabinet setelah demolding.',
      prevention: 'Patuhi durasi curing standar dan perketat cek jig serta pra-foaming.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE menyeimbangkan dua hal krusial di lini foaming: menjaga stabilitas kualitas permanen (shot weight & curing) sekaligus mengelola cycle time jig sebagai potensi bottleneck.',
    pillars: [
      { label: 'Zero Shortcut Curing', insight: 'Memangkas beberapa detik waktu curing demi target cepat justru memicu scrap gembung.' },
      { label: 'Data Per Jig', insight: 'Lacak berat tembakan dan lokasi cacat per nomor jig agar sumber masalah cepat ditemukan.' },
    ],
    scenario: {
      title: 'Skenario: Titik Embun Muncul di Dinding Kanan Atas Saat Uji Dingin',
      situation: 'Tim uji menemukan beberapa unit menunjukkan kondensasi lokal di area kanan atas kabinet tanpa tanda busa bocor.',
      steps: [
        'Tandai unit dan catat nomor jig foaming tempat kabinet tersebut diproses.',
        'Periksa tren berat hasil injeksi (shot weight) apakah menurun pada jam produksi terkait.',
        'Laporkan temuan ke tim foaming & maintenance untuk memeriksa lubang venting serta aliran di sudut kanan atas.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Urethane Foaming',
    instruction: 'Pilih jawaban terbaik terkait kualitas dan pengendalian proses foaming.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-07-p1',
        prompt: 'Apa dampak paling kritis bila terdapat void (rongga udara kosong) cukup besar di dalam dinding insulasi?',
        options: [
          { id: 'a', label: 'Panas luar lebih mudah merembes masuk sehingga kerja kompresor meningkat dan listrik boros', feedback: 'Benar! Void menciptakan jembatan termal dan berisiko memicu embun di dinding luar.' },
          { id: 'b', label: 'Warna cat luar langsung memudar', feedback: 'Kurang tepat — void berdampak pada insulasi termal dan kekuatan struktur.' },
          { id: 'c', label: 'Bobot kulkas menjadi dua kali lebih berat', feedback: 'Salah — rongga kosong justru membuat bobot sedikit lebih ringan dari standar.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-07-p2',
        prompt: 'Mengapa memotong waktu curing beberapa detik demi mengejar target output justru merugikan pabrik?',
        options: [
          { id: 'a', label: 'Busa yang belum mengeras tuntas akan mengalami post-expansion sehingga dinding menggembung', feedback: 'Tepat! Deformasi kabinet pasca-foaming sulit diperbaiki dan menaikkan biaya kualitas.' },
          { id: 'b', label: 'Karena kabel listrik otomatis putus', feedback: 'Salah — masalah utamanya adalah stabilitas dimensi busa yang belum kaku.' },
          { id: 'c', label: 'Tidak ada risiko selama operator memakai sarung tangan', feedback: 'Kurang tepat — sarung tangan melindungi operator, bukan mencegah deformasi kabinet.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Urethane Foaming mengunci outer cabinet dan inner liner dengan busa hasil reaksi polyol + MDI.',
    'Lima sifat kualitas: density, distribution, thermal insulation, adhesion, dan dimensional stability.',
    'Void memicu jembatan termal/embun; membuka jig terlalu dini memicu deformasi dinding.',
    'Catatan angka ketebalan 16 mm hanya berasal dari liputan Kusatsu (Jepang), bukan parameter PMI.',
  ],
};

export default content;

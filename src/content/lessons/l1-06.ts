import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-06',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'cabinet-cross-section',
  diagramCaption:
    'Penampang struktur kabinet hasil penggabungan Outer Cabinet baja, Inner Liner plastik, dan rongga dinding siap diisi busa insulasi PU.',
  visualGallery: [
    {
      key: 'cabinet-cross-section',
      label: 'Penampang Kabinet',
      caption: 'Kesejajaran dinding luar dan dalam menentukan keseragaman rongga insulasi.',
    },
  ],
  tldr: [
    'Di tahap Cabinet Forming & Assembly, jalur logam (outer cabinet) dan jalur plastik (inner liner) akhirnya bertemu.',
    'Panel samping/atas (U-shell), inner liner, panel belakang, dan panel bawah digabung membentuk rongga dinding tertutup.',
    'Inspeksi pra-foaming memastikan kabinet siku, bebas celah sambungan, serta pipa dalam dan kabel sudah terpasang benar.',
  ],
  analogy: {
    title: 'Menyusun Bekisting Sebelum Pengecoran',
    text: 'Merakit kabinet itu seperti merangkai cetakan bekisting dinding: rangka luar dan dalam harus berdiri lurus, siku, dan rapat tanpa celah — barulah siap diisi material insulasi di tahap berikutnya.',
  },
  objectives: [
    'Menjelaskan urutan penggabungan outer cabinet, inner liner, back panel, dan bottom panel.',
    'Memahami pentingnya kesejajaran (alignment) untuk keseragaman rongga insulasi.',
    'Mengenali poin wajib pada inspeksi pra-foaming sebelum kabinet masuk mesin Urethane Foaming.',
  ],
  introduction: [
    'Sampai tahap sebelumnya, bodi baja dan dinding dalam plastik masih berjalan di dua lintasan terpisah. Cabinet Forming & Assembly adalah titik temu pertama mereka.',
    'Karena tahap berikutnya (Urethane Foaming) bersifat permanen, semua sambungan, posisi pipa dalam, dan kelurusan siku harus benar-benar tuntas di sini.',
  ],
  glossary: [
    {
      term: 'Outer Cabinet (U-Shell)',
      idMeaning: 'Panel baja luar yang telah ditekuk membentuk sisi kiri, atas, dan kanan bodi kulkas.',
      example: 'Menjadi rangka pelindung luar dan penopang kekuatan struktural unit.',
    },
    {
      term: 'Mating Inner–Outer',
      idMeaning: 'Proses menyatukan inner liner ke dalam outer cabinet dengan celah rongga seimbang di sekelilingnya.',
      example: 'Jika miring, satu sisi dinding terlalu tipis dan sisi seberangnya terlalu tebal.',
    },
    {
      term: 'Back & Bottom Panel',
      idMeaning: 'Penutup logam/papan di sisi belakang dan dasar kabinet untuk membentuk rongga tertutup.',
      example: 'Juga menampung dudukan ruang mesin kompresor di bagian bawah belakang.',
    },
    {
      term: 'Pre-Foaming Inspection',
      idMeaning: 'Pemeriksaan terakhir kelurusan, kelengkapan komponen dalam, dan kerapatan sambungan sebelum injeksi PU.',
      example: 'Menghindari busa bocor atau kabel lupa dipasang sebelum terkunci permanen.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Persiapan Kabinet Tidak Boleh Terburu-buru?',
      paragraphs: [
        'Rongga di antara outer cabinet dan inner liner akan menampung cairan busa PU yang mengembang dan menimbulkan tekanan keluar. Bila kabinet baling (twist) atau ada celah di sambungan panel belakang/dasar, busa bertekanan akan merembes keluar (foam leakage), mengotori jig, dan meninggalkan area kosong (void) di dalam dinding.',
      ],
    },
    {
      heading: 'Peran Tiap Bagian Struktur Kabinet',
      paragraphs: [
        'Penggabungan presisi antar komponen berikut menciptakan kerangka bodi yang siap menopang pintu, rak, dan sistem pendingin:',
      ],
      comparisonTable: {
        headers: ['Komponen', 'Peran dalam Kabinet', 'Risiko Bila Tidak Presisi'],
        rows: [
          ['Outer Cabinet (U-Shell)', 'Casing luar & penopang kekuatan', 'Bodi miring, pintu sulit sejajar'],
          ['Inner Liner (terrakit)', 'Dinding dalam & rongga rak', 'Ketebalan insulasi tidak merata'],
          ['Back & Bottom Panel', 'Menutup rongga & rangka mesin bawah', 'Celah bocor busa PU & dudukan kompresor tidak rata'],
          ['Pipa & Kabel Dalam', 'Jalur kondensor/drainase & kelistrikan dalam', 'Tertinggal atau terjepit permanen setelah foaming'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Cabinet Forming (Outer Shell)',
      input: 'Panel baja hasil Sheet Metal',
      process: 'Tekuk dan bentuk panel luar menjadi profil U-shell serta periksa kesikuan sudut.',
      output: 'Outer cabinet siap rakit.',
    },
    {
      step: '2',
      title: 'Mating Inner Liner & Komponen Dalam',
      input: 'Outer cabinet + Inner Liner rakitan + pipa/kabel dalam',
      process: 'Masukkan dan posisikan inner liner di dalam outer cabinet memakai fixture, lalu rapikan jalur pipa/kabel.',
      output: 'Rongga dinding kiri–atas–kanan sejajar.',
    },
    {
      step: '3',
      title: 'Pemasangan Back & Bottom Panel',
      input: 'Kabinet setengah jadi + panel belakang & bawah',
      process: 'Pasang dan kunci penutup belakang serta dasar kabinet agar rongga tertutup penuh.',
      output: 'Struktur kabinet utuh pra-foaming.',
    },
    {
      step: '4',
      title: 'Pre-Foaming Inspection',
      input: 'Kabinet utuh pra-foaming',
      process: 'Periksa kesikuan, celah sambungan, penutupan tape, serta kelengkapan kabel/pipa dalam.',
      output: 'Kabinet lolos siap masuk lini Urethane Foaming.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Kesikuan & Mating',
      check: 'Jarak rongga antara outer cabinet dan inner liner di kedua sisi.',
      standard: 'Sejajar dan simetris tanpa kondisi baling (twist).',
    },
    {
      stage: 'Sambungan Panel',
      check: 'Kerapatan sambungan back panel, bottom panel, dan sealing tape.',
      standard: 'Tidak ada celah terbuka tempat busa cair bisa merembes keluar.',
    },
    {
      stage: 'Pra-Foaming Check',
      check: 'Kelengkapan pipa dalam dan jalur kabel (wiring) sebelum ditutup.',
      standard: '100% terpasang pada jalur benar karena tidak bisa diakses lagi pasca-foaming.',
    },
  ],
  machines: [
    {
      name: 'Cabinet Forming & Assembly Fixture',
      function: 'Membentuk U-shell kabinet dan menjaga posisi outer cabinet–inner liner tetap siku saat penyambungan.',
      principle: 'Penahan mekanis (clamp & locator) mengunci panel pada dimensi standar sebelum dikencangkan.',
      components: ['U-Shell Forming Roll/Bender', 'Alignment Fixture', 'Fastening Tools'],
      inputOutput: 'Panel logam + inner liner → Kabinet utuh siap foaming.',
      considerations: 'Pin locator yang longgar langsung membuat kabinet miring secara berulang.',
    },
  ],
  industrialApplication: [
    'Sinkronisasi pasokan dari jalur logam (l1-03) dan jalur plastik (l1-05) sangat terasa di titik temu ini; keterlambatan salah satu langsung menghentikan rakitan kabinet.',
    'Daftar cek pra-foaming berfungsi sebagai quality gate untuk menekan scrap permanen berbiaya tinggi.',
  ],
  panasonicContext: {
    pmiNote:
      'Cabinet Forming and Assembly merupakan bagian tahap besar ketiga dalam alur historis PMI (Hedi Nata, 2018/2019).',
    globalNote:
      'Liputan Panasonic Kusatsu (Jepang) menyoroti pentingnya presisi geometri dinding kabinet untuk mendukung insulasi efisien (tanpa mengasumsikan spesifikasi pabrik Jepang tersebut dipakai di PMI).',
    generalNote:
      'Prinsip penggabungan U-shell, mating inner–outer, dan inspeksi pra-foaming merupakan teori umum manufaktur kulkas.',
  },
  defects: [
    {
      name: 'Kabinet Baling / Tidak Siku (Twist)',
      appearance: 'Bentuk kabinet miring atau celah antara dinding dalam dan luar tidak sama kiri–kanan.',
      causes: 'Sudut tekuk panel logam meleset atau fixture perakitan longgar.',
      impact: 'Sulit dimasukkan ke foaming jig, distribusi busa timpang, dan pintu nanti tampak miring.',
      inspection: 'Ukur diagonal/kesikuan dan periksa celah menggunakan jig acuan.',
      prevention: 'Verifikasi fixture secara berkala dan lakukan first-piece check di Sheet Metal.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Celah Terbuka pada Sambungan Panel',
      appearance: 'Ada celah kecil antara back/bottom panel dan outer shell atau tape kurang menempel.',
      causes: 'Urutan pemasangan kurang rapi atau sealing terlewat.',
      impact: 'Busa cair bertekanan bocor keluar (foam leakage), memicu pembersihan lama dan rongga kurang isi.',
      inspection: 'Pemeriksaan visual keliling sambungan pada Pre-Foaming Inspection.',
      prevention: 'Terapkan quality gate pra-foaming sebelum unit didorong ke konveyor foaming.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE mengawal titik temu kabinet karena setiap penyimpangan kecil di sini langsung memengaruhi kualitas insulasi, kelancaran foaming jig, dan kesejajaran pintu di akhir.',
    pillars: [
      { label: 'Quality Gate', insight: 'Menahan kabinet bocor celah di pra-foaming menyelamatkan biaya jig downtime dan scrap.' },
      { label: 'Sinkronisasi Cabang', insight: 'Pantau stok penyangga (buffer) dari jalur logam dan jalur plastik secara seimbang.' },
    ],
    scenario: {
      title: 'Skenario: Dua Kabinet Tertahan di Pre-Foaming Inspection',
      situation: 'Inspektor menahan dua kabinet karena ditemukan celah 2 mm di sudut pertemuan back panel dan panel kanan.',
      steps: [
        'Tahan kedua kabinet agar tidak masuk ke mesin foaming sebelum diperbaiki.',
        'Periksa apakah celah berasal dari kurang rapatnya pemasangan atau sudut tekukan panel kanan yang membuka.',
        'Catat temuan dan koordinasikan dengan leader Sheet Metal bila sudut pelat terbukti menyimpang.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Cabinet Forming & Assembly',
    instruction: 'Jawab pertanyaan singkat tentang perakitan kabinet pra-foaming.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-06-p1',
        prompt: 'Sebelum kabinet masuk mesin Urethane Foaming, ditemukan celah sambungan pada panel belakang. Risiko terbesar bila tetap dilanjutkan adalah?',
        options: [
          { id: 'a', label: 'Busa cair bertekanan dapat merembes keluar, mengotori jig, dan menyisakan rongga kurang isi', feedback: 'Benar! Tekanan ekspansi busa mendorong cairan keluar dari celah terkecil sekalipun.' },
          { id: 'b', label: 'Warna pelat luar berubah menjadi kusam', feedback: 'Kurang tepat — masalah utamanya adalah kebocoran busa dan cacat insulasi.' },
          { id: 'c', label: 'Kompresor menjadi lebih ringan', feedback: 'Salah — kompresor bahkan belum dipasang pada tahap kabinet ini.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-06-p2',
        prompt: 'Mengapa kelengkapan kabel dan pipa dalam wajib dicek sebelum kabinet dikirim ke foaming?',
        options: [
          { id: 'a', label: 'Karena setelah busa mengeras, komponen di dalam dinding terkunci permanen dan sangat sulit diperbaiki', feedback: 'Tepat! Foaming adalah tahap "point of no return" untuk isi dinding kabinet.' },
          { id: 'b', label: 'Supaya mesin foaming bekerja lebih pelan', feedback: 'Salah — pengecekan dilakukan demi memastikan fungsi produk lengkap dan bebas scrap.' },
          { id: 'c', label: 'Karena kabel tidak boleh melewati dinding kulkas', feedback: 'Kurang tepat — jalur kabel internal memang dirancang berada di balik dinding berinsulasi.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Cabinet Forming & Assembly menyatukan jalur logam (outer cabinet) dan jalur plastik (inner liner).',
    'Back panel, bottom panel, pipa dalam, dan kabel harus lengkap serta rapat sebelum foaming.',
    'Pre-Foaming Inspection adalah gerbang utama mencegah kebocoran busa dan scrap permanen.',
  ],
};

export default content;

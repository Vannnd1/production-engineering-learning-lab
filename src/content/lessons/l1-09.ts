import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-09',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-test', 'ref-general-theory'],
  diagramKey: 'final-assembly',
  diagramCaption:
    'Peta 6 zona Final Assembly: klik tiap zona untuk melihat integrasi kompresor, pipa tembaga, pengisian refrigeran, kelistrikan, pintu, dan aksesori interior.',
  visualGallery: [
    {
      key: 'final-assembly',
      label: 'Peta 6 Zona Final Assembly',
      caption: 'Urutan perakitan akhir di atas konveyor dari pemasangan mesin hingga unit siap diuji.',
    },
  ],
  tldr: [
    'Final Assembly adalah tempat seluruh sub-rakitan bertemu: kabinet berinsulasi, pintu, kompresor, pipa pendingin, kabel, dan rak interior.',
    'Tahap paling kritis adalah brazing pipa, penarikan vakum untuk membuang udara/uap air, lalu pengisian refrigeran tepat takaran.',
    'Kerapian pengerjaan (workmanship), konektor anti-salah (poka-yoke), dan keseimbangan waktu antar stasiun menentukan kelancaran lini.',
  ],
  analogy: {
    title: 'Merakit PC di Meja Akhir',
    text: 'Casing (kabinet) dan panel samping (pintu) sudah siap. Di Final Assembly kita memasang "jantung" (kompresor), menyambung jalur pendingin (pipa), merapikan kabel (wiring harness), lalu menyalakannya untuk pertama kali.',
  },
  relatedLab: {
    label: 'Simulasi Proses Kulkas',
    to: '/interactive-lab/refrigerator-process',
    description: 'Ikuti alur lengkap dari bahan baku hingga unit keluar dari Final Assembly.',
  },
  objectives: [
    'Memetakan urutan pekerjaan inti di Final Assembly mulai dari sistem pendingin hingga aksesori interior.',
    'Menjelaskan alasan sirkuit pipa wajib divakum sebelum diisi refrigeran.',
    'Mengenali risiko workmanship seperti sambungan bocor, konektor longgar, dan pintu tidak sejajar.',
  ],
  introduction: [
    'Di Final Assembly, komponen yang sebelumnya terpisah akhirnya disatukan menjadi sebuah kulkas yang bisa menyala dan mendinginkan makanan. Karena banyak stasiun bekerja berurutan di atas konveyor, hambatan kecil di satu titik langsung memengaruhi seluruh lini.',
    'Klik zona-zona pada diagram di atas untuk mengenal tanggung jawab setiap pos kerja.',
  ],
  glossary: [
    {
      term: 'Brazing (Pematrian Pipa)',
      idMeaning: 'Menyambung pipa tembaga menggunakan panas tinggi dan logam pengisi agar sirkuit kedap gas.',
      example: 'Celah mikro di sambungan brazing membuat refrigeran bocor perlahan di rumah pelanggan.',
    },
    {
      term: 'Vacuum & Refrigerant Charging',
      idMeaning: 'Menyedot habis udara dan uap air dari pipa, lalu mengisi refrigeran dengan massa terukur.',
      example: 'Uap air yang tersisa dapat membeku dan menyumbat saluran sempit pipa kapiler.',
    },
    {
      term: 'Wiring Harness',
      idMeaning: 'Rangkaian kabel terpadu yang menghubungkan kompresor, kipas, lampu, dan papan kontrol.',
      example: 'Bentuk/warna konektor berbeda (poka-yoke) mencegah salah colok saat merakit cepat.',
    },
    {
      term: 'Workmanship',
      idMeaning: 'Kerapian, ketelitian, dan kepatuhan operator terhadap urutan kerja standar.',
      example: 'Pemasangan engsel lurus dan jalur kabel tidak terjepit adalah contoh workmanship baik.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Vacuum Wajib Dilakukan Sebelum Charging?',
      paragraphs: [
        'Setelah kompresor dipasang di dudukan karet peredam getaran dan pipa tembaga disambung (brazing) menjadi lingkaran tertutup, isi pipa masih mengandung udara serta uap air. Jika refrigeran langsung disuntikkan, udara mengganggu tekanan kerja dan uap air bisa membeku menyumbat pipa kapiler.',
        'Karena itu, mesin vacuum menarik tekanan turun lebih dulu sebelum mesin charging mengisi takaran refrigeran secara presisi dan menutup ujung pipa.',
      ],
    },
    {
      heading: 'Kelistrikan, Pintu & Aksesori Akhir',
      paragraphs: [
        'Pada pos berikutnya, wiring harness dirapikan agar tidak menyentuh bagian panas/bergerak atau terjepit penutup belakang. Pintu dipasang lalu disetel kesejajarannya sehingga gasket menempel penuh tanpa celah. Rak, laci, dan label bagian dalam melengkapi unit sebelum masuk pengujian kualitas.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pemasangan Kompresor & Brazing Pipa',
      input: 'Kabinet berinsulasi, kompresor, pipa tembaga & kondensor',
      process: 'Pasang kompresor di dudukan peredam lalu sambung jalur pipa sirkuit pendingin (brazing).',
      output: 'Sirkuit pipa pendingin tersambung penuh.',
    },
    {
      step: '2',
      title: 'Uji Bocor Awal, Vacuum & Charging',
      input: 'Sirkuit pipa tersambung + refrigeran',
      process: 'Cek kebocoran awal, tarik vakum udara/uap air, suntikkan massa refrigeran sesuai standar, lalu segel pipa.',
      output: 'Sistem pendingin siap beroperasi.',
      note: 'Durasi vacuum sering menjadi salah satu stasiun terlama di Final Assembly.',
    },
    {
      step: '3',
      title: 'Instalasi Kelistrikan (Wiring Harness)',
      input: 'Wiring harness, papan kontrol, penutup ruang mesin',
      process: 'Hubungkan seluruh konektor hingga terkunci, rapikan klip jalur kabel agar tidak terjepit.',
      output: 'Sistem kelistrikan terpasang rapi.',
    },
    {
      step: '4',
      title: 'Pemasangan Pintu, Aksesori & End-of-Line Check',
      input: 'Pintu dari jalur paralel, engsel, rak & laci',
      process: 'Pasang pintu, setel kerapatan gasket & alignment, lengkapi rak dalam, dan cek kelengkapan akhir.',
      output: 'Unit kulkas utuh siap masuk Quality Control & Testing.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Pasca Brazing',
      check: 'Kualitas sambungan pipa tembaga dan kerapian jalur tanpa tekukan tajam.',
      standard: 'Bebas kebocoran gas (leak check lulus) dan pipa tidak saling bergesekan.',
    },
    {
      stage: 'Vacuum & Charging',
      check: 'Tekanan vakum tercapai dan takaran massa refrigeran sesuai model.',
      standard: 'Tidak ada udara/lembap tertinggal dan charging berada dalam batas standar.',
    },
    {
      stage: 'Kelistrikan & Pintu',
      check: 'Konektor terkunci penuh, jalur kabel aman, serta kesejajaran pintu dan gasket.',
      standard: 'Gasket menempel rapat di seluruh keliling tanpa celah dan pintu sejajar.',
    },
  ],
  machines: [
    {
      name: 'Stasiun Vacuum & Refrigerant Charging',
      function: 'Mengosongkan sirkuit pipa dari udara/lembap lalu mengisi refrigeran dengan massa presisi.',
      principle: 'Pompa vakum menurunkan tekanan pipa hingga ambang target, diikuti pengisian otomatis terukur.',
      components: ['Pompa Vakum', 'Sensor Tekanan', 'Unit Charging Presisi', 'Detektor Kebocoran'],
      inputOutput: 'Sirkuit pipa kosong → Sirkuit terisi refrigeran siap uji.',
      considerations: 'Kalibrasi timbangan/meter charging dan kondisi selang penghubung harus dipantau rutin.',
    },
  ],
  industrialApplication: [
    'Final Assembly adalah arena utama penerapan Line Balancing, Poka-Yoke konektor kabel, dan evaluasi ergonomi operator.',
    'Keterlambatan di satu stasiun konveyor (bottleneck) langsung menciptakan antrean unit di hulu dan menganggurnya stasiun hilir.',
    'Kualitas sambungan pipa di sini menentukan hasil Copper Pipe Durability Test pada pengujian keandalan Panasonic Global.',
  ],
  panasonicContext: {
    pmiNote:
      'Final Assembly adalah inti awal tahap kelima (Final Assembly & Packing) pada dokumentasi historis PMI (Hedi Nata, 2018/2019).',
    globalNote:
      'Referensi resmi Panasonic Global menegaskan pentingnya ketahanan pipa tembaga (copper pipe durability) dan keamanan operasi yang sangat bergantung pada mutu perakitan akhir.',
    generalNote:
      'Urutan brazing, vakum, charging, instalasi listrik, serta penyetelan pintu mengacu pada praktik umum manufaktur kulkas.',
  },
  defects: [
    {
      name: 'Kebocoran Pipa / Konektor Listrik Longgar',
      appearance: 'Kulkas kurang dingin, jejak minyak di sambungan, atau lampu/kipas gagal menyala.',
      causes: 'Sambungan brazing berpori, pipa terjepit, atau konektor tidak ditekan sampai bunyi klik.',
      impact: 'Unit gagal uji fungsi akhir dan berisiko bahaya kelistrikan maupun klaim pelanggan.',
      inspection: 'Detektor kebocoran elektronik (leak detector) dan pemeriksaan tarik ringan/visual konektor.',
      prevention: 'Sertifikasi operator brazing, poka-yoke konektor, dan cek rutin alat charging.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Pintu Miring / Gasket Tidak Rapat',
      appearance: 'Celah antar pintu tidak rata atau sudut karet tidak menempel penuh ke bodi kabinet.',
      causes: 'Pemasangan engsel kurang pas atau penyetelan kesejajaran terlewat.',
      impact: 'Udara lembap luar masuk, memicu bunga es, kerja kompresor berat, dan pemborosan energi.',
      inspection: 'Inspeksi alignment visual dan uji kerapatan gasket di akhir lini.',
      prevention: 'Gunakan panduan torsi & posisi engsel serta cek visual wajib sebelum unit dilepas.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Di Final Assembly, PE memfokuskan pengamatan pada keseimbangan waktu siklus antar stasiun, pencegahan salah rakit (poka-yoke), dan kerapian material di tepi lini.',
    pillars: [
      { label: 'Keseimbangan Lini', insight: 'Stasiun paling lambat (mis. vacuum/charging atau pasang pintu) menentukan output seluruh konveyor.' },
      { label: 'Poka-Yoke', insight: 'Konektor berkode bentuk dan wadah komponen per model mencegah salah pasang saat irama cepat.' },
    ],
    scenario: {
      title: 'Skenario: Antrean Konveyor Menumpuk Sebelum Stasiun Pasang Pintu',
      situation: 'Selama shift pagi, unit terus berhenti di depan stasiun pasang pintu sementara stasiun di belakangnya menganggur.',
      steps: [
        'Amati waktu aktual tiap langkah kerja (ambil pintu, pasang engsel, kencangkan baut, cek lurus).',
        'Catat apakah operator sering berjalan jauh mengambil pintu atau kesulitan mencari baut sesuai model.',
        'Susun usulan penataan rak suplai pintu agar lebih dekat dan laporkan ke pembimbing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Final Assembly',
    instruction: 'Pilih jawaban terbaik terkait urutan kerja kritis Final Assembly.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-09-p1',
        prompt: 'Mengapa pipa pendingin wajib divakum terlebih dahulu sebelum diisi refrigeran?',
        options: [
          { id: 'a', label: 'Agar udara dan uap air keluar sehingga tidak mengganggu tekanan kerja atau membeku menyumbat pipa kapiler', feedback: 'Tepat! Sedikit uap air yang tersisa bisa membeku dan menghambat aliran refrigeran.' },
          { id: 'b', label: 'Supaya suara pintu menutup menjadi lebih lembut', feedback: 'Salah — vakum pipa hanya berkaitan dengan sirkuit pendingin.' },
          { id: 'c', label: 'Untuk mendinginkan cat luar kabinet', feedback: 'Salah — tidak ada hubungan dengan pengecatan bodi luar.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-09-p2',
        prompt: 'Saat Final Assembly, pintu terpasang miring sehingga gasket tidak rapat di satu sudut. Risiko langsungnya adalah?',
        options: [
          { id: 'a', label: 'Tidak berpengaruh apa-apa selama kompresor menyala', feedback: 'Salah — justru kompresor akan dipaksa bekerja jauh lebih berat.' },
          { id: 'b', label: 'Udara lembap masuk memicu bunga es, kerja kompresor berat, dan pemborosan energi', feedback: 'Benar! Celah gasket merusak efisiensi pendinginan seluruh kulkas.' },
          { id: 'c', label: 'Kardus kemasan menjadi robek', feedback: 'Kurang tepat — masalahnya terjadi pada performa termal kulkas.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Final Assembly menyatukan kabinet, pintu, sistem pendingin, kelistrikan, dan aksesori di atas konveyor.',
    'Brazing kedap gas, vakum bebas uap air, dan takaran refrigeran presisi menentukan keandalan pendinginan.',
    'Kerapian pemasangan pintu/gasket dan keseimbangan waktu stasiun menjaga mutu dan output harian.',
  ],
};

export default content;

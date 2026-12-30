import type { LessonContent } from '../../types/learning';

export const MODULE_01_PART_2: LessonContent[] = [
  {
    lessonId: 'm01-l04',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'vacuum-forming',
    diagramCaption:
      'Diagram interaktif lima langkah utama proses Vacuum Forming (Teori Manufaktur Umum). Klik tiap langkah untuk melihat perubahan bentuk lembaran plastik.',
    objectives: [
      'Menjelaskan definisi vacuum forming dan prinsip tekanan udara yang membentuk lembaran plastik.',
      'Mengidentifikasi fungsi mold, sistem pemanas, sistem vakum, dan pendinginan dalam satu siklus mesin.',
      'Mengenali enam potensi cacat umum vacuum forming beserta penyebab umumnya.',
      'Memahami bagaimana Production Engineer menyelidiki cacat ketebalan tanpa mengoperasikan mesin secara sembarangan.',
    ],
    introduction: [
      'Pernahkah Anda bertanya-tanya bagaimana satu lembar plastik datar bisa berubah menjadi ruang dalam kulkas yang memiliki lekukan, sudut tajam, dan rel dudukan rak sekaligus? Jawabannya adalah proses Vacuum Forming — salah satu teknik thermoforming paling penting dalam industri kulkas.',
      'Pada pelajaran teknis utama ini, kita membedah cara kerja fisik vacuum forming dari awal hingga akhir berdasarkan teori manufaktur umum. Tidak ada angka suhu atau tekanan pabrik PMI yang dikarang di sini.',
    ],
    glossary: [
      {
        term: 'Vacuum Pressure (tekanan vakum)',
        idMeaning: 'Kondisi tekanan udara di bawah lembaran dibuat lebih rendah dari udara luar sehingga udara atmosfer menekan plastik menempel ke cetakan.',
        example: 'Saat pompa vakum mengisap udara keluar dari lubang kecil di mold, lembaran lunak langsung tertarik rapat ke dinding cetakan.',
      },
      {
        term: 'Mold (cetakan)',
        idMeaning: 'Komponen berbentuk ruang 3D yang menentukan geometri akhir inner liner atau inner door.',
        example: 'Mold yang memiliki lubang ventilasi mikro memungkinkan udara terjebak keluar dengan cepat.',
      },
      {
        term: 'Demolding (pelepasan dari cetakan)',
        idMeaning: 'Tahap melepas produk plastik yang sudah dingin dan kaku dari permukaan mold.',
        example: 'Sudut kemiringan dinding mold (draft angle) memudahkan proses demolding tanpa merusak part.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Prinsip Dasar: Udara Luar yang "Mendorong" Plastik',
        paragraphs: [
          'Banyak pemula mengira vakum "menarik" plastik secara ajaib. Sebenarnya, ketika pompa vakum mengosongkan udara di rongga antara lembaran panas dan mold, tekanan udara atmosfer di sisi atas lembaran tetap besar. Perbedaan tekanan inilah yang mendorong lembaran plastik melentur dan menempel ketat mengikuti setiap kontur mold.',
          'Karena lembaran plastik ditarik masuk ke rongga yang lebih dalam dari ukuran awalnya, area sudut atau dasar rongga secara alami mengalami peregangan lebih besar sehingga berpotensi menjadi lebih tipis dibanding area datar. Kontrol distribusi panas sangat krusial agar peregangan berlangsung merata.',
        ],
      },
      {
        heading: 'Perbandingan Cacat Umum Vacuum Forming (Teori Umum)',
        paragraphs: [
          'Berikut enam potensi cacat yang lazim dipelajari dalam teori proses vacuum forming:',
        ],
        comparisonTable: {
          headers: ['Jenis Cacat', 'Ciri Visual', 'Kemungkinan Penyebab Umum'],
          rows: [
            ['Uneven thickness (ketebalan tidak merata)', 'Sudut/dasar terlalu tipis, area lain tebal', 'Distribusi panas tidak seragam atau desain tarikan terlalu dalam'],
            ['Wrinkles (kerutan)', 'Lipatan plastik terutama dekat sudut atau tepi', 'Lembaran terlalu panas/melorot atau penjepitan kurang merata'],
            ['Incomplete forming (bentuk kurang tajam)', 'Sudut tumpul, kontur detail tidak tercetak penuh', 'Pemanasan kurang atau hisapan vakum/ventilasi terhambat'],
            ['Surface marks (bekas permukaan)', 'Bintik, garis, atau tekstur tidak halus', 'Debu/kotoran pada mold atau kontaminasi pada lembaran'],
            ['Cracks (retak)', 'Retakan halus di sudut atau tepi lubang', 'Pendinginan terlalu mendadak, tekanan berlebih saat demold, atau suhu terlalu rendah'],
            ['Dimensional deviation', 'Ukuran luar atau posisi rel rak bergeser', 'Penyusutan termal tidak seragam atau fixture kurang presisi'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Clamping',
        input: 'Lembaran plastik datar',
        process: 'Menjepit seluruh tepi lembaran agar kedap udara dan tidak meleset',
        output: 'Lembaran terkunci di rangka',
      },
      {
        step: '2',
        title: 'Heating',
        input: 'Lembaran terjepit',
        process: 'Heater memanaskan lembaran secara merata hingga mencapai kondisi lentur',
        output: 'Lembaran plastis siap dibentuk',
      },
      {
        step: '3',
        title: 'Vacuum Draw (Forming)',
        input: 'Lembaran lunak di atas mold',
        process: 'Mold bertemu lembaran dan sistem vakum mengisap udara keluar',
        output: 'Plastik menempel rapat ke kontur mold',
      },
      {
        step: '4',
        title: 'Cooling',
        input: 'Plastik menempel pada mold',
        process: 'Pendinginan sampai plastik kembali kaku dan stabil',
        output: 'Bentuk 3D terkunci',
      },
      {
        step: '5',
        title: 'Demolding & Trimming',
        input: 'Part kaku pada mold',
        process: 'Pelepasan dari mold (kadang dibantu hembusan udara ringan), lalu pemangkasan tepi',
        output: 'Komponen inner liner/inner door siap inspeksi',
      },
    ],
    machines: [
      {
        name: 'Heating System (Elemen Pemanas)',
        function: 'Melunakkan lembaran plastik secara terkendali dan merata di seluruh luas permukaan.',
        principle: 'Radiasi panas dari zona pemanas yang dapat diatur merata sesuai kebutuhan geometri.',
        components: ['Panel heater terbagi dalam zona', 'Pelindung panas', 'Sensor pemantau suhu'],
        inputOutput: 'Input: lembaran dingin → Output: lembaran lunak siap forming.',
        considerations: 'Pemanas yang menurun kinerjanya di satu zona dapat langsung menyebabkan ketebalan tidak merata.',
      },
      {
        name: 'Vacuum System & Mold Assembly',
        function: 'Mengeluarkan udara dari rongga mold dan membentuk kontur presisi produk.',
        principle: 'Pompa vakum + tangki penampung menghasilkan tarikan cepat melalui lubang ventilasi kecil di mold.',
        components: ['Pompa vakum', 'Katup/valve', 'Saluran & lubang ventilasi mold', 'Sistem pendingin mold'],
        inputOutput: 'Input: udara terjebak + sheet lunak → Output: kontur cetak presisi.',
        considerations: 'Lubang ventilasi kecil dapat tersumbat kotoran sehingga mengurangi ketajaman hasil cetak.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Seluruh mekanisme teknis, diagram interaktif, dan daftar cacat pada lesson ini berasal dari teori manufaktur umum proses vacuum forming untuk industri plastik dan peralatan rumah tangga.',
      limitationNote:
        'Pengaturan suhu aktual, tekanan vakum, waktu pemanasan, desain mold, serta merek mesin vacuum forming di PT Panasonic Manufacturing Indonesia tidak tersedia secara publik dan sengaja tidak dicantumkan.',
    },
    defects: [
      {
        name: 'Uneven Thickness (Ketebalan Tidak Merata)',
        appearance: 'Dinding sudut terasa jauh lebih tipis atau bahkan hampir tembus saat diperiksa.',
        causes: 'Panas zona heater tidak merata, posisi sheet melorot tidak seimbang, atau rasio tarikan terlalu tinggi.',
        impact: 'Dinding tipis berisiko retak saat foaming atau pemakaian, terutama saat menahan beban rak.',
        inspection: 'Pengukuran ketebalan pada titik-titik sampel menggunakan alat ukur ketebalan yang sesuai.',
        prevention: 'Pemeriksaan konsistensi elemen pemanas dan pemantauan tren pengukuran berkala oleh tim berwenang.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Incomplete Forming (Pembentukan Tidak Sempurna)',
        appearance: 'Sudut cetakan terlihat membulat/dangkal dan detail lekukan kurang tegas.',
        causes: 'Waktu/energi pemanasan kurang, kebocoran pada rangka jepit, atau lubang ventilasi mold tersumbat.',
        impact: 'Komponen tidak pas saat dirakit dengan mullion atau kabinet luar.',
        inspection: 'Pemeriksaan visual dan pengecekan kecocokan ukuran (gauge/jig check).',
        prevention: 'Inspeksi kerapatan clamping, pembersihan lubang ventilasi, dan pencatatan kondisi mesin.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Panas pada salah satu zona heater tidak merata atau menurun kinerjanya',
        effect: 'Bagian yang lebih panas meregang berlebihan sehingga dinding sudut menipis ekstrem dan rentan retak saat foaming atau menahan beban rak.',
        detection: 'Pengukuran ketebalan titik sampel (thickness gauge) atau pemeriksaan visual warna/kelenturan sudut.',
        peAnalysis: 'Petakan titik penipisan pada peta part per shift dan sampaikan ke maintenance untuk pengecekan zona heater terkait.',
      },
      {
        condition: 'Lubang ventilasi mold tersumbat atau rangka clamping bocor ringan',
        effect: 'Udara terjebak di sudut sehingga vakum tidak mampu menekan plastik penuh → sudut tumpul (incomplete forming).',
        detection: 'Pemeriksaan visual ketajaman sudut dan uji kecocokan jig/gauge.',
        peAnalysis: 'Bandingkan apakah cacat hanya terjadi pada satu mold/rongga tertentu lalu jadwal pembersihan ventilasi diperketat bersama tim teknis.',
      },
    ],
    productionEngineering: {
      summary:
        'Vacuum forming adalah contoh klasik proses di mana stabilitas parameter (suhu, vakum, waktu siklus) sangat memengaruhi kualitas. Di sini Production Engineer bekerja dengan pendekatan berbasis data.',
      coreQuestions: {
        howItWorks: 'Lembaran plastik dijepit, dipanaskan hingga lentur, lalu tekanan udara atmosfer mendorongnya menempel ke mold saat udara di bawahnya diisap oleh sistem vakum, diikuti pendinginan dan trimming.',
        potentialIssues: 'Uneven thickness (penipisan sudut), kerutan, incomplete forming, bekas permukaan, retak, dan penyimpangan dimensi.',
        howPeEvaluates: 'Mencatat hasil ukur ketebalan sampel dari waktu ke waktu, mengelompokkan cacat berdasarkan lokasi pada part, serta memantau kestabilan waktu siklus & kondisi mold/heater bersama tim maintenance.',
      },
      pillars: [
        { label: 'Process Consistency', insight: 'Memantau apakah kualitas cetakan konsisten antara awal shift, tengah shift, dan akhir shift.' },
        { label: 'Cycle Time Stability', insight: 'Waktu pemanasan dan pendinginan mendominasi durasi satu siklus mesin.' },
        { label: 'Preventive Maintenance', insight: 'Menjaga kebersihan lubang mold dan fungsi pompa vakum mencegah penurunan bertahap.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Ketebalan Inner Liner Tidak Merata',
        situation: 'Pada pemeriksaan sampel, beberapa inner liner menunjukkan dinding sudut yang lebih tipis dari batas acuan.',
        steps: [
          'Identifikasi cacat dan catat lokasi spesifik penipisan pada diagram part.',
          'Pahami urutan proses serta periksa apakah perubahan terjadi pada batch material atau pergantian shift.',
          'Kumpulkan data produksi relevan (jumlah reject, waktu kejadian, hasil ukur sampel).',
          'Diskusikan temuan dengan operator dan teknisi berwenang — jangan mengubah setelan mesin sendiri.',
          'Dukung investigasi penyebab (misalnya cek kondisi zona heater atau kerapatan jepit bersama maintenance).',
          'Pantau hasil pengukuran pada batch berikutnya setelah tindakan perbaikan disetujui.',
        ],
      },
    },
    takeaways: [
      'Pada vacuum forming, tekanan udara luar mendorong lembaran plastik lunak menempel ke mold setelah udara di bawahnya diisap.',
      'Lima tahap siklus utamanya: Clamping → Heating → Vacuum Draw → Cooling → Demold & Trim.',
      'Uneven thickness, wrinkles, incomplete forming, surface marks, cracks, dan penyimpangan dimensi adalah cacat umum yang perlu dipahami.',
      'Arsitektur visual interaktif pada pelajaran ini disiapkan untuk dapat diperluas menjadi simulasi parameter pada tahap berikutnya.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Sebuah inner liner menunjukkan sudut kanan bawah selalu tumpul sementara sudut lain tajam. Data apa yang lebih dulu Anda periksa sebelum menyimpulkan suhu heater bermasalah?',
        hint: 'Perhatikan sifat lokalnya (satu sudut saja): kemungkinan penyumbatan lubang ventilasi lokal atau kebocoran clamping di sisi tersebut.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa penipisan berlebih pada sudut inner liner bisa menjadi masalah besar baru di Tahap 3 (Urethane Foaming)?',
        hint: 'Pikirkan tekanan mekanis ketika busa PU mengembang di balik dinding plastik tipis tersebut.',
      },
    ],
  },
  {
    lessonId: 'm01-l05',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
    diagramKey: 'liner-assembly',
    diagramCaption:
      'Alur perakitan komponen pendukung pada inner liner sebelum diintegrasikan ke struktur kabinet luar.',
    objectives: [
      'Menjelaskan tujuan tahap Inner Liner Assembly sebagai jembatan antara lini plastik dan lini kabinet.',
      'Mengenali peran komponen pendukung seperti mullion, bracket, pengikat, dan tape/seal.',
      'Memahami pentingnya posisi, alignment, dan inspeksi sebelum liner masuk ke proses foaming.',
    ],
    introduction: [
      'Inner liner yang baru keluar dari proses trimming belum langsung siap masuk ke kabinet luar. Pada tahap kedua dokumentasi historis PMI (Inner Liner Assembly), liner dipasangi berbagai bagian pendukung agar kokoh, rapi, dan siap menahan tekanan busa insulasi di tahap berikutnya.',
      'Mengapa tahap ini dipisah menjadi sub-assembly? Karena pemasangan komponen lebih mudah, cepat, dan aman dilakukan saat bagian dalam maupun bagian belakang liner masih terbuka lebar sebelum tertutup kabinet logam.',
    ],
    glossary: [
      {
        term: 'Mullion (pembatas / penyekat depan)',
        idMeaning: 'Bagian struktur pembatas antara kompartemen (misalnya pembatas freezer dan ruang pendingin) yang ikut menjaga kekakuan bodi.',
        example: 'Pada kulkas dua pintu, mullion membantu memberi dudukan yang rata bagi kedua gasket pintu.',
      },
      {
        term: 'Alignment (kesejajaran)',
        idMeaning: 'Ketepatan posisi antar komponen terhadap garis acuan sehingga tidak miring atau bergeser.',
        example: 'Bracket yang miring akan membuat posisi rak miring ketika kulkas sudah selesai dirakit.',
      },
      {
        term: 'Fastening (pengencangan / penyambungan)',
        idMeaning: 'Metode menyatukan dua bagian seperti sekrup, klip, tape perekat, atau pengait mekanis.',
        example: 'Tape penutup celah membantu mencegah busa PU merembes keluar saat proses injeksi.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Mengapa Inspeksi Sebelum Masuk Kabinet Sangat Mahal Nilainya?',
        paragraphs: [
          'Setelah inner liner digabung dengan outer cabinet dan diisi busa polyurethane, bagian belakang liner akan terkunci permanen di dalam dinding. Artinya, bila ada bracket yang terlewat, kabel tertukar, atau celah yang belum tertutup, perbaikannya sangat sulit dan sering menyebabkan kerugian unit (rework besar atau scrap).',
          'Oleh karena itu, konsep "Build Quality at the Source" (bangun kualitas sejak proses berlangsung) sangat penting di sub-assembly liner.',
        ],
      },
      {
        heading: 'Aktivitas Utama di Tahap Inner Liner Assembly',
        paragraphs: [
          'Berdasarkan teori umum perakitan sub-komponen kulkas:',
        ],
        bullets: [
          'Penempatan dan pengepasan mullion serta penguat struktur tepi.',
          'Pemasangan bracket, dudukan komponen, atau saluran udara (sesuai rancangan model).',
          'Pemasangan perekat/seal atau tape penutup celah di titik rawan rembesan busa.',
          'Pengecekan kelengkapan komponen dan kerapian sebelum ditransfer ke tahap Cabinet Forming & Assembly.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Penerimaan Liner',
        input: 'Inner liner hasil Tahap 1',
        process: 'Pengecekan singkat agar part retak atau salah model tidak masuk perakitan',
        output: 'Liner terverifikasi di meja/fixture assembly',
      },
      {
        step: '2',
        title: 'Pemasangan Komponen Pendukung',
        input: 'Liner, mullion, bracket, klip, tape/seal',
        process: 'Positioning, alignment, dan fastening sesuai urutan kerja',
        output: 'Inner liner sub-assembly lengkap',
      },
      {
        step: '3',
        title: 'Inspeksi Pra-Kabinet',
        input: 'Sub-assembly selesai',
        process: 'Verifikasi kelengkapan titik pengikat, penutupan celah, dan kondisi visual',
        output: 'Liner siap dikirim ke Tahap 3 (Cabinet Forming & Assembly)',
      },
    ],
    machines: [
      {
        name: 'Fixture / Assembly Jig & Fastening Tools',
        function: 'Menahan inner liner agar stabil dan membantu operator memasang komponen pada posisi yang tepat.',
        principle: 'Dudukan mekanis sesuai bentuk liner dikombinasikan dengan alat pengencang manual atau bertenaga ringan.',
        components: ['Rangka penyangga ergonomis', 'Pin/pembatas posisi', 'Alat pengencang sekrup/klip'],
        inputOutput: 'Input: inner liner + komponen pendukung → Output: liner sub-assembly siap integrasi.',
        considerations: 'Ergonomi tinggi meja dan ketersediaan komponen di dekat jangkauan mengurangi waktu gerak dan kelelahan.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Tahap Inner Liner Assembly tercatat secara eksplisit sebagai tahap besar kedua pada penelitian historis Hedi Nata (2018/2019) tentang perencanaan produksi di PT Panasonic Manufacturing Indonesia.',
      generalNote:
        'Penjelasan mengenai fungsi mullion, teknik penyegelan celah pra-foaming, serta prinsipBuild Quality at the Source merupakan teori perakitan manufaktur umum.',
      limitationNote:
        'Detail komponen per model, merek perkakas, dan urutan stasiun spesifik di PMI tidak tersedia di sumber publik.',
    },
    defects: [
      {
        name: 'Komponen Pendukung Terlewat atau Salah Pasang',
        appearance: 'Lubang baut kosong, bracket terbalik, atau tipe komponen tidak sesuai model.',
        causes: 'Tata letak baki komponen mirip, gangguan fokus, atau perubahan model tanpa verifikasi visual.',
        impact: 'Hambatan saat perakitan akhir atau produk tidak memenuhi fungsi rak/penyekat.',
        inspection: 'Checklist visual sederhana atau verifikasi kelengkapan sebelum unit meninggalkan stasiun.',
        prevention: 'Pemisahan wadah komponen yang jelas, instruksi kerja visual, dan konsep poka-yoke sederhana.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Penutupan Celah (Sealing) Kurang Rapat',
        appearance: 'Tape terlipat, lepas, atau tidak menutupi sambungan penuh.',
        causes: 'Permukaan plastik kotor/lembap atau tekanan penempelan kurang.',
        impact: 'Potensi busa PU merembes ke sisi dalam saat proses foaming.',
        inspection: 'Pemeriksaan visual dan rabaan di titik sambungan rawan.',
        prevention: 'Kebersihan permukaan sebelum penempelan dan standar titik seal yang mudah diikuti.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Tape atau seal penutup celah pada sambungan belakang kurang rapat',
        effect: 'Saat proses foaming berlangsung, busa cair merembes keluar ke sisi dalam ruang kulkas sehingga butuh pembersihan atau reject.',
        detection: 'Rembesan busa mengeras terlihat pasca-demold pada garis sambungan inner liner.',
        peAnalysis: 'Telusuri titik rembesan ke instruksi kerja penutupan celah, cek kebersihan permukaan plastik sebelum penempelan.',
      },
      {
        condition: 'Pemasangan mullion atau bracket miring akibat kelonggaran pin fixture',
        effect: 'Posisi rak atau pembatas miring dan celah gasket pintu menjadi tidak rata di Final Assembly.',
        detection: 'Cek visual & kecocokan terhadap acuan posisi pada stasiun perakitan akhir.',
        peAnalysis: 'Audit kondisi fixture perakitan secara berkala dan perkuat titik cek sederhana sebelum liner dilepas ke tahap kabinet.',
      },
    ],
    productionEngineering: {
      summary:
        'Pada sub-assembly manual maupun semi-otomatis, ergonomi, tata letak komponen (line-side layout), dan pencegahan salah pasang memberi dampak besar terhadap kecepatan dan mutu.',
      coreQuestions: {
        howItWorks: 'Inner liner hasil Tahap 1 ditempatkan di fixture lalu dilengkapi mullion, bracket, pengikat, dan tape/seal penutup celah sebelum dikirim ke perakitan kabinet.',
        potentialIssues: 'Komponen terlewat atau salah tipe, pemasangan miring, dan penutupan celah pra-foaming yang tidak rapat.',
        howPeEvaluates: 'Mengukur first-pass yield sebelum foaming, mengamati gerak kerja/ergonomi stasiun, dan merancang pencegahan salah pasang (poka-yoke) berbasis temuan cacat.',
      },
      pillars: [
        { label: 'Ergonomics & Motion', insight: 'Menempatkan alat dan komponen dalam jangkauan nyaman memangkas pemborosan gerak.' },
        { label: 'Poka-Yoke Concept', insight: 'Mendesain dudukan atau penanda visual agar salah pasang sulit terjadi.' },
        { label: 'First-Pass Yield', insight: 'Menangkap cacat sebelum masuk kabinet menghindari kerugian besar pasca-foaming.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Rembesan Busa Muncul di Sudut Liner',
        situation: 'Tim di area pasca-foaming sesekali menemukan sisa busa keluar di sambungan dalam.',
        steps: [
          'Kumpulkan foto dan lokasi titik rembesan bersama tim QC.',
          'Telusuri balik ke tahap Inner Liner Assembly untuk memeriksa area penutupan celah.',
          'Amati metode kerja dan kebersihan permukaan bersama supervisor lini.',
          'Usulkan penanda visual atau perbaikan urutan kerja agar penutupan celah konsisten.',
        ],
      },
    },
    takeaways: [
      'Inner Liner Assembly (Tahap 2 historis PMI) memasang komponen pendukung sebelum liner tertutup kabinet.',
      'Kualitas alignment dan sealing di tahap ini krusial karena sisi belakang liner akan terkunci busa permanen.',
      'Ergonomi dan pencegahan salah pasang (poka-yoke) menjadi fokus utama Production Engineering di sub-assembly.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Rembesan busa PU muncul berulang kali tepat di sambungan kanan belakang liner. Tahap hulu mana yang perlu diperiksa sebelum menyalahkan mesin foaming?',
        hint: 'Ingat fungsi tape/seal pra-foaming yang dipasang ketika sisi belakang liner masih terbuka.',
      },
      {
        kind: 'Skenario PE',
        question: 'Dua model kulkas memakai bracket yang hampir identik dan sering tertukar di meja assembly. Perbaikan berbiaya rendah apa yang bisa diusulkan?',
        hint: 'Gunakan konsep poka-yoke visual seperti pemisahan warna wadah, kode jelas, atau pengurutan kit per model.',
      },
    ],
  },
  {
    lessonId: 'm01-l06',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
    diagramKey: 'sheet-metal',
    diagramCaption:
      'Perbandingan tiga operasi dasar pemrosesan sheet metal: Cutting/Shearing, Piercing/Punching, dan Bending/Pressing (Teori Manufaktur Umum).',
    objectives: [
      'Menjelaskan konsep dasar pemrosesan lembaran logam (sheet metal) dalam pembuatan kabinet dan pintu kulkas.',
      'Membedakan fungsi cutting, notching, piercing, rolling, bending, dan pressing.',
      'Memahami pentingnya inspeksi dimensi dan penanganan permukaan logam berlapis cat/finishing.',
    ],
    introduction: [
      'Jika inner liner adalah "dinding dalam" berbahan plastik, maka rangka luar yang kuat, kokoh, dan rapi pada kulkas dibuat dari lembaran logam tipis atau sheet metal. Lembaran datar inilah yang dipotong, dilubangi, ditekuk, dan dibentuk sehingga menjadi panel kabinet maupun panel pintu.',
      'Pada pelajaran ini, kita membahas proses dasar sheet metal processing dari teori manufaktur umum beserta kaitannya dengan pembentukan kabinet dan pintu dalam alur historis PMI.',
    ],
    glossary: [
      {
        term: 'Sheet Metal (lembaran logam)',
        idMeaning: 'Logam datar tipis yang dapat dipotong dan ditekuk tanpa retak untuk membentuk struktur bodi atau panel.',
        example: 'Panel samping kabinet dan panel luar pintu kulkas umumnya berawal dari lembaran baja tipis.',
      },
      {
        term: 'Notching & Piercing',
        idMeaning: 'Notching adalah pemotongan takik di tepi lembaran; piercing adalah pembuatan lubang di dalam area lembaran.',
        example: 'Lubang untuk baut engsel atau jalur pipa dibuat melalui operasi piercing.',
      },
      {
        term: 'Flange (flensa / tekukan tepi)',
        idMeaning: 'Lipatan sempit di tepi panel logam yang berfungsi menambah kekakuan sekaligus menjadi area sambungan.',
        example: 'Flensa pada tepi kabinet menjadi tempat mengaitkan panel belakang atau inner liner.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Enam Operasi Utama dari Lembaran Datar ke Panel Kulkas',
        paragraphs: [
          'Berbeda dengan plastik yang dicairkan atau dilunakkan, pembentukan sheet metal kulkas dilakukan dalam kondisi dingin menggunakan gaya mekanis dari mesin potong, punch, roll, atau press.',
        ],
        comparisonTable: {
          headers: ['Operasi', 'Cara Kerja Singkat', 'Contoh Hasil pada Panel Kulkas'],
          rows: [
            ['Cutting / Shearing', 'Memotong lurus lembaran menjadi ukuran blank', 'Lembaran ukuran dinding kabinet atau pintu'],
            ['Notching', 'Membuang bagian kecil berbentuk takik di tepi/sudut', 'Sudut bebas tabrakan saat panel ditekuk'],
            ['Piercing / Punching', 'Melubangi area tengah lembaran memakai punch & die', 'Lubang sekrup, engsel, atau akses kabel'],
            ['Rolling', 'Melewatkan lembaran lewat rol untuk membentuk lengkungan halus', 'Lengkungan tepi depan/permukaan tertentu'],
            ['Bending', 'Menekuk lembaran membentuk sudut tertentu (mis. 90°)', 'Dinding samping U-shape atau lipatan flensa'],
            ['Pressing / Stamping', 'Menekan lembaran di antara cetakan atas & bawah', 'Kontur panel pintu atau emboss penguat'],
          ],
        },
      },
      {
        heading: 'Pentingnya Inspeksi Dimensi & Springback',
        paragraphs: [
          'Logam memiliki sifat elastis ringan sehingga setelah ditekuk ia cenderung sedikit "membalik" (dikenal sebagai springback). Selain itu, banyak panel kulkas sudah memiliki lapisan pelindung atau finishing permukaan sehingga goresan sekecil apa pun akan menurunkan tampilan akhir.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Persiapan Material Logam',
        input: 'Sheet / coil logam datar',
        process: 'Pemeriksaan permukaan, pelindung film (bila ada), dan pemotongan awal',
        output: 'Blank ukuran standar',
      },
      {
        step: '2',
        title: 'Notching & Piercing',
        input: 'Blank logam',
        process: 'Pembuatan takik sudut dan lubang posisi perakitan',
        output: 'Panel datar berlubang presisi',
      },
      {
        step: '3',
        title: 'Rolling / Bending / Pressing',
        input: 'Panel berlubang',
        process: 'Pembentukan sudut tekuk, flensa, dan profil 3D',
        output: 'Komponen kabinet luar atau panel pintu siap rakit',
      },
      {
        step: '4',
        title: 'Dimensional & Surface Inspection',
        input: 'Panel hasil bentuk',
        process: 'Pemeriksaan ukuran, kesikuan sudut, burr tepi, dan kondisi permukaan',
        output: 'Komponen siap ke Tahap 3 (Cabinet) atau Tahap 4 (Door)',
      },
    ],
    machines: [
      {
        name: 'Mesin Shearing / Cutting & Punching',
        function: 'Memotong ukuran dasar dan membuat lubang maupun takik pada sheet metal.',
        principle: 'Aksi geser cepat antara pisau/punch atas dan die bawah.',
        components: ['Pisau/punch & die', 'Pengatur batas posisi (backgauge)', 'Pengaman area potong'],
        inputOutput: 'Input: sheet datar → Output: blank berlubang.',
        considerations: 'Celah pisau (clearance) memengaruhi kerapian tepi potong dan munculnya burr.',
      },
      {
        name: 'Mesin Press / Bending (Press Brake / Forming)',
        function: 'Menekuk dan mencetak profil panel kabinet atau pintu.',
        principle: 'Gaya tekan mekanis/hidraulis membentuk deformasi plastis mengikuti sudut dies.',
        components: ['Ram/slider', 'Upper & lower die', 'Sistem keselamatan dua tangan / light curtain (umum)'],
        inputOutput: 'Input: blank berlubang → Output: panel 3D bersudut presisi.',
        considerations: 'Peralatan press memiliki risiko keselamatan tinggi — hanya boleh dioperasikan personel terlatih dan berwenang.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Dalam dokumentasi historis PMI (Hedi Nata, 2018/2019), pemrosesan panel logam mendasari tahap Cabinet Forming & Assembly serta Door Manufacturing & Assembly.',
      generalNote:
        'Istilah teknis cutting, notching, piercing, rolling, bending, dan pressing beserta penjelasan springback disajikan berdasarkan teori manufaktur lembaran logam umum.',
      limitationNote:
        'Spesifikasi ketebalan baja, tonase mesin press, maupun nama/merek mesin di PMI tidak tersedia secara publik dan tidak diasumsikan.',
    },
    defects: [
      {
        name: 'Burr (Tepi Logam Tajam/Berlebih)',
        appearance: 'Sisa serpihan tipis dan tajam di pinggir hasil potong atau lubang.',
        causes: 'Pisau/punch mulai tumpul atau celah (clearance) antar die tidak tepat.',
        impact: 'Risiko keselamatan luka gores bagi operator serta mengganggu kerapatan sambungan panel.',
        inspection: 'Pemeriksaan visual dan alat cek khusus (jangan meraba langsung dengan tangan kosong).',
        prevention: 'Perawatan/pengasahan die terjadwal dan pemantauan umur pakai tooling.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Penyimpangan Sudut Tekuk / Springback',
        appearance: 'Sudut dinding kabinet tidak siku penuh sehingga celah sambungan melebar.',
        causes: 'Variasi sifat material, keausan die, atau penyetelan langkah tekan berubah.',
        impact: 'Kabinet sulit dirakit rapi dengan inner liner dan berpotensi memengaruhi cetakan foaming.',
        inspection: 'Pengukuran sudut dan kesikuan menggunakan fixture/gauge.',
        prevention: 'Verifikasi sampel awal (first-piece check) setiap pergantian batch atau setelan oleh tim berwenang.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Pisau shearing/punch mulai tumpul atau celah die (clearance) tidak tepat',
        effect: 'Muncul burr tajam pada tepi logam → risiko luka kerja operator sekaligus menghambat kerapatan sambungan panel.',
        detection: 'Pemeriksaan visual dan alat cek khusus oleh QC (bukan dengan jari telanjang).',
        peAnalysis: 'Lacak jumlah pukulan/umur pakai die dan jadwalkan pengasahan ulang (preventive tooling maintenance).',
      },
      {
        condition: 'Efek elastis balik logam (springback) atau penyetelan langkah press bergeser',
        effect: 'Sudut dinding tidak siku penuh sehingga bukaan kabinet melebar dan sulit masuk jig foaming.',
        detection: 'First-piece check dan pengukuran kesikuan panel dengan gauge.',
        peAnalysis: 'Bandingkan data ukur awal batch vs akhir batch serta diskusikan dengan teknisi tooling terkait kondisi die.',
      },
    ],
    productionEngineering: {
      summary:
        'Lini sheet metal identik dengan tiga hal: keselamatan kerja mesin press, presisi dimensi dies, dan waktu pergantian cetakan (changeover) antar model.',
      coreQuestions: {
        howItWorks: 'Lembaran logam datar diproses secara dingin melalui cutting, notching, piercing, rolling, bending, dan pressing untuk membentuk panel kabinet dan pintu.',
        potentialIssues: 'Burr tajam, penyimpangan sudut tekuk (springback), gores permukaan, risiko keselamatan mesin press, dan lamanya waktu ganti die.',
        howPeEvaluates: 'Mengawasi hasil first-piece check, tren keausan dies melalui riwayat maintenance, waktu changeover (SMED), dan kepatuhan standar pengamanan mesin.',
      },
      pillars: [
        { label: 'Safety First', insight: 'Area press dan shearing wajib mematuhi prosedur pengamanan dan dilarang dioperasikan tanpa izin.' },
        { label: 'Tooling Health', insight: 'Kualitas potongan dan tekukan sangat bergantung pada kondisi die (preventive maintenance).' },
        { label: 'SMED / Changeover', insight: 'Waktu ganti die antar model memengaruhi ketersediaan mesin dan kapasitas lini.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Celah Sambungan Kabinet Melebar',
        situation: 'Operator di area perakitan kabinet melaporkan beberapa panel samping terasa sedikit "menganga" saat dipasang.',
        steps: [
          'Ambil sampel panel dan verifikasi ukuran serta sudut menggunakan alat ukur bersama tim QC.',
          'Catat apakah kondisi terjadi sejak awal batch lembaran baru atau setelah pergantian die.',
          'Sampaikan laporan data ke teknisi tooling/maintenance untuk pengecekan kondisi die dan setelan.',
          'Tindak lanjuti dengan verifikasi first-piece pada produksi berikutnya.',
        ],
      },
    },
    takeaways: [
      'Sheet metal processing mengubah lembaran datar menjadi panel kabinet dan pintu lewat cutting, notching, piercing, rolling, bending, dan pressing.',
      'Akurasi dimensi dan ketiadaan burr sangat menentukan kelancaran perakitan kabinet serta keselamatan operator.',
      'Pengawasan kondisi dies dan prosedur keselamatan adalah prioritas utama Production Engineering di area logam.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Sudut tekuk panel samping hanya menyimpang sejak pergantian ke coil/batch logam baru, sedangkan die baru saja dirawat. Dugaan apa yang paling masuk akal untuk diinvestigasi?',
        hint: 'Hubungkan variasi sifat mekanis material (springback) dengan perlunya verifikasi first-piece check.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa membiarkan burr tipis pada tepi panel logam tidak hanya berbahaya bagi operator, tetapi juga merugikan kualitas produk akhir?',
        hint: 'Bayangkan permukaan kontak ketika dua panel dirapatkan atau saat kabel melewati lubang logam.',
      },
    ],
  },
];

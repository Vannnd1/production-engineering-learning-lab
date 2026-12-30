import type { LessonContent } from '../../types/learning';

export const MODULE_01_PART_1: LessonContent[] = [
  {
    lessonId: 'm01-l01',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-fridge', 'ref-panasonic-kusatsu', 'ref-general-theory'],
    diagramKey: 'pmi-flow',
    diagramCaption:
      'Lima tahap besar proses produksi refrigerator yang terdokumentasi secara historis di PMI (Hedi Nata, 2018/2019), ditampilkan dengan jalur paralel plastik dan logam.',
    secondaryDiagramKey: 'refrigeration-cycle',
    secondaryDiagramCaption:
      'Prinsip dasar siklus refrigerasi kompresi uap (Teori Manufaktur Umum): panas dipindahkan dari ruang dalam ke udara luar.',
    objectives: [
      'Menjelaskan fungsi dasar kulkas dan bagaimana panas dipindahkan keluar dari ruang penyimpanan.',
      'Membedakan empat bagian besar kulkas: cabinet, door, inner liner, dan cooling system.',
      'Memetakan lima tahap besar manufaktur refrigerator yang terdokumentasi secara historis pada PMI.',
      'Memahami hubungan antara perencanaan produksi (production planning) dan jalannya operasi lantai pabrik.',
    ],
    introduction: [
      'Kulkas atau refrigerator adalah peralatan rumah tangga yang menjaga suhu ruang penyimpanan tetap rendah agar makanan dan minuman lebih awet. Banyak pemula mengira kulkas "membuat dingin", padahal secara fisika kulkas bekerja dengan cara menyerap panas dari dalam ruang penyimpanan lalu membuangnya ke udara luar.',
      'Membuat satu unit kulkas bukanlah satu jalur perakitan lurus yang sederhana. Sebuah pabrik kulkas harus membentuk komponen plastik, memotong dan menekuk lembaran logam, mengisi insulasi busa, merakit sistem pendingin, menguji kualitas, lalu mengemas produk akhir. Memahami gambaran besar ini adalah fondasi pertama bagi calon Production Engineering Intern sebelum mempelajari mesin atau metrik efisiensi.',
    ],
    glossary: [
      {
        term: 'Refrigerant (refrigeran)',
        idMeaning: 'Fluida kerja yang bersirkulasi di dalam pipa tertutup untuk menyerap dan melepaskan panas.',
        example: 'Di evaporator, refrigeran menguap sehingga menyerap panas dari udara di dalam kulkas.',
      },
      {
        term: 'Production Planning (perencanaan produksi)',
        idMeaning: 'Kegiatan mengatur jadwal, jumlah unit, kebutuhan material, dan kapasitas sebelum produksi berjalan.',
        example: 'Jika permintaan model A naik bulan depan, jadwal pembentukan liner dan pengadaan kompresor harus diselaraskan.',
      },
      {
        term: 'Parallel Line (lini paralel)',
        idMeaning: 'Beberapa proses pembuatan komponen berbeda yang berjalan bersamaan sebelum bertemu di tahap perakitan.',
        example: 'Pembuatan pintu dan kabinet dapat berlangsung paralel agar keduanya siap bersamaan di Final Assembly.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Cara Kerja Pendinginan Secara Sederhana',
        paragraphs: [
          'Sebagian besar kulkas rumah tangga bekerja menggunakan siklus refrigerasi kompresi uap (vapor-compression cycle). Siklus ini terdiri dari empat fungsi utama: menaikkan tekanan gas (compressor), membuang panas keluar (condenser), menurunkan tekanan cairan (expansion/capillary), dan menyerap panas dari ruang dalam (evaporator).',
          'Supaya proses pendinginan tersebut hemat energi dan stabil, panas dari luar ruangan tidak boleh mudah masuk kembali ke dalam kulkas. Karena itulah struktur bodi kulkas dibuat berlapis dengan insulasi termal yang baik dan pintu yang tertutup rapat.',
        ],
      },
      {
        heading: 'Perbedaan Cabinet, Door, Liner, dan Cooling System',
        paragraphs: [
          'Dalam manufaktur kulkas, bagian-bagian produk dikelompokkan berdasarkan fungsinya agar proses pembuatan bisa dibagi ke lini yang tepat.',
        ],
        comparisonTable: {
          headers: ['Kelompok', 'Material Umum', 'Fungsi Utama', 'Peran di Pabrik'],
          rows: [
            ['Outer Cabinet', 'Lembaran logam (sheet metal)', 'Rangka luar, kekuatan struktur, dan tampilan', 'Diproses di lini pembentukan logam lalu diisi foam'],
            ['Inner Liner', 'Plastik termoplastik', 'Dinding dalam ruang makanan yang bersih & rapi', 'Dibentuk di jalur plastik lalu dirakit sebelum masuk kabinet'],
            ['Door (Pintu)', 'Panel logam + inner door + foam + gasket', 'Membuka/menutup akses dan menyekat udara', 'Dibuat paralel lalu dipasang pada Final Assembly'],
            ['Cooling System', 'Kompresor, kondensor, evaporator, pipa', 'Memindahkan panas keluar dari kabinet', 'Terintegrasi bersama sistem listrik pada tahap akhir'],
          ],
        },
      },
      {
        heading: 'Lima Tahap Besar Historis & Peran Production Planning',
        paragraphs: [
          'Berdasarkan dokumentasi akademik historis mengenai PT Panasonic Manufacturing Indonesia (Hedi Nata, 2018; publikasi repositori 2019), proses produksi refrigerator secara garis besar terbagi menjadi lima tahap utama:',
        ],
        bullets: [
          'Tahap 1 — Inner Liner and Inner Door Manufacturing: pembentukan komponen plastik bagian dalam kulkas dan pintu.',
          'Tahap 2 — Inner Liner Assembly: pemasangan komponen pendukung ke inner liner sebelum digabung ke kabinet.',
          'Tahap 3 — Cabinet Forming and Assembly: pembentukan struktur kabinet logam, penggabungan dengan inner liner, dan insulasi.',
          'Tahap 4 — Door Manufacturing and Assembly: pembuatan serta perakitan panel pintu, insulasi pintu, dan kelengkapannya.',
          'Tahap 5 — Final Assembly and Packing: pemasangan sistem pendingin, kelistrikan, pintu, pemeriksaan akhir, dan pengemasan.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Perencanaan & Persiapan Material',
        input: 'Rencana produksi, lembaran plastik, lembaran logam, bahan foam, komponen beli',
        process: 'Penjadwalan jumlah model dan suplai material ke lini paralel',
        output: 'Material siap proses di tiap stasiun',
        note: 'Menjaga agar tidak ada lini yang menunggu komponen dari lini lain.',
      },
      {
        step: '2',
        title: 'Lini Plastik & Lini Logam (Paralel)',
        input: 'Lembaran plastik & sheet metal datar',
        process: 'Pembuatan inner liner/inner door berjalan paralel dengan pembentukan panel kabinet & pintu',
        output: 'Sub-komponen plastik dan logam yang siap dirakit',
      },
      {
        step: '3',
        title: 'Sub-Assembly & Insulasi',
        input: 'Inner liner, struktur kabinet, door panel, inner door, bahan urethane',
        process: 'Perakitan kabinet, pengisian busa insulasi, dan perakitan pintu',
        output: 'Kabinet berinsulasi dan pintu siap integrasi',
      },
      {
        step: '4',
        title: 'Final Assembly, Uji, & Packing',
        input: 'Kabinet, pintu, cooling system, wiring, aksesori, material kemasan',
        process: 'Perakitan akhir, inspeksi/uji kualitas, pembersihan, pengemasan',
        output: 'Unit kulkas jadi siap masuk gudang barang jadi',
      },
    ],
    machines: [
      {
        name: 'Kelompok Mesin Lini Plastik (Pembentukan Termoplastik)',
        function: 'Membentuk lembaran plastik datar menjadi rongga inner liner dan inner door.',
        principle: 'Pemanasan lembaran hingga lunak lalu pembentukan mengikuti mold dan pendinginan.',
        components: ['Sistem pemanas', 'Rangka penjepit (clamping)', 'Mold/cetakan', 'Sistem vakum dan pendingin'],
        inputOutput: 'Input: lembaran plastik → Output: komponen liner / inner door hasil forming.',
        considerations: 'Keseimbangan suhu dan kondisi mold menentukan konsistensi ketebalan dinding.',
      },
      {
        name: 'Kelompok Mesin Lini Logam & Press',
        function: 'Memotong, melubangi, menekuk, dan membentuk panel kabinet serta pintu.',
        principle: 'Aplikasi gaya mekanis menggunakan die/tooling sesuai profil yang diinginkan.',
        components: ['Unit press/bending', 'Dies/cetakan logam', 'Pengaman mesin (guarding)'],
        inputOutput: 'Input: sheet metal datar → Output: panel kabinet/pintu siap rakit.',
        considerations: 'Akurasi dimensi penting agar sambungan kabinet rapat saat masuk proses foaming.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Lima tahap besar produksi (Inner Liner & Inner Door Manufacturing, Inner Liner Assembly, Cabinet Forming & Assembly, Door Manufacturing & Assembly, Final Assembly & Packing) berasal dari penelitian Hedi Nata (Universitas Gunadarma, 2018; record April 2019) tentang perencanaan produksi di PT Panasonic Manufacturing Indonesia.',
      globalNote:
        'Panasonic Global (termasuk liputan pabrik induk Kusatsu, Jepang di Mynavi News) menekankan pentingnya filosofi kualitas manufaktur menyeluruh — mulai dari efisiensi lini, presisi perakitan, hingga pengujian keandalan. Namun pabrik Kusatsu adalah fasilitas di Jepang sehingga detail mesin maupun parameter prosesnya tidak dianggap sama dengan PMI.',
      generalNote:
        'Penjelasan siklus refrigerasi kompresi uap dan pengelompokan fungsi produk menggunakan teori umum teknik manufaktur dan termodinamika dasar.',
      limitationNote:
        'Dokumentasi publik Hedi Nata bersifat historis dan fokus pada perencanaan produksi; prosedur operasi, urutan stasiun terbaru, serta tata letak lini aktual di PMI tidak tersedia secara publik.',
    },
    defects: [
      {
        name: 'Ketidaksinkronan Lini Paralel (Shortage / Buffer Berlebih)',
        appearance: 'Stasiun perakitan akhir berhenti menunggu pintu atau kabinet, atau sebaliknya komponen menumpuk di lorong.',
        causes: 'Perbedaan waktu siklus antar lini, perubahan jadwal mendadak, atau gangguan mesin di salah satu sub-lini.',
        impact: 'Idle time tinggi, work-in-process (WIP) menumpuk, dan risiko kerusakan komponen akibat penumpukan.',
        inspection: 'Pemantauan output per jam dan status persediaan antar tahap (line monitoring).',
        prevention: 'Penjadwalan terkoordinasi antara production planning dan lantai produksi serta pemeliharaan mesin rutin.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Lini paralel (plastik atau pintu) berjalan lebih lambat dari lini utama',
        effect: 'Terjadi keterlambatan komponen di titik pertemuan sehingga Final Assembly berhenti menunggu (starvation).',
        detection: 'Operator melaporkan stok buffer habis atau papan target per jam mulai tertinggal.',
        peAnalysis: 'Bandingkan waktu siklus antar sub-lini, petakan lokasi bottleneck, dan evaluasi buffer WIP bersama PPIC.',
      },
      {
        condition: 'Cacat dari tahap hulu lolos ke tahap pengisian foam atau perakitan akhir',
        effect: 'Biaya rework melonjak tajam karena komponen sudah tertutup permanen atau terpasang bersama unit lain.',
        detection: 'Peningkatan unit ditahan (hold) pada inspeksi akhir atau naiknya angka scrap harian.',
        peAnalysis: 'Telusuri titik awal terjadinya cacat (source tracing) dan perkuat gerbang pemeriksaan sebelum proses permanen.',
      },
    ],
    productionEngineering: {
      summary:
        'Bagi seorang Production Engineer, kulkas tidak dilihat sebagai satu barang utuh saja, melainkan jaringan sub-proses yang saling bergantung. Keterlambatan kecil di lini liner atau sheet metal akan terasa langsung di Final Assembly.',
      coreQuestions: {
        howItWorks: 'Lima tahap besar mengalirkan cabang plastik (Inner Liner & Inner Door) dan cabang logam (Cabinet & Door) secara paralel hingga bertemu di Final Assembly & Packing.',
        potentialIssues: 'Ketidaksinkronan waktu siklus antar lini paralel, salah pasang varian model di titik temu, serta cacat hulu yang baru terlihat di hilir.',
        howPeEvaluates: 'Memantau output per jam, status buffer WIP, rasio unit reject per tahap, dan koordinasi jadwal harian dengan PPIC, QC, serta maintenance.',
      },
      pillars: [
        { label: 'Production Flow', insight: 'Memastikan aliran komponen paralel tiba tepat waktu ke titik pertemuan (merge point).' },
        { label: 'Cycle Time & Balance', insight: 'Menyelaraskan kecepatan antar stasiun agar tidak muncul bottleneck.' },
        { label: 'Quality & Cost', insight: 'Mencegah cacat sejak hulu (liner/panel) karena biaya perbaikan setelah foaming jauh lebih tinggi.' },
        { label: 'Cross-Team Role', insight: 'Menjembatani data perencanaan (PPIC), produksi, kualitas (QC), dan maintenance.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Antrean Final Assembly Terhenti',
        situation: 'Pada satu shift, tim perakitan akhir melambat karena suplai pintu siap rakit terlambat datang.',
        steps: [
          'Catat waktu mulai keterlambatan dan jumlah unit yang terdampak.',
          'Telusuri ke hulu apakah hambatan berasal dari inner door, panel logam, atau proses foaming pintu.',
          'Diskusikan temuan awal dengan supervisor dan operator berwenang di area terkait.',
          'Bantu mengompilasi data waktu siklus dan frekuensi henti untuk menentukan penyebab utama bersama tim.',
          'Pantau apakah perubahan jadwal atau perbaikan yang disetujui tim membuat aliran kembali stabil.',
        ],
      },
    },
    takeaways: [
      'Kulkas bekerja dengan memindahkan panas keluar dari ruang dalam melalui siklus refrigerasi tertutup.',
      'Struktur utama terbagi atas outer cabinet, inner liner, door, dan cooling system.',
      'Dokumentasi historis PMI (2018/2019) memetakan 5 tahap besar produksi yang berjalan dengan cabang paralel.',
      'Memahami alur makro adalah syarat utama sebelum menganalisis defect, cycle time, atau maintenance.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Jika lini pintu melambat 20% saat lini kabinet tetap berjalan normal, apa dua dampak langsung yang muncul sebelum dan di titik Final Assembly?',
        hint: 'Pikirkan penumpukan WIP kabinet di satu sisi dan kelangkaan pintu (starvation) di sisi perakitan akhir.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa dokumen penelitian tahun 2018/2019 tetap bernilai dipelajari meski tidak boleh dipakai sebagai SOP PMI saat ini?',
        hint: 'Pisahkan pemahaman arsitektur alur makro dari parameter/prosedur operasional yang bisa berubah seiring waktu.',
      },
    ],
  },
  {
    lessonId: 'm01-l02',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-fridge', 'ref-general-theory'],
    diagramKey: 'fridge-components',
    diagramCaption:
      'Penampang skematik komponen utama kulkas untuk membantu memahami fungsi mekanis, termal, dan kelistrikan masing-masing bagian.',
    objectives: [
      'Mengenali 12 komponen utama kulkas rumah tangga dan menjelaskan fungsi utamanya masing-masing.',
      'Menghubungkan setiap komponen dengan performa pendinginan, efisiensi energi, dan kenyamanan pengguna.',
      'Mengaitkan tiap komponen dengan tahap manufaktur tempat komponen tersebut dibuat atau dipasang.',
    ],
    introduction: [
      'Sebelum mempelajari detail mesin Vacuum Forming atau Urethane Foaming, seorang engineer perlu mengenal "anatomi" produk yang sedang dibuat. Tanpa mengenal fungsi tiap komponen, sulit memahami mengapa standar kerataan pintu atau kualitas busa insulasi menjadi begitu penting.',
      'Pada pelajaran ini, kita membedah kulkas menjadi komponen struktur, komponen insulasi & perapat, komponen pendingin, serta komponen kelistrikan dan kontrol.',
    ],
    glossary: [
      {
        term: 'Door Gasket (karet perapat pintu)',
        idMeaning: 'Strip karet fleksibel bermagnet di tepi pintu yang merapatkan celah antara pintu dan kabinet.',
        example: 'Gasket yang terlipat atau kotor membuat udara lembap masuk dan menimbulkan bunga es.',
      },
      {
        term: 'Insulation Foam (busa insulasi)',
        idMeaning: 'Lapisan busa kaku polyurethane di antara dinding luar dan dinding dalam kulkas.',
        example: 'Insulasi yang baik menjaga udara dingin tetap di dalam sehingga kompresor tidak bekerja berlebihan.',
      },
      {
        term: 'Thermostat (pengatur suhu)',
        idMeaning: 'Komponen atau sensor kontrol yang menjaga suhu ruang dalam sesuai setelan pengguna.',
        example: 'Saat suhu sudah cukup rendah, sistem kontrol menghentikan sementara kerja kompresor.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Daftar 12 Komponen Utama & Kontribusinya terhadap Performa',
        paragraphs: [
          'Tabel berikut merangkum komponen inti kulkas secara umum beserta fungsi teknis dan dampaknya jika bermasalah.',
        ],
        comparisonTable: {
          headers: ['Komponen', 'Fungsi Utama', 'Dampak terhadap Performa'],
          rows: [
            ['Outer Cabinet', 'Rangka pelindung luar berbahan logam', 'Kekuatan struktur & perlindungan benturan'],
            ['Inner Liner', 'Dinding plastik ruang dalam kulkas', 'Kebersihan, ketahanan lembap, ruang rak'],
            ['Inner Door', 'Bagian dalam pintu dengan dudukan rak', 'Kapasitas penyimpanan botol/makanan pintu'],
            ['Door Panel', 'Lapisan luar pintu (logam/finishing)', 'Tampilan luar & kekakuan mekanis pintu'],
            ['Door Gasket', 'Perapat tepi pintu bermagnet', 'Mencegah kebocoran udara dingin & embun'],
            ['Compressor', 'Memompa & menaikkan tekanan refrigeran', 'Kapasitas pendinginan, daya listrik, kebisingan'],
            ['Condenser', 'Melepas panas refrigeran ke lingkungan', 'Efisiensi pelepasan panas sistem pendingin'],
            ['Evaporator', 'Menyerap panas dari ruang dalam kulkas', 'Kecepatan & pemerataan pendinginan ruang'],
            ['Refrigerant Piping', 'Jalur tertutup aliran fluida refrigeran', 'Keandalan bebas kebocoran jangka panjang'],
            ['Insulation Foam', 'Penghambat perpindahan panas dinding', 'Efisiensi energi & kestabilan suhu'],
            ['Thermostat / Control', 'Mendeteksi dan mengatur suhu operasi', 'Akurasi suhu penyimpanan & hemat energi'],
            ['Electrical Wiring', 'Penghubung daya ke kompresor, lampu, kontrol', 'Keamanan listrik & keandalan fungsi'],
          ],
        },
      },
      {
        heading: 'Keterkaitan Antar Komponen (Systems Thinking)',
        paragraphs: [
          'Performa sebuah kulkas merupakan hasil kerja sama seluruh sistem. Misalnya, kompresor yang baik pun akan bekerja lebih berat dan lebih bising bila gasket pintu tidak rapat atau bila insulasi busa di dinding memiliki rongga kosong (void).',
          'Pendekatan berpikir sistem ini penting bagi lulusan Informatika yang masuk ke bidang manufaktur: masalah pada output akhir tidak selalu berasal dari satu komponen yang "rusak", tetapi sering kali muncul dari interaksi antar subsistem.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Struktur Dalam & Luar',
        input: 'Plastik termoplastik & lembaran logam',
        process: 'Inner liner, inner door, outer cabinet, dan door panel diproduksi di sub-lini',
        output: 'Komponen rangka dasar',
      },
      {
        step: '2',
        title: 'Insulasi & Perapat',
        input: 'Rangka kabinet, rangka pintu, bahan PU foam, gasket',
        process: 'Pengisian busa insulasi dan pemasangan gasket pada pintu',
        output: 'Cangkang terinsulasi yang siap dipasangi sistem pendingin',
      },
      {
        step: '3',
        title: 'Integrasi Pendinginan & Listrik',
        input: 'Kompresor, kondensor, evaporator, pipa, thermostat, kabel',
        process: 'Pemasangan, penyambungan, dan pengecekan fungsi pada Final Assembly',
        output: 'Unit kulkas lengkap yang mampu mendinginkan secara aman',
      },
    ],
    machines: [
      {
        name: 'Stasiun Integrasi & Perkakas Perakitan',
        function: 'Membantu menempatkan dan mengencangkan komponen mekanis, pipa, dan kelistrikan secara konsisten.',
        principle: 'Penggunaan jig penahan posisi dan alat pengencang terkontrol di sepanjang lini.',
        components: ['Fixture/jig posisi', 'Alat pengencang (fastening tool)', 'Alat bantu pemindahan material'],
        inputOutput: 'Input: sub-komponen → Output: rakitan terintegrasi sesuai urutan model.',
        considerations: 'Setiap model kulkas dapat memiliki variasi tata letak komponen dan kabel.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Pengelompokan komponen seperti inner liner, inner door, cabinet, dan door selaras dengan lima tahap besar dalam dokumentasi historis PMI (Hedi Nata, 2018/2019).',
      globalNote:
        'Halaman resmi Panasonic Global menyoroti kualitas menyeluruh pada komponen penting seperti keandalan pipa tembaga (copper pipe durability), stabilitas distribusi suhu, serta kontrol suara operasi.',
      generalNote:
        'Daftar 12 komponen dan hubungan fungsionalnya merupakan teori dasar umum kulkas rumah tangga.',
    },
    defects: [
      {
        name: 'Kebocoran Udara pada Area Gasket',
        appearance: 'Terdapat celah kecil saat pintu ditutup atau embun/kondensasi muncul di sekitar bingkai pintu.',
        causes: 'Posisi gasket miring, pintu tidak sejajar, atau permukaan tepi bodi tidak rata.',
        impact: 'Suhu ruang tidak stabil, beban kompresor meningkat, dan konsumsi listrik naik.',
        inspection: 'Pemeriksaan visual kerataan pintu dan uji kerapatan penutupan (misalnya uji kertas/cek visual sesuai standar).',
        prevention: 'Kontrol akurasi perakitan pintu, inspeksi engsel, dan pengecekan posisi gasket.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Kebocoran atau Kerusakan Pipa Refrigeran',
        appearance: 'Pendinginan menurun atau gagal mendinginkan meski kompresor berjalan.',
        causes: 'Sambungan pipa kurang baik, benturan mekanis saat perakitan, atau kelelahan getaran jangka panjang.',
        impact: 'Kerusakan fungsional berat dan produk tidak layak kirim.',
        inspection: 'Uji kebocoran pada lini produksi dan uji ketahanan pipa pada level pengujian produk.',
        prevention: 'Penanganan pipa hati-hati, penyangga anti-getar, serta prosedur inspeksi ketat.',
        sourceLabel: 'Panasonic Global',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Door gasket terlipat atau pintu sedikit tidak sejajar terhadap kabinet',
        effect: 'Udara luar yang hangat & lembap terus merembes masuk sehingga suhu naik dan bunga es/embun terbentuk.',
        detection: 'Cek visual celah bingkai pintu, uji kerapatan, atau munculnya embun saat uji pendinginan.',
        peAnalysis: 'Telusuri apakah akar masalah ada di pemasangan gasket (Tahap 4), kesikuan kabinet (Tahap 3), atau penyetelan engsel (Tahap 5).',
      },
      {
        condition: 'Salah pasang tipe komponen (misal thermostat atau kabel antar varian mirip)',
        effect: 'Kontrol suhu meleset atau fitur kelistrikan gagal bekerja meski unit terlihat rapi dari luar.',
        detection: 'Terungkap pada inspeksi fungsi/listrik akhir lini sebelum masuk pengemasan.',
        peAnalysis: 'Evaluasi sistem identifikasi baki komponen, pemisahan visual antar model, dan titik verifikasi sebelum pemasangan.',
      },
    ],
    productionEngineering: {
      summary:
        'Mengenal fungsi 12 komponen membantu Production Engineer memprioritaskan parameter mana yang berdampak langsung ke keamanan, energi, dan kepuasan pelanggan.',
      coreQuestions: {
        howItWorks: 'Dua belas komponen bekerja sebagai empat subsistem terpadu: struktur (kabinet/liner/pintu), insulasi & perapat (PU foam/gasket), pendingin (kompresor/kondensor/evaporator/pipa), dan kontrol listrik.',
        potentialIssues: 'Kebocoran udara di gasket, insulasi kurang merata, kerusakan pipa tembaga, serta risiko salah pasang komponen antar varian.',
        howPeEvaluates: 'Mengelompokkan cacat berdasarkan tingkat kekritisan (keselamatan, fungsi, kosmetik) lalu melacak keterkaitan antar subsistem menggunakan data inspeksi.',
      },
      pillars: [
        { label: 'Prioritas Kualitas', insight: 'Membedakan komponen kosmetik dari komponen kritis (pipa, kelistrikan, gasket, insulasi).' },
        { label: 'Traceability', insight: 'Mencatat pasangan model dan komponen agar tidak terjadi salah pasang (mix-up).' },
        { label: 'Standard Work', insight: 'Urutan pemasangan komponen yang jelas menjaga waktu siklus dan konsistensi hasil.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Keluhan Konsumsi Daya Berlebih Saat Uji',
        situation: 'Beberapa unit sampel menunjukkan kompresor menyala lebih lama dari target desain.',
        steps: [
          'Kumpulkan data hasil uji suhu, konsumsi daya, dan inspeksi visual unit sampel.',
          'Bandingkan area yang paling berkaitan: kerapatan gasket, kondisi insulasi, atau fungsi thermostat.',
          'Koordinasikan pemeriksaan dengan teknisi kualitas dan tim terkait tanpa mengubah setelan mesin sendiri.',
          'Telusuri catatan produksi untuk melihat apakah unit berasal dari batch atau shift yang sama.',
        ],
      },
    },
    takeaways: [
      'Dua belas komponen utama bekerja sebagai satu sistem terpadu (struktur, insulasi, pendingin, kontrol).',
      'Komponen yang tampak sederhana seperti gasket dan busa insulasi sangat menentukan efisiensi energi.',
      'Pemahaman fungsi komponen memudahkan engineer menelusuri akar masalah kualitas.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Sebuah unit sampel memiliki kompresor normal, namun suhu ruang sulit turun dan konsumsi listrik naik. Dua komponen non-kompresor mana yang paling perlu Anda periksa lebih dulu?',
        hint: 'Fokus pada jalur kebocoran panas masuk (gasket pintu dan lapisan PU insulation foam).',
      },
      {
        kind: 'Skenario PE',
        question: 'Dalam laporan cacat harian, mengapa kerusakan pipa refrigeran harus diberi prioritas investigasi lebih tinggi dibanding goresan kecil di bagian belakang kabinet?',
        hint: 'Bandingkan dampak terhadap fungsi inti, keselamatan, dan biaya garansi pelanggan.',
      },
    ],
  },
  {
    lessonId: 'm01-l03',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
    diagramKey: 'inner-liner-thermoforming',
    diagramCaption:
      'Ilustrasi keterkaitan keluaran pembuatan inner liner menuju tahap perakitan sub-komponen sebelum masuk kabinet.',
    objectives: [
      'Menjelaskan fungsi inner liner dan inner door pada kulkas.',
      'Memahami alasan umum penggunaan plastik termoplastik seperti HIPS atau ABS.',
      'Mengurutkan tahapan dasar dari persiapan lembaran plastik hingga inspeksi pasca-trimming.',
      'Membedakan informasi yang bersumber dari dokumentasi historis PMI dan teori thermoforming umum.',
    ],
    introduction: [
      'Saat membuka pintu kulkas, dinding putih mengilap yang Anda lihat di ruang dalam adalah inner liner, sedangkan bagian dalam pintu tempat menaruh botol adalah inner door. Keduanya membentuk ruang penyimpanan yang higienis, ringan, dan mudah dibersihkan.',
      'Menurut dokumentasi historis PMI (Hedi Nata, 2018/2019), tahap pertama dari lima tahap besar produksi kulkas adalah Inner Liner and Inner Door Manufacturing. Proses ini menyiapkan komponen plastik sebelum masuk ke perakitan sub-komponen.',
    ],
    glossary: [
      {
        term: 'Thermoforming',
        idMeaning: 'Proses membentuk lembaran plastik termoplastik yang dipanaskan hingga lentur mengikuti cetakan.',
        example: 'Inner liner kulkas dibentuk dari satu lembar plastik datar menggunakan teknik thermoforming/vacuum forming.',
      },
      {
        term: 'HIPS (High Impact Polystyrene)',
        idMeaning: 'Jenis plastik termoplastik yang umum digunakan di industri kulkas karena mudah dibentuk, ringan, dan tahan benturan sedang.',
        example: 'Digunakan secara luas pada teori manufaktur umum untuk liner kulkas (spesifikasi resin aktual PMI tidak diasumsikan).',
      },
      {
        term: 'Trimming (pemotongan tepi)',
        idMeaning: 'Proses memotong kelebihan pinggiran plastik di sekeliling hasil cetakan agar ukuran akhirnya presisi.',
        example: 'Setelah lembaran dingin dan keluar dari mold, pinggiran sisa dipangkas rapi.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Mengapa Menggunakan Plastik Termoplastik?',
        paragraphs: [
          'Ruang dalam kulkas membutuhkan material yang tidak berkarat saat terkena uap air dingin, tidak mudah menyerap bau, ringan, serta dapat dibentuk menjadi sudut-sudut dudukan rak dalam satu proses efisien. Di industri peralatan rumah tangga secara umum, resin termoplastik seperti HIPS (High Impact Polystyrene) atau ABS (Acrylonitrile Butadiene Styrene) sering dipilih berdasarkan kebutuhan kekuatan, ketahanan kimia terhadap agen foaming, dan biaya.',
          'Penting untuk dicatat: artikel ini menyebutkan HIPS/ABS sebagai contoh umum teori manufaktur, bukan klaim formula resin spesifik yang dipakai di PMI saat ini.',
        ],
        comparisonTable: {
          headers: ['Tahap Persiapan', 'Aktivitas Utama', 'Tujuan Teknis'],
          rows: [
            ['Raw Material / Sheet Prep', 'Menyiapkan lembaran plastik ukuran standar', 'Memastikan dimensi & permukaan bersih sebelum masuk mesin'],
            ['Heating', 'Pemanasan terkontrol hingga kondisi lunak', 'Memungkinkan plastik meregang tanpa retak'],
            ['Forming', 'Pembentukan mengikuti rongga mold', 'Menciptakan dinding dalam & alur dudukan rak'],
            ['Cooling', 'Pendinginan bertahap di atas mold', 'Mengunci bentuk agar tidak melengkung (warping)'],
            ['Trimming & Inspection', 'Pemotongan tepi & pengecekan visual/dimensi', 'Menghasilkan ukuran siap rakit tanpa cacat'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Sheet Preparation',
        input: 'Lembaran plastik datar (sheet)',
        process: 'Pengecekan kondisi permukaan, kebersihan, dan pemuatan ke stasiun forming',
        output: 'Lembaran siap jepit dan panaskan',
      },
      {
        step: '2',
        title: 'Heating & Forming',
        input: 'Lembaran plastik datar',
        process: 'Pemanasan diikuti pembentukan menggunakan cetakan (detail mekanisme vakum dibahas pada Lesson 04)',
        output: 'Bentuk kasar inner liner / inner door',
      },
      {
        step: '3',
        title: 'Cooling & Demolding',
        input: 'Lembaran panas yang sudah mengikuti mold',
        process: 'Pendinginan hingga kaku lalu pelepasan dari cetakan',
        output: 'Part plastik kaku yang mempertahankan bentuk',
      },
      {
        step: '4',
        title: 'Trimming & Inspection',
        input: 'Part plastik dengan sisa pinggiran',
        process: 'Pemotongan tepi berlebih dan inspeksi ketebalan/retak/gores',
        output: 'Inner liner siap ke Tahap 2 (Assembly), inner door siap ke Tahap 4 (Door)',
      },
    ],
    machines: [
      {
        name: 'Mesin Thermoforming / Vacuum Forming',
        function: 'Memanaskan dan membentuk lembaran plastik datar menjadi kontur 3D inner liner atau inner door.',
        principle: 'Pemanasan termoplastik hingga plastis, pembentukan terhadap mold dengan bantuan tekanan vakum, lalu pendinginan.',
        components: ['Frame penjepit', 'Heater zone', 'Mold/cetakan', 'Sistem vakum & pendingin'],
        inputOutput: 'Input: plastic sheet → Output: un-trimmed inner liner / inner door.',
        considerations: 'Kebersihan permukaan lembaran dan konsistensi waktu siklus memengaruhi kualitas visual.',
      },
      {
        name: 'Stasiun Trimming & Cutting',
        function: 'Memangkas sisa lembaran di sekeliling bibir hasil cetakan.',
        principle: 'Pemotongan mekanis terpandu jig/pisau atau alat potong khusus sesuai garis batas produk.',
        components: ['Fixture penahan part', 'Pisau / alat potong', 'Pengumpul sisa potongan (scrap)'],
        inputOutput: 'Input: hasil forming → Output: part ukuran akhir + scrap plastik.',
        considerations: 'Sisa potongan harus dikelola teratur untuk menjaga kerapian area dan peluang daur ulang sesuai kebijakan pabrik.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Dokumentasi historis PMI (Hedi Nata, 2018/2019) menempatkan Inner Liner and Inner Door Manufacturing sebagai tahap besar pertama dalam aliran produksi kulkas.',
      generalNote:
        'Penjelasan mengenai material HIPS/ABS, urutan sheet prep–heating–forming–cooling–trimming, serta alasan pemilihan plastik merupakan teori manufaktur umum.',
      limitationNote:
        'Jenis resin spesifik, merek mesin, serta parameter suhu dan waktu siklus PMI tidak tersedia di sumber publik.',
    },
    defects: [
      {
        name: 'Goresan atau Kontaminasi Permukaan',
        appearance: 'Bintik kotoran, debu terjebak, atau garis gores pada sisi dalam kulkas.',
        causes: 'Penanganan lembaran kurang hati-hati, debu pada area penyimpanan, atau permukaan mold kotor.',
        impact: 'Penurunan kualitas estetika produk sehingga berpotensi ditolak saat inspeksi visual.',
        inspection: 'Inspeksi visual di bawah pencahayaan merata setelah proses trimming.',
        prevention: 'Menjaga kebersihan area kerja (5S), pelindung permukaan lembaran, dan pembersihan mold berkala.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Tepi Trimming Tidak Rata atau Tajam',
        appearance: 'Bibir liner bergerigi, ukuran berlebih, atau meninggalkan sisa potongan (burr).',
        causes: 'Alat potong tumpul atau posisi part kurang pas di jig trimming.',
        impact: 'Menyulitkan pemasangan ke kabinet luar dan berisiko mengganggu kerapatan assembly.',
        inspection: 'Pengecekan dimensi tepi dan pemeriksaan sentuh/visual oleh operator berwenang.',
        prevention: 'Pemeriksaan rutin ketajaman alat potong dan verifikasi jig secara berkala.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Debu atau kotoran menempel di permukaan lembaran plastik atau mold',
        effect: 'Saat lembaran lunak menekan cetakan, kotoran tercetak permanen menjadi bintik atau bekas permukaan.',
        detection: 'Pemeriksaan visual di bawah cahaya merata setelah proses trimming.',
        peAnalysis: 'Evaluasi disiplin kebersihan area (5S), pelindung tumpukan lembaran, dan jadwal pembersihan mold.',
      },
      {
        condition: 'Alat potong trimming mulai tumpul atau posisi part bergeser pada jig',
        effect: 'Tepi liner bergerigi/berlebih sehingga mengganggu kecocokan sambungan ke outer cabinet.',
        detection: 'Cek tepi part dan keluhan operator pada tahap Inner Liner Assembly / Cabinet.',
        peAnalysis: 'Tinjau umur pakai pisau, tren reject per shift, dan kondisi pin penahan pada jig trimming.',
      },
    ],
    productionEngineering: {
      summary:
        'Tahap ini berada di hulu lini. Karena inner liner dan inner door memasok dua cabang besar (kabinet dan pintu), kestabilan output di tahap ini sangat menentukan kelancaran pabrik secara keseluruhan.',
      coreQuestions: {
        howItWorks: 'Lembaran plastik termoplastik disiapkan, dipanaskan, dibentuk mengikuti mold, didinginkan hingga kaku, dipangkas tepinya (trimming), lalu diperiksa sebelum masuk ke dua cabang berbeda.',
        potentialIssues: 'Goresan/kontaminasi permukaan, tepi trimming tidak rata, penumpukan scrap, dan waktu changeover mold antar tipe.',
        howPeEvaluates: 'Memantau rasio scrap material, jumlah reject per cetakan/shift, waktu pergantian mold, serta kondisi penanganan part hasil cetak.',
      },
      pillars: [
        { label: 'Scrap Control', insight: 'Memantau rasio sisa potongan dan unit reject agar efisiensi material tetap baik.' },
        { label: 'Material Handling', insight: 'Penataan tumpukan hasil forming yang aman mencegah penyok dan gores sebelum dirakit.' },
        { label: 'Model Changeover', insight: 'Pergantian mold antar tipe kulkas memengaruhi downtime sehingga perlu dicatat rapi.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Tingkat Scrap Tepi Meningkat',
        situation: 'Data akhir minggu menunjukkan reject karena tepi trimming tidak rapi bertambah dibanding minggu sebelumnya.',
        steps: [
          'Pisahkan data reject berdasarkan nomor cetakan/lini dan shift kerja.',
          'Amati (dengan pendampingan operator berwenang) apakah part bergeser saat masuk jig trimming.',
          'Catat riwayat pergantian atau pemeriksaan pisau potong bersama tim maintenance.',
          'Rangkum temuan berbasis data untuk dibahas dalam rapat perbaikan kualitas.',
        ],
      },
    },
    takeaways: [
      'Inner liner dan inner door adalah tahap pertama dalam alur historis produksi kulkas PMI.',
      'Plastik termoplastik dipilih secara umum karena ringan, higienis, tahan lembap, dan mudah dibentuk.',
      'Kualitas permukaan dan kerapian trimming menentukan kemudahan perakitan di tahap berikutnya.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Jika hasil trimming meninggalkan tepi sedikit lebih lebar dari ukuran seharusnya, masalah berantai apa yang akan muncul di Tahap 3 (Cabinet Assembly)?',
        hint: 'Hubungkan kecocokan ukuran bibir liner dengan kerapatan sambungan sebelum proses foaming.',
      },
      {
        kind: 'Skenario PE',
        question: 'Data menunjukkan cacat gores muncul hanya setelah part ditumpuk tinggi di troli. Di mana titik perbaikan yang paling tepat: mesin forming atau sistem material handling?',
        hint: 'Bedakan cacat yang berasal dari proses cetak versus cacat akibat pemindahan setelah cetak.',
      },
    ],
  },
];

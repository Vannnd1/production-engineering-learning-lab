import type { LessonContent } from '../../types/learning';

export const MODULE_01_PART_4: LessonContent[] = [
  {
    lessonId: 'm01-l10',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-test', 'ref-general-theory'],
    diagramKey: 'final-assembly',
    diagramCaption:
      'Konvergensi sub-komponen utama pada tahap Final Assembly sebelum memasuki gerbang inspeksi dan pengujian akhir.',
    objectives: [
      'Menjelaskan proses yang berlangsung pada tahap Final Assembly (perakitan akhir).',
      'Mengidentifikasi integrasi cooling system, kelistrikan, pintu, dan aksesori interior.',
      'Memahami pentingnya urutan kerja (sequence), workmanship, dan kompatibilitas komponen.',
    ],
    introduction: [
      'Final Assembly adalah puncak pertemuan seluruh jalur produksi. Kabinet berinsulasi dari Tahap 3 bertemu pintu berinsulasi dari Tahap 4, kemudian dipasangi sistem pendingin (kompresor, kondensor, evaporator, pipa refrigeran), instalasi listrik, serta rak dan aksesori interior.',
      'Di tahap ini ketelitian kerja (workmanship) dan kepatuhan pada urutan pemasangan sangat menentukan keamanan listrik, kerapian unit, dan bebas-tidaknya kebocoran refrigeran. Penting diingat bahwa urutan stasiun spesifik dapat berbeda antar model kulkas.',
    ],
    glossary: [
      {
        term: 'Workmanship (kerapian & mutu pengerjaan)',
        idMeaning: 'Kualitas pelaksanaan tugas perakitan oleh operator, termasuk kerapian kabel, kekencangan baut, dan ketepatan posisi komponen.',
        example: 'Kabel yang terjepit atau baut kurang kencang mencerminkan masalah workmanship yang bisa memicu bahaya.',
      },
      {
        term: 'Refrigerant Charging (pengisian refrigeran)',
        idMeaning: 'Proses pengosongan udara/uap air (vacuuming) lalu pengisian fluida refrigeran terukur ke dalam sistem pipa tertutup.',
        example: 'Dilakukan setelah rangkaian pipa tersambung rapat dan lolos pemeriksaan kebocoran.',
      },
      {
        term: 'Component Compatibility (kesesuaian komponen)',
        idMeaning: 'Kecocokan spesifikasi teknis tiap komponen (misal kapasitas kompresor, tipe kabel, warna pintu) dengan model yang sedang dirakit.',
        example: 'Memasang jenis thermostat yang salah pada model berbeda akan mengganggu kontrol suhu.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Kelompok Pekerjaan Utama pada Final Assembly',
        paragraphs: [
          'Walaupun urutan rinci bervariasi tergantung desain model (misalnya satu pintu, dua pintu, atau posisi freezer berbeda), secara umum Final Assembly mencakup kelompok aktivitas berikut:',
        ],
        comparisonTable: {
          headers: ['Kelompok Kerja', 'Komponen Utama', 'Hal Kritis yang Dijaga'],
          rows: [
            ['Cooling System Mounting', 'Kompresor, kondensor, evaporator, pipa', 'Posisi dudukan anti-getar & sambungan pipa rapat'],
            ['Vacuuming & Charging (umum)', 'Jalur pipa tertutup & refrigeran', 'Sistem bersih dari udara/lembap & takaran sesuai desain'],
            ['Electrical & Wiring', 'Wiring harness, lampu, thermostat/kontrol', 'Konektor terkunci penuh, jalur kabel aman & terisolasi'],
            ['Door Installation', 'Pintu hasil Tahap 4 & engsel', 'Kerataan celah, ayunan halus, kerapatan gasket'],
            ['Interior Accessories', 'Rak kaca/plastik, laci sayur, rak pintu', 'Kelengkapan sesuai daftar model & tidak gores'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pemasangan Sistem Pendingin',
        input: 'Kabinet berinsulasi + kompresor + pipa/kondensor/evaporator',
        process: 'Pemasangan unit pendingin, penyambungan jalur pipa, serta pengecekan kebocoran',
        output: 'Sirkuit pendingin terpasang tertutup',
      },
      {
        step: '2',
        title: 'Instalasi Kelistrikan',
        input: 'Wiring harness, kontrol suhu, komponen lampu/sensor',
        process: 'Penempatan jalur kabel rapi, penguncian konektor, dan pengamanan area mesin',
        output: 'Sistem listrik terhubung rapi',
      },
      {
        step: '3',
        title: 'Pemasangan Pintu & Aksesori',
        input: 'Pintu sub-assembly + engsel + rak/laci interior',
        process: 'Penyetelan kesejajaran pintu dan penataan aksesori sesuai model',
        output: 'Unit kulkas utuh',
      },
      {
        step: '4',
        title: 'End-of-Line Check',
        input: 'Unit kulkas lengkap',
        process: 'Pengecekan keamanan listrik, fungsi awal, dan tampilan sebelum Packing',
        output: 'Unit lolos menuju Tahap 11/12 (Uji & Packing)',
      },
    ],
    machines: [
      {
        name: 'Final Assembly Conveyor & Specialized Stations',
        function: 'Memindahkan kabinet secara bertahap antar stasiun kerja dengan ketinggian ergonomis.',
        principle: 'Lini transfer berkecepatan terkendali sehingga tiap stasiun menyelesaikan beban kerja sesuai takt time.',
        components: ['Sistem konveyor transfer', 'Alat pengencang torsi terkontrol', 'Unit vacuum/charging (area khusus berwenang)', 'Stasiun pengecekan listrik'],
        inputOutput: 'Input: sub-komponen lengkap → Output: unit kulkas utuh terverifikasi.',
        considerations: 'Stasiun pipa dan pengisian refrigeran memerlukan pelatihan keselamatan khusus dan pengawasan ketat.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Final Assembly and Packing merupakan tahap besar kelima dalam penelitian historis PMI (Hedi Nata, 2018/2019).',
      globalNote:
        'Referensi resmi Panasonic Global menegaskan pentingnya ketahanan sistem pipa tembaga (copper pipe durability) dan keamanan operasi — keduanya sangat bergantung pada kualitas sambungan serta kerapian pemasangan di tahap perakitan akhir.',
      generalNote:
        'Kelompok kerja cooling system, electrical, dan interior merupakan struktur umum Final Assembly kulkas; urutan persis tidak diasumsikan identik di setiap model.',
    },
    defects: [
      {
        name: 'Konektor Listrik Longgar atau Jalur Kabel Terjepit',
        appearance: 'Lampu/kompresor tidak bekerja atau isolasi kabel tertekan tepi panel.',
        causes: 'Pemasangan tergesa-gesa atau jalur klip kabel tidak diikuti.',
        impact: 'Risiko kegagalan fungsi hingga isu keselamatan listrik.',
        inspection: 'Pemeriksaan visual jalur kabel dan uji keselamatan listrik/fungsi akhir.',
        prevention: 'Instruksi kerja bergambar, check klik konektor, dan disiplin urutan kerja.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Pintu Tidak Sejajar atau Aksesori Kurang Lengkap',
        appearance: 'Pintu tampak miring atau rak/laci tidak sesuai daftar spesifikasi model.',
        causes: 'Penyetelan engsel kurang pas atau pengambilan aksesori tertukar antar varian.',
        impact: 'Keluhan pelanggan, kebocoran dingin, atau rework sebelum pengemasan.',
        inspection: 'Visual final check menggunakan daftar kelengkapan model.',
        prevention: 'Penyortiran kit aksesori per model dan standar pengecekan celah pintu.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Satu stasiun memiliki beban kerja sedikit melebihi Takt Time (stasiun bottleneck)',
        effect: 'Unit menumpuk sebelum stasiun tersebut sementara stasiun hilir menunggu → output seluruh lini turun.',
        detection: 'Indikator antrean pada konveyor dan grafik target vs aktual per jam tertinggal.',
        peAnalysis: 'Ukur elemen kerja tiap stasiun (time study dengan izin supervisor), pisahkan gerak tak bernilai tambah, lalu usulkan penyeimbangan kerja.',
      },
      {
        condition: 'Jalur kabel listrik terjepit atau konektor kurang terkunci penuh',
        effect: 'Kegagalan fungsi lampu/kompresor atau potensi risiko keselamatan listrik di pengguna akhir.',
        detection: 'Terdeteksi pada inspeksi visual jalur kabel dan uji keselamatan listrik akhir lini.',
        peAnalysis: 'Perjelas urutan pengikatan klip kabel, tambahkan verifikasi klik konektor, dan catat tren temuan per shift.',
      },
    ],
    productionEngineering: {
      summary:
        'Final Assembly adalah jantung keseimbangan lini (line balancing). Karena banyak operator dan stasiun terhubung langsung di satu konveyor, gangguan satu menit di satu stasiun dapat menahan seluruh output pabrik.',
      coreQuestions: {
        howItWorks: 'Kabinet berinsulasi, pintu, sistem pendingin, kelistrikan, dan aksesori interior digabung secara berurutan di sepanjang konveyor perakitan akhir.',
        potentialIssues: 'Stasiun bottleneck, salah pasang aksesori antar varian, konektor listrik longgar, kebocoran sambungan pipa, dan pintu tidak sejajar.',
        howPeEvaluates: 'Melakukan pengamatan waktu kerja (line balancing), memantau target per jam, memetakan alasan henti singkat konveyor, dan menganalisis temuan inspeksi akhir lini.',
      },
      pillars: [
        { label: 'Line Balancing', insight: 'Membagi beban kerja merata agar tidak ada stasiun terlalu padat atau menganggur.' },
        { label: 'Andon & Escalation', insight: 'Masalah harus segera terlihat dan ditangani sebelum unit keluar jauh dari stasiun.' },
        { label: 'Multi-Model Mix', insight: 'Memastikan komponen kompatibel saat beberapa tipe kulkas bergantian lewat di lini.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Satu Stasiun Memicu Antrean Konveyor',
        situation: 'Stasiun pemasangan kabel dan kontrol sering sedikit melebihi waktu siklus saat model baru berjalan.',
        steps: [
          'Lakukan pengamatan waktu kerja secara etis bersama supervisor (meminta izin operator terlebih dulu).',
          'Pisahkan elemen kerja: mana waktu bernilai tambah (memasang) dan mana waktu mencari/memegang.',
          'Diskusikan apakah tata letak baki kabel atau urutan langkah bisa disederhanakan.',
          'Ajukan rancangan penyeimbangan kerja untuk dievaluasi tim sebelum diterapkan.',
        ],
      },
    },
    takeaways: [
      'Final Assembly menggabungkan kabinet, pintu, sistem pendingin, listrik, dan aksesori menjadi unit utuh.',
      'Urutan kerja dapat berbeda antar model — jangan mengasumsikan seluruh lini identik.',
      'Keseimbangan waktu siklus (line balancing) dan pencegahan salah pasang adalah fokus utama Production Engineering.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Sebuah lini memiliki 6 stasiun berurutan: lima stasiun rata-rata 40 detik, satu stasiun 55 detik. Berapa kecepatan output maksimum lini tersebut, dan mengapa mempercepat lima stasiun lain tidak membantu?',
        hint: 'Output lini serial selalu ditentukan oleh stasiun paling lambat (bottleneck = 55 detik/unit).',
      },
      {
        kind: 'Skenario PE',
        question: 'Saat dua varian kulkas berjalan bergantian di lini yang sama, bagaimana cara terbaik menurunkan risiko salah pasang rak atau kabel?',
        hint: 'Pikirkan pemisahan kit aksesori per model, penanda warna, atau pemindaian kode sebelum perakitan.',
      },
    ],
  },
  {
    lessonId: 'm01-l11',
    sourceLabels: ['Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-panasonic-global-test', 'ref-panasonic-global-fridge', 'ref-panasonic-id-video', 'ref-general-theory'],
    diagramKey: 'quality-testing',
    diagramCaption:
      'Lima pengujian kualitas produk kulkas yang didokumentasikan secara publik oleh Panasonic Global (panasonic.com/global/consumer/jq/fridge/test.html).',
    objectives: [
      'Membedakan antara inspeksi rutin di lini produksi (in-line inspection) dan uji ketahanan kualitas produk (product quality test).',
      'Menjelaskan tujuan kelima pengujian resmi Panasonic Global pada kulkas.',
      'Menghubungkan setiap jenis pengujian dengan risiko nyata yang dapat dicegah sebelum sampai ke pengguna.',
    ],
    introduction: [
      'Kulkas yang terlihat rapi secara fisik belum tentu aman, senyap, dan tahan lama dipakai bertahun-tahun. Karena itu, industri manufaktur kulkas menerapkan dua lapis pengawasan kualitas: inspeksi cepat pada setiap unit di lini produksi, serta pengujian mendalam/ketahanan pada level kualitas produk.',
      'Pelajaran ini memprioritaskan dokumentasi publik resmi Panasonic Global mengenai lima pengujian kualitas kulkas, ditambah referensi video pengujian publik Panasonic Indonesia untuk memperkaya konteks visual.',
    ],
    glossary: [
      {
        term: 'In-Line Inspection (inspeksi lini produksi)',
        idMeaning: 'Pemeriksaan cepat (visual, dimensi, keamanan listrik, fungsi dasar) yang dilakukan selama atau di akhir perakitan unit.',
        example: 'Memastikan lampu menyala, baut lengkap, dan tidak ada goresan sebelum masuk karton.',
      },
      {
        term: 'Product Quality / Reliability Test',
        idMeaning: 'Pengujian khusus (seringkali sampel di laboratorium/ruang uji) untuk menilai ketahanan jangka panjang dan performa kondisi ekstrem.',
        example: 'Uji distribusi suhu di ruang bersuhu lingkungan tinggi untuk memastikan pendinginan tetap normal.',
      },
      {
        term: 'Electrical Safety Check',
        idMeaning: 'Pengecekan dasar keselamatan listrik seperti isolasi, pembumian (grounding), dan tidak adanya arus bocor berbahaya.',
        example: 'Wajib dilakukan pada peralatan listrik sebelum dinyatakan aman untuk konsumen.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Lima Pengujian Kualitas Resmi Panasonic Global',
        paragraphs: [
          'Merujuk pada laman resmi Panasonic Global Quality (panasonic.com/global/consumer/jq/fridge/test.html), berikut lima pengujian yang didokumentasikan secara publik beserta risiko yang dicegahnya:',
        ],
        comparisonTable: {
          headers: ['Pengujian (Panasonic Global)', 'Tujuan Pengujian', 'Risiko Produk yang Diidentifikasi'],
          rows: [
            ['Temperature Distribution Test', 'Uji operasi berat pada lingkungan bersuhu rendah dan tinggi', 'Pendinginan tidak merata atau gagal menjaga suhu di iklim ekstrem'],
            ['Impact Resistance Test', 'Uji jatuh/benturan pada sisi, bawah, dan sudut unit terkemas', 'Kerusakan bodi atau fungsi akibat getaran & guncangan distribusi'],
            ['Operating Noise Test', 'Pengukuran tingkat suara operasi sebelum pengiriman', 'Bunyi dengung/getaran berlebih yang mengganggu kenyamanan rumah'],
            ['Inclination (Anti-Tipping) Test', 'Uji stabilitas pada posisi sudut miring tertentu', 'Risiko kulkas mudah miring atau terguling saat digunakan'],
            ['Copper Pipe Durability Test', 'Evaluasi ketahanan jangka panjang sistem pipa tembaga', 'Kebocoran refrigeran atau kelelahan pipa akibat getaran operasi'],
          ],
        },
      },
      {
        heading: 'Perbedaan Inspeksi Lini vs. Pengujian Produk',
        paragraphs: [
          'Banyak pemula mencampuradukkan keduanya. Penting memahami bahwa tidak setiap unit di lini produksi dijatuhkan untuk uji benturan (itu adalah uji destruktif/sampel pada pengemasan atau desain), sementara pemeriksaan visual, fungsi dasar, dan keselamatan listrik umumnya diterapkan langsung pada alur produksi.',
        ],
        bullets: [
          'Visual Inspection: mendeteksi goresan, penyok, label salah, atau komponen kurang.',
          'Dimensional Inspection: memverifikasi kesesuaian celah pintu, ukuran part, dan kerapatan.',
          'Functional Inspection: memeriksa kerja pendinginan awal, kontrol suhu, dan lampu.',
          'Electrical Safety Concepts: memastikan isolasi dan sambungan listrik aman bagi pengguna.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Inspeksi Visual & Dimensi (Lini)',
        input: 'Unit selesai Final Assembly',
        process: 'Pemeriksaan bodi, pintu, gasket, kelengkapan rak, dan label',
        output: 'Unit lulus tampilan & mekanis dasar',
      },
      {
        step: '2',
        title: 'Inspeksi Fungsi & Keamanan Listrik',
        input: 'Unit terhubung daya uji',
        process: 'Pemeriksaan parameter keselamatan listrik dan indikator fungsi dasar',
        output: 'Unit aman dan berfungsi normal',
      },
      {
        step: '3',
        title: 'Pengujian Sampel / Kualitas Produk',
        input: 'Sampel model (uji berkala/validasi)',
        process: 'Pengujian mendalam seperti distribusi suhu, suara, stabilitas, benturan, dan ketahanan pipa',
        output: 'Laporan validasi kualitas & umpan balik ke rekayasa produk',
      },
    ],
    machines: [
      {
        name: 'Ruang Uji Lingkungan & Peralatan Akustik (Umum)',
        function: 'Mengukur stabilitas suhu internal serta tingkat suara operasi dalam kondisi terkendali.',
        principle: 'Pencatatan sensor suhu multi-titik dan mikrofon ukur kebisingan di lingkungan terisolasi.',
        components: ['Ruang uji suhu terkendali', 'Sensor suhu / data logger', 'Ruang akustik & pengukur desibel'],
        inputOutput: 'Input: unit sampel kulkas → Output: data performa suhu & suara.',
        considerations: 'Pengujian akurat menuntut kalibrasi alat ukur yang terjaga.',
      },
    ],
    panasonicContext: {
      globalNote:
        'Lima pengujian kualitas (Temperature Distribution, Impact Resistance, Operating Noise, Inclination, Copper Pipe Durability) bersumber langsung dari laman resmi Panasonic Global (fridge/test.html). Anda juga dapat meninjau video publik Panasonic Indonesia (youtube.com/watch?v=q8HgplhcSt4) pada Reference Library sebagai pelengkap visual.',
      generalNote:
        'Pemisahan antara inspeksi visual/dimensi/fungsi/keselamatan listrik di lini produksi dan uji keandalan sampel merupakan prinsip penjaminan mutu manufaktur secara umum.',
      limitationNote:
        'Angka batas lulus (seperti dB maksimum, sudut kemiringan pasti, suhu ruang uji, atau durasi uji) bersifat internal dan tidak dikarang pada materi ini.',
    },
    defects: [
      {
        name: 'Suara / Getaran Operasi Berlebih',
        appearance: 'Muncul suara dengung keras atau bunyi beradu saat kompresor aktif.',
        causes: 'Pipa saling bersentuhan, dudukan karet kompresor kurang pas, atau sekrup pengikat longgar.',
        impact: 'Ketidaknyamanan pelanggan dan potensi klaim garansi.',
        inspection: 'Pengecekan pendengaran/sensor akustik pada stasiun uji sesuai standar pabrik.',
        prevention: 'Kontrol jarak aman antar pipa, torsi baut sesuai acuan, dan uji getar/suara berkala.',
        sourceLabel: 'Panasonic Global',
      },
      {
        name: 'Performa Pendinginan Tidak Merata',
        appearance: 'Satu area terlalu beku sementara area lain kurang dingin saat diuji.',
        causes: 'Insulasi tidak merata, aliran udara dalam terhambat, atau gangguan sirkuit pendingin.',
        impact: 'Kualitas penyimpanan makanan menurun drastis.',
        inspection: 'Temperature distribution test pada sampel & pemeriksaan performa dasar di lini.',
        prevention: 'Kontrol ketat kualitas foaming, perakitan evaporator/saluran udara, dan kalibrasi sensor.',
        sourceLabel: 'Panasonic Global',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Alat ukur uji suhu/akustik/listrik tidak dikalibrasi tepat waktu',
        effect: 'Keputusan lolos/tolak (pass/fail) meleset → produk bermasalah bisa lolos ke pelanggan atau unit bagus tertahan percuma.',
        detection: 'Audit jadwal kalibrasi dan pemeriksaan silang sampel acuan (golden sample).',
        peAnalysis: 'Pantau status kalibrasi seluruh perangkat inspeksi sebagai bagian dari keandalan sistem pengukuran.',
      },
      {
        condition: 'Hasil inspeksi akhir hanya dicatat tanpa diteruskan kembali ke stasiun penyebab di hulu',
        effect: 'Cacat yang sama terus berulang di shift berikutnya sehingga angka rework dan biaya kualitas tidak turun.',
        detection: 'Grafik Pareto cacat mingguan menunjukkan jenis masalah yang sama tetap di peringkat atas.',
        peAnalysis: 'Bangun alur umpan balik harian (feedback loop) antara tim QC akhir, leader lini, dan engineering.',
      },
    ],
    productionEngineering: {
      summary:
        'Data hasil inspeksi dan pengujian adalah kompas utama Production Engineering. Tanpa umpan balik kualitas yang jelas, peningkatan kecepatan lini justru berisiko memperbanyak produk cacat.',
      coreQuestions: {
        howItWorks: 'Dua lapis verifikasi: inspeksi cepat di lini (visual, dimensi, fungsi, keselamatan listrik) dan pengujian ketahanan produk Panasonic Global (distribusi suhu, benturan, suara, kemiringan, ketahanan pipa tembaga).',
        potentialIssues: 'Suara/getaran berlebih, pendinginan tidak merata, risiko kerusakan distribusi, alat ukur tidak terkalibrasi, dan umpan balik cacat terputus.',
        howPeEvaluates: 'Menyusun Pareto temuan inspeksi, memeriksa tren kegagalan per model/shift, memastikan status kalibrasi alat ukur, dan menutup loop perbaikan ke stasiun hulu.',
      },
      pillars: [
        { label: 'Data-Driven Quality', insight: 'Mengelompokkan hasil uji untuk melihat cacat mana yang paling sering terjadi (Pareto).' },
        { label: 'Calibration Control', insight: 'Alat ukur yang tidak terkalibrasi menghasilkan keputusan lolos/tolak yang menyesatkan.' },
        { label: 'Feedback Loop', insight: 'Temuan uji akhir harus diteruskan kembali ke stasiun penyebab di hulu.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Keluhan Suara Berlebih Muncul pada Shift Sore',
        situation: 'Catatan stasiun inspeksi menunjukkan kenaikan unit tertahan karena bunyi getaran ringan.',
        steps: [
          'Kumpulkan data jumlah temuan per jam dan identifikasi tipe model yang terdampak.',
          'Dampingi teknisi QC memeriksa letak sumber bunyi (apakah dari area pipa atau dudukan kompresor).',
          'Telusuri apakah ada perubahan bahan dudukan atau perpindahan operator di stasiun terkait.',
          'Dokumentasikan pola masalah untuk dibahas dalam rapat perbaikan harian.',
        ],
      },
    },
    takeaways: [
      'Panasonic Global mendokumentasikan 5 pengujian kualitas: distribusi suhu, benturan, suara operasi, kemiringan, dan ketahanan pipa tembaga.',
      'Inspeksi lini memeriksa tiap unit secara cepat; uji keandalan produk menguji batas performa dan ketahanan desain.',
      'Nilai batas uji internal (seperti angka desibel atau sudut kemiringan pasti) tidak diasumsikan tanpa dokumen resmi.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Jika catatan rework akhir selalu menumpuk untuk masalah yang sama selama tiga minggu berturut-turut, apa yang kemungkinan besar terputus dalam sistem kualitas pabrik?',
        hint: 'Ingat fungsi feedback loop dan analisis akar masalah ke stasiun hulu, bukan sekadar memperbaiki unit di akhir.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa peningkatan kecepatan konveyor tidak boleh dievaluasi hanya dari jumlah output total tanpa melihat hasil inspeksi lini?',
        hint: 'Bandingkan output kotor (semua unit keluar) dengan output baik pertama kali (first-pass yield).',
      },
    ],
  },
  {
    lessonId: 'm01-l12',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
    diagramKey: 'packing-flow',
    diagramCaption:
      'Alur tahap akhir pengemasan dan pemindahan ke gudang barang jadi sebelum distribusi pengiriman.',
    objectives: [
      'Menjelaskan tahapan akhir sebelum produk keluar pabrik: pembersihan, pelindung, pelabelan, pengemasan karton, dan penyimpanan.',
      'Memahami peran kemasan dalam mencegah kerusakan selama transportasi (terhubung dengan Impact Resistance).',
      'Mengaitkan tahap Packing & Warehouse dengan akurasi inventaris dan kesiapan pengiriman.',
    ],
    introduction: [
      'Setelah sebuah kulkas melewati seluruh proses manufaktur dan pengujian, perjalanan di dalam pabrik belum benar-benar selesai. Produk masih harus dibersihkan, dilindungi dari guncangan perjalanan, diberi label identitas yang akurat, dikemas dalam karton, dan disimpan dengan rapi di gudang barang jadi.',
      'Tahap Packing adalah bagian penutup dari tahap kelima dalam dokumentasi historis PMI (Final Assembly and Packing). Kesalahan sepele di sini — seperti label tertukar atau pelindung sudut terlewat — bisa membuat seluruh jerih payah produksi sebelumnya terbuang.',
    ],
    glossary: [
      {
        term: 'Finished Goods Warehouse (gudang barang jadi)',
        idMeaning: 'Area penyimpanan produk akhir yang telah lolos pemeriksaan dan siap dikirim ke jaringan distribusi.',
        example: 'Penataan gudang yang rapi mencegah karton penyok akibat tumpukan berlebihan.',
      },
      {
        term: 'Transit Protection (pelindung transportasi)',
        idMeaning: 'Material bantalan (seperti foam cushion atau pelindung sudut) yang menyerap getaran dan benturan selama pengiriman.',
        example: 'Mengurangi risiko penyok bodi saat bongkar-muat di truk atau gudang distributor.',
      },
      {
        term: 'Traceability Label (label identitas produk)',
        idMeaning: 'Label berisi identitas model, nomor seri, spesifikasi daya, atau kode produksi untuk pelacakan kualitas.',
        example: 'Jika terjadi masalah di lapangan, nomor seri membantu melacak batch produksinya.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Mengapa Kemasan Adalah Bagian dari Kualitas Produk?',
        paragraphs: [
          'Sebuah kulkas menempuh perjalanan panjang dari pabrik ke gudang, truk distribusi, toko, hingga rumah konsumen. Oleh karena itu, kemasan tidak hanya berfungsi sebagai "pembungkus", melainkan sistem perlindungan rekayasa yang dirancang untuk bekerja bersama hasil Impact Resistance Test.',
        ],
        bullets: [
          'Final Cleaning: menghapus debu, bekas jari, atau sisa isolasi dari permukaan dalam dan luar.',
          'Protective Cushioning & Accessories Packing: mengunci rak agar tidak bergeser serta memberi bantalan di sudut rawan benturan.',
          'Labeling & Manual Book: memastikan nomor seri, label energi/model, dan buku panduan sesuai 100% dengan unit di dalam.',
          'Carton Boxing & Strapping: menutup dan mengikat karton agar kuat saat dipindahkan forklift/clamp maupun ditumpuk sesuai batas.',
          'Warehouse Storage & FIFO: menempatkan unit berdasarkan tipe/tanggal produksi dan menjaga alur pengiriman teratur.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Final Cleaning & Securing',
        input: 'Unit kulkas lolos inspeksi',
        process: 'Pembersihan permukaan dan penguncian pintu/rak agar tidak bergeser',
        output: 'Unit bersih siap kemas',
      },
      {
        step: '2',
        title: 'Protection & Documentation',
        input: 'Unit bersih, cushion, buku manual, kartu garansi',
        process: 'Pemasangan pelindung sudut/bawah serta penyertaan dokumen resmi',
        output: 'Unit terlindungi dengan dokumen lengkap',
      },
      {
        step: '3',
        title: 'Labeling & Carton Boxing',
        input: 'Unit terlindungi, karton, label seri/model',
        process: 'Pengepakan ke karton, penyegelan, dan pencocokan label luar dengan unit dalam',
        output: 'Karton produk jadi teridentifikasi',
      },
      {
        step: '4',
        title: 'Warehouse Handling & Shipping',
        input: 'Karton tersegel',
        process: 'Pencatatan stok, pemindahan aman ke zona penyimpanan, lalu muat pengiriman',
        output: 'Siap dikirim ke distribusi',
      },
    ],
    machines: [
      {
        name: 'Conveyor Packing, Strapping & Handling Equipment (Umum)',
        function: 'Membantu proses pengepakan, pengikatan karton, dan pemindahan aman ke gudang.',
        principle: 'Perpindahan teratur disertai alat pengikat/taping dan kendaraan penanganan material di area gudang.',
        components: ['Roller/belt conveyor packing', 'Alat strapping/sealing', 'Scanner label / pencatat stok', 'Alat angkut gudang'],
        inputOutput: 'Input: unit jadi + material kemasan → Output: karton siap simpan/kirim.',
        considerations: 'Jalur alat angkut gudang wajib dipisahkan atau ditandai jelas untuk keselamatan pejalan kaki.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Packing merupakan bagian penutup tahap kelima (Final Assembly and Packing) dalam dokumentasi historis PT Panasonic Manufacturing Indonesia (Hedi Nata, 2018/2019).',
      generalNote:
        'Uraian pelindung sudut, pencocokan label seri, pencatatan stok, dan pengelolaan gudang berasal dari praktik umum manufaktur & logistik industri.',
    },
    defects: [
      {
        name: 'Salah Label atau Tertukar Dokumen Model',
        appearance: 'Nomor model pada stiker karton tidak cocok dengan isi kulkas di dalamnya.',
        causes: 'Pergantian tipe cepat di lini packing tanpa pembersihan label lama (line clearance).',
        impact: 'Kesalahan pengiriman, keluhan distributor, dan risiko pelacakan seri kacau.',
        inspection: 'Verifikasi silang (barcode scan atau cek visual) antara unit dan karton.',
        prevention: 'Disiplin line clearance saat ganti model dan pencetakan/pengecekan label terkontrol.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Karton Penyok / Kerusakan Penanganan Gudang',
        appearance: 'Sudut karton robek, basah, atau melengkung akibat tumpukan.',
        causes: 'Melebihi batas tinggi tumpukan, area lantai lembap, atau manuver alat angkut terlalu cepat.',
        impact: 'Potensi produk di dalamnya ikut tergores atau rusak sebelum tiba di pembeli.',
        inspection: 'Pengecekan kondisi luar karton saat masuk gudang dan sebelum muat truk.',
        prevention: 'Kepatuhan batas tumpuk pada karton, area gudang kering, dan pelatihan operator gudang.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Label atau karton model lama tertinggal di meja kerja saat pergantian tipe (no line clearance)',
        effect: 'Unit berisiko salah label → pengiriman keliru dan keterlacakan nomor seri saat terjadi keluhan menjadi kacau.',
        detection: 'Pemindaian barcode silang antara nomor seri unit dan label luar karton.',
        peAnalysis: 'Standarkan checklist line clearance wajib setiap pergantian model dan tinjau akurasi pemindaian per shift.',
      },
      {
        condition: 'Tumpukan karton di gudang melebihi batas atau lantai lembap',
        effect: 'Kekuatan karton turun sehingga sudut penyok dan produk di dalam berisiko ikut rusak sebelum dikirim.',
        detection: 'Inspeksi visual kondisi karton saat serah terima gudang dan sebelum muat truk.',
        peAnalysis: 'Evaluasi kepatuhan batas tumpuk, alur FIFO, serta pemisahan jalur aman alat angkut.',
      },
    ],
    productionEngineering: {
      summary:
        'Tahap Packing & Warehouse menghubungkan lantai produksi dengan angka bisnis nyata (pengiriman tepat waktu dan kepuasan pelanggan). Satu kesalahan label bisa menahan satu truk pengiriman.',
      coreQuestions: {
        howItWorks: 'Unit yang lolos inspeksi dibersihkan, dilindungi cushioning, dilengkapi dokumen & label seri, dikemas karton, lalu dicatat dan disimpan aman di gudang barang jadi.',
        potentialIssues: 'Salah label/karton saat ganti model, selisih pencatatan stok akhir lini vs gudang, dan kerusakan karton akibat penanganan atau tumpukan.',
        howPeEvaluates: 'Memeriksa disiplin line clearance, rekonsiliasi jumlah output vs catatan masuk gudang tiap shift, dan melacak laporan kerusakan penanganan.',
      },
      pillars: [
        { label: 'Line Clearance', insight: 'Membersihkan sisa label dan karton model lama setiap kali berganti tipe produk.' },
        { label: 'Inventory Accuracy', insight: 'Pencatatan unit keluar-masuk gudang memastikan data sistem cocok dengan stok fisik.' },
        { label: 'Damage Prevention', insight: 'Menjaga unit aman sejak keluar lini hingga masuk ke truk distribusi.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Selisih Jumlah Karton Saat Serah Terima Gudang',
        situation: 'Output harian lini packing berbeda sedikit dari catatan unit yang masuk ke sistem gudang.',
        steps: [
          'Bandingkan catatan scan akhir lini, daftar unit yang ditahan QC (hold), dan catatan masuk gudang.',
          'Cek apakah ada unit masih berada di area rework atau buffer sementara.',
          'Laporkan selisih dengan rapi kepada leader produksi dan admin gudang.',
          'Usulkan titik verifikasi serah terima agar selisih bisa terdeteksi lebih cepat per shift.',
        ],
      },
    },
    takeaways: [
      'Packing & Warehouse melindungi unit jadi melalui pembersihan, cushioning, pelabelan, pengemasan, dan penyimpanan aman.',
      'Akurasi label seri/model dan line clearance sangat penting untuk keterlacakan (traceability).',
      'Kualitas kemasan bekerja sama dengan standar pengiriman agar unit tetap utuh hingga tangan pengguna.',
    ],
    knowledgePreview: [
      {
        kind: 'Skenario PE',
        question: 'Catatan akhir lini menunjukkan 200 unit selesai, tetapi gudang hanya menerima 196 karton. Tiga tempat paling wajar untuk dicek terlebih dulu sebelum menyimpulkan kehilangan stok adalah?',
        hint: 'Periksa area unit hold QC, area rework, dan buffer sementara di antara packing dan gudang.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa melewati langkah line clearance saat pergantian model selama 5 menit dapat menimbulkan kerugian berjam-jam di kemudian hari?',
        hint: 'Bayangkan konsekuensi pengiriman unit salah label ke distributor dan kebutuhan membongkar ulang karton.',
      },
    ],
  },
];

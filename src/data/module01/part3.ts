import type { LessonContent } from '../../types/learning';

export const MODULE_01_PART_3: LessonContent[] = [
  {
    lessonId: 'm01-l07',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-fridge', 'ref-panasonic-kusatsu', 'ref-general-theory'],
    diagramKey: 'cabinet-cross-section',
    diagramCaption:
      'Penampang dinding kabinet kulkas yang menunjukkan hubungan antara outer cabinet logam, lapisan PU foam, inner liner plastik, serta panel penutup.',
    objectives: [
      'Menjelaskan struktur lapisan outer cabinet dan hubungannya dengan inner liner.',
      'Mengurutkan tahapan pembentukan dan perakitan kabinet termasuk back panel dan bottom panel.',
      'Memahami pemeriksaan dan persiapan penting sebelum kabinet masuk ke proses urethane foaming.',
    ],
    introduction: [
      'Tahap ketiga dalam dokumentasi historis PMI adalah Cabinet Forming and Assembly. Di sinilah dua cabang yang sebelumnya terpisah — panel logam dari lini sheet metal dan inner liner dari Tahap 2 — bertemu membentuk struktur bodi kulkas.',
      'Ibarat membuat dinding termos raksasa, kabinet luar dan inner liner disusun dengan rongga tertentu di antaranya. Rongga tersebut harus presisi, bersih, dan tertutup rapat agar nantinya bisa diisi busa insulasi polyurethane tanpa kebocoran atau deformasi.',
    ],
    glossary: [
      {
        term: 'Outer Cabinet (kabinet luar)',
        idMeaning: 'Cangkang logam luar kulkas yang membentuk sisi kiri, kanan, atas, dan bingkai depan.',
        example: 'Outer cabinet memberi kekuatan mekanis sekaligus melindungi lapisan busa insulasi di dalamnya.',
      },
      {
        term: 'Back Panel & Bottom Panel',
        idMeaning: 'Panel penutup bagian belakang dan bagian bawah kabinet yang ikut membentuk ruang rongga insulasi dan dudukan kompresor.',
        example: 'Bottom panel biasanya dirancang kuat karena menopang bobot kompresor dan keseluruhan unit.',
      },
      {
        term: 'Pre-Foaming Inspection',
        idMeaning: 'Pengecekan keselarasan, kebersihan, dan penutupan celah kabinet tepat sebelum injeksi urethane.',
        example: 'Sekali kabinet di-foam, kesalahan posisi kabel atau pipa tersembunyi hampir tidak bisa diubah.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Mengapa Kabinet Harus Disiapkan Sangat Ketat Sebelum Foaming?',
        paragraphs: [
          'Proses foaming menghasilkan tekanan dari dalam rongga dinding saat cairan bereaksi dan mengembang. Jika sambungan panel luar–dalam tidak rapat, busa akan bocor keluar. Sebaliknya, jika ukuran rongga berubah-ubah antar unit, ketebalan insulasi menjadi tidak merata sehingga performa pendinginan berbeda antar produk.',
          'Selain itu, sebagian rancangan kulkas menempatkan komponen tersembunyi (seperti pipa anti-kondensasi tepi pintu, jalur drain, atau selubung kabel) di area dinding sebelum foaming dilakukan. Karena itu ketepatan urutan perakitan menjadi vital.',
        ],
      },
      {
        heading: 'Peran Tiap Bagian Struktur Kabinet',
        paragraphs: ['Berikut hubungan fungsi antar bagian dalam Cabinet Forming & Assembly:'],
        comparisonTable: {
          headers: ['Bagian', 'Material Umum', 'Peran di Perakitan Kabinet'],
          rows: [
            ['Outer Shell (Samping & Atas)', 'Sheet metal ber-flensa', 'Membentuk dinding luar dan menahan gaya saat foaming'],
            ['Inner Liner Sub-Assembly', 'Plastik hasil Tahap 2', 'Menyediakan dinding dalam dan dudukan rak'],
            ['Back Panel', 'Sheet metal / panel belakang', 'Menutup bagian belakang rongga insulasi & memberi kekakuan'],
            ['Bottom Panel / Base', 'Sheet metal lebih kaku', 'Menutup dasar kabinet dan menjadi dudukan area mesin'],
            ['Komponen Tersembunyi (umum)', 'Pipa / tape / kabel / drain', 'Diposisikan rapi sesuai desain model sebelum injeksi'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Cabinet Forming (Outer Shell)',
        input: 'Panel logam hasil sheet metal processing',
        process: 'Pembentukan dan penyambungan rangka luar kabinet sesuai dimensi model',
        output: 'Outer cabinet shell siap isi',
      },
      {
        step: '2',
        title: 'Component Positioning',
        input: 'Outer shell, inner liner sub-assembly, pipa/kabel internal (jika ada)',
        process: 'Penempatan inner liner ke dalam outer shell dengan acuan posisi presisi',
        output: 'Pasangan outer–inner yang sejajar',
      },
      {
        step: '3',
        title: 'Back & Bottom Panel Assembly',
        input: 'Kabinet pasangan + back panel + bottom panel',
        process: 'Pemasangan dan penguncian panel belakang serta panel dasar',
        output: 'Rongga dinding kabinet tertutup rapi',
      },
      {
        step: '4',
        title: 'Pre-Foaming Inspection',
        input: 'Kabinet rakitan lengkap',
        process: 'Cek kerapatan celah, tape seal, kesikuan, kebersihan, dan kesiapan lubang injeksi',
        output: 'Kabinet siap masuk proses Urethane Foaming',
      },
    ],
    machines: [
      {
        name: 'Cabinet Forming & Assembly Fixture',
        function: 'Membentuk/menekuk struktur luar dan menahan kesikuan kabinet selama perakitan.',
        principle: 'Dudukan presisi dengan penjepit mekanis/pneumatik agar dimensi bukaan depan tetap akurat.',
        components: ['Rangka meja/jig', 'Guide & stopper posisi', 'Alat sambung mekanis (clinching/sekrup/spot sesuai desain)'],
        inputOutput: 'Input: panel logam + liner sub-assembly → Output: kabinet siap foaming.',
        considerations: 'Kelonggaran jig dapat menyebabkan bukaan pintu miring atau baling (twist).',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Cabinet Forming and Assembly merupakan tahap besar ketiga dalam alur historis produksi kulkas PT Panasonic Manufacturing Indonesia (Hedi Nata, 2018/2019).',
      globalNote:
        'Pada liputan pabrik induk Panasonic di Kusatsu, Jepang (Mynavi News), dijelaskan pentingnya presisi dinding kabinet yang mendukung penggunaan lapisan insulasi urethane lebih tipis guna memperbesar kapasitas dalam sambil menjaga efisiensi energi. Catatan: spesifikasi ketebalan di Kusatsu adalah referensi pabrik Jepang, bukan parameter terverifikasi PMI.',
      generalNote:
        'Penjelasan struktur back panel, bottom panel, dan cek pra-foaming merupakan praktik manufaktur kabinet kulkas secara umum.',
    },
    defects: [
      {
        name: 'Kabinet Baling / Tidak Siku (Twist / Misalignment)',
        appearance: 'Bukaan depan tidak berada pada satu bidang datar saat dilihat menyamping atau diuji jig.',
        causes: 'Fixture aus, urutan pengencangan tidak merata, atau panel logam awal sudah menyimpang.',
        impact: 'Pintu tidak dapat menutup rapat sehingga gasket bocor di tahap akhir.',
        inspection: 'Pengecekan kesikuan diagonal dan kesesuaian terhadap fixture acuan.',
        prevention: 'Perawatan fixture rutin, kontrol incoming panel logam, dan standar urutan penguncian.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Celah Terbuka pada Sambungan Panel',
        appearance: 'Terlihat renggang antara liner, back panel, atau outer cabinet.',
        causes: 'Flange tidak rapat atau penutupan tape/seal pra-foaming terlewat.',
        impact: 'Kebocoran busa PU saat injeksi dan peningkatan waktu pembersihan/rework.',
        inspection: 'Inspeksi visual menyeluruh sebelum transfer ke stasiun foaming.',
        prevention: 'Checklist titik kritis pra-foaming dan penanganan part yang rapi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Fixture perakitan aus atau urutan pengencangan panel tidak merata',
        effect: 'Bukaan depan kabinet baling (twist), sehingga pintu nanti tidak pernah bisa menutup rapat sempurna meski gasket masih baru.',
        detection: 'Cek kesikuan diagonal kabinet sebelum masuk ke stasiun foaming.',
        peAnalysis: 'Evaluasi toleransi jig secara terjadwal dan standarkan urutan penguncian panel di instruksi kerja.',
      },
      {
        condition: 'Celah kecil di sambungan back panel / bottom panel lolos dari inspeksi pra-foaming',
        effect: 'Saat tekanan busa meningkat di Tahap Foaming, cairan PU meluap keluar celah sehingga waktu pembersihan dan risiko reject naik.',
        detection: 'Inspeksi visual menyeluruh di gerbang pra-foaming dan laporan kebocoran busa pasca-demold.',
        peAnalysis: 'Bandingkan titik kebocoran dengan daftar cek pra-foaming; tambahkan penanda visual pada sudut paling rawan.',
      },
    ],
    productionEngineering: {
      summary:
        'Cabinet Forming & Assembly adalah titik pertemuan (merge point) antara lini plastik dan lini logam. Kinerja tahap ini sangat sensitif terhadap keseimbangan kedua lini pemasok.',
      coreQuestions: {
        howItWorks: 'Panel outer shell logam, inner liner sub-assembly, back panel, dan bottom panel disatukan pada fixture presisi untuk membentuk rongga tertutup sebelum pengisian PU foam.',
        potentialIssues: 'Kabinet baling/tidak siku, celah sambungan bocor, ketidakcocokan varian model liner vs outer shell, dan penumpukan WIP.',
        howPeEvaluates: 'Memantau kesikuan diagonal/first-pass yield di gerbang pra-foaming, kesesuaian jadwal kedua lini pemasok, dan keseimbangan siklus terhadap stasiun foaming.',
      },
      pillars: [
        { label: 'Merge Synchronization', insight: 'Model liner dan model outer shell yang masuk harus cocok 100% (no mix-up).' },
        { label: 'Dimensional Integrity', insight: 'Kesikuan kabinet di sini menentukan keberhasilan pemasangan pintu di Final Assembly.' },
        { label: 'Zero-Defect Gate', insight: 'Pengecekan pra-foaming bertindak sebagai gerbang kualitas terakhir sebelum bodi terkunci permanen.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Kabinet Tertahan Sebelum Foaming',
        situation: 'Pada satu shift terjadi penumpukan kabinet rakitan sebelum masuk jig foaming.',
        steps: [
          'Cek apakah penyebabnya antrean siklus di foaming atau ada hold kualitas pada rakitan kabinet.',
          'Catat jumlah unit antre (WIP) dan bandingkan waktu siklus perakitan kabinet dengan foaming.',
          'Diskusikan data keseimbangan lini bersama leader area untuk mencegah kerusakan fisik akibat penumpukan.',
          'Rekomendasikan penyesuaian aliran material melalui prosedur koordinasi lini resmi.',
        ],
      },
    },
    takeaways: [
      'Cabinet Forming & Assembly menyatukan output lini logam dan lini plastik (inner liner sub-assembly).',
      'Back panel, bottom panel, dan sealing pra-foaming membentuk rongga tertutup bagi proses urethane foaming.',
      'Inspeksi pra-foaming adalah gerbang kritis karena kesalahan di balik dinding tidak bisa diperbaiki mudah setelah busa mengeras.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Sebuah pintu kulkas baru tetap menyisakan celah kecil di sudut kanan atas meski gasket dan engsel sudah sesuai standar. Mengapa akar masalahnya bisa jadi berasal dari Tahap 3 (Cabinet Assembly)?',
        hint: 'Hubungkan bidang datar bukaan depan kabinet yang baling (twist) dengan kemampuan gasket menempel rata.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa antrean kabinet rakitan sebelum stasiun foaming tidak boleh dibiarkan terlalu besar?',
        hint: 'Pikirkan ruang lantai, risiko gores/penyok saat menumpuk, serta keterlambatan mendeteksi cacat hulu.',
      },
    ],
  },
  {
    lessonId: 'm01-l08',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-fridge', 'ref-panasonic-kusatsu', 'ref-general-theory'],
    diagramKey: 'pu-foaming',
    diagramCaption:
      'Diagram interaktif lima langkah proses Urethane Foaming (Teori Manufaktur Umum). Klik tiap tahap untuk melihat proses pengisian rongga dinding. Tidak mencantumkan rasio kimia maupun suhu aktual pabrik.',
    objectives: [
      'Menjelaskan apa itu polyurethane (PU) foam dan mengapa insulasi sangat krusial bagi kulkas.',
      'Memahami konsep reaksi kimia dasar, mixing, injeksi, ekspansi, curing, dan demolding.',
      'Menjelaskan makna densitas busa, distribusi, insulasi termal, adhesi, dan stabilitas dimensi.',
      'Mengenali enam potensi cacat PU foaming beserta implikasinya terhadap energi dan kualitas.',
    ],
    introduction: [
      'Tahukah Anda bahwa bagian paling berpengaruh terhadap hemat-tidaknya listrik sebuah kulkas sering kali tidak terlihat sama sekali? Bagian itu adalah lapisan busa kaku polyurethane (PU foam) yang mengisi ruang di antara dinding luar logam dan inner liner plastik.',
      'Selain menjadi isolator panas yang sangat baik, busa PU juga berfungsi seperti "lem struktural" yang mengikat outer cabinet dan inner liner menjadi satu kesatuan kaku. Pelajaran teknis utama ini menjelaskan teori umum proses PU foaming secara jernih tanpa mengarang rasio kimia, tekanan mesin, atau suhu internal pabrik.',
    ],
    glossary: [
      {
        term: 'Polyurethane (PU) Foam',
        idMeaning: 'Busa polimer kaku bersel tertutup yang terbentuk dari reaksi pencampuran dua komponen cairan kimia utama.',
        example: 'Struktur sel tertutup yang berisi gas isolatif membuat panas dari luar sulit menembus dinding kulkas.',
      },
      {
        term: 'Curing (pengerasan)',
        idMeaning: 'Waktu tunggu setelah injeksi agar reaksi kimia selesai dan busa mencapai kekuatan serta kestabilan dimensi yang cukup.',
        example: 'Jika jig dibuka sebelum curing selesai, tekanan sisa busa dapat membuat dinding kabinet menggembung.',
      },
      {
        term: 'Foam Density (densitas busa)',
        idMeaning: 'Perbandingan massa busa terhadap volume ruang yang diisinya.',
        example: 'Densitas terlalu rendah dapat melemahkan struktur; terlalu tinggi memboroskan bahan kimia.',
      },
      {
        term: 'Adhesion (daya rekat)',
        idMeaning: 'Kemampuan busa PU menempel kuat pada permukaan inner liner dan outer cabinet.',
        example: 'Adhesi buruk menyebabkan dinding terasa berongga atau bergelombang saat ditekan.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Konsep Dasar Reaksi & Lima Karakteristik Kualitas PU Foam',
        paragraphs: [
          'Secara teori kimia umum, busa polyurethane kaku terbentuk ketika komponen berbasis polyol dan isocyanate (beserta bahan pendukung seperti blowing agent, katalis, dan penstabil sel sesuai rancangan industri) dicampur secara presisi. Campuran cair itu bereaksi secara eksotermik (melepas sedikit panas), menghasilkan gelembung gas mikro yang membuatnya mengembang cepat mengisi rongga sempit, lalu mengeras.',
        ],
        comparisonTable: {
          headers: ['Karakteristik', 'Arti Teknis', 'Pengaruh pada Kulkas'],
          rows: [
            ['Foam Density', 'Massa per satuan volume busa', 'Keseimbangan kekuatan mekanis, bobot, dan biaya bahan'],
            ['Foam Distribution', 'Pemerataan busa sampai ke sudut terjauh', 'Menghindari titik hangat/dingin (thermal bridge)'],
            ['Thermal Insulation', 'Kemampuan menghambat rambatan panas', 'Efisiensi konsumsi listrik & kestabilan suhu dalam'],
            ['Adhesion', 'Kekuatan ikatan busa ke logam & plastik', 'Kekakuan dinding dan mencegah pengelupasan/gelembung'],
            ['Dimensional Stability', 'Kemampuan mempertahankan bentuk seiring waktu', 'Mencegah dinding melengkung atau pintu tak rata'],
          ],
        },
      },
      {
        heading: 'Enam Potensi Cacat Urethane Foaming (Teori Umum)',
        paragraphs: [
          'Karena proses berlangsung tertutup di dalam dinding, pemahaman terhadap gejala cacat sangat penting bagi tim kualitas dan Production Engineering.',
        ],
        comparisonTable: {
          headers: ['Cacat', 'Indikasi / Gejala', 'Dampak Potensial'],
          rows: [
            ['Incomplete filling', 'Sebagian rongga belum terisi penuh', 'Insulasi hilang di area tersebut, muncul embun luar'],
            ['Voids (rongga kosong)', 'Gelembung udara besar terjebak di dalam dinding', 'Titik dingin bocor dan kekuatan dinding melemah'],
            ['Uneven distribution', 'Kepadatan busa tidak seragam antara bawah & atas', 'Efisiensi termal menurun, potensi deformasi'],
            ['Excess foam (flash/bocor)', 'Busa meluap keluar celah sambungan', 'Butuh pembersihan ekstra, risiko cacat kosmetik'],
            ['Poor adhesion', 'Dinding terasa empuk atau "menggelembung" terpisah', 'Estetika buruk dan keandalan struktur berkurang'],
            ['Deformation', 'Dinding luar/dalam menggembung atau menyusut', 'Pintu sulit sejajar, rak tidak pas'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Fixture / Jig Loading',
        input: 'Kabinet rakitan Tahap 3',
        process: 'Memasukkan dan mengunci kabinet pada jig foaming yang menahan dinding tetap rata',
        output: 'Kabinet terkunci siap injeksi',
      },
      {
        step: '2',
        title: 'Mixing',
        input: 'Komponen cairan PU sesuai sistem pabrik',
        process: 'Pencampuran cepat pada mixing head (tidak ada rasio yang diasumsikan di modul ini)',
        output: 'Campuran cair reaktif homogen',
      },
      {
        step: '3',
        title: 'Injection',
        input: 'Campuran cair reaktif',
        process: 'Penyuplai menyuntikkan campuran ke titik injeksi rongga dinding',
        output: 'Rongga mulai terisi cairan',
      },
      {
        step: '4',
        title: 'Expansion & Curing',
        input: 'Cairan bereaksi dalam rongga tertutup',
        process: 'Busa mengembang ke seluruh sudut, udara keluar lewat ventilasi, lalu mengeras',
        output: 'Lapisan insulasi kaku terikat pada dinding',
      },
      {
        step: '5',
        title: 'Demolding & Inspection',
        input: 'Kabinet pasca-curing',
        process: 'Pembukaan jig, pemeriksaan visual kebocoran, deformasi, serta kontrol kualitas sampel',
        output: 'Kabinet berinsulasi siap masuk Tahap 5 (Final Assembly)',
      },
    ],
    machines: [
      {
        name: 'PU Foaming Machine (Dosing & Mixing System)',
        function: 'Menyuplai dan mencampur komponen cair secara konsisten sebelum injeksi.',
        principle: 'Pemompaan terukur dengan pengaturan kondisi bahan menuju mixing head.',
        components: ['Tangki bahan kimia', 'Pompa takar (metering)', 'Saluran suplai & filter', 'Mixing head'],
        inputOutput: 'Input: bahan kimia PU cair → Output: aliran campuran siap injeksi.',
        considerations: 'Keteraturan perawatan head mixer dan penanganan keselamatan bahan kimia wajib dipatuhi.',
      },
      {
        name: 'Foaming Jig / Fixture Press',
        function: 'Menahan bentuk luar dan dalam kabinet agar tidak menggembung akibat tekanan ekspansi busa.',
        principle: 'Penjepit dinding kokoh dengan saluran pelepas udara yang terencana.',
        components: ['Pelat penahan sisi/atas/dalam', 'Mekanisme klem & pengunci', 'Pengaman area mesin'],
        inputOutput: 'Input: kabinet rakitan → Output: kabinet berinsulasi rata tanpa deformasi.',
        considerations: 'Waktu curing dalam jig langsung menentukan kapasitas output (cycle time) lini foaming.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Dalam dokumentasi historis PMI (Hedi Nata, 2018/2019), insulasi kabinet dan pintu merupakan bagian tak terpisahkan dari tahap Cabinet Forming & Assembly serta Door Manufacturing & Assembly.',
      globalNote:
        'Liputan pabrik induk Panasonic di Kusatsu, Jepang (Mynavi News) menyoroti inovasi penipisan lapisan urethane (dicontohkan mencapai 16 mm pada model mutakhir pabrik Jepang tersebut) dan pengelolaan suhu pengisian yang presisi agar kapasitas dalam lebih besar tanpa mengorbankan penghematan energi. Catatan tegas: angka 16 mm tersebut adalah cakupan Kusatsu (Jepang), BUKAN parameter verified untuk PMI.',
      generalNote:
        'Penjelasan reaksi dasar polyol–isocyanate, struktur sel tertutup, serta enam kategori cacat berasal dari teori umum insulasi kulkas.',
      limitationNote:
        'Rasio bahan kimia, tekanan injeksi, jenis blowing agent, maupun suhu proses aktual di PMI tidak dipublikasikan dan tidak dicantumkan di sini.',
    },
    defects: [
      {
        name: 'Incomplete Filling / Void (Rongga Kosong)',
        appearance: 'Tidak selalu terlihat langsung dari luar; kadang terdeteksi saat uji ketuk/suhu atau muncul kondensasi pada dinding.',
        causes: 'Jalur aliran terhambat, ventilasi udara tersumbat, volume injeksi kurang, atau reaksi terlalu cepat.',
        impact: 'Kehilangan daya insulasi di area kosong, konsumsi energi naik, dan potensi embun di bodi luar.',
        inspection: 'Pengecekan berat/konsumsi bahan per unit, pemeriksaan sampel potong (destruktif terjadwal bila berlaku), dan uji suhu/performa.',
        prevention: 'Pemantauan konsistensi dosing, kondisi ventilasi, dan standar inspeksi berkala oleh personel berwenang.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Deformation / Excess Flash (Menggembung atau Bocor)',
        appearance: 'Dinding melengkung atau busa mengeras meluap keluar celah sambungan.',
        causes: 'Waktu curing kurang sebelum demold, penguncian jig longgar, atau tape penutup celah pra-foaming tidak rapat.',
        impact: 'Pintu/rak sulit dipasang, waktu pembersihan meningkat, atau unit harus di-reject.',
        inspection: 'Pemeriksaan visual dan kerataan bidang segera setelah keluar dari jig.',
        prevention: 'Kepatuhan terhadap waktu siklus curing, inspeksi kondisi jig, serta pengetatan cek pra-foaming.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Distribusi foam tidak merata (padat di bawah, tipis/jarang di sudut atas)',
        effect: 'Bagian yang kurang padat kehilangan kekakuan struktural dan daya tahan panas, menimbulkan titik jembatan termal (thermal bridge) serta potensi perbedaan penyusutan dinding.',
        detection: 'Pemeriksaan suhu permukaan/uji distribusi suhu pada sampel, pemeriksaan berat per unit, atau uji ketuk permukaan oleh personel terlatih.',
        peAnalysis: 'Analisis kesesuaian waktu reaksi, posisi lubang injeksi/ventilasi, serta tren variasi antar nomor jig bersama teknisi foaming.',
      },
      {
        condition: 'Terbentuk void (rongga udara terjebak di dalam dinding insulasi)',
        effect: 'Udara diam berukuran besar di area void menghantarkan panas jauh lebih cepat dibanding sel mikro tertutup PU foam → efisiensi insulasi turun, muncul embun di dinding luar, dan kompresor bekerja lebih lama.',
        detection: 'Deteksi tidak langsung lewat selisih berat unit (lebih ringan), bunyi ketuk terasa kosong, indikasi kondensasi saat uji dingin, atau pemeriksaan potong sampel terjadwal (jika berlaku).',
        peAnalysis: 'Korelasi data berat unit dengan waktu/shift/jig, cek log pembersihan jalur ventilasi udara pada jig, dan tinjau hasil Pareto cacat bersama QC & maintenance.',
      },
      {
        condition: 'Waktu curing kurang saat jig dibuka lebih cepat atau penguncian jig longgar',
        effect: 'Tekanan sisa dari busa yang belum stabil membuat dinding outer/inner menggembung (deformation) sehingga pintu atau rak sulit dipasang pas.',
        detection: 'Inspeksi kerataan bidang & dimensi bukaan segera setelah demolding.',
        peAnalysis: 'Periksa kesesuaian waktu siklus aktual terhadap standar curing (jangan memangkas curing demi mengejar target output) dan jadwalkan cek mekanis jig.',
      },
    ],
    productionEngineering: {
      summary:
        'Di banyak pabrik kulkas, stasiun PU Foaming sering menjadi proses kritis (bottleneck potensial) sekaligus proses dengan biaya material dan dampak energi paling besar. Stabilitas di sini langsung memengaruhi efisiensi pabrik.',
      coreQuestions: {
        howItWorks: 'Kabinet dikunci dalam jig, dua komponen cairan PU dicampur lalu disuntikkan ke rongga dinding; reaksi kimia membuat busa mengembang mengisi celah sempit, mengeras (curing), dan merekatkan dinding luar–dalam.',
        potentialIssues: 'Distribusi foam tidak merata, void/rongga udara, incomplete filling, busa meluap (flash), adhesi lemah, dan deformasi dinding akibat curing kurang.',
        howPeEvaluates: 'Memantau tren berat/pemakaian bahan per unit dan per jig, frekuensi kebocoran/deformasi, hasil uji ketuk/sampel suhu, serta kepatuhan durasi curing — lalu berkolaborasi dengan teknisi foaming & maintenance tanpa menyetel mesin sendiri.',
      },
      pillars: [
        { label: 'Bottleneck & Cycle Time', insight: 'Durasi injeksi + curing dalam jig membatasi jumlah kabinet yang dapat diproduksi per jam.' },
        { label: 'Material Usage & Cost', insight: 'Kelebihan injeksi kecil per unit jika dikalikan ribuan unit menjadi pemborosan besar.' },
        { label: 'Safety & Hygiene', insight: 'Area bahan kimia menuntut kepatuhan APD, ventilasi, dan larangan intervensi tanpa izin.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Berat Unit Setelah Foaming Berfluktuasi',
        situation: 'Catatan QC menunjukkan beberapa unit kabinet memiliki selisih berat lebih rendah dari kisaran normal setelah proses foaming.',
        steps: [
          'Kumpulkan tren data berat/output berdasarkan waktu dan nomor jig bersama tim QC.',
          'Verifikasi bahwa catatan tidak tercampur antara model kulkas yang berbeda.',
          'Laporkan pola anomali ke supervisor dan teknisi foaming berwenang — jangan membuka atau menyetel head mixer sendiri.',
          'Dukung investigasi penyebab bersama tim (cek apakah terjadi pada satu jig saja atau semua jig).',
          'Pantau kestabilan data setelah pemeriksaan atau penyesuaian resmi selesai dilakukan.',
        ],
      },
    },
    takeaways: [
      'PU foam berfungsi ganda: insulasi termal utama dan pengikat struktural antara outer cabinet dan inner liner.',
      'Lima sifat utama kualitas foam: density, distribution, thermal insulation, adhesion, dan dimensional stability.',
      'Void dan distribusi tidak merata menimbulkan jembatan termal, embun luar, dan kenaikan kerja kompresor.',
      'Parameter kimia/tekanan/suhu aktual tidak dikarang; referensi angka 16 mm hanya berasal dari liputan Kusatsu (Jepang).',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Berat sebuah kabinet pasca-foaming turun sedikit dari kisaran normal, namun tidak ditemukan sisa busa meluap keluar. Indikasi cacat apa yang paling perlu dicurigai, dan langkah pengamatan aman apa yang dilakukan terlebih dulu?',
        hint: 'Tidak ada busa bocor berarti volume injeksi kemungkinan kurang atau terhambat (incomplete filling / void). Langkah awal: kumpulkan data tren berat per nomor jig dan per model sebelum melapor ke tim foaming berwenang.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Mengapa usaha "mempercepat output" dengan memangkas sedikit waktu curing di jig foaming justru dapat menaikkan biaya kualitas?',
        hint: 'Hubungkan tekanan sisa ekspansi busa saat jig dibuka terlalu dini dengan deformasi dinding kabinet dan ketidakrapatan pintu.',
      },
      {
        kind: 'Skenario PE',
        question: 'Satu titik dinding luar kulkas berulang kali terasa berembun saat pengujian suhu. Bagaimana Anda menghubungkan gejala tersebut dengan kondisi proses PU foaming?',
        hint: 'Telusuri konsep thermal bridge akibat void atau distribusi foam yang kurang padat di lokasi titik embun tersebut.',
      },
    ],
  },
  {
    lessonId: 'm01-l09',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
    diagramKey: 'door-assembly',
    diagramCaption:
      'Susunan lapisan utama pintu kulkas dari panel luar logam hingga karet perapat magnetik (door gasket).',
    objectives: [
      'Menjelaskan struktur pintu kulkas: door panel, inner door, door cap, PU foam, dan gasket.',
      'Mengurutkan tahapan pembuatan dan perakitan pintu secara paralel dengan lini kabinet.',
      'Menghubungkan kualitas pemasangan gasket dan kesejajaran pintu dengan efisiensi insulasi.',
    ],
    introduction: [
      'Pintu adalah bagian kulkas yang paling sering dibuka-tutup oleh pengguna setiap hari. Selain harus terlihat rapi dari luar, pintu juga menyimpan rak botol berat di sisi dalam dan harus menyekat udara dingin agar tidak bocor keluar.',
      'Pada dokumentasi historis PMI (Hedi Nata, 2018/2019), Door Manufacturing and Assembly adalah tahap besar keempat yang berjalan paralel dengan perakitan kabinet sebelum keduanya bertemu di Final Assembly.',
    ],
    glossary: [
      {
        term: 'Door Cap (penutup atas/bawah pintu)',
        idMeaning: 'Komponen plastik penutup bagian atas dan bawah pintu yang merapikan tepi panel sekaligus menjadi dudukan engsel atau pegangan.',
        example: 'Door cap juga menahan kebocoran busa ketika rongga pintu diisi urethane.',
      },
      {
        term: 'Door Alignment (kesejajaran pintu)',
        idMeaning: 'Posisi sejajar pintu terhadap bukaan kabinet dan terhadap pintu lainnya (pada kulkas multi-pintu).',
        example: 'Pintu yang turun sebelah menciptakan celah di sudut atas dan mengurangi tampilan produk.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Lima Elemen Utama dalam Satu Pintu Kulkas',
        paragraphs: [
          'Struktur pintu kulkas sebenarnya menyerupai versi ramping dari kabinet utama: punya lapisan luar logam, lapisan dalam plastik, dan inti insulasi busa di tengahnya.',
        ],
        bullets: [
          'Door Panel: hasil sheet metal pressing/bending (dengan finishing sesuai model) sebagai wajah luar produk.',
          'Inner Door: komponen plastik dari Tahap 1 yang membentuk lekukan tempat botol dan rak pintu.',
          'Door Cap: tutup ujung atas dan bawah yang menutup celah serta menampung lubang engsel.',
          'Urethane Insulation: busa PU yang mengisi ruang di dalam pintu agar tidak mudah menularkan panas dan terasa kokoh.',
          'Door Gasket: karet perapat magnetik di sekeliling tepi inner door untuk menutup rapat saat pintu bersentuhan dengan kabinet.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Door Panel & Cap Preparation',
        input: 'Panel logam hasil pressing + inner door (Tahap 1) + door cap',
        process: 'Pemasangan door cap dan penggabungan sementara panel luar dengan inner door',
        output: 'Rangka pintu siap isi insulasi',
      },
      {
        step: '2',
        title: 'Door Urethane Foaming',
        input: 'Rangka pintu tertutup + bahan PU foam',
        process: 'Penjepitan di jig pintu, injeksi, ekspansi, curing, dan pelepasan',
        output: 'Pintu kaku berinsulasi',
      },
      {
        step: '3',
        title: 'Gasket Installation & Finishing',
        input: 'Pintu berinsulasi + door gasket + aksesori pegangan/engsel',
        process: 'Pemasangan gasket ke alur tepi pintu dan pembersihan permukaan luar',
        output: 'Pintu sub-assembly siap pasang',
      },
      {
        step: '4',
        title: 'Door Inspection',
        input: 'Pintu siap rakit',
        process: 'Pengecekan goresan visual, kelurusan pintu, serta kerapatan pemasangan gasket',
        output: 'Dikirim ke Tahap 5 (Final Assembly)',
      },
    ],
    machines: [
      {
        name: 'Door Foaming Jig & Press',
        function: 'Menahan kerataan panel pintu yang lebar dan tipis selama busa PU mengembang.',
        principle: 'Pelat penjepit datar terkunci agar permukaan luar pintu tetap rata dan bebas gelombang.',
        components: ['Pelat press atas/bawah', 'Sistem pemanas pendukung (opsional pada sistem umum)', 'Pengunci cepat'],
        inputOutput: 'Input: rangka pintu + campuran PU → Output: pintu berinsulasi rata.',
        considerations: 'Karena panel pintu lebih terlihat mata konsumen, pelindung gores dan kebersihan pelat jig sangat penting.',
      },
    ],
    panasonicContext: {
      pmiNote:
        'Door Manufacturing and Assembly tercatat sebagai tahap besar keempat dalam penelitian historis Hedi Nata (2018/2019) di PT Panasonic Manufacturing Indonesia.',
      generalNote:
        'Detail susunan door cap, pengisian insulasi pintu, dan instalasi gasket merupakan prinsip manufaktur umum pintu kulkas rumah tangga.',
    },
    defects: [
      {
        name: 'Permukaan Panel Pintu Penyok / Gelombang',
        appearance: 'Tampilan luar pintu memantulkan cahaya tidak rata atau terdapat lekukan halus.',
        causes: 'Tekanan/pelat jig kotor, sisa busa mengeras, atau benturan saat pemindahan material.',
        impact: 'Cacat kosmetik langsung terlihat konsumen dan berpotensi menyebabkan unit reject.',
        inspection: 'Inspeksi visual dengan sudut pencahayaan miring.',
        prevention: 'Pembersihan permukaan jig rutin, penggunaan rak transfer empuk, dan sarung tangan bersih.',
        sourceLabel: 'General Manufacturing Theory',
      },
      {
        name: 'Gasket Terlipat atau Kurang Masuk Alur',
        appearance: 'Bagian karet menonjol keluar atau sudut gasket terpuntir.',
        causes: 'Pemasangan terburu-buru atau ukuran alur tepi terhambat sisa busa.',
        impact: 'Celah udara saat pintu ditutup sehingga muncul embun dan boros listrik.',
        inspection: 'Inspeksi keliling tepi gasket sebelum menuju Final Assembly.',
        prevention: 'Pembersihan alur sebelum instalasi dan pemeriksaan sudut gasket.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Permukaan pelat jig pintu menyimpan sisa serpihan busa keras atau kotoran',
        effect: 'Menekan panel logam tipis sehingga meninggalkan lekukan halus/gelombang permanen di wajah depan kulkas.',
        detection: 'Inspeksi visual sudut cahaya miring segera setelah keluar dari jig.',
        peAnalysis: 'Evaluasi frekuensi pembersihan pelat jig dan standar pemeriksaan visual awal shift.',
      },
      {
        condition: 'Alur tepi inner door terhalang sisa busa sehingga gasket tidak masuk penuh',
        effect: 'Karet perapat melengkung/terlipat → celah udara saat pintu tertutup menimbulkan embun dan kerja kompresor lebih berat.',
        detection: 'Pemeriksaan keliling tepi gasket sebelum dikirim ke Final Assembly.',
        peAnalysis: 'Kaitkan lokasi lipatan gasket dengan titik rembesan busa pintu untuk memperbaiki pencegahan di hulu.',
      },
    ],
    productionEngineering: {
      summary:
        'Lini pintu sangat sensitif terhadap cacat kosmetik dan sinkronisasi warna/model. Satu goresan kecil pada panel depan bisa memaksa penggantian seluruh rakitan pintu.',
      coreQuestions: {
        howItWorks: 'Door panel logam, inner door plastik, dan door cap digabung, diisi insulasi PU foam pada jig datar, lalu dilengkapi door gasket dan aksesori pegangan.',
        potentialIssues: 'Penyok/gores kosmetik di permukaan depan, gelombang akibat pelat jig kotor, gasket terlipat, serta salah pasang warna/varian terhadap kabinet.',
        howPeEvaluates: 'Memetakan lokasi cacat kosmetik berulang (defect mapping), memeriksa kondisi bantalan troli/jig, dan memantau sinkronisasi model dengan Final Assembly.',
      },
      pillars: [
        { label: 'Cosmetic Care', insight: 'Melindungi permukaan panel sejak awal hingga packing mencegah rework mahal.' },
        { label: 'Model Matching', insight: 'Warna dan varian pintu harus selalu cocok dengan kabinet di Final Assembly.' },
        { label: 'Insulation Integrity', insight: 'Gasket dan insulasi pintu sama pentingnya dengan insulasi kabinet bagi performa energi.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Reject Kosmetik Pintu Meningkat',
        situation: 'Pemeriksaan visual mencatat peningkatan goresan halus pada posisi yang selalu sama di permukaan pintu.',
        steps: [
          'Petakan lokasi goresan pada sketsa pintu untuk melihat apakah polanya berulang.',
          'Telusuri titik kontak permukaan pintu sepanjang troli, konveyor, dan jig bersama supervisor.',
          'Periksa kemungkinan adanya baut menonjol atau bantalan karet yang sudah aus pada alat bantu transfer.',
          'Usulkan penggantian pelindung kontak dan verifikasi apakah goresan menghilang pada batch berikutnya.',
        ],
      },
    },
    takeaways: [
      'Pintu kulkas adalah struktur komposit: door panel, PU foam, inner door, door cap, dan gasket.',
      'Tahap pintu berjalan paralel dengan kabinet sehingga sinkronisasi model sangat penting.',
      'Kualitas gasket dan kelurusan pintu menentukan efisiensi penyekatan udara serta estetika produk.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Goresan kosmetik selalu muncul tepat di jarak 15 cm dari tepi kiri pada 8 pintu berturut-turut. Mengapa pola ini lebih mengarah ke masalah alat bantu dibanding kelalaian acak operator?',
        hint: 'Cacat sistematis di koordinat yang sama hampir selalu berasal dari satu titik kontak fisik tetap (baut, tepi rak, atau bantalan aus).',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Jika door cap atas sedikit terbuka saat proses pengisian PU foam pintu, dua konsekuensi apa yang paling mungkin terjadi?',
        hint: 'Pikirkan rembesan busa keluar dan ketepatan dudukan engsel pintu nantinya.',
      },
    ],
  },
];

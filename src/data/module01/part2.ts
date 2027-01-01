import type { LessonContent } from '../../types/learning';

export const MODULE_01_PART_2: LessonContent[] = [
  {
    lessonId: 'm01-l05',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
    diagramKey: 'door-assembly',
    diagramCaption: 'Eksplorasi Exploded View 3D realistis 6 lapisan pintu, stasiun jig foaming & pemasangan gasket, lalu klik pin komponen untuk melihat fungsinya.',
    visualGallery: [
      {
        key: 'door-assembly',
        label: 'Visual 3D Pintu & Stasiun Rakit',
        caption: '6 komponen penyusun pintu kulkas (3D Studio Exploded) + stasiun Jig Foaming & pemasangan gasket magnet.',
      },
    ],
    tldr: [
      'Pintu dibuat di jalur paralel dengan prinsip mirip kabinet: panel logam depan + inner door plastik + penutup atas/bawah (door cap) + busa PU.',
      'Karet magnet di sekeliling pintu (door gasket) adalah penjaga utama agar udara hangat dan lembap tidak masuk.',
      'Kesejajaran engsel sangat menentukan estetika sekaligus kerapatan tutup pintu.',
    ],
    analogy: {
      title: 'Pintu Mobil yang Harus "Klek" Rapat',
      text: 'Pintu kulkas persis seperti pintu mobil: permukaannya harus mulus (bagian paling sering dilihat mata), isinya kedap suara/panas, dan karet kelilingnya wajib menutup rata tanpa celah sedikit pun.',
    },
    objectives: [
      'Mengenali lapisan pembentuk pintu kulkas dari luar ke dalam.',
      'Memahami peran door cap, insulasi pintu, dan gasket magnet.',
      'Mengetahui cacat paling umum pada pintu: goresan permukaan, gasket celah, dan pintu miring.',
    ],
    introduction: [
      'Pintu adalah "wajah" kulkas yang dilihat dan dibuka-tutup konsumen puluhan kali setiap hari. Selain harus tampil mulus tanpa penyok, pintu juga tidak boleh menyisakan celah sekecil kertas pun saat tertutup.',
    ],
    glossary: [
      {
        term: 'Door Cap',
        idMeaning: 'Tutup plastik di ujung atas dan bawah pintu untuk mengunci panel logam dan menampung lubang engsel.',
        example: 'Menjaga cairan busa PU tidak keluar saat proses foaming pintu.',
      },
      {
        term: 'Door Gasket',
        idMeaning: 'Karet fleksibel berisi strip magnet tipis yang menempel ke bodi logam kabinet.',
        example: 'Dicek dengan menyelipkan kertas tipis — kertas tidak boleh mudah lolos saat pintu ditutup.',
      },
      {
        term: 'Door Alignment',
        idMeaning: 'Kesejajaran tinggi dan kemiringan pintu terhadap kabinet (dan antar pintu atas-bawah).',
        example: 'Pintu miring 3 mm saja langsung terlihat oleh pembeli di toko.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Urutan Lapisan Pintu & Tes Kerapatan',
        paragraphs: [
          'Setelah panel logam depan dibentuk di jalur sheet metal, door cap atas-bawah dan inner door plastik dipasang, lalu rongga pintu diisi busa PU di dalam jig khusus pintu agar permukaannya tetap datar sempurna.',
          'Tahap terakhir di jalur pintu adalah memasang karet gasket magnet dan gagang (handle). Karena permukaan pintu sudah dicat/dilapisi pelindung, penanganan di jalur ini menuntut kehati-hatian ekstra agar tidak tergores.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Rakit Panel Depan + Door Cap + Inner Door',
        input: 'Panel logam pintu, inner door, door cap',
        process: 'Gabungkan seluruh rangka pintu dan cek kelurusan sudut.',
        output: 'Rangka pintu siap isi insulasi.',
      },
      {
        step: '2',
        title: 'Injeksi Busa PU Pintu',
        input: 'Rangka pintu + bahan PU',
        process: 'Isi insulasi di dalam jig datar supaya pintu kaku dan tidak melengkung.',
        output: 'Pintu berinsulasi.',
      },
      {
        step: '3',
        title: 'Pasang Gasket, Handle & Inspeksi',
        input: 'Pintu berinsulasi, gasket magnet, handle',
        process: 'Pasang karet perapat ke alur dengan rata lalu cek tampilan permukaan.',
        output: 'Pintu siap kirim ke Final Assembly.',
      },
    ],
    machines: [
      {
        name: 'Jig Foaming Pintu & Alat Bantu Pasang Gasket',
        function: 'Menjaga panel pintu tetap datar selama foaming dan membantu menekan gasket rata ke alur.',
        principle: 'Permukaan pelat jig datar menahan ekspansi busa agar wajah pintu bebas gelombang.',
        components: ['Pelat jig datar', 'Klem pengunci cepat', 'Roller penekan gasket'],
        inputOutput: 'Komponen pintu → Pintu utuh siap pasang.',
        considerations: 'Kotoran kecil di pelat jig bisa membekas jadi penyok kecil (dent) di wajah pintu.',
      },
    ],
    panasonicContext: {
      pmiNote: 'Door Manufacturing and Assembly merupakan Tahap 4 pada dokumentasi historis PMI (2018/2019).',
      generalNote: 'Struktur lapisan pintu, fungsi gasket magnet, dan pemeriksaan kerapatan merujuk pada teori umum manufaktur kulkas.',
    },
    defects: [
      {
        name: 'Celah Gasket (Air Leak)',
        appearance: 'Karet tidak menempel rapat di salah satu sudut saat pintu ditutup.',
        causes: 'Pintu sedikit melengkung saat foaming, gasket terpelintir saat dipasang, atau engsel miring.',
        impact: 'Udara lembap masuk, muncul bunga es/embun, dan konsumsi listrik meningkat.',
        inspection: 'Uji celah dengan strip kertas tipis atau lampu senter dari dalam di ruang inspeksi.',
        prevention: 'Pastikan jig foaming pintu rata dan latih pemasangan sudut gasket tanpa ditarik terlalu kencang.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary: 'Di jalur pintu, fokus PE adalah menjaga kesesuaian pasokan dengan jalur kabinet dan menekan cacat gores kosmetik.',
      pillars: [
        { label: 'Proteksi Permukaan', insight: 'Goresan kecil di pintu langsung ditolak QC meski mesin dingin sempurna.' },
      ],
      scenario: {
        title: 'Kasus Lapangan: Banyak Pintu Ditolak Karena Penyok Halus',
        situation: 'QC menemukan penyok titik kecil di posisi yang selalu sama pada 12 pintu berturut-turut.',
        steps: [
          'Karena lokasinya identik di semua unit, curigai benda asing atau bekas busa keras menempel di permukaan jig foaming pintu.',
          'Laporkan ke leader untuk memeriksa dan membersihkan permukaan jig nomor tersebut.',
          'Tambahkan cek kebersihan jig ke checklist awal shift.',
        ],
      },
    },
    takeaways: [
      'Pintu kulkas juga diisi busa PU agar kaku dan kedap panas, dibuat paralel dengan kabinet.',
      'Gasket magnet yang rapat dan kesejajaran engsel mencegah kebocoran dingin & bunga es.',
      'Karena pintu adalah sisi visual utama, kebersihan jig dan cara handling sangat menentukan angka reject kosmetik.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Jika penyok halus muncul di titik yang persis sama pada 10 pintu berturut-turut, mana yang lebih mungkin: operator menjatuhkan pintu atau ada kotoran di jig foaming?',
        hint: 'Pola lokasi yang selalu sama menunjuk pada masalah berulang di alat/jig (systematic cause), bukan kelalaian acak.',
      },
    ],
  },

  {
    lessonId: 'm01-l06',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-fridge', 'ref-general-theory'],
    diagramKey: 'final-assembly',
    diagramCaption: 'Klik 6 zona perakitan akhir untuk melihat komponen apa saja yang dipasang di tiap stasiun.',
    visualGallery: [
      {
        key: 'final-assembly',
        label: 'Peta 6 Zona Final Assembly',
        caption: 'Integrasi kompresor, pipa tembaga, pengisian refrigeran, kabel kontrol, pintu, dan rak interior.',
      },
    ],
    tldr: [
      'Di Final Assembly semua komponen bertemu: kabinet berinsulasi, pintu, kompresor, pipa pendingin, kabel listrik, dan rak interior.',
      'Proses paling kritis: penyambungan pipa (brazing), pemvakuman udara dari pipa, dan pengisian takaran refrigeran yang tepat.',
      'Kerapian urutan kerja (workmanship) dan keseimbangan waktu antar stasiun menentukan output harian pabrik.',
    ],
    analogy: {
      title: 'Merakit PC Gaming di Meja Terakhir',
      text: 'Casing (kabinet) dan penutup samping (pintu) sudah jadi. Di Final Assembly, kita memasang "jantung" (kompresor), menyambung jalur pendingin (pipa), merapikan kabel (wiring harness), lalu menyalakannya untuk pertama kali.',
    },
    relatedLab: {
      label: 'Simulasi Proses Kulkas & Line Balancing',
      to: '/interactive-lab/line-balancing',
      description: 'Coba seimbangkan waktu kerja antar stasiun di lini Final Assembly.',
    },
    objectives: [
      'Memetakan 6 kelompok pekerjaan inti di lini Final Assembly.',
      'Memahami alasan pipa refrigeran harus divakum dulu sebelum diisi refrigeran.',
      'Menghubungkan kerapian kabel/pipa dengan keamanan dan kecepatan perakitan.',
    ],
    introduction: [
      'Final Assembly adalah jantung lantai pabrik tempat unit kulkas akhirnya "hidup". Karena melibatkan banyak stasiun berurutan di atas konveyor, satu kesalahan kecil atau satu stasiun yang lambat langsung terasa di seluruh lini.',
    ],
    glossary: [
      {
        term: 'Brazing (Pematrian Pipa)',
        idMeaning: 'Menyambung pipa tembaga sistem pendingin memakai panas tinggi dan logam pengisi agar 100% kedap gas.',
        example: 'Kebocoran mikron di sambungan brazing bikin gas refrigeran habis perlahan.',
      },
      {
        term: 'Vacuum & Charging',
        idMeaning: 'Menyedot habis udara & uap air dari dalam pipa, lalu mengisi refrigeran dengan berat takaran presisi.',
        example: 'Uap air yang tertinggal di pipa bisa membeku dan menyumbat pipa kapiler.',
      },
      {
        term: 'Wiring Harness',
        idMeaning: 'Bundel kabel kelistrikan terpadu yang menghubungkan kompresor, kipas, lampu, dan papan kontrol.',
        example: 'Konektor warna/bentuk berbeda (poka-yoke) mencegah kabel terbalik saat dipasang cepat.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Urutan Kritis Sistem Pendingin',
        paragraphs: [
          'Setelah kompresor dibaut ke dudukan karet peredam getaran di belakang bawah kabinet, pipa-pipa tembaga disambung (brazing) membentuk lingkaran tertutup bersama kondensor dan evaporator.',
          'Sebelum refrigeran dimasukkan, seluruh isi pipa wajib disedot vakum dulu. Kenapa? Karena udara dan uap air yang tersisa di dalam pipa akan mengganggu tekanan kerja dan bisa membeku menyumbat saluran kapiler yang sangat sempit.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pasang Kompresor & Sambung Pipa',
        input: 'Kabinet berinsulasi, kompresor, pipa tembaga',
        process: 'Pasang kompresor di dudukan peredam, lalu sambung pipa dan cek kebocoran awal.',
        output: 'Sirkuit pipa pendingin tersambung.',
      },
      {
        step: '2',
        title: 'Vakum & Isi Refrigeran',
        input: 'Sirkuit pipa rapat + refrigeran',
        process: 'Tarik vakum udara/lembap, suntikkan refrigeran sesuai gram standar, lalu tutup segel pipa.',
        output: 'Sistem pendingin siap menyala.',
      },
      {
        step: '3',
        title: 'Kelistrikan, Pintu & Aksesori',
        input: 'Wiring harness, PCB kontrol, pintu, rak & laci',
        process: 'Colok konektor kelistrikan, pasang pintu & setel engsel, lengkapi rak dalam.',
        output: 'Unit kulkas utuh siap uji kualitas.',
      },
    ],
    machines: [
      {
        name: 'Stasiun Vacuum & Refrigerant Charging',
        function: 'Memastikan sirkuit pipa bebas udara/uap air dan terisi refrigeran tepat takaran.',
        principle: 'Pompa vakum menurunkan tekanan ke level target, lalu mesin pengisi menyuntikkan massa refrigeran otomatis.',
        components: ['Pompa Vakum', 'Sensor Tekanan', 'Mesin Charging Presisi', 'Detektor Kebocoran'],
        inputOutput: 'Sirkuit pipa kosong → Sirkuit terisi refrigeran terukur.',
        considerations: 'Waktu vakum sering menjadi salah satu stasiun terlama di Final Assembly.',
      },
    ],
    panasonicContext: {
      pmiNote: 'Final Assembly & Packing merupakan Tahap 5 pada dokumentasi historis PMI (2018/2019).',
      globalNote: 'Liputan Panasonic Global menyoroti kerapian sambungan pipa tembaga dan ketahanan getaran sebagai standar keandalan.',
      generalNote: 'Urutan brazing, vakum, charging, dan perakitan akhir mengacu pada praktik standar manufaktur kulkas.',
    },
    defects: [
      {
        name: 'Kebocoran Pipa / Salah Takaran Refrigeran',
        appearance: 'Kulkas menyala tetapi tidak dingin maksimal atau kompresor panas terus-menerus.',
        causes: 'Sambungan brazing berpori kecil atau kebocoran saat penutupan pipa setelah charging.',
        impact: 'Unit gagal uji dingin di akhir lini dan harus masuk perbaikan besar.',
        inspection: 'Detektor kebocoran gas elektronik (leak detector) dan pantauan kurva suhu saat uji nyala.',
        prevention: 'Sertifikasi operator brazing dan kalibrasi rutin mesin charging serta leak detector.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary: 'Final Assembly adalah tempat utama PE menerapkan Line Balancing, Poka-Yoke (anti-salah), dan pengamatan ergonomi operator.',
      pillars: [
        { label: 'Poka-Yoke', insight: 'Konektor kabel berbeda bentuk mencegah salah colok saat lini berjalan cepat.' },
      ],
      scenario: {
        title: 'Kasus Lapangan: Stasiun Pasang Pintu Sering Tertinggal 8 Detik',
        situation: 'Saat konveyor berjalan normal, operator pasang pintu sering harus melangkah keluar zona kerjanya.',
        steps: [
          'Ukur waktu tiap gerakan kecil (ambil pintu, pasang engsel, kencangkan baut, cek lurus).',
          'Lihat apakah jarak ambil pintu terlalu jauh atau baut sulit dijangkau.',
          'Usulkan penataan ulang rak suplai pintu agar lebih dekat dan ergonomis.',
        ],
      },
    },
    takeaways: [
      'Final Assembly menggabungkan seluruh sub-rakitan menjadi unit fungsional di atas konveyor.',
      'Pipa pendingin wajib divakum tuntas sebelum diisi refrigeran agar uap air tidak menyumbat sistem.',
      'Keseimbangan waktu antar stasiun dan desain anti-salah (poka-yoke) menjaga output tetap lancar dan aman.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Kenapa refrigeran tidak boleh langsung disuntikkan ke pipa tanpa proses vakum lebih dulu?',
        hint: 'Udara dan uap air yang terjebak di dalam pipa akan mengganggu tekanan kerja dan bisa membeku menyumbat saluran kapiler.',
      },
    ],
  },

  {
    lessonId: 'm01-l07',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    sourceIds: ['ref-pmi-gunadarma', 'ref-panasonic-global-fridge', 'ref-panasonic-quality', 'ref-general-theory'],
    diagramKey: 'quality-testing',
    diagramCaption: 'Bandingkan pengujian wajib 100% di lini pabrik dengan 5 pengujian ketahanan resmi Panasonic Global.',
    visualGallery: [
      {
        key: 'quality-testing',
        label: 'Uji Lini & 5 Uji Panasonic',
        caption: 'Perbedaan uji cepat 100% di lini produksi vs uji sampel ekstrem di laboratorium kualitas.',
      },
      {
        key: 'packing-flow',
        label: 'Alur Packing & Gudang FIFO',
        caption: 'Pembersihan, pelindung benturan, label seri untuk pelacakan, hingga penyimpanan FIFO.',
      },
    ],
    tldr: [
      'Ada 2 level tes kualitas: Uji Lini (100% setiap unit dicek aman listrik, bocor gas, dingin, & mulus) dan Uji Lab/Sampling (uji ekstrem keandalan).',
      '5 uji keandalan resmi Panasonic Global: Distribusi Suhu, Uji Benturan, Uji Kebisingan, Uji Kemiringan, dan Ketahanan Pipa Tembaga.',
      'Tahap Packing melindungi kulkas sepanjang perjalanan dengan pelindung sudut, karton, nomor seri (traceability), dan aturan gudang FIFO.',
    ],
    analogy: {
      title: 'Cek Kesehatan Rutin vs Uji Ketahanan Atlet',
      text: 'Uji lini itu seperti cek tensi & suhu badan yang wajib dilakukan ke SEMUA penumpang sebelum naik pesawat. Uji lab (5 uji Panasonic) seperti uji ketahanan ekstrem pada beberapa sampel untuk membuktikan desainnya kuat bertahun-tahun.',
    },
    objectives: [
      'Membedakan tujuan Uji Lini (100% unit) dan Uji Laboratorium (sampling).',
      'Mengenal 5 uji keandalan produk yang dipublikasikan Panasonic Global.',
      'Memahami peran pelabelan nomor seri (traceability) dan sistem gudang FIFO.',
    ],
    introduction: [
      'Kulkas yang sudah menyala dingin belum tentu boleh langsung dikirim ke toko. Setiap unit melewati gerbang pengujian ketat, lalu dikemas dengan rapi supaya tiba di rumah pembeli dalam kondisi sempurna.',
    ],
    glossary: [
      {
        term: 'Uji Keamanan Listrik (Hi-Pot / Earth)',
        idMeaning: 'Pemeriksaan wajib 100% unit untuk memastikan tidak ada arus bocor ke bodi logam.',
        example: 'Menjamin pembeli tidak tersetrum saat menyentuh bodi kulkas.',
      },
      {
        term: 'Traceability (Nomor Seri)',
        idMeaning: 'Kode unik pada produk dan dus agar pabrik bisa melacak tanggal, shift, dan batch pembuatannya.',
        example: 'Bila ditemukan komponen bermasalah di pasar, pabrik tahu persis lot mana yang terdampak.',
      },
      {
        term: 'FIFO (First-In, First-Out)',
        idMeaning: 'Aturan gudang: barang yang diproduksi lebih dulu dikirim keluar lebih dulu.',
        example: 'Mencegah stok lama menumpuk terlalu lama di pojok gudang.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Lima Pengujian Kualitas Resmi Panasonic Global',
        paragraphs: [
          'Selain inspeksi 100% di lini (keamanan listrik, kebocoran, fungsi dingin, dan tampilan visual), Panasonic Global memublikasikan 5 pengujian keandalan sampel produk:',
        ],
        bullets: [
          'Distribusi Suhu: memantau kerataan dingin di semua rak dalam berbagai kondisi suhu ruangan.',
          'Uji Benturan (Impact Test): mensimulasikan guncangan saat pengangkutan agar kemasan dan bodi tetap aman.',
          'Uji Kebisingan (Noise Test): mengukur suara kompresor dan aliran refrigeran di ruang kedap suara.',
          'Uji Kemiringan (Tilt Test): memastikan kulkas tetap stabil dan tidak mudah terguling.',
          'Ketahanan Pipa Tembaga: menguji kekuatan sambungan pipa terhadap getaran jangka panjang.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Uji Keamanan Listrik & Fungsi Lini (100%)',
        input: 'Unit selesai Final Assembly',
        process: 'Uji kebocoran arus, uji nyala & penurunan suhu, serta cek visual bodi & aksesori.',
        output: 'Unit lulus QC (Pass) atau ditahan (Hold).',
      },
      {
        step: '2',
        title: 'Pembersihan & Proteksi Kemasan',
        input: 'Unit lulus QC + bantalan pelindung & karton',
        process: 'Kunci rak agar tidak bergeser saat kirim, pasang pelindung sudut, masukkan karton, dan tempel label seri.',
        output: 'Unit terkemas siap simpan.',
      },
      {
        step: '3',
        title: 'Penyimpanan Gudang FIFO & Pengiriman',
        input: 'Unit terkemas berlabel barcode',
        process: 'Pindai masuk gudang, susun sesuai batas tumpukan aman, dan kirim mengikuti urutan FIFO.',
        output: 'Produk dikirim ke distributor/pelanggan.',
      },
    ],
    machines: [
      {
        name: 'Electrical Safety Tester & Ruang Uji Kebisingan/Suhu',
        function: 'Memverifikasi keamanan listrik 100% unit di lini dan keandalan performa sampel di lab.',
        principle: 'Tester lini memberi tegangan uji terukur dalam hitungan detik; ruang uji lab merekam sensor suhu & desibel suara.',
        components: ['Hi-Pot & Ground Continuity Tester', 'Sensor Suhu Multi-Titik', 'Ruang Kedap Suara (Anechoic)'],
        inputOutput: 'Unit rakitan → Data Pass/Fail terverifikasi.',
        considerations: 'Unit yang gagal uji keamanan listrik tidak pernah boleh diloloskan tanpa perbaikan & uji ulang penuh.',
      },
    ],
    panasonicContext: {
      pmiNote: 'Packing dan penyimpanan barang jadi adalah bagian penutup Tahap 5 dokumentasi historis PMI (2018/2019).',
      globalNote: 'Lima uji produk (distribusi suhu, benturan, kebisingan, kemiringan, ketahanan pipa tembaga) berasal dari publikasi kualitas resmi Panasonic Global.',
      generalNote: 'Konsep pengujian listrik lini 100%, traceability barcode, dan aturan gudang FIFO adalah praktik standar industri manufaktur.',
    },
    defects: [
      {
        name: 'Salah Label / Kemasan Rusak Saat Distribusi',
        appearance: 'Nomor seri di dus tidak cocok dengan di bodi, atau pojok kulkas penyok saat tiba di toko.',
        causes: 'Pemindaian barcode terlewat atau bantalan pelindung terpasang tidak pas.',
        impact: 'Traceability putus dan klaim retur dari distributor meningkat.',
        inspection: 'Pemindaian cocok silang (barcode matching) otomatis antara unit dan dus.',
        prevention: 'Gunakan scanner sistem yang menolak mencetak label dus jika kode unit tidak cocok.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary: 'PE menganalisis data gagal uji akhir (First Pass Yield) untuk melacak sumber cacat kembali ke stasiun pembuatnya.',
      pillars: [
        { label: 'First Pass Yield', insight: 'Semakin banyak unit lolos sekali uji tanpa perbaikan ulang, semakin sehat proses hulu.' },
      ],
      scenario: {
        title: 'Kasus Lapangan: 5 Unit Gagal Uji Visual Goresan di Akhir Lini',
        situation: 'Selama dua hari, angka perbaikan kosmetik di pos akhir naik karena goresan di sisi bawah pintu.',
        steps: [
          'Bandingkan posisi goresan pada kelima unit apakah sama.',
          'Telusuri jalur pemindahan dari stasiun pasang pintu sampai area packing.',
          'Cek apakah ada rel konveyor, troli, atau alat bantu yang bergesekan lalu laporkan untuk diberi pelindung lunak.',
        ],
      },
    },
    takeaways: [
      'Uji lini memeriksa 100% unit (aman listrik, dingin, mulus); 5 uji Panasonic Global menguji keandalan sampel lebih ekstrem.',
      'Barcode nomor seri menjaga traceability dari gudang hingga ke tangan konsumen.',
      'Packing yang rapi dan aturan FIFO melindungi kualitas produk sampai tujuan akhir.',
    ],
    knowledgePreview: [
      {
        kind: 'Pemahaman Konsep',
        question: 'Mengapa uji benturan (impact test) dilakukan secara sampling di lab, bukan ke 100% kulkas di lini produksi?',
        hint: 'Uji keandalan ekstrem memakan waktu lama dan berisiko merusak produk, sehingga cukup dilakukan pada sampel representatif sementara uji aman listrik dilakukan 100%.',
      },
    ],
  },
];

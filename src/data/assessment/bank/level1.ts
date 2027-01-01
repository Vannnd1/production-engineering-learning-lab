import type { KnowledgeQuestion } from '../types';

export const LEVEL_1_QUESTIONS: KnowledgeQuestion[] = [
  // ===================== l1-01 — Refrigerator Components (3) =====================
  {
    id: 'q-m01-01',
    lessonId: 'l1-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam alur produksi kulkas lima tahap historis PMI, mengapa tahap pembuatan Inner Liner (plastik) dan Sheet Metal (logam) sebaiknya tidak digambarkan sebagai satu garis lurus tunggal?',
    termNote: 'Parallel Branch: dua cabang proses berbeda yang berjalan bersamaan lalu bertemu di tahap perakitan.',
    options: [
      {
        id: 'a',
        label: 'Karena komponen plastik dibuat oleh pemasok luar negeri seluruhnya',
        feedback: 'Salah — dokumentasi historis PMI justru mencatat pembentukan inner liner dilakukan pada jalur produksi tersendiri.',
      },
      {
        id: 'b',
        label: 'Karena keduanya berjalan secara paralel sebelum bertemu saat Cabinet Forming dan Assembly',
        feedback: 'Benar! Jalur plastik, logam, dan pintu dikerjakan bersamaan agar waktu tunggu perakitan akhir jauh lebih singkat.',
      },
      {
        id: 'c',
        label: 'Karena lembaran logam harus melalui proses Vacuum Forming terlebih dahulu',
        feedback: 'Salah — Vacuum Forming digunakan untuk lembaran plastik, bukan lembaran logam.',
      },
      {
        id: 'd',
        label: 'Karena Inner Liner baru boleh dibuat setelah kulkas selesai diuji suhu',
        feedback: 'Salah — pengujian suhu dilakukan pada kulkas yang sudah selesai dirakit utuh.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Pemrosesan plastik (Inner Liner/Inner Door) dan lembaran logam (kabinet/pintu luar) berjalan secara paralel pada jalur berbeda lalu menyatu saat perakitan kabinet.',
  },
  {
    id: 'q-m01-07',
    lessonId: 'l1-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada sistem refrigerasi kompresi uap dasar kulkas, komponen mana yang berfungsi melepas panas dari refrigeran ke udara luar di sekitar kabinet?',
    options: [
      {
        id: 'a',
        label: 'Evaporator',
        feedback: 'Kurang tepat — evaporator menyerap panas dari dalam ruang penyimpanan kulkas.',
      },
      {
        id: 'b',
        label: 'Condenser (kondensor)',
        feedback: 'Benar! Condenser membuang panas ke udara luar sehingga uap refrigeran berubah kembali menjadi cairan.',
      },
      {
        id: 'c',
        label: 'Door gasket',
        feedback: 'Salah — door gasket adalah karet magnet perapat pintu, bukan penukar panas.',
      },
      {
        id: 'd',
        label: 'Inner liner',
        feedback: 'Salah — inner liner adalah dinding plastik ruang dalam kulkas.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Condenser membuang panas yang diserap dari dalam kabinet ke lingkungan luar, sedangkan evaporator menyerap panas dari dalam kulkas.',
  },
  {
    id: 'q-l1-01-03',
    lessonId: 'l1-01',
    kind: 'Skenario PE',
    prompt:
      'Di akhir shift ditemukan dua unit cacat: satu mengalami pipa kapiler tertekuk parah dan satu lagi memiliki goresan tipis di panel belakang. Mana yang harus diprioritaskan untuk diinvestigasi lebih dulu?',
    options: [
      {
        id: 'a',
        label: 'Goresan tipis di panel belakang karena mudah difoto',
        feedback: 'Kurang tepat — kemudahan dokumentasi bukan dasar penentuan prioritas risiko produk.',
      },
      {
        id: 'b',
        label: 'Pipa kapiler tertekuk karena berdampak langsung pada fungsi inti pendinginan',
        feedback: 'Tepat! Cacat yang mengganggu sistem pendingin atau keselamatan selalu lebih kritis daripada cacat kosmetik tersembunyi.',
      },
      {
        id: 'c',
        label: 'Keduanya diabaikan selama kulkas masih bisa menyala sesaat',
        feedback: 'Salah — unit cacat harus ditahan di hold area dan dievaluasi sesuai tingkat risikonya.',
      },
      {
        id: 'd',
        label: 'Tidak perlu ada prioritas karena kedua cacat sama-sama berada di luar ruang makanan',
        feedback: 'Salah — pipa kapiler adalah bagian vital sirkuit refrigerasi meski letaknya di bagian belakang.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Production Engineer memprioritaskan cacat fungsi inti (pendinginan dan keselamatan listrik) di atas cacat kosmetik ringan pada area tersembunyi.',
  },

  // ===================== l1-02 — Raw Materials (3) =====================
  {
    id: 'q-m01-08',
    lessonId: 'l1-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa material lembaran plastik (seperti HIPS atau ABS dalam teori umum) lazim digunakan untuk Inner Liner dan Inner Door kulkas?',
    options: [
      {
        id: 'a',
        label: 'Mudah dibentuk lewat pemanasan (thermoforming), ringan, tahan lembap, dan isolator panas lebih baik dari logam polos',
        feedback: 'Benar! Sifat tersebut membuat plastik HIPS/ABS ideal untuk dinding dalam yang higienis dan mudah dibersihkan.',
      },
      {
        id: 'b',
        label: 'Lebih kuat menahan benturan struktural dibanding rangka baja',
        feedback: 'Salah — kekuatan struktural luar ditopang oleh lembaran baja, bukan plastik dalam.',
      },
      {
        id: 'c',
        label: 'Untuk menghantarkan panas kompresor langsung ke bahan makanan',
        feedback: 'Salah — ruang penyimpanan justru harus diisolasi dari panas luar dan kompresor.',
      },
      {
        id: 'd',
        label: 'Karena tidak bisa didaur ulang atau dicetak ulang',
        feedback: 'Salah — HIPS/ABS termasuk termoplastik yang melunak saat dipanaskan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Plastik termoplastik HIPS/ABS memudahkan pencetakan kontur rak, tahan karat terhadap uap dingin, ringan, dan menghambat konduksi panas.',
  },
  {
    id: 'q-l1-02-02',
    lessonId: 'l1-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dua kelompok bahan kimia cair utama yang bereaksi membentuk busa insulasi polyurethane (PU) pada dinding kulkas adalah?',
    options: [
      {
        id: 'a',
        label: 'HIPS dan ABS',
        feedback: 'Salah — HIPS dan ABS adalah lembaran plastik termoplastik untuk inner liner dan inner door.',
      },
      {
        id: 'b',
        label: 'Polyol dan MDI',
        feedback: 'Benar! Campuran polyol dan MDI bereaksi mengisi rongga dinding lalu mengeras menjadi busa PU.',
      },
      {
        id: 'c',
        label: 'Tembaga dan aluminium',
        feedback: 'Salah — tembaga dan aluminium digunakan sebagai pipa penghantar refrigeran.',
      },
      {
        id: 'd',
        label: 'Baja galvanized dan pre-painted steel',
        feedback: 'Salah — lembaran baja tersebut membentuk outer cabinet dan panel pintu.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Secara teori manufaktur umum, busa polyurethane terbentuk dari reaksi komponen cair polyol dan MDI di dalam rongga kabinet maupun pintu.',
  },
  {
    id: 'q-l1-02-03',
    lessonId: 'l1-02',
    kind: 'Skenario PE',
    prompt:
      'Setelah pergantian palet lembaran plastik baru, angka retak pada liner melonjak meski setelan mesin tidak berubah. Langkah awal paling tepat bagi PE adalah?',
    options: [
      {
        id: 'a',
        label: 'Mencatat nomor lot material lama vs baru dan memeriksa kondisi penyimpanan palet untuk dilaporkan ke QC Incoming',
        feedback: 'Tepat! Pelacakan nomor lot membantu membedakan apakah masalah berasal dari material atau dari mesin.',
      },
      {
        id: 'b',
        label: 'Menebak grade plastik pemasok lalu menuliskannya sebagai spesifikasi resmi PMI',
        feedback: 'Salah — PE tidak boleh mengarang grade atau spesifikasi internal tanpa data terverifikasi.',
      },
      {
        id: 'c',
        label: 'Langsung mengganti pemasok tanpa mengumpulkan bukti batch',
        feedback: 'Salah — keputusan pemasok harus didukung data lot dan verifikasi tim berwenang.',
      },
      {
        id: 'd',
        label: 'Mengabaikan nomor lot karena semua lembaran plastik dianggap identik',
        feedback: 'Salah — variasi antar lot bahan baku sangat mungkin memengaruhi hasil thermoforming.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Masalah bahan baku sering menyamar sebagai gangguan mesin; mencatat lot traceability dan kondisi penyimpanan adalah langkah investigasi objektif pertama.',
  },

  // ===================== l1-03 — Sheet Metal Processing (3) =====================
  {
    id: 'q-m01-03',
    lessonId: 'l1-03',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada Sheet Metal Processing, apa perbedaan utama antara Piercing/Punching dan Bending?',
    options: [
      {
        id: 'a',
        label: 'Piercing membentuk lekukan sudut, sedangkan Bending membuat lubang',
        feedback: 'Salah — pengertian keduanya terbalik.',
      },
      {
        id: 'b',
        label: 'Piercing membuat lubang pada pelat datar, sedangkan Bending menekuk pelat membentuk sudut',
        feedback: 'Benar! Piercing memakai punch & die untuk melubangi, sedangkan Bending menekuk pelat dengan V-die.',
      },
      {
        id: 'c',
        label: 'Piercing khusus untuk plastik ABS, sedangkan Bending khusus untuk karet gasket',
        feedback: 'Salah — keduanya adalah operasi pembentukan dingin untuk lembaran logam.',
      },
      {
        id: 'd',
        label: 'Keduanya merupakan proses pencairan logam ke dalam cetakan',
        feedback: 'Salah — Sheet Metal Processing membentuk pelat secara dingin tanpa pelelehan.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Piercing membuat lubang untuk engsel, sekrup, atau jalur pipa, sedangkan Bending menekuk pelat datar membentuk sudut dinding bodi atau panel pintu.',
  },
  {
    id: 'q-l1-03-02',
    lessonId: 'l1-03',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Dalam proses Bending pada simulator Sheet Metal, mengapa punch menekuk pelat sedikit melewati sudut target (overbend)?',
    options: [
      {
        id: 'a',
        label: 'Untuk mengompensasi efek springback ketika pelat sedikit membal kembali setelah gaya dilepas',
        feedback: 'Benar! Overbend membuat sudut akhir pelat kembali tepat di sudut desain.',
      },
      {
        id: 'b',
        label: 'Supaya tepi potongan menghasilkan lebih banyak burr tajam',
        feedback: 'Salah — burr adalah cacat tepi akibat pisau/die tumpul, bukan tujuan bending.',
      },
      {
        id: 'c',
        label: 'Untuk melepaskan lapisan cat baja sebelum perakitan',
        feedback: 'Salah — lapisan cat atau pelindung baja justru harus dijaga tetap utuh.',
      },
      {
        id: 'd',
        label: 'Agar mesin tidak memerlukan pengecekan unit pertama (first-piece check)',
        feedback: 'Salah — first-piece check tetap wajib setiap ganti batch pelat atau cetakan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sifat elastis logam menyebabkan springback (sedikit membal) setelah ditekan, sehingga press brake menerapkan overbend agar sudut akhir presisi.',
  },
  {
    id: 'q-l1-03-03',
    lessonId: 'l1-03',
    kind: 'Diagnosis Masalah',
    prompt:
      'Panel samping dari mesin cutting dan piercing mulai memiliki tepi tajam bergerigi (burr). Penyebab teknis paling umum dan pencegahannya adalah?',
    options: [
      {
        id: 'a',
        label: 'Pisau atau die tumpul/clearance terlalu lebar; cegah lewat jadwal pengasahan berbasis stroke count',
        feedback: 'Tepat! Memantau jumlah pukulan mesin membantu perawatan die sebelum burr melukai operator.',
      },
      {
        id: 'b',
        label: 'Pelat terlalu dingin; cegah dengan menyuntikkan busa PU sebelum dipotong',
        feedback: 'Salah — busa PU baru disuntikkan setelah kabinet utuh terbentuk.',
      },
      {
        id: 'c',
        label: 'Operator memakai sarung tangan terlalu tebal; cegah dengan melepas pengaman light curtain',
        feedback: 'Salah — pengaman mesin tidak boleh dilepas atau di-bypass dalam kondisi apa pun.',
      },
      {
        id: 'd',
        label: 'Suhu gudang terlalu panas; cegah dengan menurunkan kecepatan konveyor akhir',
        feedback: 'Salah — burr disebabkan kondisi fisik pisau/die, bukan suhu gudang.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Burr muncul saat pisau potong atau die aus sehingga celah geser melebar. Penjadwalan pengasahan berdasarkan stroke count mencegah cedera dan kerusakan kabel.',
  },

  // ===================== l1-04 — Vacuum Forming (3) =====================
  {
    id: 'q-m01-02',
    lessonId: 'l1-04',
    kind: 'Diagnosis Masalah',
    prompt:
      'Setelah proses Vacuum Forming, ditemukan sudut bawah Inner Liner terlalu tipis dan retak saat perakitan. Sebagai intern PE, langkah awal paling tepat adalah?',
    termNote: 'Vacuum Forming: pembentukan lembaran plastik panas dengan isapan vakum ke permukaan mold.',
    options: [
      {
        id: 'a',
        label: 'Langsung mengubah pengaturan pemanas mesin tanpa memberi tahu operator',
        feedback: 'Salah — intern PE tidak berwenang mengubah parameter mesin secara mandiri.',
      },
      {
        id: 'b',
        label: 'Mengamati pola cacat, mencatat data lokasi/frekuensi, lalu berdiskusi dengan operator & pembimbing',
        feedback: 'Benar! Pengumpulan fakta objektif dan koordinasi dengan personel berwenang adalah langkah aman dan tepat.',
      },
      {
        id: 'c',
        label: 'Mengabaikan cacat tersebut karena akan tertutup oleh busa PU nantinya',
        feedback: 'Salah — tekanan ekspansi busa PU justru bisa memperparah keretakan liner.',
      },
      {
        id: 'd',
        label: 'Menambah lem pada sudut retak agar lolos inspeksi visual',
        feedback: 'Salah — penambalan sementara menyembunyikan masalah struktural dan melanggar standar mutu.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Pendekatan PE intern adalah mendokumentasikan pola, sudut, frekuensi, dan lot material, lalu berkoordinasi dengan operator serta teknisi berwenang.',
  },
  {
    id: 'q-l1-04-02',
    lessonId: 'l1-04',
    kind: 'Pemahaman Konsep',
    prompt:
      'Urutan siklus mesin Vacuum Forming yang benar untuk membentuk lembaran plastik menjadi rongga Inner Liner adalah?',
    options: [
      {
        id: 'a',
        label: 'Heating → Cooling → Clamping → Demolding',
        feedback: 'Salah — lembaran harus dijepit terlebih dahulu dan dibentuk vakum sebelum didinginkan.',
      },
      {
        id: 'b',
        label: 'Clamping → Heating → Vacuum Draw → Cooling → Demolding',
        feedback: 'Benar! Plastik dijepit, dilunakkan, ditarik vakum ke mold, didinginkan sampai kaku, lalu dilepas.',
      },
      {
        id: 'c',
        label: 'Cooling → Vacuum Draw → Heating → Clamping',
        feedback: 'Salah — plastik yang dingin dan kaku tidak dapat dibentuk mengikuti cetakan.',
      },
      {
        id: 'd',
        label: 'Demolding → Clamping → Vacuum Draw → Heating',
        feedback: 'Salah — pelepasan dari cetakan selalu menjadi tahap paling akhir setelah pendinginan.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Siklus baku Vacuum Forming berjalan berurutan: clamping, heating, vacuum draw (forming), cooling, lalu demolding.',
  },
  {
    id: 'q-l1-04-03',
    lessonId: 'l1-04',
    kind: 'Diagnosis Masalah',
    prompt:
      'Lekukan dudukan rak pada hasil Vacuum Forming tampak membulat dan tidak tajam mengikuti mold (incomplete forming). Penyebab paling mungkin adalah?',
    options: [
      {
        id: 'a',
        label: 'Suhu pemanasan terlalu rendah atau lubang isapan vakum mold mulai tersumbat',
        feedback: 'Tepat! Plastik yang kurang lunak atau vakum lemah gagal tertarik penuh ke sudut cetakan.',
      },
      {
        id: 'b',
        label: 'Gasket pintu terpasang terbalik',
        feedback: 'Salah — gasket baru dipasang jauh di hilir pada tahap perakitan pintu.',
      },
      {
        id: 'c',
        label: 'Pisau guillotine shear tumpul',
        feedback: 'Salah — guillotine shear dipakai pada jalur lembaran logam, bukan Vacuum Forming.',
      },
      {
        id: 'd',
        label: 'Aturan FIFO gudang barang jadi tidak diikuti',
        feedback: 'Salah — FIFO gudang akhir tidak memengaruhi ketajaman bentuk cetakan plastik.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Incomplete forming terjadi ketika lembaran belum cukup lentur akibat kurang panas atau ketika gaya tarik vakum menurun karena pori mold kotor.',
  },

  // ===================== l1-05 — Inner Liner Assembly (3) =====================
  {
    id: 'q-m01-09',
    lessonId: 'l1-05',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pada tahap Inner Liner Assembly, jika posisi mullion atau komponen penyangga meleset beberapa milimeter sebelum dikirim ke tahap perakitan kabinet, apa dampaknya?',
    options: [
      {
        id: 'a',
        label: 'Tidak berdampak karena busa PU otomatis meluruskan komponen plastik',
        feedback: 'Salah — busa PU mengeras dan justru mengunci posisi yang meleset secara permanen.',
      },
      {
        id: 'b',
        label: 'Dapat memicu celah, ketidaktepatan posisi pintu/gasket, serta kebocoran busa saat proses foaming',
        feedback: 'Benar! Kesalahan alignment di hulu merembet ke kerapatan pintu dan kualitas foaming.',
      },
      {
        id: 'c',
        label: 'Membuat kecepatan motor conveyor meningkat',
        feedback: 'Salah — posisi mullion tidak berhubungan dengan kecepatan motor konveyor.',
      },
      {
        id: 'd',
        label: 'Memperpanjang masa garansi kompresor',
        feedback: 'Salah — ketidaktepatan rakit justru menurunkan mutu produk.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Ketelitian penyelarasan (alignment) di Inner Liner Assembly menentukan kecocokan dengan outer cabinet serta mencegah celah bocor busa PU dan pintu miring.',
  },
  {
    id: 'q-l1-05-02',
    lessonId: 'l1-05',
    kind: 'Skenario PE',
    prompt:
      'Tiga kabinet berurutan mengalami rembesan busa PU di dekat lubang jalur kabel bagian dalam. Stasiun mana di Inner Liner Assembly yang paling tepat diperiksa terlebih dulu?',
    options: [
      {
        id: 'a',
        label: 'Stasiun pemasangan sealing tape pada celah dan lubang kabel',
        feedback: 'Tepat! Sealing tape bertugas menutup celah lubang agar busa cair tidak merembes masuk ke ruang dalam.',
      },
      {
        id: 'b',
        label: 'Stasiun penempelan label barcode dus luar',
        feedback: 'Salah — label dus luar baru ditempel di tahap Packaging.',
      },
      {
        id: 'c',
        label: 'Stasiun pengujian kebisingan ruang anechoic',
        feedback: 'Salah — uji kebisingan dilakukan pada unit jadi di akhir lini.',
      },
      {
        id: 'd',
        label: 'Stasiun pengisian refrigeran',
        feedback: 'Salah — kebocoran busa PU tidak berkaitan dengan pengisian gas refrigeran.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Rembesan busa di sekitar lubang kabel hampir selalu mengarah pada penutupan sealing tape yang kurang rapat atau terlewat sebelum masuk kabinet.',
  },
  {
    id: 'q-l1-05-03',
    lessonId: 'l1-05',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa pemisahan wadah (kitting) komponen pendukung per model berguna di stasiun Inner Liner Assembly?',
    options: [
      {
        id: 'a',
        label: 'Untuk mengurangi risiko salah ambil mullion, bracket, atau air duct saat beberapa model diproduksi bergantian',
        feedback: 'Benar! Kitting rapi adalah bentuk pencegahan salah pasang (poka-yoke) di lini multi-model.',
      },
      {
        id: 'b',
        label: 'Untuk menggantikan kebutuhan mesin Vacuum Forming',
        feedback: 'Salah — kitting hanya menata komponen rakit, bukan membentuk lembaran plastik.',
      },
      {
        id: 'c',
        label: 'Agar pisau trimming tidak pernah tumpul',
        feedback: 'Salah — ketajaman pisau tetap ditentukan pemakaian dan jadwal pengasahan.',
      },
      {
        id: 'd',
        label: 'Supaya busa PU bisa disuntikkan lebih cepat tanpa jig',
        feedback: 'Salah — proses foaming tetap wajib menggunakan foaming jig kokoh.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pemisahan tray dan label jelas per model meminimalkan kesalahan perakitan (wrong part) dan mempercepat kerja operator dengan rapi.',
  },

  // ===================== l1-06 — Cabinet Forming and Assembly (3) =====================
  {
    id: 'q-m01-10',
    lessonId: 'l1-06',
    kind: 'Diagnosis Masalah',
    prompt:
      'Sebelum kabinet masuk ke mesin Urethane Foaming, pemeriksaan persiapan kabinet menemukan celah pada sambungan panel belakang dan dasar. Risiko terbesar bila langsung diteruskan ke foaming adalah?',
    options: [
      {
        id: 'a',
        label: 'Warna lembaran plastik berubah menjadi hitam',
        feedback: 'Salah — celah sambungan memicu kebocoran fisik busa, bukan perubahan warna plastik.',
      },
      {
        id: 'b',
        label: 'Busa cair bertekanan dapat merembes keluar (foam leakage), mengotori fixture, dan menyisakan rongga kurang isi',
        feedback: 'Benar! Tekanan ekspansi busa mendorong cairan keluar dari celah sambungan yang terbuka.',
      },
      {
        id: 'c',
        label: 'Tegangan listrik rumah pelanggan langsung naik',
        feedback: 'Salah — kebocoran celah kabinet tidak menaikkan tegangan listrik rumah.',
      },
      {
        id: 'd',
        label: 'Label kardus packing tercetak miring',
        feedback: 'Salah — masalahnya terjadi langsung di mesin foaming, bukan di printer label packing.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Saat campuran PU mengembang di rongga kabinet, tekanan meningkat. Celah terbuka memicu foam leakage, downtime pembersihan jig, dan cacat insulasi.',
  },
  {
    id: 'q-l1-06-02',
    lessonId: 'l1-06',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa kelengkapan pipa dalam dan jalur kabel wajib diverifikasi saat Pre-Foaming Inspection sebelum kabinet dikirim ke mesin foaming?',
    options: [
      {
        id: 'a',
        label: 'Karena setelah busa PU mengeras, seluruh bagian di dalam dinding terkunci permanen dan sangat sulit diperbaiki',
        feedback: 'Tepat! Foaming adalah titik tidak bisa kembali (point of no return) bagi komponen di balik dinding.',
      },
      {
        id: 'b',
        label: 'Karena kabel hanya dipasang setelah kulkas dikemas kardus',
        feedback: 'Salah — kabel internal harus sudah berada di posisinya sebelum insulasi diisi.',
      },
      {
        id: 'c',
        label: 'Supaya warna outer cabinet menjadi lebih mengilap',
        feedback: 'Salah — verifikasi pra-foaming menjaga kelengkapan fungsi dan mencegah scrap.',
      },
      {
        id: 'd',
        label: 'Agar pintu tidak memerlukan gasket magnet',
        feedback: 'Salah — gasket magnet tetap wajib untuk menjaga kerapatan pintu.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pre-Foaming Inspection berperan sebagai quality gate untuk memastikan tidak ada komponen dalam yang tertinggal atau terjepit sebelum terkunci busa kaku.',
  },
  {
    id: 'q-l1-06-03',
    lessonId: 'l1-06',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Jika jarak rongga antara outer cabinet dan inner liner tidak simetris akibat kabinet baling (twist), apa akibat berantainya?',
    options: [
      {
        id: 'a',
        label: 'Kabinet sulit masuk ke foaming jig, ketebalan insulasi timpang kiri–kanan, dan pintu nanti berisiko tampak miring',
        feedback: 'Benar! Kesikuan kabinet menentukan kemudahan foaming sekaligus kesejajaran tampilan pintu.',
      },
      {
        id: 'b',
        label: 'Daya isap pompa vakum thermoforming otomatis meningkat',
        feedback: 'Salah — cacat kabinet tidak memengaruhi kinerja pompa vakum di jalur plastik.',
      },
      {
        id: 'c',
        label: 'Rotasi FIFO gudang menjadi lebih lambat',
        feedback: 'Salah — twist kabinet adalah masalah dimensi dan kualitas rakit, bukan logistik FIFO.',
      },
      {
        id: 'd',
        label: 'Tidak menimbulkan dampak selama back panel terpasang',
        feedback: 'Salah — kabinet yang tidak siku mengganggu proses foaming hingga pemasangan pintu.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Mating inner–outer yang sejajar dan siku memastikan rongga insulasi seragam, kabinet pas di foaming jig, dan pintu mudah disetel lurus.',
  },

  // ===================== l1-07 — Urethane Foaming (3) =====================
  {
    id: 'q-m01-04',
    lessonId: 'l1-07',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa dampak paling kritis apabila terdapat void (rongga udara kosong) cukup besar di dalam dinding insulasi hasil Urethane Foaming?',
    termNote: 'Void: ruang kosong tanpa busa polyurethane di antara outer cabinet dan inner liner.',
    options: [
      {
        id: 'a',
        label: 'Panas luar lebih mudah merembes masuk sehingga kerja kompresor meningkat dan konsumsi listrik naik',
        feedback: 'Benar! Void membentuk jembatan termal (thermal bridge) dan memicu embun di dinding luar.',
      },
      {
        id: 'b',
        label: 'Warna cat luar kulkas langsung berubah menjadi pudar',
        feedback: 'Salah — void adalah cacat rongga insulasi internal, bukan cacat pigmen cat.',
      },
      {
        id: 'c',
        label: 'Bobot kulkas menjadi dua kali lebih berat dari standar',
        feedback: 'Salah — adanya rongga kosong justru membuat bobot sedikit lebih ringan dari standar.',
      },
      {
        id: 'd',
        label: 'Suara pintu menutup selalu terdengar lebih lembut',
        feedback: 'Salah — void justru memperlemah kekakuan dinding dan mengganggu efisiensi termal.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Busa PU menghambat perpindahan panas dan memperkuat dinding. Rongga kosong (void) memicu kebocoran panas, kondensasi luar, dan boros energi.',
  },
  {
    id: 'q-l1-07-02',
    lessonId: 'l1-07',
    kind: 'Skenario PE',
    prompt:
      'Untuk mengejar target output shift, seorang rekan mengusulkan agar foaming jig dibuka beberapa detik lebih cepat dari waktu curing standar. Mengapa usulan ini tidak tepat?',
    options: [
      {
        id: 'a',
        label: 'Busa yang belum selesai curing akan mengalami post-expansion sehingga dinding menggembung dan rak sulit dipasang',
        feedback: 'Tepat! Memangkas waktu curing justru menaikkan biaya scrap dan deformasi dimensi.',
      },
      {
        id: 'b',
        label: 'Karena membuka jig lebih cepat akan membuat kabel listrik terlepas otomatis',
        feedback: 'Salah — risiko utamanya adalah deformasi akibat tekanan sisa busa yang belum kaku.',
      },
      {
        id: 'c',
        label: 'Usulan tersebut aman selama lubang venting tidak pernah dibersihkan',
        feedback: 'Salah — lubang venting kotor justru memperparah jebakan udara dan void.',
      },
      {
        id: 'd',
        label: 'Waktu curing hanya bersifat hiasan jadwal tanpa pengaruh fisik',
        feedback: 'Salah — curing adalah durasi reaksi kimia agar busa mencapai kekuatan dan dimensi stabil.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Kepatuhan terhadap waktu curing wajib dijaga (zero shortcut curing) demi menjaga dimensional stability kabinet pasca-demolding.',
  },
  {
    id: 'q-l1-07-03',
    lessonId: 'l1-07',
    kind: 'Diagnosis Masalah',
    prompt:
      'Saat uji dingin ditemukan embun lokal di sudut kanan atas kabinet tanpa ada tanda busa bocor di luar. Data awal apa yang paling relevan dikumpulkan PE?',
    options: [
      {
        id: 'a',
        label: 'Nomor jig foaming, tren shot weight (berat tembakan), dan kondisi kebersihan lubang venting area kanan atas',
        feedback: 'Benar! Data per jig membantu mendeteksi apakah terjadi kurang isi (incomplete filling) atau sumbatan venting.',
      },
      {
        id: 'b',
        label: 'Warna tinta printer label dus karton',
        feedback: 'Salah — label dus tidak berhubungan dengan embun lokal pada insulasi kabinet.',
      },
      {
        id: 'c',
        label: 'Jumlah kursi operator di ruang rapat',
        feedback: 'Salah — tidak ada kaitan antara fasilitas ruang rapat dan distribusi busa PU.',
      },
      {
        id: 'd',
        label: 'Kecepatan putaran forklift di gudang barang jadi',
        feedback: 'Salah — embun pada dinding kabinet berkaitan dengan kinerja insulasi di area foaming.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Melacak nomor jig, shot weight, dan kondisi lubang venting memungkinkan tim foaming menemukan akar masalah void secara berbasis data.',
  },

  // ===================== l1-08 — Door Manufacturing (3) =====================
  {
    id: 'q-m01-11',
    lessonId: 'l1-08',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa pintu kulkas (Door Manufacturing) juga umumnya diisi insulasi busa PU seperti kabinet utama?',
    options: [
      {
        id: 'a',
        label: 'Agar pintu menjadi jauh lebih berat dan sulit dibuka anak kecil',
        feedback: 'Salah — tujuan foaming bukan sekadar menambah beban pintu.',
      },
      {
        id: 'b',
        label: 'Karena pintu mencakup luas permukaan depan yang besar sehingga membutuhkan penghambat panas dan kekakuan mekanis',
        feedback: 'Benar! Tanpa insulasi pada pintu, panas mudah masuk dan permukaan depan rentan berembun.',
      },
      {
        id: 'c',
        label: 'Untuk menggantikan kebutuhan kompresor di bagian belakang',
        feedback: 'Salah — insulasi mengurangi kebocoran panas, tetapi siklus pendingin tetap membutuhkan kompresor.',
      },
      {
        id: 'd',
        label: 'Hanya sebagai hiasan warna di balik gasket',
        feedback: 'Salah — busa berada tertutup di dalam rongga pintu, bukan sebagai elemen dekorasi.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Luas permukaan pintu sangat besar; busa PU di dalamnya menjaga kekakuan panel sekaligus mencegah panas ruang luar masuk dan menimbulkan kondensasi.',
  },
  {
    id: 'q-l1-08-02',
    lessonId: 'l1-08',
    kind: 'Diagnosis Masalah',
    prompt:
      'Inspeksi kosmetik menemukan penyok titik halus di posisi yang persis sama pada 10 pintu berturut-turut. Penyebab paling masuk akal adalah?',
    options: [
      {
        id: 'a',
        label: 'Ada kotoran atau sisa busa keras yang menempel di permukaan pelat jig foaming pintu',
        feedback: 'Tepat! Pola lokasi identik mengindikasikan masalah berulang (systematic cause) pada alat/jig.',
      },
      {
        id: 'b',
        label: 'Operator tidak sengaja menjatuhkan setiap pintu di lantai',
        feedback: 'Salah — benturan acak biasanya menimbulkan penyok di lokasi yang berbeda-beda.',
      },
      {
        id: 'c',
        label: 'Nomor seri barcode salah pindai',
        feedback: 'Salah — barcode tidak menyebabkan cekungan fisik berulang di panel depan.',
      },
      {
        id: 'd',
        label: 'Ruang uji kebisingan terlalu sunyi',
        feedback: 'Salah — ruang uji tidak memengaruhi bentuk fisik panel pintu.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Cacat kosmetik yang muncul di titik identik berulang kali hampir selalu bersumber dari kotoran, serpihan, atau kerusakan kecil pada jig foaming pintu.',
  },
  {
    id: 'q-l1-08-03',
    lessonId: 'l1-08',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada tahap Door Manufacturing, fungsi utama komponen door cap (penutup plastik atas dan bawah pintu) adalah?',
    options: [
      {
        id: 'a',
        label: 'Mengunci rangka panel depan–inner door, menyediakan dudukan engsel, dan menahan cairan busa PU saat foaming',
        feedback: 'Benar! Door cap merapikan ujung pintu sekaligus mencegah kebocoran busa ketika injeksi.',
      },
      {
        id: 'b',
        label: 'Memompa refrigeran dari evaporator ke kondensor',
        feedback: 'Salah — tugas memompa refrigeran dilakukan oleh kompresor.',
      },
      {
        id: 'c',
        label: 'Menyaring udara lembap di dalam pipa kapiler',
        feedback: 'Salah — door cap berada di struktur ujung pintu, bukan di sirkuit pipa.',
      },
      {
        id: 'd',
        label: 'Menjadi pengganti kardus saat dikirim ke toko',
        feedback: 'Salah — perlindungan distribusi tetap memakai bantalan dan karton packing.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Door cap menyatukan struktur atas/bawah pintu, menampung lubang engsel, dan menjaga rongga tertutup rapat selama proses foaming pintu.',
  },

  // ===================== l1-09 — Final Assembly (3) =====================
  {
    id: 'q-m01-05',
    lessonId: 'l1-09',
    kind: 'Skenario PE',
    prompt:
      'Selama Final Assembly, pintu kulkas terpasang miring sehingga gasket tidak menempel rapat di satu sudut. Apa risiko langsung bagi kualitas produk?',
    options: [
      {
        id: 'a',
        label: 'Tidak berpengaruh apa-apa selama kompresor menyala',
        feedback: 'Salah — celah udara justru membebani kerja kompresor secara terus-menerus.',
      },
      {
        id: 'b',
        label: 'Udara lembap luar masuk ke ruang dingin sehingga memicu bunga es, kerja kompresor berat, dan pemborosan energi',
        feedback: 'Benar! Kerapatan door gasket sangat vital agar suhu ruang dalam stabil dan hemat listrik.',
      },
      {
        id: 'c',
        label: 'Pipa tembaga kondensor akan otomatis terlepas',
        feedback: 'Salah — kemiringan pintu tidak melepas sambungan pipa di belakang.',
      },
      {
        id: 'd',
        label: 'Kardus kemasan menjadi lebih mudah robek',
        feedback: 'Salah — dampaknya terjadi pada performa termal dan kenyamanan pemakaian kulkas.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Celah kecil pada gasket membiarkan udara hangat dan lembap menyusup masuk, mempercepat bunga es serta meningkatkan konsumsi listrik.',
  },
  {
    id: 'q-l1-09-02',
    lessonId: 'l1-09',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa sirkuit pipa pendingin di Final Assembly wajib ditarik vakum terlebih dahulu sebelum diisi refrigeran?',
    options: [
      {
        id: 'a',
        label: 'Agar udara dan uap air keluar sehingga tidak mengganggu tekanan kerja atau membeku menyumbat pipa kapiler',
        feedback: 'Tepat! Uap air yang tertinggal dapat membeku dan menghentikan sirkulasi refrigeran.',
      },
      {
        id: 'b',
        label: 'Supaya warna panel pintu terlihat lebih mengilap',
        feedback: 'Salah — vakum pipa hanya membersihkan isi sirkuit pendingin.',
      },
      {
        id: 'c',
        label: 'Untuk mengencangkan baut engsel pintu secara otomatis',
        feedback: 'Salah — engsel pintu dipasang dan disetel di pos kerja terpisah.',
      },
      {
        id: 'd',
        label: 'Agar label barcode menempel lebih kuat di karton',
        feedback: 'Salah — vakum tidak berkaitan dengan proses pelabelan packing.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Penarikan vakum membuang udara serta uap air dari pipa sebelum charging agar tekanan kerja stabil dan pipa kapiler tidak tersumbat es.',
  },
  {
    id: 'q-l1-09-03',
    lessonId: 'l1-09',
    kind: 'Skenario PE',
    prompt:
      'Di lini Final Assembly, antrean unit selalu menumpuk di depan stasiun pasang pintu sementara stasiun di hilirnya sering menunggu. Langkah observasi awal PE yang tepat adalah?',
    options: [
      {
        id: 'a',
        label: 'Mengukur waktu tiap elemen kerja dan mengamati apakah jarak ambil pintu atau baut terlalu jauh/sulit dijangkau',
        feedback: 'Benar! Mengurai waktu elemen kerja dan ergonomi membuka peluang keseimbangan lini (line balancing).',
      },
      {
        id: 'b',
        label: 'Meminta operator melewatkan pengecekan kesejajaran pintu agar lebih cepat',
        feedback: 'Salah — mengorbankan pemeriksaan kualitas memicu cacat celah gasket di akhir lini.',
      },
      {
        id: 'c',
        label: 'Menambah kecepatan konveyor utama tanpa memperbaiki hambatan stasiun pasang pintu',
        feedback: 'Salah — mempercepat konveyor justru memperparah penumpukan antrean.',
      },
      {
        id: 'd',
        label: 'Menghapus catatan waktu henti dari papan monitoring',
        feedback: 'Salah — data waktu henti dibutuhkan sebagai dasar analisis perbaikan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Mengamati elemen kerja dan tata letak suplai di stasiun bottleneck membantu PE menyusun usulan penyeimbangan lini tanpa mengorbankan kualitas.',
  },

  // ===================== l1-10 — Quality Control and Testing (3) =====================
  {
    id: 'q-m01-06',
    lessonId: 'l1-10',
    kind: 'Pemahaman Konsep',
    prompt:
      'Berdasarkan dokumentasi uji kualitas publik Panasonic Global, mengapa dilakukan uji distribusi suhu (temperature distribution test) selain sekadar memastikan kulkas terasa dingin?',
    options: [
      {
        id: 'a',
        label: 'Untuk memastikan warna lampu LED kabinet merata',
        feedback: 'Salah — uji distribusi suhu mengukur performa pendinginan, bukan pencahayaan LED.',
      },
      {
        id: 'b',
        label: 'Untuk memastikan seluruh kompartemen stabil sesuai rentang suhu desain, bukan dingin di satu titik saja',
        feedback: 'Benar! Uji ini menilai keseragaman suhu di berbagai area dalam kondisi lingkungan berbeda.',
      },
      {
        id: 'c',
        label: 'Untuk mengukur berat maksimum kardus packing',
        feedback: 'Salah — uji ketahanan unit terkemas terhadap guncangan dilakukan lewat Impact Resistance Test.',
      },
      {
        id: 'd',
        label: 'Untuk menggantikan kebutuhan uji keselamatan listrik',
        feedback: 'Salah — uji keselamatan listrik tetap wajib 100% di lini produksi.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Temperature Distribution Test mengevaluasi kestabilan dan pemerataan dingin di seluruh kompartemen pada kondisi suhu rendah maupun tinggi.',
  },
  {
    id: 'q-l1-10-02',
    lessonId: 'l1-10',
    kind: 'Pemahaman Konsep',
    prompt:
      'Manakah pasangan yang benar dari kelima pengujian kualitas resmi Panasonic Global?',
    options: [
      {
        id: 'a',
        label: 'Operating Noise Test untuk kenyamanan suara, dan Copper Pipe Durability Test untuk mencegah kebocoran akibat getaran',
        feedback: 'Benar! Keduanya bagian dari 5 uji resmi Panasonic Global bersama distribusi suhu, benturan, dan kemiringan.',
      },
      {
        id: 'b',
        label: 'Inclination Test untuk mengukur warna cat, dan Impact Resistance Test untuk mengukur tegangan listrik',
        feedback: 'Salah — Inclination Test mengecek stabilitas anti-guling, sedangkan Impact Resistance mengecek ketahanan benturan kemasan.',
      },
      {
        id: 'c',
        label: 'Temperature Distribution Test untuk mengukur ketebalan dus, dan Noise Test untuk menguji kekuatan engsel',
        feedback: 'Salah — distribusi suhu menilai keseragaman dingin, sedangkan noise test menilai tingkat kebisingan operasi.',
      },
      {
        id: 'd',
        label: 'Kelima pengujian tersebut hanya dilakukan di gudang barang jadi tanpa melibatkan sampel laboratorium',
        feedback: 'Salah — uji keandalan ekstrem dilakukan pada sampel terwakilkan, terpisah dari uji cepat 100% di lini.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Lima uji resmi Panasonic Global meliputi Temperature Distribution, Impact Resistance, Operating Noise, Inclination (Anti-Tipping), dan Copper Pipe Durability Test.',
  },
  {
    id: 'q-l1-10-03',
    lessonId: 'l1-10',
    kind: 'Skenario PE',
    prompt:
      'Satu unit kulkas gagal pada Electrical Safety Check di ujung lini produksi. Tindakan wajib sesuai standar kualitas adalah?',
    options: [
      {
        id: 'a',
        label: 'Tetap mengirim unit ke packing jika tampilan luarnya mulus',
        feedback: 'Salah — tampilan mulus tidak mengurangi bahaya tersengat listrik.',
      },
      {
        id: 'b',
        label: 'Menahan unit di area hold, memperbaiki akar masalah oleh teknisi berwenang, lalu melakukan uji ulang penuh hingga lulus',
        feedback: 'Tepat! Keselamatan listrik 100% tidak boleh dikompromikan atau diloloskan tanpa verifikasi ulang.',
      },
      {
        id: 'c',
        label: 'Mengulangi tes sampai satu kali kebetulan muncul hasil lulus tanpa pemeriksaan',
        feedback: 'Salah — menguji berulang tanpa perbaikan dapat meloloskan cacat berbahaya (false pass).',
      },
      {
        id: 'd',
        label: 'Meminta operator mencatatnya sebagai cacat kosmetik ringan',
        feedback: 'Salah — kegagalan keselamatan listrik adalah cacat kritis keselamatan, bukan kosmetik.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Unit gagal keselamatan listrik wajib ditahan, diperbaiki oleh personel berwenang, dan lulus uji ulang penuh sebelum boleh masuk tahap pengemasan.',
  },

  // ===================== l1-11 — Packaging and Warehouse (3) =====================
  {
    id: 'q-m01-12',
    lessonId: 'l1-11',
    kind: 'Skenario PE',
    prompt:
      'Di tahap Packing dan Warehouse, mengapa kelengkapan label model/nomor seri serta bantalan pelindung kardus tetap menjadi perhatian kualitas penting?',
    options: [
      {
        id: 'a',
        label: 'Karena kerusakan penyok saat transportasi atau salah label pengiriman langsung menurunkan kepuasan pelanggan meski produk lulus uji di pabrik',
        feedback: 'Benar! Kualitas mencakup kondisi produk saat tiba di pembeli serta akurasi identitasnya.',
      },
      {
        id: 'b',
        label: 'Karena bantalan kardus menaikkan kapasitas pendinginan evaporator',
        feedback: 'Salah — bantalan kardus berfungsi meredam guncangan distribusi, bukan mendinginkan.',
      },
      {
        id: 'c',
        label: 'Hanya untuk menambah tinggi tumpukan di gudang',
        feedback: 'Salah — tinggi tumpukan justru harus dibatasi agar karton bawah tidak ringsek.',
      },
      {
        id: 'd',
        label: 'Tidak relevan dengan catatan defect atau keluhan pelanggan',
        feedback: 'Salah — salah kirim dan penyok distribusi termasuk sumber keluhan pasar yang serius.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Kemasan adalah bagian dari perlindungan rekayasa kualitas agar unit yang sudah lulus uji pabrik tiba utuh dan tepat identitasnya di tangan pelanggan.',
  },
  {
    id: 'q-l1-11-02',
    lessonId: 'l1-11',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa fungsi pemindaian cocok silang (barcode matching) antara nomor seri unit kulkas dan label dus karton sebelum dus disegel?',
    options: [
      {
        id: 'a',
        label: 'Memastikan identitas unit dan dus 100% cocok sehingga traceability tetap utuh dari pabrik hingga ke pasar',
        feedback: 'Tepat! Barcode matching mencegah kesalahan label dan memudahkan pelacakan batch bila muncul keluhan.',
      },
      {
        id: 'b',
        label: 'Menambah kecepatan penurunan suhu saat kulkas dinyalakan di toko',
        feedback: 'Salah — barcode hanya menyimpan data identitas produk, bukan memengaruhi performa mesin.',
      },
      {
        id: 'c',
        label: 'Menggantikan fungsi bantalan sudut anti-benturan',
        feedback: 'Salah — perlindungan fisik tetap memerlukan bantalan pelindung dan karton sesuai standar.',
      },
      {
        id: 'd',
        label: 'Memperbolehkan semua model ditumpuk tanpa aturan di satu area',
        feedback: 'Salah — penataan model dan batas tinggi tumpukan tetap wajib ditaati di gudang.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Traceability yang akurat mengharuskan kode model dan nomor seri pada bodi, kartu garansi, dan karton luar selalu sinkron melalui pemindaian scanner.',
  },
  {
    id: 'q-l1-11-03',
    lessonId: 'l1-11',
    kind: 'Pemahaman Konsep',
    prompt:
      'Bagaimana penerapan prinsip FIFO (First-In, First-Out) di gudang barang jadi?',
    options: [
      {
        id: 'a',
        label: 'Unit yang selesai diproduksi paling awal dikirim keluar terlebih dahulu',
        feedback: 'Benar! FIFO menjaga rotasi stok agar tidak ada produk atau kemasan menumpuk terlalu lama.',
      },
      {
        id: 'b',
        label: 'Unit terbaru selalu dikirim duluan sementara stok lama disimpan di sudut belakang',
        feedback: 'Salah — itu metode LIFO yang berisiko membuat stok lama menumpuk dan lembap.',
      },
      {
        id: 'c',
        label: 'Unit dikirim berdasarkan urutan warna paling cerah',
        feedback: 'Salah — FIFO didasarkan pada urutan waktu masuk stok, bukan warna.',
      },
      {
        id: 'd',
        label: 'Gudang tidak perlu mencatat tanggal masuk produksi',
        feedback: 'Salah — rotasi FIFO memerlukan pencatatan urutan waktu masuk/nomor seri yang rapi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Prinsip FIFO memastikan rotasi barang jadi tertib, meminimalkan kerusakan kemasan karena penumpukan lama, dan memudahkan pelacakan usia stok.',
  },
];

import type { KnowledgeQuestion } from '../types';

export const LEVEL_2_QUESTIONS: KnowledgeQuestion[] = [
  // ===================== L2-01: Industrial Machine Fundamentals (3) =====================
  {
    id: 'q-m02-07',
    lessonId: 'l2-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada mesin industri secara umum, tiga subsistem utama yang bekerja bersama mengubah energi menjadi gerakan produksi adalah?',
    options: [
      {
        id: 'a',
        label: 'Input/Sensor, Sistem Kendali (Control), dan Aktuator/Mekanisme Kerja (didukung sumber daya)',
        feedback: 'Benar! Ketiga subsistem inilah yang menghubungkan deteksi kondisi, keputusan logika, dan aksi fisik mesin.',
      },
      {
        id: 'b',
        label: 'Kardus packing, label barcode, dan palet kayu',
        feedback: 'Kurang tepat. Itu merupakan material pengemasan, bukan subsistem penggerak mesin.',
      },
      {
        id: 'c',
        label: 'Monitor komputer, kursi operator, dan kipas angin ruang rapat',
        feedback: 'Kurang tepat. Perangkat tersebut bukan subsistem fungsional inti mesin produksi.',
      },
      {
        id: 'd',
        label: 'Hanya rangka besi tanpa perlu energi maupun sinyal',
        feedback: 'Kurang tepat. Rangka hanya menopang beban dan tidak bisa menghasilkan gerak tanpa penggerak dan kendali.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Mesin otomatis umumnya memiliki elemen input/sensor (mendeteksi kondisi), kendali (memutuskan urutan), dan aktuator/penggerak (melakukan kerja fisik) yang ditenagai sumber energi.',
  },
  {
    id: 'q-m02-08',
    lessonId: 'l2-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa klasifikasi mesin (forming, joining/assembly, material handling, dan inspection/testing) berguna bagi Production Engineer?',
    options: [
      {
        id: 'a',
        label: 'Agar setiap mesin mendapat jadwal perawatan, prioritas KPI, dan kompetensi teknisi yang sesuai karakteristik kerjanya',
        feedback: 'Benar! Klasifikasi fungsi membantu PE memetakan risiko kegagalan dominan dan prioritas PM tiap stasiun.',
      },
      {
        id: 'b',
        label: 'Supaya warna cat semua mesin harus sama',
        feedback: 'Kurang tepat. Klasifikasi fungsi berhubungan dengan kinerja dan risiko teknis, bukan estetika cat.',
      },
      {
        id: 'c',
        label: 'Untuk menghapus kebutuhan dokumentasi downtime',
        feedback: 'Kurang tepat. Pencatatan downtime justru tetap wajib dan menjadi lebih terarah setelah mesin diklasifikasikan.',
      },
      {
        id: 'd',
        label: 'Karena mesin material handling tidak pernah mengalami gangguan',
        feedback: 'Kurang tepat. Konveyor dan alat pemindah juga bisa melambat, selip, atau macet.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Setiap kategori mesin memiliki mode kegagalan dominan dan risiko keselamatan berbeda. Klasifikasi memudahkan penyusunan rencana PM, prioritas stok suku cadang, serta analisis gangguan.',
  },
  {
    id: 'q-l2-01-03',
    lessonId: 'l2-01',
    kind: 'Skenario PE',
    prompt:
      'Sebuah lini memiliki mesin dedicated di jalur tunggal tanpa cadangan paralel. Risiko operasional terbesar apa yang perlu diwaspadai PE?',
    options: [
      {
        id: 'a',
        label: 'Jika mesin tersebut berhenti, seluruh lini hilir ikut kekurangan unit (starvation) sehingga menjadi single point of failure',
        feedback: 'Benar! Tanpa jalur alternatif paralel, gangguan pada mesin dedicated langsung melumpuhkan output akhir.',
      },
      {
        id: 'b',
        label: 'Mesin dedicated tidak bisa digunakan untuk produksi massal',
        feedback: 'Kurang tepat. Mesin dedicated justru dirancang khusus untuk kecepatan tinggi pada produksi massal 1 model.',
      },
      {
        id: 'c',
        label: 'Tooling mesin tidak pernah perlu dirawat atau diganti',
        feedback: 'Kurang tepat. Tooling tetap mengalami keausan dan disesuaikan saat berganti model produk.',
      },
      {
        id: 'd',
        label: 'Waktu siklus mesin dedicated selalu lebih lambat dari pengerjaan manual',
        feedback: 'Kurang tepat. Mesin dedicated umumnya jauh lebih cepat dan konsisten untuk produk bervolume besar.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Mesin dedicated tanpa cadangan paralel berisiko menjadi titik henti tunggal (single point of failure) sehingga harus diberi prioritas Preventive Maintenance paling ketat.',
  },

  // ===================== L2-02: Power Transmission (3) =====================
  {
    id: 'q-m02-01',
    lessonId: 'l2-02',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pada sistem Mechanical Power Transmission, apa akibat yang mungkin terjadi jika sabuk (belt) penggerak conveyor mulai kendur?',
    options: [
      {
        id: 'a',
        label: 'Kecepatan motor listrik otomatis menjadi dua kali lipat',
        feedback: 'Kurang tepat. Sabuk kendur tidak mempercepat putaran motor listrik.',
      },
      {
        id: 'b',
        label: 'Terjadi slip sehingga gerak conveyor tidak stabil, Cycle Time membengkak, dan keausan sabuk meningkat',
        feedback: 'Benar! Hilangnya gesekan menyebabkan transfer daya tidak penuh (slip), suara decit, dan laju konveyor melambat.',
      },
      {
        id: 'c',
        label: 'Sensor photoelektrik otomatis berganti menjadi sensor induktif',
        feedback: 'Kurang tepat. Jenis sensor tidak berubah karena sabuk konveyor kendur.',
      },
      {
        id: 'd',
        label: 'Tekanan udara pneumatik turun drastis',
        feedback: 'Kurang tepat. Sabuk konveyor berada di sistem transmisi mekanis, bukan jalur udara bertekanan.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Ketegangan belt yang kurang menyebabkan kehilangan transfer daya (slip). Akibatnya kecepatan linear melambat, muncul bunyi decit/panas, dan jadwal siklus lini terganggu.',
  },
  {
    id: 'q-l2-02-02',
    lessonId: 'l2-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa gearbox (speed reducer) hampir selalu dipasang di antara motor listrik dan konveyor beban berat?',
    options: [
      {
        id: 'a',
        label: 'Untuk menaikkan kecepatan putar (RPM) dan menurunkan torsi dorong',
        feedback: 'Kurang tepat. Itu kebalikan dari fungsi speed reducer.',
      },
      {
        id: 'b',
        label: 'Untuk menurunkan kecepatan putar (RPM) tinggi dari motor agar torsi dorong meningkat sesuai beban',
        feedback: 'Benar! Gearbox menukar putaran cepat (RPM) menjadi kekuatan putar (Torsi) yang dibutuhkan beban berat.',
      },
      {
        id: 'c',
        label: 'Untuk menggantikan kebutuhan listrik pada motor AC',
        feedback: 'Kurang tepat. Gearbox adalah transmisi mekanis dan tetap membutuhkan tenaga dari motor.',
      },
      {
        id: 'd',
        label: 'Untuk mengubah arus AC menjadi udara bertekanan',
        feedback: 'Kurang tepat. Itu tugas kompresor, bukan gearbox.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Motor listrik umumnya berputar cepat namun torsinya relatif kecil. Gearbox dengan rasio reduksi menurunkan RPM sekaligus melipatgandakan torsi output.',
  },
  {
    id: 'q-l2-02-03',
    lessonId: 'l2-02',
    kind: 'Diagnosis Masalah',
    prompt:
      'Saat mengamati konveyor dari luar guard, terdengar bunyi geram kasar dan terasa panas di rumah poros (shaft). Gejala awal komponen mana yang paling masuk akal?',
    options: [
      {
        id: 'a',
        label: 'Bearing kering pelumas atau mulai aus sehingga gesekan meningkat',
        feedback: 'Benar! Bunyi kasar, getaran, dan panas di rumah poros adalah tanda dini klasik kerusakan bearing.',
      },
      {
        id: 'b',
        label: 'Bahasa program PLC berubah sendiri',
        feedback: 'Kurang tepat. Program PLC tidak menimbulkan suara geram atau panas mekanis pada rumah poros.',
      },
      {
        id: 'c',
        label: 'Layar HMI terlalu redup',
        feedback: 'Kurang tepat. Kecerahan HMI tidak memengaruhi gesekan poros konveyor.',
      },
      {
        id: 'd',
        label: 'Stok kardus di gudang sedang penuh',
        feedback: 'Kurang tepat. Itu isu penyimpanan, bukan sumber panas pada poros mesin.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Bearing berfungsi menekan gesekan poros berputar. Jika pelumasan terlewat atau bearing aus, gesekan naik memicu suara kasar, panas, hingga risiko macet mendadak.',
  },

  // ===================== L2-03: Electric Motors (3) =====================
  {
    id: 'q-m02-09',
    lessonId: 'l2-03',
    kind: 'Diagnosis Masalah',
    prompt:
      'Motor listrik penggerak conveyor tiba-tiba berhenti dan HMI menunjukkan indikasi overload trip. Apa kemungkinan penyebab logis yang perlu dicatat untuk diinvestigasi teknisi berwenang?',
    options: [
      {
        id: 'a',
        label: 'Beban mekanis meningkat (mis. benda macet, bearing seret, gesekan berlebih) sehingga arus motor melampaui batas aman',
        feedback: 'Benar! Hambatan mekanis memaksa motor menarik arus berlebih hingga proteksi overload memutus daya.',
      },
      {
        id: 'b',
        label: 'Lampu indikator ruangan terlalu redup',
        feedback: 'Kurang tepat. Pencahayaan ruang kerja tidak memicu arus lebih pada gulungan motor.',
      },
      {
        id: 'c',
        label: 'Jumlah operator sedang berkurang di jam istirahat',
        feedback: 'Kurang tepat. Jumlah operator tidak menaikkan arus listrik motor saat beban normal.',
      },
      {
        id: 'd',
        label: 'Sensor suhu ruangan menunjukkan angka normal',
        feedback: 'Kurang tepat. Suhu ruangan normal bukan penyebab motor mengalami overload trip.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Proteksi overload memutus arus untuk melindungi lilitan motor dari panas berlebih. Kenaikan arus sering dipicu hambatan mekanis seperti jamming atau keausan bearing — bukan sekadar masalah tombol.',
  },
  {
    id: 'q-l2-03-02',
    lessonId: 'l2-03',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa fungsi utama VFD / Inverter pada sistem penggerak motor induksi AC di konveyor perakitan?',
    options: [
      {
        id: 'a',
        label: 'Mengatur frekuensi listrik agar kecepatan motor bisa disesuaikan secara halus (soft start/stop)',
        feedback: 'Benar! VFD memungkinkan penyesuaian kecepatan dan mengurangi hentakan awal tanpa bongkar puli.',
      },
      {
        id: 'b',
        label: 'Menyaring air dan debu dari udara kompresor',
        feedback: 'Kurang tepat. Itu fungsi filter pada unit FRL sistem pneumatik.',
      },
      {
        id: 'c',
        label: 'Menggantikan fungsi pagar pengaman mekanis',
        feedback: 'Kurang tepat. VFD bukan pengganti safety guard atau interlock.',
      },
      {
        id: 'd',
        label: 'Mengunci pintu panel secara otomatis saat listrik mati',
        feedback: 'Kurang tepat. VFD adalah pengatur frekuensi/kecepatan motor.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'VFD (Variable Frequency Drive) mengubah frekuensi suplai listrik menuju stator motor AC sehingga kecepatan dapat diatur mulus sesuai irama produksi.',
  },
  {
    id: 'q-l2-03-03',
    lessonId: 'l2-03',
    kind: 'Skenario PE',
    prompt:
      'Motor konveyor dua kali trip overload di jam sibuk. Mengapa menaikkan setelan batas arus Overload Relay adalah solusi yang salah?',
    options: [
      {
        id: 'a',
        label: 'Karena menghilangkan perlindungan termal sehingga lilitan motor berisiko panas berlebih dan terbakar',
        feedback: 'Benar! Overload relay melindungi motor; akar hambatan mekanis harus diperiksa teknisi, bukan diakali.',
      },
      {
        id: 'b',
        label: 'Karena motor akan langsung berputar ke arah sebaliknya',
        feedback: 'Kurang tepat. Batas arus overload tidak membalik arah putaran motor.',
      },
      {
        id: 'c',
        label: 'Karena kecepatan konveyor otomatis menjadi nol',
        feedback: 'Kurang tepat. Justru bahayanya motor tetap dipaksa berjalan saat arus sudah terlalu tinggi.',
      },
      {
        id: 'd',
        label: 'Karena Overload Relay hanya bertugas menghidupkan lampu penerangan',
        feedback: 'Kurang tepat. Overload Relay adalah pelindung beban lebih motor listrik.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Overload trip merupakan sinyal peringatan bahwa motor menarik arus berbahaya. Mengecek beban mekanis dan pendinginan motor adalah langkah wajib sebelum menjalankan ulang.',
  },

  // ===================== L2-04: Pneumatic Systems (3) =====================
  {
    id: 'q-m02-02',
    lessonId: 'l2-04',
    kind: 'Diagnosis Masalah',
    prompt:
      'Silinder pneumatik pada mekanisme stopper mendadak bergerak lebih lambat dibanding kemarin. Gejala pertama apa yang paling masuk akal diamati dari luar area aman?',
    options: [
      {
        id: 'a',
        label: 'Membaca indikator tekanan pada unit FRL serta mendengarkan apakah ada suara desis kebocoran udara',
        feedback: 'Benar! Penurunan tekanan akibat bocor atau filter kotor adalah penyebab paling sering silinder melambat.',
      },
      {
        id: 'b',
        label: 'Membuka panel PLC dan menghapus program ladder',
        feedback: 'Salah dan di luar wewenang! Menghapus program PLC tidak memperbaiki tekanan udara.',
      },
      {
        id: 'c',
        label: 'Memukul bodi silinder dengan palu karet agar cepat bergerak',
        feedback: 'Tidak aman! Memukul silinder dapat merusak batang piston dan menimbulkan cedera.',
      },
      {
        id: 'd',
        label: 'Menambahkan oli hidrolik ke selang udara bertekanan',
        feedback: 'Salah! Jalur pneumatik menggunakan udara kering bersih, bukan oli hidrolik.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Penurunan tekanan suplai udara (mis. filter FRL kotor atau kebocoran selang/fitting) adalah penyebab umum gerak silinder melambat. Intern cukup mengamati pengukur tekanan/suara dari zona aman dan melaporkannya.',
  },
  {
    id: 'q-l2-04-02',
    lessonId: 'l2-04',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa fungsi rangkaian unit FRL (Filter–Regulator–Lubricator) sebelum udara kompresor masuk ke katup 5/2 dan silinder?',
    options: [
      {
        id: 'a',
        label: 'Menyaring air/debu, menstabilkan tekanan kerja, dan memberi pelumasan kabut bila diperlukan',
        feedback: 'Benar! Udara kering, bersih, dan stabil mencegah karat, katup lengket, serta kerusakan seal.',
      },
      {
        id: 'b',
        label: 'Mengubah udara bertekanan menjadi listrik 24V DC',
        feedback: 'Kurang tepat. FRL tidak menghasilkan energi listrik.',
      },
      {
        id: 'c',
        label: 'Menaikkan suhu udara agar silinder lebih panas',
        feedback: 'Kurang tepat. Panas dan kelembapan justru menurunkan umur seal pneumatik.',
      },
      {
        id: 'd',
        label: 'Menyimpan kode alarm mesin seperti HMI',
        feedback: 'Kurang tepat. Pencatatan alarm adalah fungsi HMI/PLC, bukan unit FRL.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Unit FRL menyiapkan udara bertekanan yang bersih dari kotoran/air kondensasi serta menjaga tekanan kerja stabil sebelum menggerakkan katup dan silinder.',
  },
  {
    id: 'q-l2-04-03',
    lessonId: 'l2-04',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa kebocoran kecil udara pneumatik (desis ringan di sambungan selang) tetap wajib dilaporkan meski mesin masih berjalan?',
    options: [
      {
        id: 'a',
        label: 'Karena memboroskan listrik kompresor terus-menerus dan dapat menurunkan tekanan efektif yang memperlambat cycle time',
        feedback: 'Benar! Kebocoran udara berlangsung 24 jam dan menggerogoti efisiensi energi serta kestabilan tekanan lini.',
      },
      {
        id: 'b',
        label: 'Karena suara desis akan membuat lantai pabrik langsung licin',
        feedback: 'Kurang tepat. Lantai licin adalah risiko kebocoran oli hidrolik, bukan udara pneumatik.',
      },
      {
        id: 'c',
        label: 'Karena udara bocor otomatis mengubah PLC menjadi open-loop',
        feedback: 'Kurang tepat. Kebocoran fisik tidak mengubah struktur logika kendali PLC.',
      },
      {
        id: 'd',
        label: 'Sebenarnya tidak ada dampaknya sama sekali jika tekanan masih di atas 1 bar',
        feedback: 'Kurang tepat. Penurunan tekanan bahkan sedikit saja sudah dapat memperlambat aktuator dan membebani kompresor.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Udara terkompresi adalah utilitas berbiaya listrik tinggi. Kebocoran kecil di banyak titik menciptakan kerugian energi besar dan ketidakstabilan waktu gerak silinder.',
  },

  // ===================== L2-05: Hydraulic Systems (3) =====================
  {
    id: 'q-m02-03',
    lessonId: 'l2-05',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa sistem Hidrolik lebih dipilih dibanding Pneumatik ketika mesin membutuhkan gaya tekan sangat besar dan gerakan stabil?',
    options: [
      {
        id: 'a',
        label: 'Karena oli hidrolik hampir tidak termampatkan (incompressible) sehingga mampu mempertahankan gaya besar',
        feedback: 'Benar! Sifat cairan tak termampatkan membuat hidrolik sanggup bekerja di tekanan tinggi dengan posisi sangat kokoh.',
      },
      {
        id: 'b',
        label: 'Karena sistem hidrolik tidak pernah membutuhkan pipa atau selang',
        feedback: 'Kurang tepat. Hidrolik justru memakai selang/pipa tekanan tinggi tertutup.',
      },
      {
        id: 'c',
        label: 'Karena oli selalu lebih bersih dari udara bila terjadi kebocoran',
        feedback: 'Kurang tepat. Kebocoran oli membuat lantai licin dan berbahaya.',
      },
      {
        id: 'd',
        label: 'Karena hidrolik tidak memerlukan pompa maupun listrik',
        feedback: 'Kurang tepat. Sistem hidrolik membutuhkan pompa berpenggerak motor untuk menghasilkan aliran bertekanan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sifat fluida cair yang tidak termampatkan membuat sistem hidrolik sanggup menghasilkan gaya tekan tinggi dan posisi lebih stabil, meski memerlukan manajemen kebocoran dan keselamatan tekanan tinggi.',
  },
  {
    id: 'q-l2-05-02',
    lessonId: 'l2-05',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa yang berisiko terjadi jika sebuah sistem hidrolik tidak memiliki Relief Valve ketika silinder mengalami kemacetan total?',
    options: [
      {
        id: 'a',
        label: 'Pompa terus mendorong oli ke ruang tertutup sehingga tekanan melonjak tanpa batas hingga selang atau komponen pecah',
        feedback: 'Benar! Relief valve wajib membuang oli kembali ke tangki saat tekanan melewati batas aman.',
      },
      {
        id: 'b',
        label: 'Oli otomatis berubah menjadi udara bertekanan bersih',
        feedback: 'Kurang tepat. Fluida cair tidak berubah menjadi udara hanya karena macet.',
      },
      {
        id: 'c',
        label: 'Pompa berhenti sendiri tanpa butuh katup pengaman',
        feedback: 'Kurang tepat. Pompa tetap memompa selama motor berputar sehingga butuh jalur bypass pengaman.',
      },
      {
        id: 'd',
        label: 'Gaya tekan turun ke nol seketika',
        feedback: 'Kurang tepat. Yang terjadi justru lonjakan tekanan berbahaya.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Relief valve membatasi tekanan maksimum dengan mengalihkan oli berlebih kembali ke tangki (reservoir) agar tidak merusak selang, pompa, atau silinder.',
  },
  {
    id: 'q-l2-05-03',
    lessonId: 'l2-05',
    kind: 'Skenario PE',
    prompt:
      'Saat menemukan rembesan oli di sekitar selang mesin hidrolik bertekanan, tindakan mana yang paling aman?',
    options: [
      {
        id: 'a',
        label: 'Meraba langsung selang dengan jari tangan kosong untuk memastikan titik bocornya',
        feedback: 'Sangat berbahaya! Semburan oli bertekanan tinggi dapat menembus kulit dan menyebabkan cedera serius.',
      },
      {
        id: 'b',
        label: 'Menandai area risiko licin, tidak menyentuh selang bertekanan, mencatat lokasi/waktu, dan segera melapor ke supervisor/maintenance',
        feedback: 'Benar! Itu menjaga keselamatan diri dari tekanan tinggi sekaligus mencegah rekan lain terpeleset.',
      },
      {
        id: 'c',
        label: 'Membungkus selang yang bocor memakai lakban biasa sambil mesin berjalan',
        feedback: 'Tidak aman! Tekanan hidrolik sangat tinggi dan hanya boleh diperbaiki setelah diisolasi teknisi berwenang.',
      },
      {
        id: 'd',
        label: 'Membiarkannya saja karena tetesan oli sedikit tidak berpengaruh',
        feedback: 'Kurang tepat. Tetesan oli sekecil apa pun adalah bahaya terpeleset dan indikasi awal kerusakan seal.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Kebocoran hidrolik memiliki dua risiko utama sekaligus: bahaya terpeleset dan bahaya penetrasi semburan oli bertekanan tinggi.',
  },

  // ===================== L2-06: Sensors and Actuators (3) =====================
  {
    id: 'q-m02-04',
    lessonId: 'l2-06',
    kind: 'Diagnosis Masalah',
    prompt:
      'Sebuah stasiun menggunakan sensor induktif (proximity) untuk mendeteksi keberadaan bodi plastik ABS. Mengapa sensor tersebut terus gagal mendeteksi?',
    termNote: 'Sensor Induktif: umumnya hanya mendeteksi benda logam.',
    options: [
      {
        id: 'a',
        label: 'Karena sensor induktif dirancang untuk objek logam, bukan plastik non-logam',
        feedback: 'Benar! Untuk plastik atau karton dibutuhkan sensor photoelectric atau capacitive proximity.',
      },
      {
        id: 'b',
        label: 'Karena conveyor bergerak terlalu pelan',
        feedback: 'Kurang tepat. Kecepatan lambat bukan alasan sensor induktif gagal membaca plastik.',
      },
      {
        id: 'c',
        label: 'Karena warna ruangan pabrik terlalu terang',
        feedback: 'Kurang tepat. Sensor induktif bekerja memakai medan elektromagnetik, bukan berkas cahaya.',
      },
      {
        id: 'd',
        label: 'Karena tegangan baterai HMI habis',
        feedback: 'Kurang tepat. Pemilihan prinsip sensor terhadap material adalah penyebab utamanya.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sensor proximity induktif memanfaatkan medan elektromagnetik untuk mendeteksi logam. Untuk material plastik seperti Inner Liner, umumnya digunakan sensor photoelektrik atau kapasitif.',
  },
  {
    id: 'q-l2-06-02',
    lessonId: 'l2-06',
    kind: 'Pemahaman Konsep',
    prompt:
      'Manakah pasangan yang tepat antara perangkat Input (Sensor) dan Output (Aktuator) di stasiun konveyor?',
    options: [
      {
        id: 'a',
        label: 'Input: Photoelectric Sensor; Output: Silinder Pneumatik & Motor Konveyor',
        feedback: 'Benar! Sensor membaca kondisi fisik menjadi sinyal, sedangkan silinder/motor menghasilkan gerak nyata.',
      },
      {
        id: 'b',
        label: 'Input: Motor Konveyor; Output: Limit Switch',
        feedback: 'Terbalik! Limit switch adalah saklar input posisi, sedangkan motor adalah aktuator output.',
      },
      {
        id: 'c',
        label: 'Input: Lampu Andon; Output: Inductive Proximity',
        feedback: 'Terbalik! Sensor proximity adalah input, sedangkan lampu Andon adalah indikator output.',
      },
      {
        id: 'd',
        label: 'Input: Katup Solenoid; Output: Reed Switch',
        feedback: 'Terbalik! Katup solenoid adalah aktuator output; reed switch mendeteksi posisi piston sebagai input.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sensor bertindak sebagai indra penerima kondisi fisik (Input), sedangkan aktuator bertindak sebagai otot/penanda yang mengeksekusi perintah (Output).',
  },
  {
    id: 'q-l2-06-03',
    lessonId: 'l2-06',
    kind: 'Diagnosis Masalah',
    prompt:
      'Di jalur packing, secara fisik hanya 100 dus yang lewat, tetapi counter layar mencatat 115 dus. Pemeriksaan cepat apa yang paling membantu dari luar zona aman?',
    options: [
      {
        id: 'a',
        label: 'Mengamati apakah lampu LED indikator sensor photoelectric berkedip dua kali saat satu dus melintas (double-count)',
        feedback: 'Benar! Celah pita atau pantulan permukaan sering membuat LED sensor berkedip ganda dan menggelembungkan hitungan.',
      },
      {
        id: 'b',
        label: 'Mengganti semua motor konveyor baru',
        feedback: 'Kurang tepat. Masalah penghitungan ganda berasal dari deteksi sensor, bukan motor penggerak.',
      },
      {
        id: 'c',
        label: 'Mengurangi secara manual 15 dus tanpa mengecek penyebabnya',
        feedback: 'Kurang tepat. Manipulasi angka tidak memperbaiki kesalahan deteksi sensor yang akan terus berulang.',
      },
      {
        id: 'd',
        label: 'Menutup lensa sensor photoelectric dengan lakban',
        feedback: 'Salah! Menutup lensa justru membuat sensor tidak bisa mendeteksi dus sama sekali.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Lampu LED indikator pada bodi sensor memberi bukti instan apakah terjadi double-trigger akibat pantulan, debu, sudut miring, atau celah kemasan.',
  },

  // ===================== L2-07: PLC Fundamentals (3) =====================
  {
    id: 'q-m02-05',
    lessonId: 'l2-07',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam satu siklus scan PLC standar, urutan proses yang benar adalah?',
    options: [
      {
        id: 'a',
        label: 'Update Output → Eksekusi Logika → Baca Input',
        feedback: 'Kurang tepat. PLC tidak mungkin memperbarui output sebelum membaca status input terbaru.',
      },
      {
        id: 'b',
        label: 'Baca Input → Eksekusi Logika → Update Output',
        feedback: 'Benar! Siklus ini berjalan berulang dalam milidetik agar keputusan kontrol konsisten dan deterministik.',
      },
      {
        id: 'c',
        label: 'Eksekusi Logika → Update Output → Hapus Input',
        feedback: 'Kurang tepat. Input tidak dihapus, melainkan dibaca di awal siklus.',
      },
      {
        id: 'd',
        label: 'Reset Alarm → Matikan Power → Baca Sensor',
        feedback: 'Kurang tepat. Mematikan power justru menghentikan operasi PLC.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'PLC bekerja berulang secara cepat (scan cycle): membaca status seluruh input sensor, menjalankan program logika (mis. Ladder Diagram IEC 61131-3), lalu memperbarui status output aktuator.',
  },
  {
    id: 'q-l2-07-02',
    lessonId: 'l2-07',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada Ladder Diagram (IEC 61131-3), kontak syarat yang disusun seri merepresentasikan logika apa, dan mengapa tombol E-Stop umumnya memakai kontak NC?',
    options: [
      {
        id: 'a',
        label: 'Seri = AND; kontak NC membuat rangkaian fail-safe sehingga kabel putus otomatis menghentikan mesin',
        feedback: 'Benar! Semua syarat seri wajib TRUE agar output ON, dan kontak NC memastikan putusnya kabel memutus izin jalan.',
      },
      {
        id: 'b',
        label: 'Seri = OR; kontak NC dipakai supaya mesin tetap jalan saat kabel putus',
        feedback: 'Kurang tepat. Seri adalah AND (bukan OR), dan mesin wajib berhenti aman saat kabel E-Stop putus.',
      },
      {
        id: 'c',
        label: 'Seri = NOT; kontak NC hanya digunakan untuk menghemat lampu panel',
        feedback: 'Kurang tepat. Kontak NC pada E-Stop dirancang demi prinsip fail-safe keselamatan.',
      },
      {
        id: 'd',
        label: 'Seri = XOR; E-Stop selalu memakai kontak Normally Open (NO)',
        feedback: 'Kurang tepat. Jika E-Stop memakai NO dan kabelnya putus, tombol darurat justru gagal mematikan mesin.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Di Ladder Diagram, susunan seri = AND dan paralel = OR. Memakai kontak NC (Normally Closed) pada Stop/E-Stop menjamin prinsip fail-safe ketika kabel terputus.',
  },
  {
    id: 'q-l2-07-03',
    lessonId: 'l2-07',
    kind: 'Skenario PE',
    prompt:
      'Setelah istirahat siang, mesin tidak mau Start meski tombol hijau ditekan dan tidak ada bunyi rusak (interlock hold). Langkah awal mana yang paling tepat?',
    options: [
      {
        id: 'a',
        label: 'Membongkar panel PLC untuk langsung mengganti modul CPU',
        feedback: 'Kurang tepat dan melampaui wewenang. Mayoritas interlock hold berasal dari syarat sensor/guard lapangan, bukan CPU rusak.',
      },
      {
        id: 'b',
        label: 'Mengecek bersama operator syarat umum di luar panel (E-Stop, pintu guard, tekanan FRL) dan membaca pesan HMI',
        feedback: 'Benar! Jika satu syarat AND masih bernilai FALSE, HMI dan cek visual aman akan cepat menunjukkannya.',
      },
      {
        id: 'c',
        label: 'Mengedit program Ladder agar semua syarat keselamatan dihapus',
        feedback: 'Dilarang fatal! Menghapus interlock membahayakan nyawa operator.',
      },
      {
        id: 'd',
        label: 'Memukul tombol Start lebih keras sampai mesin jalan',
        feedback: 'Kurang tepat. Masalahnya ada pada logika syarat input yang belum terpenuhi.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Pada interlock hold, mesin sengaja menunggu satu syarat input bernilai TRUE. Pemeriksaan aman terhadap E-Stop, guard, tekanan FRL, dan pesan HMI jauh lebih cepat dan aman.',
  },

  // ===================== L2-08: HMI Fundamentals (3) =====================
  {
    id: 'q-m02-10',
    lessonId: 'l2-08',
    kind: 'Skenario PE',
    prompt:
      'Operator sering langsung menekan tombol Acknowledge / Reset pada alarm HMI tanpa membaca kode pesannya agar mesin cepat jalan lagi. Risiko bagi evaluasi PE adalah?',
    options: [
      {
        id: 'a',
        label: 'Data frekuensi dan kode alarm hilang dari perhatian sehingga akar penyebab gangguan berulang sulit ditemukan',
        feedback: 'Benar! Minor stop berulang akan terus terjadi dan berisiko berkembang menjadi breakdown mahal.',
      },
      {
        id: 'b',
        label: 'Layar HMI otomatis menjadi lebih cerah',
        feedback: 'Kurang tepat. Menekan Reset tidak memengaruhi kecerahan fisik layar HMI.',
      },
      {
        id: 'c',
        label: 'Waktu siklus mesin langsung turun setengahnya',
        feedback: 'Kurang tepat. Reset berulang justru menambah waktu henti kecil (minor stop).',
      },
      {
        id: 'd',
        label: 'Tidak ada risiko selama mesin mau hidup kembali',
        feedback: 'Kurang tepat. Alarm adalah sinyal dini kondisi abnormal yang wajib ditelusuri.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Alarm HMI adalah petunjuk dini kondisi abnormal. Mereset berulang tanpa mencatat atau mengevaluasi tren Alarm Pareto dapat mengubah gangguan ringan (minor stop) menjadi breakdown parah.',
  },
  {
    id: 'q-l2-08-02',
    lessonId: 'l2-08',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan utama antara status Warning (kuning) dan Fault (merah) pada layar HMI, serta apa arti tombol Acknowledge?',
    options: [
      {
        id: 'a',
        label: 'Warning = gejala dini saat mesin masih jalan, Fault = henti gangguan; Acknowledge hanya tanda peringatan sudah dibaca',
        feedback: 'Benar! Merespons Warning mencegah henti merah, dan Acknowledge tidak memperbaiki masalah fisiknya.',
      },
      {
        id: 'b',
        label: 'Warning berarti mesin sudah rusak permanen; Acknowledge otomatis mengganti sensor',
        feedback: 'Kurang tepat. Acknowledge hanyalah konfirmasi tampilan, bukan perbaikan fisik.',
      },
      {
        id: 'c',
        label: 'Fault hanya hiasan layar dan tidak menghentikan mesin',
        feedback: 'Kurang tepat. Status Fault merah menandakan mesin berhenti karena gangguan atau interlock.',
      },
      {
        id: 'd',
        label: 'Warning dan Fault memiliki arti yang sama persis',
        feedback: 'Kurang tepat. Keduanya dibedakan agar operator dapat menangkap peringatan dini sebelum terjadi henti total.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Status Warning memberi kesempatan pencegahan dini sebelum berubah menjadi Fault stop. Acknowledge hanya menandakan alarm sudah diketahui, bukan telah terselesaikan.',
  },
  {
    id: 'q-l2-08-03',
    lessonId: 'l2-08',
    kind: 'Skenario PE',
    prompt:
      'Mengapa layar HMI di lantai pabrik memisahkan hak akses (role-based access) antara level Operator, Teknisi, dan Engineer?',
    options: [
      {
        id: 'a',
        label: 'Untuk mencegah perubahan parameter kritis atau resep secara tidak sengaja oleh pengguna yang tidak berwenang',
        feedback: 'Benar! Pemisahan hak akses menjaga stabilitas kualitas, keamanan operasi, dan integritas setelan mesin.',
      },
      {
        id: 'b',
        label: 'Agar Operator tidak bisa melihat angka output shiftnya sendiri',
        feedback: 'Kurang tepat. Operator tetap melihat status jalan, output, dan pesan alarm di layar utamanya.',
      },
      {
        id: 'c',
        label: 'Supaya layar HMI tidak membutuhkan listrik cadangan',
        feedback: 'Kurang tepat. Hak akses perangkat lunak tidak terkait suplai listrik layar.',
      },
      {
        id: 'd',
        label: 'Untuk menghilangkan kebutuhan pelatihan operator baru',
        feedback: 'Kurang tepat. Pelatihan standar kerja tetap wajib meski menu HMI diproteksi password.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pemisahan hak akses melindungi parameter kritis produksi dan keselamatan dari salah tekan atau pengubahan tanpa otorisasi.',
  },

  // ===================== L2-09: Industrial Automation (3) =====================
  {
    id: 'q-m02-11',
    lessonId: 'l2-09',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan utama antara sistem kendali Open-Loop dan Closed-Loop?',
    options: [
      {
        id: 'a',
        label: 'Closed-Loop menggunakan umpan balik sensor untuk membandingkan hasil aktual dengan target dan mengoreksi output; Open-Loop tidak',
        feedback: 'Benar! Feedback sensor membuat closed-loop mampu menjaga kestabilan meski beban atau lingkungan berubah.',
      },
      {
        id: 'b',
        label: 'Open-Loop selalu menggunakan PLC mahal, sedangkan Closed-Loop murni manual',
        feedback: 'Kurang tepat. Justru closed-loop memanfaatkan umpan balik sensor dan kendali korektif.',
      },
      {
        id: 'c',
        label: 'Closed-Loop hanya dipakai untuk lampu penerangan ruangan',
        feedback: 'Kurang tepat. Closed-loop dipakai luas pada kontrol suhu heater, tekanan, dan posisi presisi.',
      },
      {
        id: 'd',
        label: 'Tidak ada perbedaan fungsi antara keduanya',
        feedback: 'Kurang tepat. Keberadaan jalur umpan balik (feedback) adalah pembeda fundamentalnya.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Sistem closed-loop mengukur kondisi aktual (mis. suhu pemanas atau posisi) lalu memberi umpan balik agar pengendali menyesuaikan output secara otomatis hingga mendekati setpoint.',
  },
  {
    id: 'q-l2-09-02',
    lessonId: 'l2-09',
    kind: 'Pemahaman Konsep',
    prompt:
      'Urutan 3 lapisan arsitektur otomasi pabrik dari yang paling dekat dengan produk fisik hingga yang memvisualisasikan data adalah?',
    options: [
      {
        id: 'a',
        label: 'Field Layer (sensor/aktuator) → Control Layer (PLC/VFD) → Monitoring Layer (HMI/dashboard)',
        feedback: 'Benar! Sinyal naik dari perangkat lapangan ke pengendali lalu dirangkum pada lapisan monitoring.',
      },
      {
        id: 'b',
        label: 'Monitoring Layer → Field Layer → Control Layer',
        feedback: 'Kurang tepat. Dashboard monitoring berada di puncak aliran informasi, bukan langsung menyentuh material.',
      },
      {
        id: 'c',
        label: 'Control Layer → Monitoring Layer → Field Layer',
        feedback: 'Kurang tepat. PLC menerima sinyal langsung dari Field Layer sebelum mengirimnya ke Monitoring Layer.',
      },
      {
        id: 'd',
        label: 'Field Layer → Gudang → Kantin',
        feedback: 'Kurang tepat. Itu bukan lapisan arsitektur kendali otomasi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Arsitektur sederhana 3 lapisan memudahkan pelacakan: Field (fisik), Control (keputusan milidetik), dan Monitoring (visualisasi & data evaluasi).',
  },
  {
    id: 'q-l2-09-03',
    lessonId: 'l2-09',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa risiko jika proses pemanasan atau penjepitan kritis hanya menggunakan kendali Open-Loop berbasis timer tanpa sensor konfirmasi?',
    options: [
      {
        id: 'a',
        label: 'Ketika tekanan udara atau beban berubah, langkah berikutnya terlanjur jalan sebelum kondisi target tercapai sehingga memicu cacat',
        feedback: 'Benar! Tanpa umpan balik sensor, sistem tidak sadar bahwa hasil aktualnya sudah melenceng.',
      },
      {
        id: 'b',
        label: 'Mesin otomatis menjadi lebih akurat dibanding closed-loop',
        feedback: 'Kurang tepat. Tanpa feedback, perubahan kondisi lingkungan tidak bisa dikoreksi otomatis.',
      },
      {
        id: 'c',
        label: 'Data dashboard monitoring selalu 100% bebas selisih',
        feedback: 'Kurang tepat. Justru ketiadaan sensor umpan balik membuat penyimpangan tidak terdeteksi.',
      },
      {
        id: 'd',
        label: 'Tidak ada risiko apa pun selama timer disetel angka bulat',
        feedback: 'Kurang tepat. Timer tetap berjalan habis meski komponen fisik belum siap atau suhu kurang.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pada proses yang sensitif terhadap variasi beban/tekanan/suhu, kendali open-loop rentan menghasilkan produk cacat karena tidak memverifikasi kondisi aktual.',
  },

  // ===================== L2-10: Machine Safety (3) =====================
  {
    id: 'q-m02-06',
    lessonId: 'l2-10',
    kind: 'Skenario PE',
    prompt:
      'Saat mengobservasi area mesin, Anda melihat pintu pengaman (safety guard) diganjal agar mesin tetap bisa jalan saat pintu terbuka. Apa arti prinsip zero bypass dan tindakan Anda?',
    options: [
      {
        id: 'a',
        label: 'Biarkan saja selama operator berpengalaman dan target tercapai',
        feedback: 'Salah fatal! Pengalaman operator tidak menggantikan fungsi interlock pengaman.',
      },
      {
        id: 'b',
        label: 'Dilarang mem-bypass interlock; segera laporkan temuan bahaya tersebut kepada pembimbing atau petugas K3',
        feedback: 'Benar! Zero bypass melarang pengakalan pengaman dalam kondisi apa pun; terapkan STOP–CALL–WAIT.',
      },
      {
        id: 'c',
        label: 'Lepas sendiri ganjal tersebut sambil mesin tetap menyala',
        feedback: 'Tidak aman! Jangan menyentuh mesin yang sedang beroperasi dengan pengaman terbuka.',
      },
      {
        id: 'd',
        label: 'Catat sebagai ide efisiensi waktu siklus',
        feedback: 'Salah! Keselamatan manusia selalu di atas kecepatan siklus.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Safety interlock melindungi manusia dari bahaya mekanis. Mem-bypass pengaman melanggar prinsip keselamatan ISO 12100. Intern wajib menjauhi zona bahaya dan melaporkan temuan melalui jalur resmi.',
  },
  {
    id: 'q-l2-10-02',
    lessonId: 'l2-10',
    kind: 'Pemahaman Konsep',
    prompt:
      'Urutan hierarki 3 langkah pengurangan risiko keselamatan mesin menurut standar ISO 12100 dari prioritas tertinggi ke terakhir adalah?',
    options: [
      {
        id: 'a',
        label: 'Desain aman dari awal → Pelindung & interlock (safeguarding) → Informasi, SOP & APD',
        feedback: 'Benar! APD adalah lapis pelindung terakhir, bukan pengganti desain aman maupun pagar interlock.',
      },
      {
        id: 'b',
        label: 'APD dulu → Pagar pengaman → Desain aman',
        feedback: 'Terbalik! Mengandalkan APD saja tidak menghilangkan bahaya fisik dari mesin.',
      },
      {
        id: 'c',
        label: 'Stiker peringatan → Menambah target output → E-Stop',
        feedback: 'Kurang tepat. Menambah target output bukan langkah pengurangan risiko keselamatan.',
      },
      {
        id: 'd',
        label: 'Hanya memakai sarung tangan tanpa perlu pagar pelindung apa pun',
        feedback: 'Salah! Sarung tangan tidak melindungi dari gaya jepit atau potong mesin industri.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'ISO 12100 mewajibkan penghilangan bahaya sejak desain, disusul pelindung fisik/interlock aktif, lalu peringatan tertulis, SOP, dan APD sebagai lapis terakhir.',
  },
  {
    id: 'q-l2-10-03',
    lessonId: 'l2-10',
    kind: 'Skenario PE',
    prompt:
      'Light curtain sering terpicu (nuisance stop) karena posisi baki komponen membuat siku operator melintas di depan berkas sinar. Solusi mana yang sesuai prinsip PE & keselamatan?',
    options: [
      {
        id: 'a',
        label: 'Memperbaiki penempatan baki material dan ergonomi area kerja bersama tim EHS tanpa menonaktifkan light curtain',
        feedback: 'Benar! Perbaiki tata letak yang memicu gangguan, jangan pernah mematikan perangkat pengaman.',
      },
      {
        id: 'b',
        label: 'Mematikan sebagian sinar light curtain supaya siku operator bebas masuk',
        feedback: 'Dilarang! Itu mengurangi perlindungan aktif dan melanggar prinsip zero bypass.',
      },
      {
        id: 'c',
        label: 'Melepas light curtain dan menggantinya dengan stiker peringatan saja',
        feedback: 'Salah! Mengganti pengaman aktif (prioritas 2) dengan stiker (prioritas 3) menurunkan standar keselamatan drastis.',
      },
      {
        id: 'd',
        label: 'Meminta operator bekerja lebih cepat supaya sensor tidak sempat membaca',
        feedback: 'Kurang tepat. Bekerja tergesa-gesa di sekitar zona gerak meningkatkan risiko cedera.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Jika pengaman sering memicu henti akibat akses kerja kurang nyaman, solusi yang benar adalah mendesain ulang ergonomi dan tata letak material tanpa mengurangi proteksi keselamatan.',
  },

  // ===================== L2-11: Troubleshooting Fundamentals (3) =====================
  {
    id: 'q-m02-12',
    lessonId: 'l2-11',
    kind: 'Skenario PE',
    prompt:
      'Dalam urutan observasi gangguan dasar 5 langkah oleh intern PE, apa hal terpenting yang TIDAK boleh dilampaui?',
    options: [
      {
        id: 'a',
        label: 'Membongkar sensor dan mengencangkan kabel panel sendiri agar cepat selesai',
        feedback: 'Salah dan berbahaya! Pembongkaran dan perbaikan panel adalah kewenangan teknisi resmi.',
      },
      {
        id: 'b',
        label: 'Tetap di luar zona bahaya, kumpulkan fakta gejala & linimasa henti, lalu koordinasikan ke personel berwenang',
        feedback: 'Benar! Nilai tambah intern ada pada observasi aman dan laporan fakta akurat.',
      },
      {
        id: 'c',
        label: 'Mengganti pengaturan tekanan FRL tanpa mencatat angka awal',
        feedback: 'Tidak aman! Mengubah parameter mesin tanpa izin menyulitkan diagnosis dan berisiko bahaya.',
      },
      {
        id: 'd',
        label: 'Menghapus log alarm agar terlihat rapi',
        feedback: 'Kurang tepat. Menghapus riwayat alarm menghilangkan bukti penting untuk analisis akar masalah.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Intern PE mendukung troubleshooting lewat pengamatan aman, pencatatan kronologi yang akurat, dan komunikasi efektif ke leader/teknisi berwenang — bukan perbaikan fisik tanpa izin.',
  },
  {
    id: 'q-l2-11-02',
    lessonId: 'l2-11',
    kind: 'Diagnosis Masalah',
    prompt:
      'Catatan log downtime hanya tertulis "Stasiun 3 error — sudah di-reset". Informasi 5W1H apa yang seharusnya ditambahkan agar akar masalah dapat dianalisis?',
    options: [
      {
        id: 'a',
        label: 'Waktu kejadian, durasi henti, kode alarm spesifik, gejala fisik yang tampak, dan model produk saat itu',
        feedback: 'Benar! Fakta spesifik ini memungkinkan tim PE & Maintenance menjalankan analisis Pareto dan 5 Whys.',
      },
      {
        id: 'b',
        label: 'Hanya tanda tangan tanpa keterangan durasi atau kode',
        feedback: 'Kurang tepat. Tanda tangan tidak membantu melacak pola gangguan mesin.',
      },
      {
        id: 'c',
        label: 'Opini tebakan tanpa melihat kondisi lapangan',
        feedback: 'Kurang tepat. Dokumentasi PE wajib memisahkan fakta teramati dari asumsi.',
      },
      {
        id: 'd',
        label: 'Tidak perlu ditambahkan karena kata "sudah di-reset" sudah menjelaskan semuanya',
        feedback: 'Kurang tepat. Reset hanya mengatasi gejala sementara dan membiarkan masalah berulang.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Catatan gangguan yang spesifik (kapan, di mana, berapa lama, kode alarm, gejala fisik) menghemat berjam-jam investigasi dan mencegah gangguan berulang.',
  },
  {
    id: 'q-l2-11-03',
    lessonId: 'l2-11',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa mengandalkan perbaikan sementara (reset berulang) tanpa mencari akar masalah dan memperbarui PM tetap berbahaya bagi lini produksi?',
    options: [
      {
        id: 'a',
        label: 'Karena gangguan sama akan terus terulang, menurunkan keandalan (MTBF), dan akumulasi minor stop memangkas output shift',
        feedback: 'Benar! Tanpa permanent fix dan pembaruan PM, mesin terus terjebak dalam siklus henti berulang.',
      },
      {
        id: 'b',
        label: 'Karena reset otomatis memperbaiki keausan mekanis bearing dan belt',
        feedback: 'Kurang tepat. Tombol reset tidak pernah memperbaiki keausan fisik komponen.',
      },
      {
        id: 'c',
        label: 'Karena justru membuat Preventive Maintenance tidak lagi dibutuhkan',
        feedback: 'Kurang tepat. Sebaliknya, temuan troubleshooting harus memperkuat checklist PM.',
      },
      {
        id: 'd',
        label: 'Tidak berbahaya selama tiap henti di bawah 1 menit',
        feedback: 'Kurang tepat. Puluhan henti 30–60 detik per shift diam-diam menghilangkan puluhan menit waktu produksi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Tujuan akhir troubleshooting adalah mencegah kejadian berulang (prevent recurrence) melalui perbaikan akar masalah dan penguatan PM, bukan sekadar menghidupkan mesin sesaat.',
  },
];

export type QuizQuestionKind =
  | 'Pemahaman Konsep'
  | 'Diagnosis Masalah'
  | 'Analisis Sebab–Akibat'
  | 'Interpretasi Data'
  | 'Skenario PE';

export interface QuizOption {
  id: 'a' | 'b' | 'c' | 'd';
  label: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: 'mod-01' | 'mod-02' | 'mod-03' | 'mod-04';
  lessonId: string;
  lessonCode: string;
  kind: QuizQuestionKind;
  prompt: string;
  termNote?: string;
  options: QuizOption[];
  correctOptionId: 'a' | 'b' | 'c' | 'd';
  explanation: string;
}

export const QUIZ_BANK: QuizQuestion[] = [
  // ===================== MODUL 01 — Proses Manufaktur Kulkas (6 Soal) =====================
  {
    id: 'q-m01-01',
    moduleId: 'mod-01',
    lessonId: 'm01-l01',
    lessonCode: '01.01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam alur produksi kulkas lima tahap historis PMI, mengapa tahap pembuatan Inner Liner (plastik) dan Sheet Metal (logam) sebaiknya tidak digambarkan sebagai satu garis lurus tunggal?',
    termNote: 'Parallel Branch: dua cabang proses berbeda yang berjalan bersamaan lalu bertemu di tahap perakitan.',
    options: [
      { id: 'a', label: 'Karena komponen plastik dibuat oleh pemasok luar negeri seluruhnya' },
      { id: 'b', label: 'Karena keduanya berjalan secara paralel sebelum bertemu saat Cabinet Forming dan Assembly' },
      { id: 'c', label: 'Karena lembaran logam harus melalui proses Vacuum Forming terlebih dahulu' },
      { id: 'd', label: 'Karena Inner Liner baru boleh dibuat setelah kulkas selesai diuji suhu' },
    ],
    correctOptionId: 'b',
    explanation:
      'Pemrosesan plastik (Inner Liner/Inner Door) dan lembaran logam (kabinet/pintu luar) menggunakan jalur mesin berbeda secara paralel, lalu menyatu pada tahap perakitan kabinet sebelum Urethane Foaming.',
  },
  {
    id: 'q-m01-02',
    moduleId: 'mod-01',
    lessonId: 'm01-l04',
    lessonCode: '01.04',
    kind: 'Diagnosis Masalah',
    prompt:
      'Setelah proses Vacuum Forming, ditemukan sudut bawah Inner Liner terlalu tipis dan retak saat perakitan. Sebagai intern PE, langkah awal paling tepat adalah?',
    termNote: 'Vacuum Forming: pembentukan lembaran plastik panas dengan isapan vakum ke permukaan mold.',
    options: [
      { id: 'a', label: 'Langsung mengubah pengaturan pemanas mesin tanpa memberi tahu operator' },
      { id: 'b', label: 'Mengamati pola cacat, mencatat data lokasi/frekuensi, lalu berdiskusi dengan operator & pembimbing' },
      { id: 'c', label: 'Mengabaikan cacat tersebut karena akan tertutup oleh busa PU nantinya' },
      { id: 'd', label: 'Menambah lem pada sudut retak agar lolos inspeksi visual' },
    ],
    correctOptionId: 'b',
    explanation:
      'Intern PE tidak berwenang mengubah parameter mesin secara mandiri. Pendekatan tepat adalah mengumpulkan fakta (pola, lokasi sudut, frekuensi), mendokumentasikannya, dan berkoordinasi dengan personel berwenang.',
  },
  {
    id: 'q-m01-03',
    moduleId: 'mod-01',
    lessonId: 'm01-l06',
    lessonCode: '01.06',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada Sheet Metal Processing, apa perbedaan utama antara Piercing/Punching dan Bending?',
    options: [
      { id: 'a', label: 'Piercing membentuk lekukan sudut, sedangkan Bending membuat lubang' },
      { id: 'b', label: 'Piercing membuat lubang pada pelat datar, sedangkan Bending menekuk pelat membentuk sudut' },
      { id: 'c', label: 'Piercing khusus untuk plastik ABS, sedangkan Bending khusus untuk karet gasket' },
      { id: 'd', label: 'Keduanya merupakan proses pencairan logam ke dalam cetakan' },
    ],
    correctOptionId: 'b',
    explanation:
      'Piercing/Punching memotong lubang untuk titik pemasangan komponen atau jalur pipa, sedangkan Bending menekuk pelat datar mengikuti sudut desain bodi kabinet atau pintu.',
  },
  {
    id: 'q-m01-04',
    moduleId: 'mod-01',
    lessonId: 'm01-l08',
    lessonCode: '01.08',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa dampak paling kritis apabila terdapat void (rongga udara kosong) cukup besar di dalam dinding insulasi hasil Urethane Foaming?',
    termNote: 'Void: ruang kosong tanpa busa polyurethane di antara outer cabinet dan inner liner.',
    options: [
      { id: 'a', label: 'Panas luar lebih mudah merembes masuk sehingga kerja kompresor meningkat dan konsumsi listrik naik' },
      { id: 'b', label: 'Warna cat luar kulkas langsung berubah menjadi pudar' },
      { id: 'c', label: 'Bobot kulkas menjadi dua kali lebih berat dari standar' },
      { id: 'd', label: 'Suara pintu menutup selalu terdengar lebih lembut' },
    ],
    correctOptionId: 'a',
    explanation:
      'Busa PU berfungsi menghambat perpindahan panas dan memperkuat kekakuan dinding. Rongga kosong (void) menciptakan titik bocor panas (thermal bridge) yang menurunkan efisiensi pendinginan dan berisiko memicu kondensasi luar.',
  },
  {
    id: 'q-m01-05',
    moduleId: 'mod-01',
    lessonId: 'm01-l10',
    lessonCode: '01.10',
    kind: 'Skenario PE',
    prompt:
      'Selama Final Assembly, pintu kulkas terpasang miring sehingga gasket tidak menempel rapat di satu sudut. Apa risiko langsung bagi kualitas produk?',
    options: [
      { id: 'a', label: 'Tidak berpengaruh apa-apa selama kompresor menyala' },
      { id: 'b', label: 'Udara lembap luar masuk ke ruang dingin sehingga memicu bunga es, kerja kompresor berat, dan pemborosan energi' },
      { id: 'c', label: 'Pipa tembaga kondensor akan otomatis terlepas' },
      { id: 'd', label: 'Kardus kemasan menjadi lebih mudah robek' },
    ],
    correctOptionId: 'b',
    explanation:
      'Kerapatan door gasket sangat vital untuk menjaga suhu kabinet. Celah kecil membuat udara hangat & lembap terus menyusup, membebani sistem pendingin dan mempercepat pembentukan bunga es.',
  },
  {
    id: 'q-m01-06',
    moduleId: 'mod-01',
    lessonId: 'm01-l11',
    lessonCode: '01.11',
    kind: 'Pemahaman Konsep',
    prompt:
      'Berdasarkan dokumentasi uji kualitas publik Panasonic Global, mengapa dilakukan uji distribusi suhu (temperature distribution test) selain sekadar memastikan kulkas terasa dingin?',
    options: [
      { id: 'a', label: 'Untuk memastikan warna lampu LED kabinet merata' },
      { id: 'b', label: 'Untuk memastikan seluruh kompartemen stabil sesuai rentang suhu desain, bukan dingin di satu titik saja' },
      { id: 'c', label: 'Untuk mengukur berat maksimum kardus packing' },
      { id: 'd', label: 'Untuk menggantikan kebutuhan uji keselamatan listrik' },
    ],
    correctOptionId: 'b',
    explanation:
      'Uji distribusi suhu mengevaluasi keseragaman dan stabilitas pendinginan di berbagai area kabinet. Ini berbeda dari inspeksi cepat di lini produksi karena menilai performa menyeluruh produk.',
  },
  {
    id: 'q-m01-07',
    moduleId: 'mod-01',
    lessonId: 'm01-l02',
    lessonCode: '01.02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada sistem refrigerasi kompresi uap dasar kulkas, komponen mana yang berfungsi melepas panas dari refrigeran ke udara luar di sekitar kabinet?',
    options: [
      { id: 'a', label: 'Evaporator' },
      { id: 'b', label: 'Condenser (kondensor)' },
      { id: 'c', label: 'Door gasket' },
      { id: 'd', label: 'Inner liner' },
    ],
    correctOptionId: 'b',
    explanation:
      'Condenser membuang panas yang diserap dari dalam kabinet ke lingkungan luar sehingga refrigeran berubah fase kembali menjadi cair, sedangkan evaporator menyerap panas dari ruang dalam kulkas.',
  },
  {
    id: 'q-m01-08',
    moduleId: 'mod-01',
    lessonId: 'm01-l03',
    lessonCode: '01.03',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa material lembaran plastik (seperti HIPS atau ABS dalam teori umum) lazim digunakan untuk Inner Liner dan Inner Door kulkas?',
    options: [
      { id: 'a', label: 'Mudah dibentuk lewat pemanasan (thermoforming), ringan, tahan lembap, dan isolator panas lebih baik dari logam polos' },
      { id: 'b', label: 'Lebih kuat menahan benturan struktural dibanding rangka baja' },
      { id: 'c', label: 'Untuk menghantarkan panas kompresor langsung ke bahan makanan' },
      { id: 'd', label: 'Karena tidak bisa didaur ulang atau dicetak ulang' },
    ],
    correctOptionId: 'a',
    explanation:
      'Plastik termoplastik seperti HIPS/ABS mendukung pencetakan kontur rak yang presisi melalui thermoforming, mudah dibersihkan, tidak berkarat terhadap uap dingin, dan meminimalkan konduksi panas.',
  },
  {
    id: 'q-m01-09',
    moduleId: 'mod-01',
    lessonId: 'm01-l05',
    lessonCode: '01.05',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pada tahap Inner Liner Assembly, jika posisi mullion atau komponen penyangga meleset beberapa milimeter sebelum dikirim ke tahap perakitan kabinet, apa dampaknya?',
    options: [
      { id: 'a', label: 'Tidak berdampak karena busa PU otomatis meluruskan komponen plastik' },
      { id: 'b', label: 'Dapat memicu celah, ketidaktepatan posisi pintu/gasket, serta kebocoran busa saat proses foaming' },
      { id: 'c', label: 'Membuat kecepatan motor conveyor meningkat' },
      { id: 'd', label: 'Memperpanjang masa garansi kompresor' },
    ],
    correctOptionId: 'b',
    explanation:
      'Ketelitian penyelarasan (alignment) di Inner Liner Assembly menentukan kecocokan saat dipadukan dengan outer cabinet. Kesalahan kecil akan merembet ke kebocoran busa PU atau pintu tidak simetris.',
  },
  {
    id: 'q-m01-10',
    moduleId: 'mod-01',
    lessonId: 'm01-l07',
    lessonCode: '01.07',
    kind: 'Diagnosis Masalah',
    prompt:
      'Sebelum kabinet masuk ke mesin Urethane Foaming, pemeriksaan persiapan kabinet menemukan celah pada sambungan panel belakang dan dasar. Risiko terbesar bila langsung diteruskan ke foaming adalah?',
    options: [
      { id: 'a', label: 'Warna lembaran plastik berubah menjadi hitam' },
      { id: 'b', label: 'Busa cair bertekanan dapat merembes keluar (foam leakage), mengotori fixture, dan menyisakan rongga kurang isi' },
      { id: 'c', label: 'Tegangan listrik rumah pelanggan langsung naik' },
      { id: 'd', label: 'Label kardus packing tercetak miring' },
    ],
    correctOptionId: 'b',
    explanation:
      'Saat campuran PU mengembang, tekanan di dalam rongga kabinet meningkat. Celah yang tidak ditutup rapat memicu kebocoran busa, pemborosan material, pembersihan lama (downtime), dan cacat insulasi.',
  },
  {
    id: 'q-m01-11',
    moduleId: 'mod-01',
    lessonId: 'm01-l09',
    lessonCode: '01.09',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa pintu kulkas (Door Manufacturing) juga umumnya diisi insulasi busa PU seperti kabinet utama?',
    options: [
      { id: 'a', label: 'Agar pintu menjadi jauh lebih berat dan sulit dibuka anak kecil' },
      { id: 'b', label: 'Karena pintu mencakup luas permukaan depan yang besar sehingga membutuhkan penghambat panas dan kekakuan mekanis' },
      { id: 'c', label: 'Untuk menggantikan kebutuhan kompresor di bagian belakang' },
      { id: 'd', label: 'Hanya sebagai hiasan warna di balik gasket' },
    ],
    correctOptionId: 'b',
    explanation:
      'Tanpa insulasi di dalam pintu, panas ruang luar akan masuk bebas melalui panel depan sehingga seluruh usaha insulasi kabinet menjadi sia-sia dan pintu mudah berembun.',
  },
  {
    id: 'q-m01-12',
    moduleId: 'mod-01',
    lessonId: 'm01-l12',
    lessonCode: '01.12',
    kind: 'Skenario PE',
    prompt:
      'Di tahap Packing dan Warehouse, mengapa kelengkapan label model/nomor seri serta bantalan pelindung kardus tetap menjadi perhatian kualitas penting?',
    options: [
      { id: 'a', label: 'Karena kerusakan penyok saat transportasi atau salah label pengiriman langsung menurunkan kepuasan pelanggan meski produk lulus uji di pabrik' },
      { id: 'b', label: 'Karena bantalan kardus menaikkan kapasitas pendinginan evaporator' },
      { id: 'c', label: 'Hanya untuk menambah tinggi tumpukan di gudang' },
      { id: 'd', label: 'Tidak relevan dengan catatan defect atau keluhan pelanggan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Kualitas yang dirasakan pelanggan mencakup kondisi fisik saat tiba dan kecocokan produk yang dipesan. Salah label atau perlindungan kurang baik dapat merusak produk yang sebenarnya sudah lolos produksi.',
  },

  // ===================== MODUL 02 — Mesin Industri & Otomasi (6 Soal) =====================
  {
    id: 'q-m02-01',
    moduleId: 'mod-02',
    lessonId: 'm02-l03',
    lessonCode: '02.03',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pada sistem Mechanical Power Transmission, apa akibat yang mungkin terjadi jika sabuk (belt) penggerak conveyor mulai kendur?',
    options: [
      { id: 'a', label: 'Kecepatan motor listrik otomatis menjadi dua kali lipat' },
      { id: 'b', label: 'Terjadi slip sehingga gerak conveyor tidak stabil, Cycle Time membengkak, dan keausan sabuk meningkat' },
      { id: 'c', label: 'Sensor photoelektrik otomatis berganti menjadi sensor induktif' },
      { id: 'd', label: 'Tekanan udara pneumatik turun drastis' },
    ],
    correctOptionId: 'b',
    explanation:
      'Ketegangan belt yang kurang menyebabkan kehilangan transfer daya (slip). Akibatnya kecepatan linear melambat, muncul bunyi decit/panas, dan jadwal siklus lini terganggu.',
  },
  {
    id: 'q-m02-02',
    moduleId: 'mod-02',
    lessonId: 'm02-l05',
    lessonCode: '02.05',
    kind: 'Diagnosis Masalah',
    prompt:
      'Silinder pneumatik pada mekanisme stopper mendadak bergerak lebih lambat dibanding kemarin. Gejala pertama apa yang paling masuk akal diamati dari luar area aman?',
    options: [
      { id: 'a', label: 'Membaca indikator tekanan pada unit FRL serta mendengarkan apakah ada suara desis kebocoran udara' },
      { id: 'b', label: 'Membuka panel PLC dan menghapus program ladder' },
      { id: 'c', label: 'Memukul bodi silinder dengan palu karet agar cepat bergerak' },
      { id: 'd', label: 'Menambahkan oli hidrolik ke selang udara bertekanan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Penurunan tekanan suplai udara (mis. filter FRL kotor atau kebocoran selang/fitting) adalah penyebab umum gerak silinder melambat. Intern cukup mengamati pengukur tekanan/suara dari zona aman dan melaporkannya.',
  },
  {
    id: 'q-m02-03',
    moduleId: 'mod-02',
    lessonId: 'm02-l06',
    lessonCode: '02.06',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa sistem Hidrolik lebih dipilih dibanding Pneumatik ketika mesin membutuhkan gaya tekan sangat besar dan gerakan stabil?',
    options: [
      { id: 'a', label: 'Karena oli hidrolik hampir tidak termampatkan (incompressible) sehingga mampu mempertahankan gaya besar' },
      { id: 'b', label: 'Karena sistem hidrolik tidak pernah membutuhkan pipa atau selang' },
      { id: 'c', label: 'Karena oli selalu lebih bersih dari udara bila terjadi kebocoran' },
      { id: 'd', label: 'Karena hidrolik tidak memerlukan pompa maupun listrik' },
    ],
    correctOptionId: 'a',
    explanation:
      'Sifat fluida cair yang tidak termampatkan membuat sistem hidrolik sanggup menghasilkan gaya tekan tinggi dan posisi lebih stabil, meski memerlukan manajemen kebocoran dan keselamatan tekanan tinggi.',
  },
  {
    id: 'q-m02-04',
    moduleId: 'mod-02',
    lessonId: 'm02-l07',
    lessonCode: '02.07',
    kind: 'Diagnosis Masalah',
    prompt:
      'Sebuah stasiun menggunakan sensor induktif (proximity) untuk mendeteksi keberadaan bodi plastik ABS. Mengapa sensor tersebut terus gagal mendeteksi?',
    termNote: 'Sensor Induktif: umumnya hanya mendeteksi benda logam.',
    options: [
      { id: 'a', label: 'Karena sensor induktif dirancang untuk objek logam, bukan plastik non-logam' },
      { id: 'b', label: 'Karena conveyor bergerak terlalu pelan' },
      { id: 'c', label: 'Karena warna ruangan pabrik terlalu terang' },
      { id: 'd', label: 'Karena tegangan baterai HMI habis' },
    ],
    correctOptionId: 'a',
    explanation:
      'Sensor proximity induktif memanfaatkan medan elektromagnetik untuk mendeteksi logam. Untuk material plastik seperti Inner Liner, umumnya digunakan sensor photoelektrik atau kapasitif.',
  },
  {
    id: 'q-m02-05',
    moduleId: 'mod-02',
    lessonId: 'm02-l08',
    lessonCode: '02.08',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam satu siklus scan PLC standar, urutan proses yang benar adalah?',
    options: [
      { id: 'a', label: 'Update Output → Eksekusi Logika → Baca Input' },
      { id: 'b', label: 'Baca Input → Eksekusi Logika → Update Output' },
      { id: 'c', label: 'Eksekusi Logika → Update Output → Hapus Input' },
      { id: 'd', label: 'Reset Alarm → Matikan Power → Baca Sensor' },
    ],
    correctOptionId: 'b',
    explanation:
      'PLC bekerja berulang secara cepat (scan cycle): membaca status seluruh input sensor, menjalankan program logika (mis. Ladder Diagram IEC 61131-3), lalu memperbarui status output aktuator.',
  },
  {
    id: 'q-m02-06',
    moduleId: 'mod-02',
    lessonId: 'm02-l11',
    lessonCode: '02.11',
    kind: 'Skenario PE',
    prompt:
      'Saat mengobservasi area mesin, Anda melihat pintu pengaman (safety guard) diganjal agar mesin tetap bisa jalan saat pintu terbuka. Apa arti prinsip zero bypass dan tindakan Anda?',
    options: [
      { id: 'a', label: 'Biarkan saja selama operator berpengalaman dan target tercapai' },
      { id: 'b', label: 'Dilarang mem-bypass interlock; segera laporkan temuan bahaya tersebut kepada pembimbing atau petugas K3' },
      { id: 'c', label: 'Lepas sendiri ganjal tersebut sambil mesin tetap menyala' },
      { id: 'd', label: 'Catat sebagai ide efisiensi waktu siklus' },
    ],
    correctOptionId: 'b',
    explanation:
      'Safety interlock melindungi manusia dari bahaya mekanis. Mem-bypass pengaman melanggar prinsip keselamatan ISO 12100. Intern wajib menjauhi zona bahaya dan melaporkan temuan melalui jalur resmi.',
  },
  {
    id: 'q-m02-07',
    moduleId: 'mod-02',
    lessonId: 'm02-l01',
    lessonCode: '02.01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada mesin industri secara umum, tiga subsistem utama yang bekerja bersama mengubah energi menjadi gerakan produksi adalah?',
    options: [
      { id: 'a', label: 'Input/Sensor, Sistem Kendali (Control), dan Aktuator/Mekanisme Kerja (didukung sumber daya)' },
      { id: 'b', label: 'Kardus packing, label barcode, dan palet kayu' },
      { id: 'c', label: 'Monitor komputer, kursi operator, dan kipas angin ruang rapat' },
      { id: 'd', label: 'Hanya rangka besi tanpa perlu energi maupun sinyal' },
    ],
    correctOptionId: 'a',
    explanation:
      'Mesin otomatis umumnya memiliki elemen input/sensor (mendeteksi kondisi), kendali (memutuskan urutan), dan aktuator/penggerak (melakukan kerja fisik) yang ditenagai sumber energi.',
  },
  {
    id: 'q-m02-08',
    moduleId: 'mod-02',
    lessonId: 'm02-l02',
    lessonCode: '02.02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa klasifikasi mesin (mesin forming, joining/assembly, material handling, dan testing) berguna bagi Production Engineer?',
    options: [
      { id: 'a', label: 'Agar setiap mesin mendapat jadwal perawatan, prioritas KPI, dan kompetensi teknisi yang sesuai karakteristik kerjanya' },
      { id: 'b', label: 'Supaya warna cat semua mesin harus sama' },
      { id: 'c', label: 'Untuk menghapus kebutuhan dokumentasi downtime' },
      { id: 'd', label: 'Karena mesin material handling tidak pernah mengalami gangguan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Setiap kategori mesin memiliki mode kegagalan dominan dan risiko keselamatan berbeda. Klasifikasi memudahkan penyusunan rencana PM, prioritas stok suku cadang, serta analisis gangguan.',
  },
  {
    id: 'q-m02-09',
    moduleId: 'mod-02',
    lessonId: 'm02-l04',
    lessonCode: '02.04',
    kind: 'Diagnosis Masalah',
    prompt:
      'Motor listrik penggerak conveyor tiba-tiba berhenti dan HMI menunjukkan indikasi overload trip. Apa kemungkinan penyebab logis yang perlu dicatat untuk diinvestigasi teknisi berwenang?',
    options: [
      { id: 'a', label: 'Beban mekanis meningkat (mis. benda macet, bearing seret, gesekan berlebih) sehingga arus motor melampaui batas aman' },
      { id: 'b', label: 'Lampu indikator ruangan terlalu redup' },
      { id: 'c', label: 'Jumlah operator sedang berkurang di jam istirahat' },
      { id: 'd', label: 'Sensor suhu ruangan menunjukkan angka normal' },
    ],
    correctOptionId: 'a',
    explanation:
      'Proteksi overload memutus arus untuk melindungi lilitan motor dari panas berlebih. Kenaikan arus sering dipicu hambatan mekanis seperti jamming atau keausan bearing — bukan sekadar masalah tombol.',
  },
  {
    id: 'q-m02-10',
    moduleId: 'mod-02',
    lessonId: 'm02-l09',
    lessonCode: '02.09',
    kind: 'Skenario PE',
    prompt:
      'Operator sering langsung menekan tombol Acknowledge / Reset pada alarm HMI tanpa membaca kode pesannya agar mesin cepat jalan lagi. Risiko bagi evaluasi PE adalah?',
    options: [
      { id: 'a', label: 'Data frekuensi dan kode alarm hilang dari perhatian sehingga akar penyebab gangguan berulang sulit ditemukan' },
      { id: 'b', label: 'Layar HMI otomatis menjadi lebih cerah' },
      { id: 'c', label: 'Waktu siklus mesin langsung turun setengahnya' },
      { id: 'd', label: 'Tidak ada risiko selama mesin mau hidup kembali' },
    ],
    correctOptionId: 'a',
    explanation:
      'Alarm HMI adalah petunjuk dini kondisi abnormal. Mereset berulang tanpa mencatat atau mengevaluasi tren Alarm Pareto dapat mengubah gangguan ringan (minor stop) menjadi breakdown parah.',
  },
  {
    id: 'q-m02-11',
    moduleId: 'mod-02',
    lessonId: 'm02-l10',
    lessonCode: '02.10',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan utama antara sistem kendali Open-Loop dan Closed-Loop?',
    options: [
      { id: 'a', label: 'Closed-Loop menggunakan umpan balik sensor untuk membandingkan hasil aktual dengan target dan mengoreksi output; Open-Loop tidak' },
      { id: 'b', label: 'Open-Loop selalu menggunakan PLC mahal, sedangkan Closed-Loop murni manual' },
      { id: 'c', label: 'Closed-Loop hanya dipakai untuk lampu penerangan ruangan' },
      { id: 'd', label: 'Tidak ada perbedaan fungsi antara keduanya' },
    ],
    correctOptionId: 'a',
    explanation:
      'Sistem closed-loop mengukur kondisi aktual (mis. suhu pemanas atau posisi) lalu memberi umpan balik agar pengendali menyesuaikan output secara otomatis hingga mendekati setpoint.',
  },
  {
    id: 'q-m02-12',
    moduleId: 'mod-02',
    lessonId: 'm02-l12',
    lessonCode: '02.12',
    kind: 'Skenario PE',
    prompt:
      'Dalam urutan observasi gangguan dasar 5 langkah oleh intern PE, apa hal terpenting yang TIDAK boleh dilampaui?',
    options: [
      { id: 'a', label: 'Membongkar sensor dan mengencangkan kabel panel sendiri agar cepat selesai' },
      { id: 'b', label: 'Tetap di luar zona bahaya, kumpulkan fakta gejala & linimasa henti, lalu koordinasikan ke personel berwenang' },
      { id: 'c', label: 'Mengganti pengaturan tekanan FRL tanpa mencatat angka awal' },
      { id: 'd', label: 'Menghapus log alarm agar terlihat rapi' },
    ],
    correctOptionId: 'b',
    explanation:
      'Intern PE mendukung troubleshooting lewat pengamatan aman, pencatatan kronologi yang akurat, dan komunikasi efektif ke leader/teknisi berwenang — bukan perbaikan fisik tanpa izin.',
  },

  // ===================== MODUL 03 — Dasar Production Engineering (6 Soal) =====================
  {
    id: 'q-m03-01',
    moduleId: 'mod-03',
    lessonId: 'm03-l03',
    lessonCode: '03.03',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan mendasar antara Productivity dan Efficiency dalam evaluasi produksi?',
    options: [
      { id: 'a', label: 'Productivity = Output / Input (seberapa banyak hasil per sumber daya); Efficiency membandingkan aktual terhadap standar/target' },
      { id: 'b', label: 'Productivity selalu diukur dalam persen, sedangkan Efficiency dalam kilogram' },
      { id: 'c', label: 'Keduanya memiliki rumus yang sama persis' },
      { id: 'd', label: 'Efficiency hanya dipakai untuk bagian gudang, bukan lini perakitan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Produktivitas mengukur rasio keluaran terhadap masukan (mis. unit per jam-orang), sedangkan efisiensi menunjukkan seberapa baik aktual mendekati standar ideal atau rencana yang ditetapkan.',
  },
  {
    id: 'q-m03-02',
    moduleId: 'mod-03',
    lessonId: 'm03-l04',
    lessonCode: '03.04',
    kind: 'Interpretasi Data',
    prompt:
      'Waktu produksi tersedia (Available Time) satu shift adalah 450 menit dan permintaan pelanggan 300 unit. Berapa Takt Time lini tersebut?',
    options: [
      { id: 'a', label: '0,67 menit per unit (40 detik/unit)' },
      { id: 'b', label: '1,5 menit per unit (90 detik/unit)' },
      { id: 'c', label: '2,0 menit per unit (120 detik/unit)' },
      { id: 'd', label: '150 menit per unit' },
    ],
    correctOptionId: 'b',
    explanation:
      'Takt Time = Available Time / Customer Demand = 450 menit / 300 unit = 1,5 menit per unit (90 detik/unit). Artinya setiap 90 detik harus selesai satu unit agar permintaan terpenuhi.',
  },
  {
    id: 'q-m03-03',
    moduleId: 'mod-03',
    lessonId: 'm03-l07',
    lessonCode: '03.07',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Empat stasiun berurutan memiliki Cycle Time: S1 = 45 dtk, S2 = 52 dtk, S3 = 75 dtk, S4 = 48 dtk. Jika kita berhasil mempercepat S1 menjadi 35 dtk, apa dampaknya pada output total lini?',
    options: [
      { id: 'a', label: 'Output total meningkat tajam mengikuti S1' },
      { id: 'b', label: 'Output total TIDAK bertambah; justru antrean WIP menumpuk di depan S3 yang tetap menjadi bottleneck (75 dtk)' },
      { id: 'c', label: 'Bottleneck otomatis pindah ke S4' },
      { id: 'd', label: 'Idle time seluruh stasiun langsung menjadi nol' },
    ],
    correctOptionId: 'b',
    explanation:
      'Output lini serial ditentukan oleh stasiun paling lambat (bottleneck = S3, 75 detik/unit). Mempercepat stasiun non-bottleneck hanya menciptakan penumpukan WIP tanpa menambah output akhir.',
  },
  {
    id: 'q-m03-04',
    moduleId: 'mod-03',
    lessonId: 'm03-l09',
    lessonCode: '03.09',
    kind: 'Interpretasi Data',
    prompt:
      'Diketahui Availability = 80%, Performance = 90%, dan Quality = 95%. Berapa nilai OEE mesin tersebut?',
    termNote: 'OEE = Availability × Performance × Quality.',
    options: [
      { id: 'a', label: '88,3% (rata-rata ketiganya)' },
      { id: 'b', label: '68,4% (0,80 × 0,90 × 0,95)' },
      { id: 'c', label: '76,0%' },
      { id: 'd', label: '95,0%' },
    ],
    correctOptionId: 'b',
    explanation:
      'OEE dihitung dengan perkalian, bukan rata-rata: 0,80 × 0,90 × 0,95 = 0,684 atau 68,4%. Karena sifatnya multiplikatif, setiap penurunan di satu komponen ikut menarik turun skor total.',
  },
  {
    id: 'q-m03-05',
    moduleId: 'mod-03',
    lessonId: 'm03-l10',
    lessonCode: '03.10',
    kind: 'Skenario PE',
    prompt:
      'Shift A berhasil mencetak output 105% dari target harian, namun belakangan diketahui Defect Rate naik dari 1% menjadi 9%. Pelajaran KPI apa yang paling tepat?',
    options: [
      { id: 'a', label: 'Cukup tampilkan angka output karena sudah melebihi target' },
      { id: 'b', label: 'KPI harus dibaca berpasangan (kuantitas vs kualitas); output tinggi dengan cacat tinggi merusak efektivitas nyata' },
      { id: 'c', label: 'Angka Defect Rate selalu tidak penting jika mesin tidak pernah breakdown' },
      { id: 'd', label: 'Turunkan standar inspeksi QC agar Defect Rate kembali 1%' },
    ],
    correctOptionId: 'b',
    explanation:
      'Membaca satu indikator tunggal berbahaya. Output tinggi yang dicapai dengan mengorbankan kualitas justru memboroskan material, biaya rework, dan berpotensi merusak kepercayaan pelanggan.',
  },
  {
    id: 'q-m03-06',
    moduleId: 'mod-03',
    lessonId: 'm03-l11',
    lessonCode: '03.11',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa Pareto Analysis sering dipakai terlebih dahulu sebelum menyusun diagram Fishbone atau 5 Whys?',
    options: [
      { id: 'a', label: 'Untuk menyalahkan operator yang paling sering masuk shift pagi' },
      { id: 'b', label: 'Untuk memfokuskan penyelidikan pada sedikit jenis masalah dominan (prinsip 80/20) yang memberi dampak terbesar' },
      { id: 'c', label: 'Untuk menggantikan kebutuhan mengumpulkan data aktual' },
      { id: 'd', label: 'Karena Fishbone tidak boleh dipakai pada masalah kualitas' },
    ],
    correctOptionId: 'b',
    explanation:
      'Pareto membantu memprioritaskan masalah mana yang menyumbang porsi kerugian terbesar. Setelah prioritas jelas, barulah Fishbone (4M/6M) dan 5 Whys dipakai menggali akar penyebabnya.',
  },
  {
    id: 'q-m03-07',
    moduleId: 'mod-03',
    lessonId: 'm03-l01',
    lessonCode: '03.01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Kerangka SQCD yang sering menjadi kompas Production Engineering merupakan singkatan dari?',
    options: [
      { id: 'a', label: 'Safety, Quality, Cost, Delivery' },
      { id: 'b', label: 'Speed, Quantity, Cleaning, Design' },
      { id: 'c', label: 'Software, Query, Control, Data' },
      { id: 'd', label: 'Shift, Queue, Capacity, Downtime' },
    ],
    correctOptionId: 'a',
    explanation:
      'SQCD (Safety, Quality, Cost, Delivery) menjaga keputusan perbaikan tetap seimbang: keselamatan nomor satu, kualitas terjaga, biaya terkendali, dan pengiriman tepat waktu.',
  },
  {
    id: 'q-m03-08',
    moduleId: 'mod-03',
    lessonId: 'm03-l02',
    lessonCode: '03.02',
    kind: 'Interpretasi Data',
    prompt:
      'Menurut Little’s Law (Lead Time = WIP / Throughput), jika rata-rata WIP di lantai lini 60 unit dan throughput lini 20 unit/jam, berapa estimasi Lead Time?',
    termNote: 'WIP: Work-in-Process (unit setengah jadi yang sedang berada dalam proses/antrean).',
    options: [
      { id: 'a', label: '0,33 jam' },
      { id: 'b', label: '3,0 jam' },
      { id: 'c', label: '40 jam' },
      { id: 'd', label: '80 jam' },
    ],
    correctOptionId: 'b',
    explanation:
      'Lead Time = 60 unit / 20 unit/jam = 3,0 jam. Artinya mengurangi penumpukan WIP berlebih dapat memangkas total waktu tunggu produk melewati lini.',
  },
  {
    id: 'q-m03-09',
    moduleId: 'mod-03',
    lessonId: 'm03-l05',
    lessonCode: '03.05',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa menargetkan utilisasi mesin 100% terus-menerus tanpa menyisakan ruang untuk PM dan buffer kecil sering menjadi bumerang?',
    options: [
      { id: 'a', label: 'Karena tidak ada ruang pemulihan saat terjadi gangguan kecil maupun pelaksanaan Preventive Maintenance, sehingga jadwal mudah runtuh' },
      { id: 'b', label: 'Karena mesin listrik akan otomatis berputar terbalik di atas 95%' },
      { id: 'c', label: 'Karena kualitas produk selalu turun saat utilisasi di bawah 100%' },
      { id: 'd', label: 'Tidak ada dampak negatif sama sekali' },
    ],
    correctOptionId: 'a',
    explanation:
      'Kapasitas aktual selalu lebih rendah dari kapasitas teoritis karena changeover, istirahat, dan PM. Jadwal tanpa ruang napas cepat memicu keterlambatan berantai.',
  },
  {
    id: 'q-m03-10',
    moduleId: 'mod-03',
    lessonId: 'm03-l06',
    lessonCode: '03.06',
    kind: 'Interpretasi Data',
    prompt:
      'Dalam satu shift dengan Planned Production Time 450 menit terjadi Unplanned Downtime 45 menit. Berapa Operating Time dan Availability (%)?',
    options: [
      { id: 'a', label: 'Operating Time 405 menit; Availability 90,0%' },
      { id: 'b', label: 'Operating Time 495 menit; Availability 110,0%' },
      { id: 'c', label: 'Operating Time 405 menit; Availability 10,0%' },
      { id: 'd', label: 'Operating Time 45 menit; Availability 50,0%' },
    ],
    correctOptionId: 'a',
    explanation:
      'Operating Time = 450 − 45 = 405 menit. Availability = (405 / 450) × 100% = 90,0%.',
  },
  {
    id: 'q-m03-11',
    moduleId: 'mod-03',
    lessonId: 'm03-l08',
    lessonCode: '03.08',
    kind: 'Interpretasi Data',
    prompt:
      'Sebuah lini memiliki 4 workstation dengan Cycle Time: 40, 50, 60, dan 50 detik (total work content 200 dtk). Berapa Line Efficiency (%) berdasarkan bottleneck 60 dtk?',
    termNote: 'Line Efficiency = Total Work Content / (Jumlah Stasiun × Bottleneck CT) × 100%.',
    options: [
      { id: 'a', label: '66,7%' },
      { id: 'b', label: '83,3% (200 / 240 × 100%)' },
      { id: 'c', label: '100,0%' },
      { id: 'd', label: '50,0%' },
    ],
    correctOptionId: 'b',
    explanation:
      'Kapasitas waktu per siklus = 4 stasiun × 60 dtk = 240 dtk. Line Efficiency = (200 / 240) × 100% = 83,3%, dengan total Idle Time 40 dtk per unit.',
  },
  {
    id: 'q-m03-12',
    moduleId: 'mod-03',
    lessonId: 'm03-l12',
    lessonCode: '03.12',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam siklus PDCA (Plan–Do–Check–Act) untuk Kaizen, mengapa tahap Check tidak boleh dilewati sebelum melakukan standarisasi (Act)?',
    options: [
      { id: 'a', label: 'Untuk memastikan perubahan benar-benar menghasilkan perbaikan berbasis data, bukan asumsi sebelum dijadikan standar baru' },
      { id: 'b', label: 'Karena tahap Check hanya formalitas tanda tangan' },
      { id: 'c', label: 'Untuk memperlambat semua ide operator' },
      { id: 'd', label: 'Karena PDCA selalu berhenti di tahap Do' },
    ],
    correctOptionId: 'a',
    explanation:
      'Uji hasil (Check) membandingkan kondisi sebelum vs sesudah memakai data nyata. Hanya perbaikan yang terbukti efektif yang layak distandarkan pada tahap Act.',
  },

  // ===================== MODUL 04 — Pengendalian Produksi & Maintenance (6 Soal) =====================
  {
    id: 'q-m04-01',
    moduleId: 'mod-04',
    lessonId: 'm04-l04',
    lessonCode: '04.04',
    kind: 'Interpretasi Data',
    prompt:
      'Pada kasus Production Control Dashboard: Target = 500 unit, Aktual Total = 420 unit, Defect = 18 unit, Downtime = 65 mnt. Berapa Good Output dan selisih efektif unit baik terhadap target?',
    options: [
      { id: 'a', label: 'Good Output 420 unit; selisih −80 unit' },
      { id: 'b', label: 'Good Output 402 unit; selisih efektif −98 unit baik terhadap target 500' },
      { id: 'c', label: 'Good Output 438 unit; selisih −62 unit' },
      { id: 'd', label: 'Good Output 482 unit; selisih −18 unit' },
    ],
    correctOptionId: 'b',
    explanation:
      'Good Output = 420 − 18 = 402 unit layak kirim. Meskipun Production Variance total tertulis −80 unit (420 − 500), kekurangan efektif unit baik siap kirim sebenarnya −98 unit (402 − 500).',
  },
  {
    id: 'q-m04-02',
    moduleId: 'mod-04',
    lessonId: 'm04-l04',
    lessonCode: '04.04',
    kind: 'Skenario PE',
    prompt:
      'Masih pada kasus Target 500, Aktual 420, Defect 18, Downtime 65 mnt: data tambahan apa yang WAJIB Anda minta sebelum dapat menghitung angka OEE secara pasti?',
    options: [
      { id: 'a', label: 'Warna seragam operator dan harga jual kulkas' },
      { id: 'b', label: 'Planned Production Time dan Ideal Cycle Time' },
      { id: 'c', label: 'Jumlah kursi di ruang istirahat pabrik' },
      { id: 'd', label: 'Nama vendor cat gedung pabrik' },
    ],
    correctOptionId: 'b',
    explanation:
      'Untuk menghitung Availability dibutuhkan Planned Production Time; untuk menghitung Performance dibutuhkan Ideal Cycle Time. Tanpa keduanya, OEE tidak boleh ditebak.',
  },
  {
    id: 'q-m04-03',
    moduleId: 'mod-04',
    lessonId: 'm04-l05',
    lessonCode: '04.05',
    kind: 'Diagnosis Masalah',
    prompt:
      'Saat merekap data mingguan, ternyata 45% durasi downtime tertulis sebagai kategori "Lain-lain". Apa langkah paling tepat bagi intern PE?',
    options: [
      { id: 'a', label: 'Menghapus semua baris "Lain-lain" supaya grafik terlihat rapi' },
      { id: 'b', label: 'Menelusuri catatan mentah/operator untuk memahami kejadian sebenarnya, lalu mengusulkan kode alasan lebih spesifik kepada pembimbing' },
      { id: 'c', label: 'Membagi rata 45% tersebut ke kategori kerusakan listrik' },
      { id: 'd', label: 'Mengubah satuan menit menjadi jam agar terlihat lebih kecil' },
    ],
    correctOptionId: 'b',
    explanation:
      'Kategori umum yang mendominasi membuat Pareto kehilangan manfaat analisis. Telusuri fakta lapangan dan rapikan daftar kode alasan bersama pembimbing & supervisor.',
  },
  {
    id: 'q-m04-04',
    moduleId: 'mod-04',
    lessonId: 'm04-l08',
    lessonCode: '04.08',
    kind: 'Diagnosis Masalah',
    prompt:
      'Dari total breakdown 90 menit, perbaikan fisik teknisi ternyata hanya 20 menit, sedangkan 45 menit habis untuk mencari suku cadang dan 25 menit sisanya deteksi/tunggu. Di mana peluang perbaikan terbesar?',
    options: [
      { id: 'a', label: 'Memaksa teknisi memperbaiki 2 kali lebih cepat sambil melewatkan pengecekan' },
      { id: 'b', label: 'Mengevaluasi tata letak, identifikasi, dan ketersediaan stok suku cadang kritis' },
      { id: 'c', label: 'Menghapus proses pencatatan Work Order' },
      { id: 'd', label: 'Melewati langkah verifikasi aman setelah mesin hidup' },
    ],
    correctOptionId: 'b',
    explanation:
      'Separuh waktu henti (45 dari 90 menit) berada pada waktu tunggu suku cadang. Menata stok dan identifikasi spare part kritis memangkas MTTR jauh lebih efektif dan aman.',
  },
  {
    id: 'q-m04-05',
    moduleId: 'mod-04',
    lessonId: 'm04-l10',
    lessonCode: '04.10',
    kind: 'Interpretasi Data',
    prompt:
      'Dalam satu bulan, mesin memiliki Planned Time 200 jam, terjadi 4 kali breakdown dengan total waktu perbaikan 8 jam. Berapa nilai MTBF dan MTTR mesin tersebut?',
    termNote: 'Operating Time = Planned Time − Downtime. MTBF = Operating Time / Kegagalan. MTTR = Repair Time / Kegagalan.',
    options: [
      { id: 'a', label: 'MTBF = 50 jam; MTTR = 4 jam' },
      { id: 'b', label: 'MTBF = 48 jam; MTTR = 2 jam' },
      { id: 'c', label: 'MTBF = 4 jam; MTTR = 48 jam' },
      { id: 'd', label: 'MTBF = 192 jam; MTTR = 8 jam' },
    ],
    correctOptionId: 'b',
    explanation:
      'Operating Time = 200 − 8 = 192 jam. Maka MTBF = 192 / 4 = 48 jam per kegagalan, dan MTTR = 8 / 4 = 2 jam per kegagalan (Downtime Rate = 4,0%).',
  },
  {
    id: 'q-m04-06',
    moduleId: 'mod-04',
    lessonId: 'm04-l12',
    lessonCode: '04.12',
    kind: 'Skenario PE',
    prompt:
      'Saat mengobservasi perawatan conveyor, terpasang gembok dan label LOTO merah pada sakelar utama, sementara target shift hampir berakhir. Mengapa menekan tombol E-Stop tidak cukup dan apa sikap benar intern?',
    options: [
      { id: 'a', label: 'Intern boleh melepas gembok agar produksi cepat lanjut mengejar target' },
      { id: 'b', label: 'E-Stop hanya memutus sinyal kontrol sementara energi berbahaya belum terisolasi fisik; intern wajib menunggu personel berwenang & tetap di zona aman' },
      { id: 'c', label: 'LOTO hanya diperlukan untuk mesin listrik tegangan tinggi, bukan conveyor' },
      { id: 'd', label: 'Gembok LOTO boleh dibuka oleh siapa saja yang berada paling dekat' },
    ],
    correctOptionId: 'b',
    explanation:
      'Sesuai konsep OSHA 29 CFR 1910.147, E-Stop tidak menggantikan isolasi fisik energi berbahaya (listrik, pneumatik, hidrolik, mekanis, termal). Hanya pemilik gembok / personel berwenang yang boleh melepas LOTO.',
  },
  {
    id: 'q-m04-07',
    moduleId: 'mod-04',
    lessonId: 'm04-l01',
    lessonCode: '04.01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan utama antara Production Planning dan Production Control?',
    options: [
      { id: 'a', label: 'Planning menyusun rencana/target sebelum shift; Control memantau pelaksanaan aktual vs rencana dan mengoordinasikan respons atas deviasi' },
      { id: 'b', label: 'Planning hanya untuk gudang, Control hanya untuk ruang rapat direksi' },
      { id: 'c', label: 'Keduanya berarti hal yang sama persis tanpa perbedaan fungsi' },
      { id: 'd', label: 'Control hanya dilakukan sekali setahun saat audit keuangan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Tanpa Production Control, rencana terbaik di atas kertas tidak akan mendeteksi hambatan material, downtime, atau cacat yang muncul selama operasi berlangsung.',
  },
  {
    id: 'q-m04-08',
    moduleId: 'mod-04',
    lessonId: 'm04-l02',
    lessonCode: '04.02',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa risiko utama jika jadwal produksi sering diubah mendadak di tengah shift (schedule instability) tanpa koordinasi ke cabang paralel?',
    options: [
      { id: 'a', label: 'Waktu changeover membengkak, komponen paralel berpotensi tidak cocok/terlambat, dan risiko salah label meningkat' },
      { id: 'b', label: 'Semua mesin press otomatis bekerja dua kali lebih cepat' },
      { id: 'c', label: 'Stok gudang selalu menjadi nol tanpa dampak pengiriman' },
      { id: 'd', label: 'Preventive Maintenance menjadi tidak pernah diperlukan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Pada perakitan kulkas yang memiliki cabang paralel (liner plastik vs panel logam vs pintu), perubahan urutan mendadak menyebabkan ketidaksinkronan komponen serta pemborosan waktu setup.',
  },
  {
    id: 'q-m04-09',
    moduleId: 'mod-04',
    lessonId: 'm04-l03',
    lessonCode: '04.03',
    kind: 'Skenario PE',
    prompt:
      'Mengapa pemantauan output per jam (hour-by-hour) jauh lebih efektif dibanding hanya merekap total produksi sekali di akhir shift?',
    options: [
      { id: 'a', label: 'Agar penyimpangan di jam ke-2 atau ke-3 langsung terlihat dan bisa segera dieskalasi sebelum kerugian menumpuk sampai akhir shift' },
      { id: 'b', label: 'Karena operator tidak diperbolehkan menulis di akhir shift' },
      { id: 'c', label: 'Supaya grafik laporan memiliki lebih banyak warna' },
      { id: 'd', label: 'Agar masalah defect otomatis menghilang sendiri' },
    ],
    correctOptionId: 'a',
    explanation:
      'Pemantauan berkala menciptakan umpan balik cepat (fast feedback loop) sehingga leader, QC, dan maintenance masih punya waktu bertindak di shift yang sama.',
  },
  {
    id: 'q-m04-10',
    moduleId: 'mod-04',
    lessonId: 'm04-l06',
    lessonCode: '04.06',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pabrik terus menunda jadwal Preventive Maintenance (PM) selama berminggu-minggu demi mengejar target output harian. Apa konsekuensi paling umum yang terjadi?',
    options: [
      { id: 'a', label: 'Keausan menumpuk hingga memicu Breakdown Maintenance mendadak yang durasi & biayanya jauh lebih besar dibanding jendela PM yang ditunda' },
      { id: 'b', label: 'Komponen mesin otomatis memperbaiki diri selama produksi penuh' },
      { id: 'c', label: 'Konsumsi energi mesin selalu turun drastis' },
      { id: 'd', label: 'PM Compliance otomatis tetap bernilai 100%' },
    ],
    correctOptionId: 'a',
    explanation:
      'Menunda PM demi output jangka pendek mendorong pabrik ke budaya "pemadam kebakaran" (reactive maintenance), meningkatkan unplanned downtime dan risiko keselamatan.',
  },
  {
    id: 'q-m04-11',
    moduleId: 'mod-04',
    lessonId: 'm04-l07',
    lessonCode: '04.07',
    kind: 'Diagnosis Masalah',
    prompt:
      'Sebuah mesin mencatat PM Compliance 100% selama 3 bulan berturut-turut, namun kerusakan sensor yang sama tetap muncul 4 kali sebulan. Evaluasi apa yang paling tepat?',
    options: [
      { id: 'a', label: 'Tinjau isi dan kualitas checklist PM — bisa jadi area/komponen penyebab belum tercakup, kriteria OK/NG kabur, atau frekuensi PM kurang rapat' },
      { id: 'b', label: 'Rayakan hasil karena PM Compliance sudah 100%' },
      { id: 'c', label: 'Hentikan seluruh program PM karena dianggap tidak ada gunanya' },
      { id: 'd', label: 'Sembunyikan catatan kerusakan sensor dari laporan bulanan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Keberhasilan PM diukur dari menurunnya unplanned downtime (efektivitas), bukan sekadar jumlah kertas tercentang (kepatuhan).',
  },
  {
    id: 'q-m04-12',
    moduleId: 'mod-04',
    lessonId: 'm04-l09',
    lessonCode: '04.09',
    kind: 'Skenario PE',
    prompt:
      'Saat merekap 18 Work Order terbuka, terdapat 5 WO berstatus "Waiting Part" dan 2 di antaranya menyangkut mesin bottleneck. Bagaimana Anda menyusun laporan ke pembimbing?',
    options: [
      { id: 'a', label: 'Menempatkan 2 WO bottleneck di urutan teratas lengkap dengan lama penundaan (aging) dan potensi dampaknya ke output' },
      { id: 'b', label: 'Mengurutkan secara acak tanpa keterangan prioritas' },
      { id: 'c', label: 'Menutup kedua WO tersebut agar daftar backlog tampak kecil' },
      { id: 'd', label: 'Menunggu hingga mesin benar-benar berhenti total baru melapor' },
    ],
    correctOptionId: 'a',
    explanation:
      'Pengelolaan aging backlog berbasis risiko (keselamatan, kualitas, bottleneck) membantu pimpinan maintenance & pembelian memfokuskan tindakan pada dampak terbesar.',
  },
  {
    id: 'q-m04-13',
    moduleId: 'mod-04',
    lessonId: 'm04-l11',
    lessonCode: '04.11',
    kind: 'Skenario PE',
    prompt:
      'Apa keuntungan jangka panjang menuliskan catatan Machine History Log yang spesifik (waktu eksak, kode mesin, gejala, tindakan, rencana follow-up) dibanding hanya menulis "sudah dibetulkan"?',
    options: [
      { id: 'a', label: 'Memungkinkan analisis MTTR akurat, mendeteksi komponen yang berulang rusak, serta menjaga ingatan teknis lintas shift dan waktu' },
      { id: 'b', label: 'Membuat kapasitas gudang menjadi dua kali lipat' },
      { id: 'c', label: 'Menghilangkan kebutuhan prosedur keselamatan LOTO' },
      { id: 'd', label: 'Memastikan mesin tidak pernah lagi membutuhkan pelumasan' },
    ],
    correctOptionId: 'a',
    explanation:
      'Dokumentasi faktual 5W1H mengubah perbaikan insidental menjadi data berharga untuk evaluasi keandalan, pembaruan PM, dan pencegahan gangguan berulang.',
  },
];

export const QUIZ_MODULE_META: Record<
  QuizQuestion['moduleId'],
  { number: string; shortTitle: string }
> = {
  'mod-01': { number: '01', shortTitle: 'Proses Manufaktur Kulkas' },
  'mod-02': { number: '02', shortTitle: 'Mesin & Otomasi' },
  'mod-03': { number: '03', shortTitle: 'Dasar PE & KPI' },
  'mod-04': { number: '04', shortTitle: 'Kontrol & Maintenance' },
};

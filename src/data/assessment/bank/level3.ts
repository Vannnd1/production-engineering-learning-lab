import type { KnowledgeQuestion } from '../types';

export const LEVEL_3_QUESTIONS: KnowledgeQuestion[] = [
  // ===================== l3-01 — Production Systems (3) =====================
  {
    id: 'q-m03-07',
    lessonId: 'l3-01',
    kind: 'Pemahaman Konsep',
    prompt:
      'Saat mengevaluasi sistem produksi, kerangka SQCD yang menjadi kompas Production Engineering merupakan singkatan dari?',
    options: [
      {
        id: 'a',
        label: 'Safety, Quality, Cost, Delivery',
        feedback: 'Benar! Urutan prioritas SQCD memastikan sistem produksi aman, bermutu, hemat biaya, dan tepat waktu.',
      },
      {
        id: 'b',
        label: 'Speed, Quantity, Cleaning, Design',
        feedback: 'Kurang tepat. Kecepatan dan kuantitas tidak boleh mengorbankan keselamatan dan kualitas.',
      },
      {
        id: 'c',
        label: 'Software, Query, Control, Data',
        feedback: 'Bukan. Itu lebih dekat ke istilah teknologi informasi, bukan pilar evaluasi lantai pabrik SQCD.',
      },
      {
        id: 'd',
        label: 'Shift, Queue, Capacity, Downtime',
        feedback: 'Itu adalah beberapa variabel operasional produksi, bukan kepanjangan resmi SQCD.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'SQCD (Safety, Quality, Cost, Delivery) menjaga keputusan perbaikan sistem produksi tetap seimbang dengan keselamatan sebagai prioritas utama.',
  },
  {
    id: 'q-m03-08',
    lessonId: 'l3-01',
    kind: 'Perhitungan',
    prompt:
      'Menurut Little’s Law (Lead Time = WIP ÷ Throughput), jika rata-rata WIP di lantai lini 60 unit dan throughput lini 20 unit/jam, berapa estimasi Lead Time?',
    termNote: 'WIP: Work-in-Process (unit setengah jadi yang sedang berada dalam proses/antrean).',
    options: [
      {
        id: 'a',
        label: '0,33 jam',
        feedback: 'Keliru. Itu hasil membalik rumus menjadi Throughput ÷ WIP (20 ÷ 60).',
      },
      {
        id: 'b',
        label: '3,0 jam',
        feedback: 'Tepat! Lead Time = 60 unit ÷ 20 unit/jam = 3,0 jam.',
      },
      {
        id: 'c',
        label: '40 jam',
        feedback: 'Salah operasi. Little’s Law membagi WIP dengan Throughput, bukan mengurangkan.',
      },
      {
        id: 'd',
        label: '80 jam',
        feedback: 'Salah operasi. Lead Time bukan penjumlahan WIP dan Throughput.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Lead Time = 60 unit ÷ 20 unit/jam = 3,0 jam. Mengurangi penumpukan WIP berlebih secara langsung memperpendek waktu tunggu produk melewati lini.',
  },
  {
    id: 'q-l3-01-03',
    lessonId: 'l3-01',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa aliran pull dengan batas buffer terkendali lebih dianjurkan dibanding aliran push tanpa batas saat terjadi gangguan di stasiun hilir?',
    options: [
      {
        id: 'a',
        label: 'Agar proses hulu tetap memproduksi nonstop sehingga lantai penuh WIP',
        feedback: 'Itu justru kelemahan sistem push yang menimbulkan overproduction dan ruang sempit.',
      },
      {
        id: 'b',
        label: 'Agar penumpukan WIP tertahan dan cacat dari hulu lebih cepat terlihat sebelum meluas',
        feedback: 'Benar! Batas buffer menghentikan produksi hulu sementara saat hilir penuh sehingga masalah tidak tertimbun.',
      },
      {
        id: 'c',
        label: 'Agar seluruh mesin di pabrik tidak pernah membutuhkan jadwal perawatan',
        feedback: 'Tidak tepat. Pull system mengatur aliran material, bukan menghapus kebutuhan Preventive Maintenance.',
      },
      {
        id: 'd',
        label: 'Agar Lead Time otomatis menjadi dua kali lebih lama dari sistem push',
        feedback: 'Terbalik. Membatasi WIP justru memperpendek Lead Time.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Pada sistem pull, stasiun hulu mengikuti kebutuhan aktual hilir sehingga jumlah WIP terkendali, risiko benturan/gores turun, dan cacat hulu cepat terdeteksi.',
  },

  // ===================== l3-02 — Productivity and Efficiency (3) =====================
  {
    id: 'q-m03-01',
    lessonId: 'l3-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan mendasar antara Productivity dan Efficiency dalam evaluasi produksi?',
    options: [
      {
        id: 'a',
        label: 'Productivity = Output ÷ Input (seberapa banyak hasil per sumber daya); Efficiency membandingkan aktual terhadap standar/target',
        feedback: 'Benar! Productivity bersatuan rasio sumber daya, sedangkan Efficiency berupa persentase terhadap target.',
      },
      {
        id: 'b',
        label: 'Productivity selalu diukur dalam persen, sedangkan Efficiency dalam kilogram',
        feedback: 'Terbalik dan tidak akurat. Efficiency dinyatakan dalam persen (%), bukan kilogram.',
      },
      {
        id: 'c',
        label: 'Keduanya memiliki rumus yang sama persis',
        feedback: 'Salah. Kedua indikator ini menjawab pertanyaan evaluasi yang berbeda.',
      },
      {
        id: 'd',
        label: 'Efficiency hanya dipakai untuk bagian gudang, bukan lini perakitan',
        feedback: 'Tidak benar. Efficiency digunakan luas di seluruh lini perakitan dan proses manufaktur.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Produktivitas mengukur rasio keluaran terhadap masukan (mis. unit/operator), sedangkan efisiensi menunjukkan seberapa dekat aktual mencapai standar/target rencana (%).',
  },
  {
    id: 'q-l3-02-02',
    lessonId: 'l3-02',
    kind: 'Perhitungan',
    prompt:
      'Suatu lini dengan 14 operator menghasilkan 420 unit aktual dari target standar 500 unit. Berapa Productivity dan Efficiency lini tersebut?',
    options: [
      {
        id: 'a',
        label: 'Productivity = 30 unit/operator; Efficiency = 84,0%',
        feedback: 'Tepat! 420 ÷ 14 = 30 unit/operator, dan (420 ÷ 500) × 100% = 84,0%.',
      },
      {
        id: 'b',
        label: 'Productivity = 35,7 unit/operator; Efficiency = 84,0%',
        feedback: 'Hati-hati: 35,7 itu hasil membagi target 500 dengan 14, bukan output aktual 420.',
      },
      {
        id: 'c',
        label: 'Productivity = 30 unit/operator; Efficiency = 119,0%',
        feedback: 'Efficiency terbalik. Seharusnya Aktual ÷ Target (420 ÷ 500), bukan Target ÷ Aktual.',
      },
      {
        id: 'd',
        label: 'Productivity = 84 unit/operator; Efficiency = 30,0%',
        feedback: 'Nilai kedua metrik tertukar satu sama lain.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Productivity = 420 unit ÷ 14 operator = 30 unit/operator. Efficiency = (420 ÷ 500) × 100% = 84,0%.',
  },
  {
    id: 'q-l3-02-03',
    lessonId: 'l3-02',
    kind: 'Interpretasi Data',
    prompt:
      'Output shift naik dari 420 unit (14 operator) menjadi 448 unit (16 operator). Bagaimana penilaian paling akurat terhadap produktivitas tenaga kerjanya?',
    options: [
      {
        id: 'a',
        label: 'Produktivitas naik karena total output bertambah 28 unit',
        feedback: 'Kurang lengkap. Kenaikan output (+6,7%) ternyata lebih kecil dibanding tambahan operator (+14,3%).',
      },
      {
        id: 'b',
        label: 'Produktivitas turun dari 30,0 menjadi 28,0 unit/operator (−6,7%)',
        feedback: 'Benar! 420 ÷ 14 = 30,0 turun menjadi 448 ÷ 16 = 28,0 unit/operator.',
      },
      {
        id: 'c',
        label: 'Produktivitas tetap sama karena perubahan kedua angka sebanding',
        feedback: 'Tidak sebanding — hitung ulang masing-masing rasio Output ÷ Input.',
      },
      {
        id: 'd',
        label: 'Produktivitas tidak bisa dihitung tanpa mengetahui harga jual produk',
        feedback: 'Salah. Produktivitas fisik (unit/operator) dapat langsung dihitung dari output dan input tenaga kerja.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Output memang naik dari 420 ke 448 unit, tetapi Productivity = Output ÷ Input turun dari 30,0 menjadi 28,0 unit/operator (−2/30 = −6,7%).',
  },

  // ===================== l3-03 — Cycle Time, Takt Time, Lead Time (3) =====================
  {
    id: 'q-m03-02',
    lessonId: 'l3-03',
    kind: 'Perhitungan',
    prompt:
      'Waktu produksi tersedia (Available Time) satu shift adalah 450 menit dan permintaan pelanggan 300 unit. Berapa Takt Time lini tersebut?',
    options: [
      {
        id: 'a',
        label: '0,67 menit per unit (40 detik/unit)',
        feedback: 'Keliru. Itu hasil membalik rumus menjadi Demand ÷ Available Time (300 ÷ 450).',
      },
      {
        id: 'b',
        label: '1,5 menit per unit (90 detik/unit)',
        feedback: 'Tepat! 450 menit ÷ 300 unit = 1,5 menit/unit atau 90 detik/unit.',
      },
      {
        id: 'c',
        label: '2,0 menit per unit (120 detik/unit)',
        feedback: 'Salah hitung. 450 ÷ 300 bukan 2,0.',
      },
      {
        id: 'd',
        label: '150 menit per unit',
        feedback: 'Salah operasi. Itu adalah pengurangan 450 − 300, bukan pembagian.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Takt Time = Available Time ÷ Customer Demand = 450 menit ÷ 300 unit = 1,5 menit/unit (90 detik/unit).',
  },
  {
    id: 'q-l3-03-02',
    lessonId: 'l3-03',
    kind: 'Perhitungan',
    prompt:
      'Jika Available Production Time adalah 450 menit dan Customer Demand 500 unit/shift, berapa Takt Time dalam satuan DETIK per unit?',
    options: [
      {
        id: 'a',
        label: '0,9 detik/unit',
        feedback: 'Galat satuan! 450 ÷ 500 = 0,9 itu masih dalam MENIT/unit, belum dikalikan 60.',
      },
      {
        id: 'b',
        label: '54 detik/unit',
        feedback: 'Tepat! (450 × 60 detik) ÷ 500 unit = 27.000 ÷ 500 = 54 detik/unit.',
      },
      {
        id: 'c',
        label: '66,7 detik/unit',
        feedback: 'Keliru. Itu hasil membalik menjadi (500 ÷ 450) × 60.',
      },
      {
        id: 'd',
        label: '90 detik/unit',
        feedback: 'Angka 90 detik/unit berlaku untuk demand 300 unit, bukan 500 unit.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Konversi satuan terlebih dahulu: 450 menit × 60 = 27.000 detik. Takt Time = 27.000 ÷ 500 = 54 detik/unit.',
  },
  {
    id: 'q-l3-03-03',
    lessonId: 'l3-03',
    kind: 'Skenario PE',
    prompt:
      'Pada shift 450 menit (27.000 detik) dengan Takt Time 54 detik/unit (demand 500 unit), Cycle Time aktual lini ternyata 60 detik/unit. Apa dampaknya?',
    options: [
      {
        id: 'a',
        label: 'Lini surplus karena CT (60) lebih besar daripada TT (54)',
        feedback: 'Terbalik! Cycle Time lebih besar berarti lini lebih LAMBAT dari irama permintaan.',
      },
      {
        id: 'b',
        label: 'Output maksimum hanya 450 unit sehingga lini defisit 50 unit dari demand',
        feedback: 'Benar! 27.000 ÷ 60 = 450 unit (kurang 50 unit dari target 500 unit).',
      },
      {
        id: 'c',
        label: 'Tidak berdampak karena selisih hanya 6 detik per unit',
        feedback: '6 detik × 500 unit = 3.000 detik (50 menit!) kekurangan kapasitas per shift.',
      },
      {
        id: 'd',
        label: 'Lead Time otomatis turun menjadi nol',
        feedback: 'Salah. Justru antrean dan keterlambatan kirim meningkat saat CT > TT.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Karena CT (60 dtk) > TT (54 dtk), lini hanya mampu menghasilkan maksimal 27.000 ÷ 60 = 450 unit/shift — defisit 50 unit tanpa perbaikan proses.',
  },

  // ===================== l3-04 — Capacity and Utilization (3) =====================
  {
    id: 'q-m03-09',
    lessonId: 'l3-04',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa menargetkan utilisasi mesin 100% terus-menerus tanpa menyisakan ruang untuk PM dan buffer kecil sering menjadi bumerang?',
    options: [
      {
        id: 'a',
        label: 'Karena tidak ada ruang pemulihan saat terjadi gangguan kecil maupun pelaksanaan Preventive Maintenance, sehingga jadwal mudah runtuh',
        feedback: 'Tepat! Over-commitment tanpa jendela perawatan memicu breakdown dan lembur berantai.',
      },
      {
        id: 'b',
        label: 'Karena mesin listrik akan otomatis berputar terbalik di atas 95%',
        feedback: 'Tidak benar secara teknis. Masalahnya ada pada keandalan jadwal dan keausan mesin.',
      },
      {
        id: 'c',
        label: 'Karena kualitas produk selalu turun saat utilisasi di bawah 100%',
        feedback: 'Keliru. Justru mesin yang terawat baik menjaga konsistensi kualitas.',
      },
      {
        id: 'd',
        label: 'Tidak ada dampak negatif sama sekali',
        feedback: 'Mengabaikan jendela PM dan changeover adalah penyebab umum jadwal gagal tercapai.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Kapasitas aktual selalu lebih rendah dari kapasitas teoretis karena changeover, istirahat, dan PM. Jadwal tanpa ruang napas mudah runtuh akibat gangguan kecil.',
  },
  {
    id: 'q-l3-04-02',
    lessonId: 'l3-04',
    kind: 'Perhitungan',
    prompt:
      'Dengan Available Time 450 menit (27.000 detik) dan Ideal Cycle Time 50 detik/unit, mesin menghasilkan 420 unit aktual. Berapa Capacity Utilization (%) mesin tersebut?',
    options: [
      {
        id: 'a',
        label: '77,8%',
        feedback: 'Benar! Kapasitas teoretis = 27.000 ÷ 50 = 540 unit; Utilisasi = (420 ÷ 540) × 100% = 77,8%.',
      },
      {
        id: 'b',
        label: '84,0%',
        feedback: 'Itu adalah Efficiency terhadap target 500 unit (420 ÷ 500), bukan terhadap kapasitas teoretis 540 unit.',
      },
      {
        id: 'c',
        label: '93,3%',
        feedback: 'Keliru. 420 ÷ 450 mencampur unit dengan menit.',
      },
      {
        id: 'd',
        label: '128,6%',
        feedback: 'Terbalik. Itu hasil membagi 540 ÷ 420.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Theoretical Capacity = 27.000 dtk ÷ 50 dtk/unit = 540 unit. Capacity Utilization = (420 ÷ 540) × 100% = 77,78% ≈ 77,8%.',
  },
  {
    id: 'q-l3-04-03',
    lessonId: 'l3-04',
    kind: 'Skenario PE',
    prompt:
      'Sebuah lini selalu kekurangan output harian padahal utilisasi kapasitasnya tercatat baru 70%. Tindakan awal paling bijak bagi PE sebelum menyetujui pembelian mesin baru adalah?',
    options: [
      {
        id: 'a',
        label: 'Langsung membeli mesin tambahan agar tidak lembur lagi',
        feedback: 'Berisiko memboroskan investasi sebelum sumber kehilangan 30% kapasitas diketahui.',
      },
      {
        id: 'b',
        label: 'Mengaudit penyebab hilangnya 30% kapasitas (hidden capacity) seperti downtime, changeover, atau tunggu material',
        feedback: 'Tepat! Memulihkan lost capacity biasanya jauh lebih cepat dan murah daripada menambah mesin baru.',
      },
      {
        id: 'c',
        label: 'Menghapus perhitungan kapasitas teoretis dari laporan',
        feedback: 'Menghilangkan metrik hanya menyembunyikan potensi perbaikan.',
      },
      {
        id: 'd',
        label: 'Mempercepat pemeriksaan QC supaya waktu uji berkurang',
        feedback: 'Melanggar prinsip kualitas dan berisiko meloloskan produk cacat.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Selalu periksa ke mana perginya lost capacity (downtime, setup, minor stops) sebelum mengusulkan investasi mesin baru atau lembur permanen.',
  },

  // ===================== l3-05 — Downtime Analysis (3) =====================
  {
    id: 'q-m03-10',
    lessonId: 'l3-05',
    kind: 'Perhitungan',
    prompt:
      'Dalam satu shift dengan Planned Production Time 450 menit terjadi Unplanned Downtime 45 menit. Berapa Operating Time dan Availability (%)?',
    options: [
      {
        id: 'a',
        label: 'Operating Time 405 menit; Availability 90,0%',
        feedback: 'Benar! Operating = 450 − 45 = 405 mnt; Availability = (405 ÷ 450) × 100% = 90,0%.',
      },
      {
        id: 'b',
        label: 'Operating Time 495 menit; Availability 110,0%',
        feedback: 'Keliru. Downtime harus dikurangkan dari Planned Time, bukan ditambahkan.',
      },
      {
        id: 'c',
        label: 'Operating Time 405 menit; Availability 10,0%',
        feedback: '10,0% adalah persentase downtime (45 ÷ 450), bukan Availability.',
      },
      {
        id: 'd',
        label: 'Operating Time 45 menit; Availability 50,0%',
        feedback: '45 menit adalah durasi henti, bukan waktu operasi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Operating Time = 450 − 45 = 405 menit. Availability = (405 ÷ 450) × 100% = 90,0%.',
  },
  {
    id: 'q-l3-05-02',
    lessonId: 'l3-05',
    kind: 'Perhitungan',
    prompt:
      'Shift memiliki Planned Production Time 450 menit dan total Unplanned Downtime 65 menit. Berapa Operating Time dan Availability (%)?',
    options: [
      {
        id: 'a',
        label: 'Operating Time 385 menit; Availability 85,6%',
        feedback: 'Tepat! 450 − 65 = 385 mnt; (385 ÷ 450) × 100% = 85,56% ≈ 85,6%.',
      },
      {
        id: 'b',
        label: 'Operating Time 385 menit; Availability 14,4%',
        feedback: '14,4% adalah porsi waktu hilang (65 ÷ 450), bukan Availability.',
      },
      {
        id: 'c',
        label: 'Operating Time 415 menit; Availability 92,2%',
        feedback: 'Salah kurangi: 450 − 65 = 385 menit, bukan 415 menit.',
      },
      {
        id: 'd',
        label: 'Operating Time 385 menit; Availability 80,2%',
        feedback: 'Hati-hati pembagi: bagi dengan Planned Production Time (450), bukan total shift 480.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Operating Time = 450 − 65 = 385 menit. Availability = (385 ÷ 450) × 100% = 85,56% ≈ 85,6%.',
  },
  {
    id: 'q-l3-05-03',
    lessonId: 'l3-05',
    kind: 'Diagnosis Masalah',
    prompt:
      'Laporan Availability tampak tinggi (97%), tetapi output tetap meleset jauh dan sebagian besar downtime yang tercatat tertulis "Lain-lain". Apa masalah utamanya?',
    options: [
      {
        id: 'a',
        label: 'Minor stoppages kemungkinan tidak tercatat dan kode alasan terlalu umum sehingga akar kerugian tersembunyi',
        feedback: 'Benar! Henti singkat yang dilewatkan menyamarkan hilangnya waktu, sementara kode "Lain-lain" membutakan analisis Pareto.',
      },
      {
        id: 'b',
        label: 'Availability di atas 95% selalu membuktikan mesin bebas masalah',
        feedback: 'Salah. Angka tinggi buatan justru bisa terjadi akibat pencatatan tidak lengkap.',
      },
      {
        id: 'c',
        label: 'Kategori "Lain-lain" cukup dibagi rata ke departemen QC dan gudang',
        feedback: 'Tidak boleh menebak atau membagi data tanpa bukti lapangan.',
      },
      {
        id: 'd',
        label: 'Istirahat resmi seharusnya dimasukkan ke Unplanned Downtime',
        feedback: 'Keliru. Istirahat resmi adalah Planned Downtime yang dikeluarkan dari Planned Production Time.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pencatatan jujur dan spesifik sangat penting: minor stoppages yang tidak dicatat serta dominasi kode "Lain-lain" membuat akar masalah gagal terlihat.',
  },

  // ===================== l3-06 — Bottleneck Analysis (3) =====================
  {
    id: 'q-m03-03',
    lessonId: 'l3-06',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Empat stasiun berurutan memiliki Cycle Time: S1 = 45 dtk, S2 = 52 dtk, S3 = 75 dtk, S4 = 48 dtk. Jika kita mempercepat S1 menjadi 35 dtk, apa dampaknya pada output total lini?',
    options: [
      {
        id: 'a',
        label: 'Output total meningkat tajam mengikuti S1',
        feedback: 'Salah. Output lini serial dikunci oleh stasiun paling lambat (S3 = 75 dtk).',
      },
      {
        id: 'b',
        label: 'Output total TIDAK bertambah; justru antrean WIP menumpuk di depan S3 yang tetap menjadi bottleneck (75 dtk)',
        feedback: 'Tepat! Mempercepat stasiun non-bottleneck hanya mendorong barang lebih cepat ke antrean bottleneck.',
      },
      {
        id: 'c',
        label: 'Bottleneck otomatis pindah ke S4',
        feedback: 'Tidak tepat. S4 hanya 48 dtk, jauh lebih cepat daripada S3 (75 dtk).',
      },
      {
        id: 'd',
        label: 'Idle time seluruh stasiun langsung menjadi nol',
        feedback: 'Justru waktu menganggur di stasiun selain S3 makin besar.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Output lini serial ditentukan oleh bottleneck (S3 = 75 detik/unit). Mempercepat stasiun non-bottleneck hanya menambah tumpukan WIP.',
  },
  {
    id: 'q-l3-06-02',
    lessonId: 'l3-06',
    kind: 'Diagnosis Masalah',
    prompt:
      'Saat observasi lantai pabrik, terlihat tumpukan kabinet padat sebelum Stasiun B (blocking), sementara operator Stasiun C sering menganggur menunggu barang (starvation). Stasiun mana yang menjadi bottleneck?',
    options: [
      {
        id: 'a',
        label: 'Stasiun A (jauh sebelum tumpukan)',
        feedback: 'Kurang tepat. Tumpukan berada tepat di belakang Stasiun B.',
      },
      {
        id: 'b',
        label: 'Stasiun B',
        feedback: 'Benar! Bottleneck selalu ditandai oleh antrean menumpuk di hulunya (blocking) dan kekosongan di hilirnya (starvation).',
      },
      {
        id: 'c',
        label: 'Stasiun C',
        feedback: 'Stasiun C justru kekurangan pasokan (starvation), bukan penghambatnya.',
      },
      {
        id: 'd',
        label: 'Tidak ada bottleneck karena seluruh lini masih bergerak',
        feedback: 'Salah. Gejala blocking dan starvation adalah petunjuk visual kuat adanya bottleneck.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Tanda visual klasik bottleneck di lantai produksi adalah penumpukan WIP di hulu (blocking) dan stasiun hilir menunggu kosong (starvation).',
  },
  {
    id: 'q-l3-06-03',
    lessonId: 'l3-06',
    kind: 'Skenario PE',
    prompt:
      'Lima stasiun awalnya memiliki CT [40, 55, 38, 42, 45] detik. Setelah perbaikan, Stasiun 2 turun dari 55 menjadi 40 detik. Apa yang terjadi?',
    options: [
      {
        id: 'a',
        label: 'Terjadi shifting bottleneck — kini Stasiun 5 (45 detik) menjadi bottleneck baru',
        feedback: 'Tepat! Dari profil baru [40, 40, 38, 42, 45], nilai maksimum berpindah ke Stasiun 5 (45 dtk).',
      },
      {
        id: 'b',
        label: 'Stasiun 2 tetap menjadi bottleneck selamanya',
        feedback: 'Salah. Stasiun 2 kini sudah lebih cepat dari Stasiun 4 (42 dtk) dan Stasiun 5 (45 dtk).',
      },
      {
        id: 'c',
        label: 'Output lini tidak berubah sedikit pun meski Stasiun 2 lebih cepat',
        feedback: 'Keliru! Kapasitas justru naik dari 55 dtk/unit menjadi dibatasi oleh 45 dtk/unit.',
      },
      {
        id: 'd',
        label: 'Stasiun 3 (38 detik) menjadi bottleneck baru',
        feedback: 'Stasiun 3 adalah stasiun tercepat, bukan terlama.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Setiap kali bottleneck berhasil dipercepat, ukur ulang seluruh stasiun karena hambatan dapat berpindah ke stasiun terlama berikutnya (shifting bottleneck).',
  },

  // ===================== l3-07 — Line Balancing (3) =====================
  {
    id: 'q-m03-11',
    lessonId: 'l3-07',
    kind: 'Perhitungan',
    prompt:
      'Sebuah lini memiliki 4 workstation dengan Cycle Time: 40, 50, 60, dan 50 detik (Total Work Content = 200 dtk). Berapa Line Efficiency (%) berdasarkan bottleneck 60 dtk?',
    termNote: 'Line Efficiency = Total Work Content ÷ (Jumlah Stasiun × Bottleneck CT) × 100%.',
    options: [
      {
        id: 'a',
        label: '66,7%',
        feedback: 'Salah. Itu hasil membagi 200 ÷ 300, padahal jumlah stasiun 4 × 60 = 240 dtk.',
      },
      {
        id: 'b',
        label: '83,3%',
        feedback: 'Tepat! 200 ÷ (4 × 60) × 100% = 200 ÷ 240 × 100% = 83,3%.',
      },
      {
        id: 'c',
        label: '100,0%',
        feedback: '100% hanya tercapai jika seluruh 4 stasiun punya waktu siklus identik (mis. semua 50 dtk).',
      },
      {
        id: 'd',
        label: '50,0%',
        feedback: 'Kurang tepat. Pastikan pembilang adalah Total Work Content (200 dtk).',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Kapasitas waktu per siklus = 4 × 60 = 240 dtk. Line Efficiency = (200 ÷ 240) × 100% = 83,3%, dengan Idle Time 40 dtk/unit.',
  },
  {
    id: 'q-l3-07-02',
    lessonId: 'l3-07',
    kind: 'Perhitungan',
    prompt:
      'Lini 5 stasiun memiliki waktu [40, 55, 38, 42, 45] detik (Total = 220 dtk, Bottleneck = 55 dtk). Berapa Idle Time dan Balance Delay (%) lini tersebut?',
    options: [
      {
        id: 'a',
        label: 'Idle Time = 55 dtk/unit; Balance Delay = 20,0%',
        feedback: 'Benar! Kapasitas 5 × 55 = 275 dtk → Idle = 275 − 220 = 55 dtk; Efficiency = 80,0%; Delay = 20,0%.',
      },
      {
        id: 'b',
        label: 'Idle Time = 45 dtk/unit; Balance Delay = 15,0%',
        feedback: 'Salah hitung. Cek ulang 5 × 55 = 275 lalu kurangi Total Work Content 220.',
      },
      {
        id: 'c',
        label: 'Idle Time = 55 dtk/unit; Balance Delay = 80,0%',
        feedback: '80,0% adalah Line Efficiency, sedangkan Balance Delay adalah 100% − Line Efficiency (20,0%).',
      },
      {
        id: 'd',
        label: 'Idle Time = 10 dtk/unit; Balance Delay = 4,3%',
        feedback: 'Angka itu adalah kondisi SESUDAH balancing [44, 46, 44, 43, 43], bukan kondisi awal.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Total waktu dialokasikan = 5 × 55 = 275 dtk. Idle Time = 275 − 220 = 55 dtk/unit. Line Efficiency = 220 ÷ 275 = 80,0%, sehingga Balance Delay = 20,0%.',
  },
  {
    id: 'q-l3-07-03',
    lessonId: 'l3-07',
    kind: 'Skenario PE',
    prompt:
      'Rancangan Line Balancing di spreadsheet berhasil mencapai efisiensi 96%, tetapi saat dicoba di lini gagal karena komponen A harus dipasang sebelum panel B. Prinsip apa yang terlewat?',
    options: [
      {
        id: 'a',
        label: 'Aturan urutan teknis (precedence) serta validasi fisik bersama leader lini',
        feedback: 'Tepat! Pemindahan elemen kerja selalu wajib mematuhi urutan perakitan fisik, lokasi alat, dan ergonomi.',
      },
      {
        id: 'b',
        label: 'Rumus Line Efficiency seharusnya memakai rata-rata, bukan bottleneck',
        feedback: 'Salah. Rumus Line Efficiency memang menggunakan CT Bottleneck.',
      },
      {
        id: 'c',
        label: 'Line Balancing hanya boleh dilakukan jika ada lebih dari 20 stasiun',
        feedback: 'Tidak benar. Lini dengan 2–5 stasiun pun tetap sangat diuntungkan oleh balancing.',
      },
      {
        id: 'd',
        label: 'Operator seharusnya langsung menebak urutan baru tanpa diskusi',
        feedback: 'Berbahaya bagi keselamatan dan kualitas perakitan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Angka balancing di kertas wajib divalidasi terhadap precedence fisik, ketersediaan alat, ergonomi, dan keselamatan operator.',
  },

  // ===================== l3-08 — OEE (3) =====================
  {
    id: 'q-m03-04',
    lessonId: 'l3-08',
    kind: 'Perhitungan',
    prompt:
      'Diketahui Availability = 80%, Performance = 90%, dan Quality = 95%. Berapa nilai OEE mesin tersebut?',
    termNote: 'OEE = Availability × Performance × Quality.',
    options: [
      {
        id: 'a',
        label: '88,3%',
        feedback: 'Keliru. Itu adalah rata-rata aritmetika, padahal OEE harus DIKALIKAN.',
      },
      {
        id: 'b',
        label: '68,4%',
        feedback: 'Tepat! 0,80 × 0,90 × 0,95 = 0,684 atau 68,4%.',
      },
      {
        id: 'c',
        label: '76,0%',
        feedback: 'Itu hanya hasil 0,80 × 0,95 tanpa mengalikan faktor Performance (0,90).',
      },
      {
        id: 'd',
        label: '95,0%',
        feedback: 'OEE tidak diambil dari komponen tertinggi saja.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'OEE bersifat multiplikatif: 0,80 × 0,90 × 0,95 = 0,684 (68,4%). Setiap kerugian di satu komponen ikut menarik turun skor keseluruhan.',
  },
  {
    id: 'q-l3-08-02',
    lessonId: 'l3-08',
    kind: 'Perhitungan',
    prompt:
      'Planned Time = 450 mnt, Downtime = 65 mnt, Ideal CT = 50 dtk/unit, Actual Total Count = 420 unit, dan Defect = 18 unit. Berapa nilai OEE mesin tersebut?',
    options: [
      {
        id: 'a',
        label: '74,4%',
        feedback: 'Tepat! A = 85,6% (385/450), P = 90,9% (21.000/23.100), Q = 95,7% (402/420) → OEE = 74,4% (cek cepat: 402×50 ÷ 27.000 = 74,4%).',
      },
      {
        id: 'b',
        label: '84,0%',
        feedback: 'Itu adalah Production Achievement terhadap target 500 unit (420 ÷ 500), bukan OEE.',
      },
      {
        id: 'c',
        label: '90,7%',
        feedback: 'Salah. OEE bukan rata-rata ketiga komponen A, P, dan Q.',
      },
      {
        id: 'd',
        label: '77,8%',
        feedback: '77,8% adalah (420 ÷ 540), yakni mengabaikan 18 unit defect (Quality).',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Operating Time = 385 mnt (23.100 dtk); Good = 402 unit. OEE = (385/450) × (21.000/23.100) × (402/420) = 67/90 = 74,44% ≈ 74,4%.',
  },
  {
    id: 'q-l3-08-03',
    lessonId: 'l3-08',
    kind: 'Diagnosis Masalah',
    prompt:
      'Saat memasukkan data shift ke Kalkulator OEE, komponen Performance tiba-tiba menunjukkan angka 108%. Apa dugaan paling logis yang wajib dicek ulang PE?',
    options: [
      {
        id: 'a',
        label: 'Ideal Cycle Time yang dipakai terlalu lambat atau ada kesalahan pencatatan jumlah unit/Operating Time',
        feedback: 'Benar! Performance di atas 100% menandakan ketidakakuratan baseline Ideal CT atau data log shift.',
      },
      {
        id: 'b',
        label: 'Mesin bekerja sempurna sehingga tidak perlu diperiksa lagi',
        feedback: 'Tidak mungkin secara definisi melewati kemampuan ideal tanpa salah baseline/input.',
      },
      {
        id: 'c',
        label: 'Komponen Quality pasti ikut bernilai 108%',
        feedback: 'Tidak berhubungan — Quality selalu maksimal 100% karena Good ≤ Total.',
      },
      {
        id: 'd',
        label: 'Rumus OEE otomatis mengabaikan angka di atas 100%',
        feedback: 'Salah. Angka itu justru akan menggelembungkan OEE secara keliru jika tidak diaudit.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Performance > 100% adalah sinyal peringatan untuk meninjau ulang Ideal Cycle Time, konversi satuan detik/menit, serta keakuratan hitungan unit dan downtime.',
  },

  // ===================== l3-09 — Production KPIs (3) =====================
  {
    id: 'q-m03-05',
    lessonId: 'l3-09',
    kind: 'Skenario PE',
    prompt:
      'Shift A berhasil mencetak output 105% dari target harian, namun belakangan diketahui Defect Rate naik dari 1% menjadi 9%. Pelajaran KPI apa yang paling tepat?',
    options: [
      {
        id: 'a',
        label: 'Cukup tampilkan angka output karena sudah melebihi target',
        feedback: 'Menyesatkan karena menyembunyikan biaya rework dan kerugian material.',
      },
      {
        id: 'b',
        label: 'KPI harus dibaca berpasangan (kuantitas vs kualitas); output tinggi dengan cacat tinggi merusak efektivitas nyata',
        feedback: 'Benar! Membaca kuantitas berdampingan dengan Defect Rate mencegah sub-optimasi.',
      },
      {
        id: 'c',
        label: 'Angka Defect Rate selalu tidak penting jika mesin tidak pernah breakdown',
        feedback: 'Keliru. Produk cacat langsung menggerus Good Output dan kepercayaan pelanggan.',
      },
      {
        id: 'd',
        label: 'Turunkan standar inspeksi QC agar Defect Rate kembali 1%',
        feedback: 'Berbahaya! Itu memindahkan risiko cacat ke tangan pelanggan.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Membaca satu KPI tunggal sangat berisiko. Output tinggi yang mengorbankan kualitas justru memboroskan material dan waktu rework.',
  },
  {
    id: 'q-l3-09-02',
    lessonId: 'l3-09',
    kind: 'Interpretasi Data',
    prompt:
      'Pada data shift: Target = 500 unit, Aktual = 420 unit, Defect = 18 unit, OEE = 74,4%. Berapa Production Achievement dan Defect Rate-nya?',
    options: [
      {
        id: 'a',
        label: 'Achievement = 84,0%; Defect Rate = 4,29%',
        feedback: 'Tepat! Achievement = 420 ÷ 500 = 84,0% (berbeda dari OEE 74,4%); Defect Rate = 18 ÷ 420 = 4,29%.',
      },
      {
        id: 'b',
        label: 'Achievement = 74,4%; Defect Rate = 3,60%',
        feedback: 'Salah. 74,4% adalah OEE, dan pembagi Defect Rate adalah Aktual (420), bukan Target (500).',
      },
      {
        id: 'c',
        label: 'Achievement = 84,0%; Defect Rate = 18,0%',
        feedback: '18 adalah jumlah unit cacat, bukan persentase cacat.',
      },
      {
        id: 'd',
        label: 'Achievement = 80,4%; Defect Rate = 4,29%',
        feedback: '80,4% berasal dari Good Output 402 ÷ 500, sedangkan definisi standar Achievement di sini adalah Aktual ÷ Target.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Achievement = (420 ÷ 500) × 100% = 84,0% (≠ OEE 74,4%). Defect Rate = (18 ÷ 420) × 100% = 4,29%.',
  },
  {
    id: 'q-l3-09-03',
    lessonId: 'l3-09',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa tim produksi perlu memantau Leading Indicator (mis. frekuensi minor stops harian) selain Lagging Indicator (mis. skor OEE bulanan)?',
    options: [
      {
        id: 'a',
        label: 'Karena Leading Indicator memberi peringatan dini agar tindakan koreksi bisa dilakukan sebelum hasil akhir memburuk',
        feedback: 'Benar! Memantau gejala dini jauh lebih proaktif dibanding baru bereaksi di akhir bulan.',
      },
      {
        id: 'b',
        label: 'Karena Lagging Indicator tidak boleh ditampilkan di papan harian',
        feedback: 'Boleh saja ditampilkan, tetapi tidak cukup bila dipakai sendirian.',
      },
      {
        id: 'c',
        label: 'Karena Leading Indicator selalu lebih mudah dimanipulasi',
        feedback: 'Bukan tujuannya — keduanya harus dicatat secara jujur dan konsisten.',
      },
      {
        id: 'd',
        label: 'Tidak ada perbedaan fungsi antara kedua jenis indikator tersebut',
        feedback: 'Salah. Leading bersifat prediktif/dini, sedangkan lagging merekam hasil setelah periode berlalu.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Leading indicator (minor stops, lonjakan CT) membantu tim bertindak sebelum gangguan menyeret turun lagging indicator (OEE/output bulanan).',
  },

  // ===================== l3-10 — Root Cause Analysis (3) =====================
  {
    id: 'q-m03-06',
    lessonId: 'l3-10',
    kind: 'Pemahaman Konsep',
    prompt:
      'Mengapa Pareto Analysis sering dipakai terlebih dahulu sebelum menyusun diagram Fishbone atau 5 Whys?',
    options: [
      {
        id: 'a',
        label: 'Untuk menyalahkan operator yang paling sering masuk shift pagi',
        feedback: 'Salah. RCA selalu berorientasi pada perbaikan proses berbasis data, bukan menyalahkan orang.',
      },
      {
        id: 'b',
        label: 'Untuk memfokuskan penyelidikan pada sedikit jenis masalah dominan (prinsip 80/20) yang memberi dampak terbesar',
        feedback: 'Benar! Pareto memilih prioritas utama sebelum energi tim dipakai untuk analisis akar masalah.',
      },
      {
        id: 'c',
        label: 'Untuk menggantikan kebutuhan mengumpulkan data aktual',
        feedback: 'Justru grafik Pareto wajib disusun dari data aktual yang tercatat.',
      },
      {
        id: 'd',
        label: 'Karena Fishbone tidak boleh dipakai pada masalah kualitas',
        feedback: 'Keliru. Fishbone sangat umum dipakai pada investigasi cacat kualitas.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Pareto membantu memilih 1–2 masalah dengan porsi kerugian terbesar. Setelah prioritas jelas, Fishbone 4M1E dan 5 Whys menggali akar penyebabnya.',
  },
  {
    id: 'q-l3-10-02',
    lessonId: 'l3-10',
    kind: 'Diagnosis Masalah',
    prompt:
      'Dalam investigasi 5 Whys, mengapa berhenti pada kesimpulan "operator kurang teliti" hampir selalu dianggap belum tuntas?',
    options: [
      {
        id: 'a',
        label: 'Karena kesimpulan tersebut tidak mencari kelemahan sistem (metode, alat, panduan visual) sehingga masalah mudah terulang',
        feedback: 'Tepat! Perbaikan sistem dan alat bantu melindungi siapa pun yang bertugas di stasiun tersebut.',
      },
      {
        id: 'b',
        label: 'Karena 5 Whys selalu melarang pelibatan operator dalam diskusi',
        feedback: 'Sebaliknya, operator adalah sumber fakta terbaik mengenai kondisi nyata di stasiun.',
      },
      {
        id: 'c',
        label: 'Karena akar masalah selalu harus berupa kerusakan motor listrik',
        feedback: 'Tidak benar. Akar masalah bisa berada di Method, Material, Environment, atau Measurement.',
      },
      {
        id: 'd',
        label: 'Karena 5 Whys hanya digunakan setelah masalah hilang sendiri',
        feedback: 'Salah. Justru dilakukan untuk mencegah masalah berulang.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'RCA yang baik menanyakan mengapa sistem memungkinkan kesalahan terjadi, bukan berhenti pada menyalahkan individu.',
  },
  {
    id: 'q-l3-10-03',
    lessonId: 'l3-10',
    kind: 'Pemahaman Konsep',
    prompt:
      'Baut braket sensor kendur akibat getaran sehingga mesin berhenti. Mana pasangan Corrective Action dan Preventive Action yang tepat?',
    options: [
      {
        id: 'a',
        label: 'Corrective: mengencangkan baut hari ini; Preventive: memberi torque mark dan menambahkannya ke checklist PM rutin',
        feedback: 'Benar! Corrective memulihkan kejadian sekarang; Preventive mencegah kerusakan serupa terulang lagi.',
      },
      {
        id: 'b',
        label: 'Corrective: mengganti operator shift; Preventive: menghapus log downtime',
        feedback: 'Keliru. Keduanya tidak menyelesaikan masalah baut kendur akibat getaran.',
      },
      {
        id: 'c',
        label: 'Corrective: menambah torque mark; Preventive: membiarkan baut tetap kendur',
        feedback: 'Terbalik dan tidak aman.',
      },
      {
        id: 'd',
        label: 'Corrective dan Preventive memiliki arti yang persis sama sehingga cukup satu langkah saja',
        feedback: 'Tidak tepat. Memperbaiki kondisi hari ini belum tentu mencegah terulangnya kejadian di masa depan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Corrective Action mengatasi masalah yang sedang terjadi, sedangkan Preventive Action mengubah sistem/checklist agar kejadian serupa tidak terulang.',
  },

  // ===================== l3-11 — Kaizen and Continuous Improvement (3) =====================
  {
    id: 'q-m03-12',
    lessonId: 'l3-11',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam siklus PDCA (Plan–Do–Check–Act) untuk Kaizen, mengapa tahap Check tidak boleh dilewati sebelum melakukan standarisasi (Act)?',
    options: [
      {
        id: 'a',
        label: 'Untuk memastikan perubahan benar-benar menghasilkan perbaikan berbasis data, bukan asumsi sebelum dijadikan standar baru',
        feedback: 'Tepat! Perbandingan angka before vs after membuktikan dampak nyata dan mendeteksi efek samping.',
      },
      {
        id: 'b',
        label: 'Karena tahap Check hanya formalitas tanda tangan',
        feedback: 'Salah. Check adalah tahap verifikasi kuantitatif inti dalam PDCA.',
      },
      {
        id: 'c',
        label: 'Untuk memperlambat semua ide operator',
        feedback: 'Tidak benar. Check yang cepat dan berbasis data justru mempercepat pembelajaran tim.',
      },
      {
        id: 'd',
        label: 'Karena PDCA selalu berhenti di tahap Do',
        feedback: 'Keliru. Berhenti di Do membuat perbaikan tidak terukur dan rawan kembali ke kebiasaan lama.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Tahap Check membandingkan kondisi sebelum vs sesudah memakai data nyata. Hanya perbaikan yang terbukti efektif yang layak distandarkan di tahap Act.',
  },
  {
    id: 'q-l3-11-02',
    lessonId: 'l3-11',
    kind: 'Skenario PE',
    prompt:
      'Sebuah tim langsung mengubah tata letak meja perakitan tanpa mencatat data waktu awal (baseline). Tahap PDCA mana yang terlewat dan apa akibatnya?',
    options: [
      {
        id: 'a',
        label: 'Tahap Plan terlewat — tim tidak bisa membuktikan secara objektif apakah perubahan memberi perbaikan',
        feedback: 'Benar! Tanpa baseline data di tahap Plan, laporan before vs after tidak punya pembanding valid.',
      },
      {
        id: 'b',
        label: 'Tahap Do terlewat — tidak ada perubahan fisik yang terjadi',
        feedback: 'Salah. Perubahan fisik sudah dilakukan (Do), justru perencanaan dan baseline-nya yang hilang.',
      },
      {
        id: 'c',
        label: 'Tahap Act terlewat — namun data baseline tetap tersedia otomatis',
        feedback: 'Tidak akurat. Data sebelum perubahan tidak dapat direka ulang secara akurat setelah meja diubah.',
      },
      {
        id: 'd',
        label: 'Tidak ada masalah selama operator merasa meja baru terlihat rapi',
        feedback: 'Perasaan subjektif tidak cukup menggantikan bukti angka dalam evaluasi teknik.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Tahap Plan wajib mencakup baseline data dan kajian risiko awal agar efektivitas perbaikan dapat dibuktikan secara objektif pada tahap Check.',
  },
  {
    id: 'q-l3-11-03',
    lessonId: 'l3-11',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Mengapa ide Kaizen yang menghemat 2 detik/unit pada stasiun bottleneck jauh lebih berdampak dibanding menghemat 5 detik/unit pada stasiun non-bottleneck?',
    options: [
      {
        id: 'a',
        label: 'Karena output seluruh lini serial dikunci oleh stasiun bottleneck, sehingga penghematan 2 detik di sana langsung menaikkan kapasitas total',
        feedback: 'Tepat! Menghemat waktu di stasiun non-bottleneck tidak menambah 1 unit pun output akhir.',
      },
      {
        id: 'b',
        label: 'Karena stasiun non-bottleneck tidak perlu dirapikan atau dijaga keselamatannya',
        feedback: 'Keselamatan tetap nomor satu di semua stasiun; perbedaannya ada pada dampak output total.',
      },
      {
        id: 'c',
        label: 'Karena angka 2 detik selalu lebih hemat biaya listrik dibanding 5 detik',
        feedback: 'Tidak tepat. Alasan utamanya adalah batasan aliran lini (Theory of Constraints).',
      },
      {
        id: 'd',
        label: 'Tidak ada perbedaan dampak di antara kedua stasiun tersebut',
        feedback: 'Salah. Posisi stasiun terhadap bottleneck sangat menentukan hasil akhir Kaizen.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Berdasarkan prinsip bottleneck, 2 detik yang dihemat di stasiun terlama langsung meningkatkan throughput seluruh lini, sedangkan 5 detik di non-bottleneck hanya menambah waktu tunggu.',
  },
];

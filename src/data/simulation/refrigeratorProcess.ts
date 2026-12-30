import type {
  SimulationQuizQuestion,
  SimulationStage,
} from '../../types/simulation';

export const REFRIGERATOR_SIMULATION_STAGES: SimulationStage[] = [
  {
    id: 'raw-material',
    order: 1,
    code: 'STG-01',
    title: 'Persiapan Bahan Baku',
    shortTitle: 'Bahan Baku',
    branch: 'shared',
    branchLabel: 'Tahap Awal Bersama',
    pmiHistoricalStage: 'Pra-Tahap dari 5 Tahap Besar Historis PMI (Input Produksi)',
    sourceLabels: ['General Manufacturing Theory', 'PMI Documentation'],
    purpose:
      'Memastikan seluruh material mentah dan komponen awal tersedia dalam kondisi bersih, sesuai spesifikasi model, dan siap disalurkan ke cabang plastik maupun cabang logam.',
    input: [
      'Lembaran plastik termoplastik datar (plastic sheet)',
      'Lembaran / gulungan logam datar (sheet metal)',
      'Bahan kimia insulasi PU foam (di area penyimpanan khusus)',
      'Komponen beli: kompresor, pipa, gasket, kabel, rak',
    ],
    output: [
      'Plastic sheet siap masuk Tahap 02 (Cabang Plastik)',
      'Sheet metal blank siap masuk Tahap 03 (Cabang Logam)',
      'Komponen rakitan terklasifikasi sesuai rencana produksi',
    ],
    transformation: {
      before: 'Stok bahan baku di gudang material',
      process: 'Penerimaan, cek identitas & visual, pemisahan per jalur',
      after: 'Material terverifikasi siap proses di lini paralel',
    },
    transitionNote:
      'Dari titik ini aliran produksi bercabang secara paralel ke lini plastik (Tahap 02) dan lini logam (Tahap 03).',
    upstreamIds: [],
    downstreamIds: ['plastic-forming', 'sheet-metal'],
    mainActivities: [
      'Memeriksa kesesuaian kode material dengan jadwal produksi harian.',
      'Melakukan inspeksi visual incoming terhadap goresan, penyok, atau lembap.',
      'Menyalurkan material secara terpisah menuju cabang plastik dan cabang logam.',
    ],
    equipment: [
      {
        name: 'Area Staging & Rak Penyimpanan',
        role: 'Menjaga lembaran plastik/logam tetap rata, bersih, dan terlabel per model.',
      },
      {
        name: 'Alat Bantu Pemindahan Material',
        role: 'Mengangkut tumpukan lembaran dengan aman menuju stasiun awal.',
      },
    ],
    qualityCheckpoints: [
      'Identitas batch/model cocok dengan rencana kerja.',
      'Tidak ada kerusakan fisik atau kontaminasi debu pada permukaan sheet.',
      'Kondisi penyimpanan bahan sensitif terjaga.',
    ],
    potentialDefects: [
      {
        name: 'Material tertukar antar varian',
        impact: 'Dimensi atau warna komponen tidak cocok saat perakitan.',
      },
      {
        name: 'Lembaran tergores sebelum diproses',
        impact: 'Cacat kosmetik terbawa hingga produk akhir dan memicu reject.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Verifikasi Jadwal & Kode Material',
        physicalAction: 'Petugas membandingkan label material dengan urutan produksi shift.',
        materialState: 'Material masih dalam kemasan penyimpanan.',
        keyCheck: 'Pastikan tipe dan dimensi sesuai model yang akan dijalankan.',
      },
      {
        stepNumber: 2,
        title: 'Pemeriksaan Kondisi Fisik Awal',
        physicalAction: 'Lembaran dicek secara visual untuk memastikan bersih, rata, dan tidak penyok.',
        materialState: 'Material lolos inspeksi awal.',
        keyCheck: 'Pisahkan material cacat agar tidak masuk mesin pembentukan.',
      },
      {
        stepNumber: 3,
        title: 'Penyaluran ke Dua Cabang Paralel',
        physicalAction: 'Plastic sheet dikirim ke lini pembentukan plastik; sheet metal ke lini logam.',
        materialState: 'Material terdistribusi di titik awal masing-masing lini.',
        keyCheck: 'Jaga jumlah suplai sesuai kebutuhan agar tidak menumpuk di lorong.',
      },
    ],
    relatedLesson: {
      id: 'm01-l01',
      code: '01.01',
      title: 'Pengantar Manufaktur Kulkas',
      path: '/modules/refrigerator-manufacturing-process/m01-l01',
    },
    peInsight: {
      whatToObserve: [
        'Keteraturan label identitas dan pemisahan lokasi antar varian model.',
        'Ketersediaan material di titik awal cabang plastik dan cabang logam.',
        'Cara operator menangani tumpukan lembaran agar terhindar dari gores.',
      ],
      potentialProblems: [
        'Keterlambatan suplai salah satu bahan membuat cabang lini berhenti menunggu.',
        'Kerusakan material akibat penanganan sebelum masuk mesin.',
      ],
      evaluationData: [
        'Catatan ketersediaan material per shift.',
        'Jumlah temuan incoming defect atau material tertukar.',
      ],
      relevantIndicators: ['Akurasi stok awal', 'Frekuensi kekurangan material (shortage)'],
      internTakeaway:
        'Kesalahan kecil di tahap persiapan bahan baku dapat menyebar ke dua cabang lini sekaligus. Biasakan mengamati identitas dan kebersihan material sebelum proses dimulai.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Tumpukan Sheet Metal Kurang Terlindungi',
        description:
          'Sejumlah panel awal tampak memiliki garis gores halus di tepi sebelum diproses di lini logam.',
        safeAction:
          'Catat nomor batch dan lokasi penyimpanan, lalu laporkan kepada supervisor material dan QC untuk verifikasi. Jangan memindahkan tumpukan berat sendiri tanpa izin.',
      },
    },
  },
  {
    id: 'plastic-forming',
    order: 2,
    code: 'STG-02',
    title: 'Pembentukan Lembaran Plastik / Inner Liner',
    shortTitle: 'Forming Plastik',
    branch: 'plastic',
    branchLabel: 'Cabang Plastik',
    pmiHistoricalStage:
      'Tahap Historis 1 PMI: Inner Liner and Inner Door Manufacturing',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    purpose:
      'Mengubah lembaran plastik termoplastik datar menjadi komponen 3D berupa Inner Liner (ruang dalam kabinet) dan Inner Door (bagian dalam pintu) melalui pemanasan dan Vacuum Forming.',
    input: ['Plastic sheet datar (contoh umum teori: HIPS/ABS)'],
    output: [
      'Inner Liner hasil forming & trimming → menuju Tahap 04',
      'Inner Door hasil forming & trimming → menuju Tahap 07 (cabang pintu)',
    ],
    transformation: {
      before: 'Lembaran plastik datar & kaku',
      process: 'Clamping → Heating → Vacuum Draw → Cooling → Demold & Trim',
      after: 'Rongga Inner Liner / Inner Door 3D presisi',
    },
    transitionNote:
      'Output tahap ini bercabang: Inner Liner menuju Perakitan Inner Liner (Tahap 04), sedangkan Inner Door langsung memasok Perakitan Pintu (Tahap 07).',
    upstreamIds: ['raw-material'],
    downstreamIds: ['inner-liner-assembly', 'door-assembly'],
    mainActivities: [
      'Menjepit lembaran plastik secara rapat pada rangka mesin.',
      'Memanaskan lembaran hingga melunak merata.',
      'Mengisap udara di antara lembaran dan mold sehingga tekanan atmosfer membentuk plastik.',
      'Mendinginkan, melepas part dari mold, lalu memotong tepi berlebih (trimming).',
    ],
    equipment: [
      {
        name: 'Mesin Thermoforming / Vacuum Forming (Umum)',
        role: 'Memanaskan dan membentuk lembaran plastik mengikuti geometri mold.',
      },
      {
        name: 'Stasiun Trimming',
        role: 'Memangkas sisa pinggiran lembaran agar dimensi bibir part rapi.',
      },
    ],
    qualityCheckpoints: [
      'Ketebalan sudut/dinding sampel sesuai batas acuan.',
      'Sudut cetakan tercetak tajam (tidak incomplete forming).',
      'Permukaan bersih tanpa gores, kerutan, atau retak.',
      'Tepi hasil trimming rapi dan bebas burr tajam.',
    ],
    potentialDefects: [
      {
        name: 'Uneven thickness (ketebalan tidak merata)',
        impact: 'Dinding sudut menipis sehingga rentan retak saat foaming atau menahan beban rak.',
      },
      {
        name: 'Incomplete forming / wrinkles',
        impact: 'Bentuk rongga tidak presisi sehingga mengganggu perakitan berikutnya.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Clamping (Penjepitan)',
        physicalAction: 'Rangka klem menekan seluruh tepi lembaran plastik agar kedap udara.',
        materialState: 'Lembaran datar terkunci rapat.',
        keyCheck: 'Pastikan tepi tidak meleset agar vakum tidak bocor.',
      },
      {
        stepNumber: 2,
        title: 'Heating (Pemanasan)',
        physicalAction: 'Elemen pemanas melunakkan lembaran hingga lentur secara merata.',
        materialState: 'Plastik lunak & siap meregang.',
        keyCheck: 'Pemanasan tidak merata memicu perbedaan ketebalan.',
      },
      {
        stepNumber: 3,
        title: 'Vacuum Draw (Pembentukan Vakum)',
        physicalAction: 'Udara diisap keluar dari mold; tekanan udara luar mendorong plastik menempel ke cetakan.',
        materialState: 'Lembaran berubah menjadi kontur 3D rongga liner.',
        keyCheck: 'Perhatikan ketajaman sudut dan kerataan tarikan.',
      },
      {
        stepNumber: 4,
        title: 'Cooling & Demolding',
        physicalAction: 'Plastik didinginkan sampai kaku lalu dilepas dari permukaan mold.',
        materialState: 'Part 3D kaku dengan tepi sisa.',
        keyCheck: 'Demold terlalu cepat dapat memicu deformasi atau retak.',
      },
      {
        stepNumber: 5,
        title: 'Trimming & Sortir',
        physicalAction: 'Kelebihan pinggiran dipangkas; Inner Liner ke Tahap 04 dan Inner Door ke Tahap 07.',
        materialState: 'Komponen plastik siap rakit.',
        keyCheck: 'Pisahkan scrap plastik dan cek kerapian tepi.',
      },
    ],
    relatedLesson: {
      id: 'm01-l04',
      code: '01.04',
      title: 'Proses Vacuum Forming',
      path: '/modules/refrigerator-manufacturing-process/m01-l04',
    },
    reusableDiagramKey: 'vacuum-forming',
    reusableDiagramCaption:
      'Diagram interaktif konsep Vacuum Forming dari Modul 01 (Teori Manufaktur Umum). Klik langkah untuk melihat perubahan bentuk.',
    peInsight: {
      whatToObserve: [
        'Kestabilan waktu siklus pemanasan dan pendinginan.',
        'Posisi tumpukan hasil cetak di troli agar tidak tergores atau melengkung.',
        'Rasio scrap potongan tepi dan keseragaman sudut hasil cetak.',
      ],
      potentialProblems: [
        'Penipisan sudut berulang pada satu area akibat penurunan zona pemanas atau ventilasi tersumbat.',
        'Waktu pergantian mold (changeover) memakan waktu terlalu lama.',
      ],
      evaluationData: [
        'Hasil ukur ketebalan sampel pada titik sudut.',
        'Jumlah reject berdasarkan jenis cacat (tipis, kerut, gores, retak).',
        'Durasi siklus aktual dan catatan downtime mesin.',
      ],
      relevantIndicators: ['First-Pass Yield', 'Scrap Rate', 'Cycle Time'],
      internTakeaway:
        'Pada Vacuum Forming, perubahan kecil pada kondisi panas atau vakum akan terlihat langsung sebagai perubahan kualitas fisik. Kumpulkan data lokasi cacat sebelum menduga penyebab.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Sudut Kanan Bawah Selalu Tumpul',
        description:
          'Dalam pengamatan sampel satu shift, 6 dari 20 Inner Liner menunjukkan sudut kanan bawah kurang tajam.',
        safeAction:
          'Tandai koordinat sudut tersebut pada lembar catatan dan sampaikan ke operator serta teknisi maintenance agar lubang ventilasi mold atau rangka klem diperiksa. Jangan menyetel suhu heater sendiri.',
      },
    },
  },
  {
    id: 'sheet-metal',
    order: 3,
    code: 'STG-03',
    title: 'Pemrosesan Sheet Metal',
    shortTitle: 'Sheet Metal',
    branch: 'metal',
    branchLabel: 'Cabang Logam',
    pmiHistoricalStage:
      'Sub-proses pembentuk logam yang memasok Tahap Historis 3 & 4 PMI',
    sourceLabels: ['General Manufacturing Theory', 'PMI Documentation'],
    purpose:
      'Mengubah lembaran logam datar menjadi panel kabinet luar dan panel pintu melalui pemotongan, pelubangan, penekukan, dan pengepresan yang presisi (berjalan paralel dengan cabang plastik).',
    input: ['Flat sheet metal / blank logam'],
    output: [
      'Panel kabinet luar (flange & tekukan siku) → menuju Tahap 05',
      'Panel luar pintu (hasil pressing/bending) → menuju Tahap 07',
    ],
    transformation: {
      before: 'Lembaran logam datar (flat sheet)',
      process: 'Cutting → Notching/Piercing → Bending/Pressing',
      after: 'Panel kabinet & panel pintu 3D bersudut presisi',
    },
    transitionNote:
      'Berjalan paralel dengan cabang plastik. Panel kabinet diteruskan ke Perakitan Kabinet (Tahap 05), sementara panel pintu menuju Perakitan Pintu (Tahap 07).',
    upstreamIds: ['raw-material'],
    downstreamIds: ['cabinet-assembly', 'door-assembly'],
    mainActivities: [
      'Memotong lembaran datar menjadi ukuran blank sesuai gambar kerja.',
      'Membuat takik sudut (notching) dan lubang perakitan (piercing).',
      'Menekuk flensa dan dinding panel (bending/rolling) atau membentuk kontur (pressing).',
      'Memeriksa kesikuan dimensi dan kebersihan tepi logam.',
    ],
    equipment: [
      {
        name: 'Mesin Shearing & Punching (Umum)',
        role: 'Memotong lurus dan membuat lubang/takik pada lembaran.',
      },
      {
        name: 'Mesin Press / Bending (Umum)',
        role: 'Menekuk dan membentuk profil 3D kabinet serta panel pintu.',
      },
    ],
    qualityCheckpoints: [
      'Ukuran blank dan kesikuan sudut sesuai gauge/fixture.',
      'Tidak ada burr tajam di tepi potongan maupun lubang.',
      'Permukaan panel bebas penyok atau gores dalam.',
    ],
    potentialDefects: [
      {
        name: 'Burr (tepi tajam berlebih)',
        impact: 'Membahayakan keselamatan operator dan mengganggu kerapatan sambungan.',
      },
      {
        name: 'Penyimpangan sudut tekuk (springback)',
        impact: 'Kabinet sulit dirakit siku sehingga celah pintu melebar.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Cutting / Blank Sizing',
        physicalAction: 'Lembaran logam dipotong ke ukuran dasar panel kabinet atau pintu.',
        materialState: 'Blank logam datar berukuran tepat.',
        keyCheck: 'Verifikasi panjang, lebar, dan kondisi pisau.',
      },
      {
        stepNumber: 2,
        title: 'Notching & Piercing',
        physicalAction: 'Punch membuat takik sudut dan lubang baut/engsel.',
        materialState: 'Panel datar berlubang presisi.',
        keyCheck: 'Cek posisi lubang terhadap batas tepi.',
      },
      {
        stepNumber: 3,
        title: 'Bending / Pressing',
        physicalAction: 'Gaya tekan menekuk tepi membentuk dinding, flensa, atau kontur pintu.',
        materialState: 'Panel logam 3D bersudut siap rakit.',
        keyCheck: 'Periksa efek springback pada first-piece check.',
      },
      {
        stepNumber: 4,
        title: 'Inspeksi & Distribusi Paralel',
        physicalAction: 'Panel lolos dikirim ke Tahap 05 (Kabinet) atau Tahap 07 (Pintu).',
        materialState: 'Sub-komponen logam terverifikasi.',
        keyCheck: 'Gunakan pelindung tumpukan untuk mencegah gores.',
      },
    ],
    relatedLesson: {
      id: 'm01-l06',
      code: '01.06',
      title: 'Pemrosesan Sheet Metal',
      path: '/modules/refrigerator-manufacturing-process/m01-l06',
    },
    reusableDiagramKey: 'sheet-metal',
    reusableDiagramCaption:
      'Perbandingan visual Cutting, Piercing, dan Bending dari Modul 01 (Teori Manufaktur Umum).',
    peInsight: {
      whatToObserve: [
        'Kepatuhan keselamatan di sekitar mesin press dan area potong.',
        'Kerapian hasil potongan dan ada-tidaknya burr pada sampel awal.',
        'Lama waktu pergantian die ketika model berganti.',
      ],
      potentialProblems: [
        'Keausan pisau/die menurunkan akurasi dimensi secara bertahap.',
        'Variasi batch material menyebabkan sudut tekuk sedikit membalik.',
      ],
      evaluationData: [
        'Hasil ukur first-piece check tiap ganti batch/die.',
        'Riwayat jumlah pemakaian dan perawatan dies.',
        'Catatan waktu changeover (SMED).',
      ],
      relevantIndicators: ['Akurasi Dimensi', 'Waktu Changeover', 'Kepatuhan Keselamatan'],
      internTakeaway:
        'Mesin press dan shearing memiliki risiko keselamatan tinggi. Peserta magang hanya boleh mengamati dari zona aman dan mengumpulkan data bersama personel berwenang.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Sudut Tekuk Berubah Setelah Ganti Batch',
        description:
          'Operator perakitan kabinet melaporkan panel samping sedikit menganga sejak pagi.',
        safeAction:
          'Catat kapan gejala mulai muncul (tepat saat pergantian coil/batch baru?), verifikasi dimensi bersama QC, lalu teruskan temuan ke teknisi tooling.',
      },
    },
  },
  {
    id: 'inner-liner-assembly',
    order: 4,
    code: 'STG-04',
    title: 'Perakitan Inner Liner',
    shortTitle: 'Rakit Liner',
    branch: 'plastic',
    branchLabel: 'Cabang Plastik',
    pmiHistoricalStage: 'Tahap Historis 2 PMI: Inner Liner Assembly',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    purpose:
      'Memasang komponen pendukung seperti mullion, bracket, pengikat, dan tape/seal penutup celah pada Inner Liner sebelum bagian belakangnya tertutup permanen oleh busa PU.',
    input: ['Inner Liner hasil Tahap 02', 'Mullion, bracket, klip, tape/seal'],
    output: ['Inner Liner sub-assembly siap masuk Tahap 05 (Kabinet)'],
    transformation: {
      before: 'Inner Liner kosong hasil forming',
      process: 'Positioning → Alignment → Fastening → Penutupan celah pra-foaming',
      after: 'Inner Liner sub-assembly lengkap & tertutup rapat',
    },
    transitionNote:
      'Setelah lolos cek kelengkapan dan sealing, Inner Liner bergerak ke Tahap 05 untuk bertemu dengan panel logam kabinet.',
    upstreamIds: ['plastic-forming'],
    downstreamIds: ['cabinet-assembly'],
    mainActivities: [
      'Menempatkan Inner Liner di atas fixture penahan yang stabil.',
      'Memasang mullion (pembatas) dan bracket sesuai acuan posisi.',
      'Menutup celah sambungan rawan bocor menggunakan tape/seal sebelum foaming.',
    ],
    equipment: [
      {
        name: 'Assembly Fixture / Jig Liner',
        role: 'Menjaga posisi liner tetap rata dan memudahkan pemasangan komponen.',
      },
      {
        name: 'Perkakas Pengencang Ringan',
        role: 'Mengencangkan sekrup/klip secara konsisten dan ergonomis.',
      },
    ],
    qualityCheckpoints: [
      'Seluruh bracket dan mullion terpasang lengkap & sejajar.',
      'Tape/seal menempel rata tanpa celah terbuka di sambungan rawan.',
      'Tipe komponen pendukung cocok dengan varian model liner.',
    ],
    potentialDefects: [
      {
        name: 'Celah sealing terbuka',
        impact: 'Busa PU berpotensi merembes ke dalam ruang kulkas saat foaming.',
      },
      {
        name: 'Komponen terlewat atau terbalik',
        impact: 'Sulit diperbaiki setelah kabinet di-foam dan mengunci permanen.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Verifikasi Liner Masuk',
        physicalAction: 'Operator mengecek tidak ada retak atau salah model pada Inner Liner.',
        materialState: 'Liner terpasang stabil pada fixture.',
        keyCheck: 'Pastikan tipe liner sesuai jadwal perakitan.',
      },
      {
        stepNumber: 2,
        title: 'Pemasangan Mullion & Bracket',
        physicalAction: 'Komponen pendukung diposisikan mengikuti pin acuan lalu dikencangkan.',
        materialState: 'Struktur bagian dalam mulai kaku dan siap rak.',
        keyCheck: 'Periksa alignment agar rak nanti tidak miring.',
      },
      {
        stepNumber: 3,
        title: 'Penutupan Celah & Pre-Check',
        physicalAction: 'Tape/seal ditempel rapat di sambungan lalu diperiksa kelengkapannya.',
        materialState: 'Sub-assembly liner siap digabung dengan outer cabinet.',
        keyCheck: 'Jangan sampai ada celah terbuka yang lolos ke proses foaming.',
      },
    ],
    relatedLesson: {
      id: 'm01-l05',
      code: '01.05',
      title: 'Perakitan Inner Liner',
      path: '/modules/refrigerator-manufacturing-process/m01-l05',
    },
    reusableDiagramKey: 'liner-assembly',
    reusableDiagramCaption:
      'Alur sub-assembly Inner Liner dari Modul 01 sebelum masuk tahap kabinet.',
    peInsight: {
      whatToObserve: [
        'Tata letak wadah komponen dan kemudahan jangkauan operator (ergonomi).',
        'Konsistensi urutan penempelan tape/seal di titik kritis.',
      ],
      potentialProblems: [
        'Komponen antar varian terlihat mirip sehingga rawan tertukar.',
        'Rembesan busa muncul di hilir akibat sealing kurang bersih.',
      ],
      evaluationData: [
        'Jumlah temuan rembesan busa pasca-foaming per titik sambungan.',
        'Catatan salah pasang atau komponen kurang di gerbang inspeksi.',
      ],
      relevantIndicators: ['First-Pass Yield', 'Waktu Gerak Perakitan'],
      internTakeaway:
        'Kualitas yang dibangun di sumber (sebelum masuk foaming) jauh lebih murah daripada perbaikan setelah dinding kabinet terkunci permanen.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Rembesan Busa di Sudut Kanan',
        description:
          'Ditemukan pola rembesan kecil pada sudut kanan belakang liner setelah proses foaming.',
        safeAction:
          'Dokumentasikan foto lokasi dan tinjau kembali langkah pembersihan serta penempelan seal bersama leader lini. Usulkan penanda visual bila disetujui tim.',
      },
    },
  },
  {
    id: 'cabinet-assembly',
    order: 5,
    code: 'STG-05',
    title: 'Pembentukan & Perakitan Kabinet',
    shortTitle: 'Rakit Kabinet',
    branch: 'assembly',
    branchLabel: 'Titik Temu Kabinet',
    pmiHistoricalStage: 'Tahap Historis 3 PMI: Cabinet Forming and Assembly',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    purpose:
      'Menyatukan cabang logam (panel kabinet luar) dan cabang plastik (Inner Liner sub-assembly), dilengkapi back panel dan bottom panel, membentuk rongga dinding tertutup siap foaming.',
    input: [
      'Panel kabinet luar (dari Tahap 03 — Cabang Logam)',
      'Inner Liner sub-assembly (dari Tahap 04 — Cabang Plastik)',
      'Back panel, bottom panel, dan komponen internal (sesuai desain)',
    ],
    output: ['Kabinet utuh dengan rongga tertutup siap masuk Tahap 06 (Foaming)'],
    transformation: {
      before: 'Outer panel logam & Inner Liner terpisah',
      process: 'Penyatuan di fixture → Pemasangan back/bottom panel → Cek pra-foaming',
      after: 'Struktur kabinet siku dengan rongga dinding siap insulasi',
    },
    transitionNote:
      'Ini adalah titik temu (merge point) pertama! Kedua cabang paralel harus tiba dengan model yang cocok sebelum masuk ke Urethane Foaming.',
    upstreamIds: ['sheet-metal', 'inner-liner-assembly'],
    downstreamIds: ['urethane-foaming'],
    mainActivities: [
      'Membentuk/menggabungkan struktur luar kabinet di atas fixture siku.',
      'Menempatkan Inner Liner sub-assembly ke dalam outer shell.',
      'Memasang back panel dan bottom panel hingga rongga dinding tertutup.',
      'Melakukan inspeksi ketat pra-foaming (kesikuan, celah, kebersihan).',
    ],
    equipment: [
      {
        name: 'Cabinet Assembly Fixture / Jig',
        role: 'Menahan kesikuan bukaan depan dan posisi antar panel.',
      },
      {
        name: 'Perkakas Penyambung Mekanis',
        role: 'Mengunci panel belakang dan dasar dengan rapat.',
      },
    ],
    qualityCheckpoints: [
      'Bukaan depan kabinet siku dan tidak baling (twist).',
      'Kecocokan varian model outer shell dengan Inner Liner.',
      'Tidak ada celah terbuka yang memungkinkan busa PU bocor.',
    ],
    potentialDefects: [
      {
        name: 'Kabinet baling / tidak siku',
        impact: 'Pintu tidak dapat menutup rapat saat Final Assembly.',
      },
      {
        name: 'Salah pasangan model (mix-up)',
        impact: 'Komponen tidak pas dan berisiko menjadi scrap.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pembentukan Outer Shell',
        physicalAction: 'Panel samping dan atas disusun pada jig membentuk rangka luar.',
        materialState: 'Rangka logam terbuka.',
        keyCheck: 'Cek kesikuan rangka dan kebersihan tepi.',
      },
      {
        stepNumber: 2,
        title: 'Integrasi Inner Liner',
        physicalAction: 'Inner Liner sub-assembly dimasukkan dan disejajarkan dengan bingkai depan.',
        materialState: 'Lapisan luar & dalam telah berpasangan.',
        keyCheck: 'Pastikan tipe liner cocok dengan tipe outer shell.',
      },
      {
        stepNumber: 3,
        title: 'Pemasangan Back & Bottom Panel',
        physicalAction: 'Panel belakang dan dasar dikunci menutup rongga insulasi.',
        materialState: 'Kabinet tertutup dengan ruang kosong di dalam dinding.',
        keyCheck: 'Cek semua pengunci dan penutup celah.',
      },
      {
        stepNumber: 4,
        title: 'Gerbang Inspeksi Pra-Foaming',
        physicalAction: 'Verifikasi akhir kesikuan dan kerapatan sebelum transfer ke foaming.',
        materialState: 'Kabinet siap masuk jig Urethane Foaming.',
        keyCheck: 'Ini kesempatan terakhir memeriksa isi balik dinding.',
      },
    ],
    relatedLesson: {
      id: 'm01-l07',
      code: '01.07',
      title: 'Pembentukan dan Perakitan Kabinet',
      path: '/modules/refrigerator-manufacturing-process/m01-l07',
    },
    reusableDiagramKey: 'cabinet-cross-section',
    reusableDiagramCaption:
      'Penampang dinding kabinet yang memperlihatkan ruang rongga antara outer cabinet dan inner liner sebelum/sesudah diisi PU foam.',
    peInsight: {
      whatToObserve: [
        'Sinkronisasi model antara pasokan panel logam dan Inner Liner.',
        'Jumlah unit antre (WIP) tepat sebelum masuk ke area foaming.',
      ],
      potentialProblems: [
        'Satu lini pemasok terlambat sehingga merge point berhenti menunggu.',
        'Fixture longgar menyebabkan deviasi dimensi berulang.',
      ],
      evaluationData: [
        'Pengukuran kesikuan sampel di gerbang pra-foaming.',
        'Catatan WIP dan frekuensi henti akibat salah pasang/ketidakcocokan model.',
      ],
      relevantIndicators: ['Kesikuan Dimensi', 'Sinkronisasi Sub-Lini', 'WIP Buffer'],
      internTakeaway:
        'Di titik temu dua jalur paralel, akurasi pencocokan model sama pentingnya dengan kecepatan perakitan.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Antrean Kabinet Menumpuk Sebelum Foaming',
        description:
          'Kabinet siap foaming mulai memenuhi ruang buffer sementara output foaming terlihat melambat.',
        safeAction:
          'Ukur jumlah WIP di zona aman, catat selisih waktu siklus kedua stasiun, lalu koordinasikan dengan supervisor area untuk evaluasi keseimbangan lini.',
      },
    },
  },
  {
    id: 'urethane-foaming',
    order: 6,
    code: 'STG-06',
    title: 'Urethane Foaming',
    shortTitle: 'PU Foaming',
    branch: 'assembly',
    branchLabel: 'Insulasi Kabinet',
    pmiHistoricalStage:
      'Bagian inti insulasi pada Tahap Historis 3 PMI (Cabinet Forming & Assembly)',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    purpose:
      'Mengisi rongga dinding kabinet dengan busa kaku polyurethane (PU) agar menghasilkan insulasi termal yang efisien sekaligus merekatkan outer cabinet dan inner liner menjadi struktur kokoh.',
    input: [
      'Kabinet rakitan berongga (dari Tahap 05)',
      'Sistem cairan kimia PU foam (tanpa mengasumsikan rasio pabrik)',
    ],
    output: ['Kabinet kaku berinsulasi termal siap menuju Tahap 08 (Final Assembly)'],
    transformation: {
      before: 'Rongga dinding kabinet masih kosong',
      process: 'Jig Clamp → Mixing → Injection → Expansion & Curing → Demold',
      after: 'Dinding terisi busa PU kaku & menempel merata',
    },
    transitionNote:
      'Kabinet berinsulasi bergerak menuju Final Assembly (Tahap 08) untuk bertemu dengan pintu berinsulasi (Tahap 07).',
    upstreamIds: ['cabinet-assembly'],
    downstreamIds: ['final-assembly'],
    mainActivities: [
      'Mengunci kabinet di dalam jig penahan tekanan.',
      'Mencampur dan menyuntikkan sistem cairan PU ke dalam rongga dinding.',
      'Menunggu proses ekspansi mengisi celah dan waktu curing hingga busa stabil.',
      'Membuka jig dan memeriksa kebocoran, deformasi, serta tren berat unit.',
    ],
    equipment: [
      {
        name: 'Mesin Dosing & Mixing PU (Umum)',
        role: 'Menyuplai dan mencampur komponen cair sebelum injeksi.',
      },
      {
        name: 'Foaming Jig / Fixture Press',
        role: 'Menahan dinding kabinet agar tetap rata selama busa mengembang.',
      },
    ],
    qualityCheckpoints: [
      'Berat unit pasca-foaming berada dalam kisaran standar.',
      'Tidak ada deformasi dinding atau busa bocor berlebihan (flash).',
      'Tidak ada indikasi void atau rongga kosong saat pemeriksaan sampel/ketuk.',
    ],
    potentialDefects: [
      {
        name: 'Void / incomplete filling',
        impact: 'Jembatan termal (thermal bridge), embun luar, dan boros listrik.',
      },
      {
        name: 'Deformasi dinding / flash bocor',
        impact: 'Pintu sulit sejajar dan waktu pembersihan/rework naik.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Jig Loading & Penguncian',
        physicalAction: 'Kabinet dimasukkan dan dijepit kuat oleh pelat jig.',
        materialState: 'Rongga dinding kosong siap terima cairan.',
        keyCheck: 'Pastikan klem jig menutup penuh.',
      },
      {
        stepNumber: 2,
        title: 'Mixing (Pencampuran)',
        physicalAction: 'Komponen cair PU dicampur di mixing head (parameter internal tidak diasumsikan).',
        materialState: 'Campuran cair reaktif siap suntik.',
        keyCheck: 'Proses otomatis terpantau teknisi berwenang.',
      },
      {
        stepNumber: 3,
        title: 'Injection (Injeksi)',
        physicalAction: 'Campuran disuntikkan ke dalam rongga dinding melalui titik injeksi.',
        materialState: 'Bagian bawah rongga mulai terisi cairan.',
        keyCheck: 'Pastikan waktu dan aliran sesuai prosedur pabrik.',
      },
      {
        stepNumber: 4,
        title: 'Expansion & Curing',
        physicalAction: 'Reaksi membentuk busa sel tertutup yang mengembang mengisi sudut lalu mengeras.',
        materialState: 'Busa mengeras dan merekat ke logam serta plastik.',
        keyCheck: 'Jangan memangkas waktu curing demi mengejar output.',
      },
      {
        stepNumber: 5,
        title: 'Demold & Inspeksi',
        physicalAction: 'Jig dibuka dan kabinet dicek secara visual serta sampel berat.',
        materialState: 'Kabinet berinsulasi kaku siap Final Assembly.',
        keyCheck: 'Catat bila muncul perbedaan berat, bocor, atau dinding menggembung.',
      },
    ],
    relatedLesson: {
      id: 'm01-l08',
      code: '01.08',
      title: 'Proses Urethane Foaming',
      path: '/modules/refrigerator-manufacturing-process/m01-l08',
    },
    reusableDiagramKey: 'pu-foaming',
    reusableDiagramCaption:
      'Diagram interaktif konsep Urethane Foaming dari Modul 01 (tidak mencantumkan rasio kimia maupun suhu pabrik aktual).',
    peInsight: {
      whatToObserve: [
        'Kepatuhan durasi curing di tiap jig dan kebersihan area sekitar cetakan.',
        'Indikasi visual kebocoran busa atau deformasi segera setelah demold.',
        'Kepatuhan APD dan keselamatan kerja di area bahan kimia.',
      ],
      potentialProblems: [
        'Distribusi foam tidak merata atau void yang tersembunyi di dalam dinding.',
        'Proses ini kerap menjadi bottleneck karena menunggu durasi curing.',
      ],
      evaluationData: [
        'Tren berat unit pasca-foaming per nomor jig dan per shift.',
        'Catatan frekuensi flash/bocor, deformasi, serta hasil uji suhu sampel.',
      ],
      relevantIndicators: ['Stabilitas Berat Foam', 'Cycle Time Curing', 'Tingkat Reject'],
      internTakeaway:
        'Catatan: Liputan Kusatsu (Jepang) menyebut inovasi foam tipis sebagai referensi Panasonic Global, bukan standar terverifikasi PMI. Intern tidak boleh membuka atau menyetel mesin foaming.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Berat Kabinet Turun Tanpa Busa Bocor',
        description:
          'Pencatatan sampel menunjukkan tiga unit berturut-turut dari jig nomor 2 sedikit lebih ringan dari rata-rata.',
        safeAction:
          'Hentikan spekulasi, verifikasi bahwa tipe model sama, dokumentasikan tren per jig, lalu laporkan ke supervisor & teknisi foaming berwenang untuk pemeriksaan.',
      },
    },
  },
  {
    id: 'door-assembly',
    order: 7,
    code: 'STG-07',
    title: 'Manufaktur & Perakitan Pintu',
    shortTitle: 'Rakit Pintu',
    branch: 'assembly',
    branchLabel: 'Cabang Paralel Pintu',
    pmiHistoricalStage: 'Tahap Historis 4 PMI: Door Manufacturing and Assembly',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    purpose:
      'Menggabungkan cabang plastik (Inner Door) dan cabang logam (Door Panel), dilengkapi Door Cap, insulasi PU foam pintu, serta Door Gasket magnetik secara paralel dengan jalur kabinet.',
    input: [
      'Inner Door (dari Tahap 02 — Cabang Plastik)',
      'Panel luar pintu (dari Tahap 03 — Cabang Logam)',
      'Door Cap, bahan PU foam, Door Gasket, pegangan',
    ],
    output: ['Pintu kulkas berinsulasi & bergasket siap dipasang di Tahap 08'],
    transformation: {
      before: 'Panel logam, Inner Door, dan Gasket terpisah',
      process: 'Rakit rangka & Door Cap → Foaming pintu → Pasang Gasket',
      after: 'Pintu utuh berinsulasi dengan perapat magnetik',
    },
    transitionNote:
      'Berjalan paralel dengan Tahap 05–06 (Kabinet) lalu bertemu di Final Assembly (Tahap 08).',
    upstreamIds: ['plastic-forming', 'sheet-metal'],
    downstreamIds: ['final-assembly'],
    mainActivities: [
      'Merakit door panel, Inner Door, dan door cap menjadi rangka tertutup.',
      'Mengisi rongga pintu dengan insulasi PU foam pada jig datar.',
      'Memasang door gasket di alur tepi pintu dan membersihkan permukaan depan.',
    ],
    equipment: [
      {
        name: 'Door Foaming Jig / Press Datar',
        role: 'Menjaga kerataan wajah depan pintu saat busa mengembang.',
      },
      {
        name: 'Meja Inspeksi & Instalasi Gasket',
        role: 'Melindungi cat pintu sambil memasang karet perapat dengan rapi.',
      },
    ],
    qualityCheckpoints: [
      'Wajah depan pintu rata, bebas penyok, gelombang, dan goresan.',
      'Gasket masuk penuh di alur tepi dan tidak terlipat.',
      'Warna/varian pintu cocok dengan pasangan kabinetnya.',
    ],
    potentialDefects: [
      {
        name: 'Goresan / gelombang kosmetik',
        impact: 'Sangat terlihat konsumen sehingga berisiko unit ditolak.',
      },
      {
        name: 'Gasket terlipat',
        impact: 'Celah udara masuk menyebabkan embun dan boros energi.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Persiapan Rangka Pintu',
        physicalAction: 'Door panel, Inner Door, dan door cap digabungkan.',
        materialState: 'Rongga pintu tertutup siap injeksi.',
        keyCheck: 'Pastikan door cap rapat agar busa tidak bocor.',
      },
      {
        stepNumber: 2,
        title: 'Insulasi Pintu (Foaming)',
        physicalAction: 'Pintu dikunci di jig datar lalu diisi insulasi PU foam hingga curing.',
        materialState: 'Pintu menjadi kaku dan terinsulasi.',
        keyCheck: 'Permukaan jig wajib bersih dari sisa serpihan busa.',
      },
      {
        stepNumber: 3,
        title: 'Instalasi Gasket & Cek Visual',
        physicalAction: 'Gasket dipasang keliling alur; permukaan dicek di bawah pencahayaan baik.',
        materialState: 'Pintu siap kirim ke Final Assembly.',
        keyCheck: 'Periksa sudut gasket dan kerataan permukaan depan.',
      },
    ],
    relatedLesson: {
      id: 'm01-l09',
      code: '01.09',
      title: 'Manufaktur dan Perakitan Pintu',
      path: '/modules/refrigerator-manufacturing-process/m01-l09',
    },
    reusableDiagramKey: 'door-assembly',
    reusableDiagramCaption:
      'Susunan lapisan utama pintu kulkas dari panel luar logam hingga door gasket.',
    peInsight: {
      whatToObserve: [
        'Titik kontak permukaan depan pintu saat dipindahkan di troli atau konveyor.',
        'Kebersihan alur tempat pemasangan gasket.',
      ],
      potentialProblems: [
        'Goresan berulang di koordinat yang sama akibat bantalan troli aus.',
        'Kesalahan pasangan warna/varian pintu saat model berganti.',
      ],
      evaluationData: [
        'Peta lokasi cacat kosmetik (defect mapping).',
        'Rekap penolakan akibat gasket terlipat per shift.',
      ],
      relevantIndicators: ['Tingkat Cacat Kosmetik', 'Akurasi Pasangan Model'],
      internTakeaway:
        'Pola cacat di posisi yang selalu sama menandakan penyebab sistematis di peralatan transfer atau jig — bukan sekadar kelalaian acak.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Goresan Halus di Jarak Tetap',
        description:
          'Beberapa panel pintu memiliki garis gores di sisi kiri bawah pada posisi yang identik.',
        safeAction:
          'Tandai koordinat goresan, telusuri bersama supervisor seluruh titik kontak troli dan rak, lalu usulkan pengecekan bantalan pelindung.',
      },
    },
  },
  {
    id: 'final-assembly',
    order: 8,
    code: 'STG-08',
    title: 'Final Assembly',
    shortTitle: 'Final Assembly',
    branch: 'assembly',
    branchLabel: 'Titik Temu Utama',
    pmiHistoricalStage:
      'Tahap Historis 5 PMI (bagian awal): Final Assembly and Packing',
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
    purpose:
      'Mengintegrasikan kabinet berinsulasi, pintu, sistem pendingin (kompresor, kondensor, evaporator, pipa refrigeran), kelistrikan, serta aksesori interior menjadi satu unit kulkas utuh.',
    input: [
      'Kabinet berinsulasi (dari Tahap 06)',
      'Pintu lengkap (dari Tahap 07)',
      'Cooling system, wiring harness, kontrol suhu, rak/laci',
    ],
    output: ['Unit kulkas lengkap siap masuk Tahap 09 (Inspeksi & Pengujian)'],
    transformation: {
      before: 'Kabinet, pintu, mesin pendingin & kabel terpisah',
      process: 'Pemasangan sistem pendingin → Kelistrikan → Pintu → Aksesori',
      after: 'Unit kulkas utuh siap uji keamanan & fungsi',
    },
    transitionNote:
      'Seluruh cabang produksi bertemu di sini sebelum bergerak menuju verifikasi kualitas pada Tahap 09.',
    upstreamIds: ['urethane-foaming', 'door-assembly'],
    downstreamIds: ['quality-testing'],
    mainActivities: [
      'Memasang kompresor, kondensor, evaporator, dan rangkaian pipa refrigeran.',
      'Melakukan instalasi kelistrikan, kontrol suhu, serta lampu.',
      'Memasang dan menyetel kesejajaran pintu serta melengkapi rak interior.',
    ],
    equipment: [
      {
        name: 'Konveyor Final Assembly',
        role: 'Memindahkan unit antar stasiun kerja sesuai irama Takt Time.',
      },
      {
        name: 'Stasiun Pengencang & Area Khusus Refrigeran',
        role: 'Mengamankan sambungan mekanis dan sistem pipa (hanya operator terlatih).',
      },
    ],
    qualityCheckpoints: [
      'Konektor kabel terkunci penuh dan jalur kabel tidak terjepit.',
      'Sambungan pipa dan dudukan kompresor rapi bebas benturan.',
      'Pintu sejajar, gasket rapat, dan aksesori sesuai daftar model.',
    ],
    potentialDefects: [
      {
        name: 'Stasiun bottleneck memperlambat seluruh konveyor',
        impact: 'Output per jam turun di bawah target.',
      },
      {
        name: 'Kabel terjepit / aksesori tertukar',
        impact: 'Isu keselamatan listrik atau keluhan kelengkapan produk.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pemasangan Cooling System',
        physicalAction: 'Unit kompresor dan pipa dipasang dengan dudukan anti-getar.',
        materialState: 'Sirkuit pendingin terintegrasi pada kabinet.',
        keyCheck: 'Pastikan jarak pipa aman agar tidak saling beradu.',
      },
      {
        stepNumber: 2,
        title: 'Instalasi Kelistrikan',
        physicalAction: 'Wiring harness, lampu, dan kontrol suhu disambung & diklip rapi.',
        materialState: 'Sistem kelistrikan terhubung lengkap.',
        keyCheck: 'Verifikasi klik konektor dan bebas jepitan panel.',
      },
      {
        stepNumber: 3,
        title: 'Pemasangan Pintu & Penyetelan',
        physicalAction: 'Pintu dipasang pada engsel dan diratakan terhadap bukaan kabinet.',
        materialState: 'Unit tertutup dengan gasket menempel merata.',
        keyCheck: 'Cek kerataan celah kiri/kanan dan ayunan pintu.',
      },
      {
        stepNumber: 4,
        title: 'Kelengkapan Aksesori',
        physicalAction: 'Rak, laci, dan komponen interior ditata sesuai spesifikasi model.',
        materialState: 'Unit kulkas utuh siap uji akhir.',
        keyCheck: 'Cocokkan kit aksesori dengan kode model.',
      },
    ],
    relatedLesson: {
      id: 'm01-l10',
      code: '01.10',
      title: 'Final Assembly (Perakitan Akhir)',
      path: '/modules/refrigerator-manufacturing-process/m01-l10',
    },
    reusableDiagramKey: 'final-assembly',
    reusableDiagramCaption:
      'Konvergensi seluruh sub-komponen utama pada lini Final Assembly (urutan dapat bervariasi antar model).',
    peInsight: {
      whatToObserve: [
        'Keseimbangan beban kerja antar stasiun sepanjang konveyor.',
        'Ketersediaan komponen kecil & kelengkapan kit saat berganti model.',
      ],
      potentialProblems: [
        'Henti singkat (minor stop) di satu stasiun menahan seluruh aliran serial.',
        'Kesalahan pemasangan antar varian saat multi-model berjalan bergantian.',
      ],
      evaluationData: [
        'Pengukuran waktu kerja tiap stasiun (dengan izin supervisor).',
        'Rekap output per jam dan alasan henti konveyor.',
      ],
      relevantIndicators: ['Line Balance', 'Target vs Aktual', 'First-Pass Yield'],
      internTakeaway:
        'Dalam aliran berurutan (serial flow), satu stasiun paling lambat menentukan output seluruh pabrik. Amati stasiun yang paling sering memicu antrean.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Antrean Saat Model Baru Berjalan',
        description:
          'Stasiun pemasangan kabel tampak sering menyusul laju konveyor saat tipe kulkas dua pintu masuk lini.',
        safeAction:
          'Minta izin mengamati elemen kerja, pisahkan waktu memasang vs waktu mencari alat/komponen, lalu diskusikan ide penataan ulang baki dengan supervisor.',
      },
    },
  },
  {
    id: 'quality-testing',
    order: 9,
    code: 'STG-09',
    title: 'Inspeksi & Pengujian Kualitas',
    shortTitle: 'Uji Kualitas',
    branch: 'assembly',
    branchLabel: 'Gerbang Kualitas',
    pmiHistoricalStage:
      'Inspeksi lini + Referensi Uji Produk Resmi Panasonic Global',
    sourceLabels: ['Panasonic Global', 'General Manufacturing Theory'],
    purpose:
      'Memverifikasi keamanan listrik, fungsi dasar, dan tampilan setiap unit di lini, dilengkapi pemahaman atas 5 pengujian kualitas produk yang didokumentasikan secara publik oleh Panasonic Global.',
    input: ['Unit kulkas utuh hasil Final Assembly'],
    output: ['Unit lolos uji siap masuk Tahap 10 (Packing & Gudang)'],
    transformation: {
      before: 'Unit selesai rakit (belum terverifikasi)',
      process: 'Inspeksi visual/fungsi/listrik lini + konteks uji sampel kualitas',
      after: 'Unit tersertifikasi lolos verifikasi siap kemas',
    },
    transitionNote:
      'Hanya unit yang lolos pemeriksaan boleh bergerak ke tahap Packing & Gudang. Unit bermasalah masuk jalur hold/rework resmi.',
    upstreamIds: ['final-assembly'],
    downstreamIds: ['packaging-warehouse'],
    mainActivities: [
      'Melakukan inspeksi visual bodi, celah pintu, gasket, dan label.',
      'Melakukan pemeriksaan fungsi dasar dan keselamatan listrik di lini.',
      'Menghubungkan umpan balik temuan dengan stasiun penyebab di hulu.',
      'Memahami perbedaan uji lini vs 5 uji kualitas sampel Panasonic Global.',
    ],
    equipment: [
      {
        name: 'Stasiun Uji Listrik & Fungsi Lini (Umum)',
        role: 'Memastikan isolasi aman dan fungsi dasar sebelum pengemasan.',
      },
      {
        name: 'Ruang Uji Suhu & Akustik (Uji Produk/Sampel)',
        role: 'Memvalidasi performa distribusi suhu, kebisingan, dan ketahanan jangka panjang.',
      },
    ],
    qualityCheckpoints: [
      'Visual & dimensi bebas penyok/gores/celah.',
      'Keamanan listrik & fungsi pendinginan awal normal.',
      'Konteks 5 uji Panasonic Global: Distribusi Suhu, Benturan, Suara, Kemiringan, Ketahanan Pipa Tembaga.',
    ],
    potentialDefects: [
      {
        name: 'Suara/getaran berlebih',
        impact: 'Mengganggu kenyamanan pengguna dan berpotensi klaim garansi.',
      },
      {
        name: 'Pendinginan tidak merata',
        impact: 'Kualitas penyimpanan makanan menurun tajam.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Inspeksi Visual & Dimensi (Lini)',
        physicalAction: 'Pemeriksaan permukaan, kelengkapan rak, label, dan kerapatan pintu.',
        materialState: 'Unit lolos cek fisik luar.',
        keyCheck: 'Pastikan tidak ada cacat yang terlewat di sisi depan/samping.',
      },
      {
        stepNumber: 2,
        title: 'Uji Keselamatan Listrik & Fungsi',
        physicalAction: 'Pengecekan keamanan listrik dan respon awal pendinginan.',
        materialState: 'Unit terverifikasi aman secara elektrik.',
        keyCheck: 'Alat ukur harus memiliki status kalibrasi aktif.',
      },
      {
        stepNumber: 3,
        title: 'Pemahaman Uji Produk (Panasonic Global)',
        physicalAction: 'Uji sampel mendalam mengevaluasi suhu ekstrem, benturan, suara, stabilitas, dan pipa tembaga.',
        materialState: 'Validasi keandalan desain & produksi.',
        keyCheck: 'Ingat: uji benturan adalah uji sampel/kemasan, bukan tiap unit di lini.',
      },
    ],
    relatedLesson: {
      id: 'm01-l11',
      code: '01.11',
      title: 'Inspeksi dan Pengujian Kualitas',
      path: '/modules/refrigerator-manufacturing-process/m01-l11',
    },
    reusableDiagramKey: 'quality-testing',
    reusableDiagramCaption:
      'Lima pengujian kualitas produk resmi Panasonic Global (panasonic.com/global/consumer/jq/fridge/test.html).',
    peInsight: {
      whatToObserve: [
        'Apakah temuan cacat dikelompokkan rapi untuk umpan balik ke hulu.',
        'Status kalibrasi alat uji di area inspeksi.',
      ],
      potentialProblems: [
        'Cacat yang sama terus berulang karena feedback loop ke lini terputus.',
        'Keterbatasan pemahaman antara inspeksi lini dan uji sampel laboratorium.',
      ],
      evaluationData: [
        'Diagram Pareto jenis cacat per minggu/shift.',
        'Rasio unit hold/rework dibanding total unit yang diuji.',
      ],
      relevantIndicators: ['First-Pass Yield', 'Tingkat Rework', 'Kepatuhan Kalibrasi'],
      internTakeaway:
        'Tujuan pengujian bukan sekadar "menangkap unit jelek di akhir", melainkan memberi data yang jelas supaya stasiun hulu bisa mencegah masalah berulang.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Keluhan Bunyi Getar Meningkat di Shift Sore',
        description:
          'Papan inspeksi menunjukkan kenaikan unit ditahan karena dengung getar ringan saat dinyalakan.',
        safeAction:
          'Kumpulkan jumlah temuan per model/jam dan dampingi teknisi QC mengamati sumber getar (pipa atau dudukan). Jangan membongkar unit sendiri.',
      },
    },
  },
  {
    id: 'packaging-warehouse',
    order: 10,
    code: 'STG-10',
    title: 'Packing & Gudang',
    shortTitle: 'Packing & Gudang',
    branch: 'assembly',
    branchLabel: 'Tahap Akhir Logistik',
    pmiHistoricalStage:
      'Tahap Historis 5 PMI (bagian penutup): Final Assembly and Packing',
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
    purpose:
      'Membersihkan produk jadi, melindunginya dari guncangan distribusi, menempelkan label identitas/seri yang akurat, mengemas karton, lalu menyimpan aman di gudang barang jadi.',
    input: ['Unit kulkas lolos uji (Tahap 09)', 'Material pelindung, karton, manual, label seri'],
    output: ['Karton produk jadi teridentifikasi & tercatat siap kirim di gudang'],
    transformation: {
      before: 'Unit jadi terbuka tanpa pelindung kirim',
      process: 'Cleaning → Cushioning → Labeling → Carton Box → Warehouse Storage',
      after: 'Karton tersegel aman siap distribusi',
    },
    transitionNote:
      'Tahap penutup alur manufaktur kulkas. Data output di sini direkonsiliasi dengan gudang barang jadi sebelum pengiriman.',
    upstreamIds: ['quality-testing'],
    downstreamIds: [],
    mainActivities: [
      'Pembersihan akhir bodi & penguncian rak/pintu.',
      'Pemasangan pelindung sudut/bawah (cushioning) dan penyertaan dokumen.',
      'Verifikasi silang label model & nomor seri antara unit dan karton.',
      'Pengepakan karton, pencatatan stok, dan penyimpanan sesuai batas tumpuk.',
    ],
    equipment: [
      {
        name: 'Konveyor Packing & Alat Strapping (Umum)',
        role: 'Memindahkan dan mengikat karton secara teratur.',
      },
      {
        name: 'Scanner Label & Alat Angkut Gudang',
        role: 'Memastikan keterlacakan nomor seri dan pemindahan aman.',
      },
    ],
    qualityCheckpoints: [
      'Tidak ada sisa label/karton model lama di meja kerja (line clearance).',
      'Label model dan nomor seri karton cocok 100% dengan isi unit.',
      'Karton utuh, kering, dan ditumpuk sesuai batas aman.',
    ],
    potentialDefects: [
      {
        name: 'Salah label model saat ganti tipe',
        impact: 'Salah kirim ke distributor dan kacaunya pelacakan nomor seri.',
      },
      {
        name: 'Karton penyok karena tumpukan berlebih',
        impact: 'Risiko produk di dalam ikut rusak sebelum tiba di pembeli.',
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Cleaning & Securing',
        physicalAction: 'Permukaan unit dibersihkan dan rak/pintu dikunci aman.',
        materialState: 'Unit bersih siap dipasangi pelindung.',
        keyCheck: 'Bebas debu dan sisa isolasi.',
      },
      {
        stepNumber: 2,
        title: 'Cushioning & Dokumen',
        physicalAction: 'Bantalan sudut dipasang bersama buku manual dan kartu garansi.',
        materialState: 'Unit terlindungi dari guncangan ringan.',
        keyCheck: 'Kelengkapan dokumen cocok dengan model.',
      },
      {
        stepNumber: 3,
        title: 'Labeling & Carton Boxing',
        physicalAction: 'Unit masuk karton, disegel, diikat, lalu label luar diverifikasi.',
        materialState: 'Karton produk jadi teridentifikasi.',
        keyCheck: 'Lakukan verifikasi silang label seri (scan/cek visual).',
      },
      {
        stepNumber: 4,
        title: 'Penyimpanan Gudang',
        physicalAction: 'Karton dipindahkan aman ke zona barang jadi sesuai tipe & tanggal.',
        materialState: 'Produk siap dikirim ke jaringan distribusi.',
        keyCheck: 'Patuhi batas tumpuk dan jalur aman pejalan kaki.',
      },
    ],
    relatedLesson: {
      id: 'm01-l12',
      code: '01.12',
      title: 'Packing dan Gudang',
      path: '/modules/refrigerator-manufacturing-process/m01-l12',
    },
    reusableDiagramKey: 'packing-flow',
    reusableDiagramCaption:
      'Tahapan berurutan pengemasan hingga penyimpanan barang jadi dari Modul 01.',
    peInsight: {
      whatToObserve: [
        'Pelaksanaan line clearance setiap kali tipe kulkas berganti.',
        'Kesesuaian catatan jumlah karton akhir lini vs catatan masuk gudang.',
      ],
      potentialProblems: [
        'Selisih pencatatan akibat unit hold QC atau area rework belum terhitung.',
        'Kerusakan karton karena area lembap atau manuver alat angkut.',
      ],
      evaluationData: [
        'Rekonsiliasi output harian packing vs penerimaan gudang.',
        'Laporan kerusakan karton atau salah label per bulan.',
      ],
      relevantIndicators: ['Akurasi Label', 'Akurasi Inventaris', 'Tingkat Kerusakan Kirim'],
      internTakeaway:
        'Tahap Packing adalah garis depan reputasi pabrik. Kemasan dan label yang akurat melindungi hasil kerja seluruh sembilan tahap sebelumnya.',
      hypotheticalExample: {
        title: 'Contoh Hipotetis: Selisih 4 Karton Saat Serah Terima',
        description:
          'Catatan akhir lini menulis 200 unit selesai, tetapi sistem gudang mencatat 196 karton masuk.',
        safeAction:
          'Bandingkan log scan packing dengan daftar unit hold QC dan buffer rework bersama admin gudang serta leader produksi untuk meluruskan selisih.',
      },
    },
  },
];

export const SIMULATION_QUIZ_QUESTIONS: SimulationQuizQuestion[] = [
  {
    id: 'sq-01',
    category: 'Relasi Cabang',
    question:
      'Dalam simulasi ini, output dari Tahap 02 (Pembentukan Lembaran Plastik) tidak hanya masuk ke Perakitan Inner Liner (Tahap 04), tetapi juga bercabang ke tahap lain. Ke tahap mana cabang kedua tersebut mengarah, dan komponen apa yang dikirim?',
    termNote:
      'Parallel branch (cabang paralel): dua atau lebih jalur pembuatan komponen yang berjalan bersamaan sebelum bertemu di perakitan.',
    options: [
      { id: 'a', text: 'Ke Tahap 06 (Urethane Foaming) berupa panel belakang' },
      { id: 'b', text: 'Ke Tahap 07 (Manufaktur & Perakitan Pintu) berupa Inner Door' },
      { id: 'c', text: 'Ke Tahap 03 (Sheet Metal) berupa rangka luar logam' },
      { id: 'd', text: 'Langsung ke Tahap 10 (Packing & Gudang) berupa rak kaca' },
    ],
    correctOptionId: 'b',
    explanation:
      'Tahap 02 menghasilkan dua komponen plastik: Inner Liner (menuju Tahap 04 untuk kabinet) dan Inner Door (langsung menuju Tahap 07 untuk pintu). Ini sesuai cabang paralel pada dokumentasi historis PMI.',
  },
  {
    id: 'sq-02',
    category: 'Input / Output',
    question:
      'Manakah pasangan input dan output yang PALING tepat untuk Tahap 05 (Pembentukan & Perakitan Kabinet)?',
    termNote:
      'Merge point (titik temu): lokasi pertemuan dua sub-komponen dari jalur berbeda menjadi satu unit rakitan.',
    options: [
      {
        id: 'a',
        text: 'Input: plastic sheet datar → Output: Inner Liner siap rakit',
      },
      {
        id: 'b',
        text: 'Input: unit jadi lolos uji → Output: karton berlabel di gudang',
      },
      {
        id: 'c',
        text: 'Input: panel kabinet luar + Inner Liner sub-assembly → Output: kabinet berongga siap foaming',
      },
      {
        id: 'd',
        text: 'Input: pintu lengkap + kompresor → Output: unit lulus uji kebisingan',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Tahap 05 adalah titik temu pertama antara cabang logam (panel kabinet luar dari Tahap 03) dan cabang plastik (Inner Liner sub-assembly dari Tahap 04) membentuk rongga tertutup sebelum masuk Tahap 06 (Urethane Foaming).',
  },
  {
    id: 'sq-03',
    category: 'Identifikasi Proses',
    question:
      'Mengapa alur 10 tahap pada simulasi ini tetap merujuk pada 5 tahap besar historis PT Panasonic Manufacturing Indonesia?',
    termNote:
      'Historical reference (referensi historis): catatan akademik masa lalu yang digunakan sebagai acuan alur umum, bukan SOP pabrik saat ini.',
    options: [
      {
        id: 'a',
        text: 'Karena 10 tahap ini adalah pemecahan edukatif terperinci dari alur makro 5 tahap historis PMI agar tiap transformasi material mudah dipelajari',
      },
      {
        id: 'b',
        text: 'Karena pemerintah mewajibkan setiap pabrik memiliki tepat 10 mesin',
      },
      {
        id: 'c',
        text: 'Karena seluruh mesin dan SOP terbaru PMI sudah dipublikasikan di simulasi ini',
      },
      {
        id: 'd',
        text: 'Karena cabang plastik dan logam tidak boleh berjalan paralel di pabrik kulkas',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Penelitian Hedi Nata (2018/2019) mendokumentasikan 5 tahap besar secara historis. Simulasi ini memecahnya menjadi 10 tahap untuk tujuan edukasi pemula tanpa mengarang prosedur atau mesin PMI terkini.',
  },
  {
    id: 'sq-04',
    category: 'Penalaran Cacat',
    question:
      'Jika berat sebuah kabinet setelah Tahap 06 (Urethane Foaming) sedikit lebih rendah dari kisaran normal namun TIDAK ada busa yang meluap keluar, risiko apa yang paling perlu dicurigai?',
    termNote:
      'Void: rongga udara kosong yang terjebak di dalam lapisan busa insulasi dan tidak selalu terlihat dari permukaan luar.',
    options: [
      {
        id: 'a',
        text: 'Panel logam pintu terlalu mengilap',
      },
      {
        id: 'b',
        text: 'Incomplete filling atau void yang dapat menurunkan daya insulasi dan memicu kondensasi/boros listrik',
      },
      {
        id: 'c',
        text: 'Salah cetak buku manual di area Packing',
      },
      {
        id: 'd',
        text: 'Waktu curing terlalu lama sehingga pintu menjadi lebih berat',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Berat lebih rendah tanpa kebocoran keluar mengindikasikan volume foam yang masuk rongga kurang penuh atau membentuk void. Rongga udara menurunkan insulasi (thermal bridge) sehingga kompresor bekerja lebih berat.',
  },
  {
    id: 'sq-05',
    category: 'Observasi PE',
    question:
      'Saat mengamati Tahap 02 (Vacuum Forming), Anda menemukan sudut kanan bawah pada beberapa sampel Inner Liner tampak tumpul. Sebagai Production Engineering Intern, tindakan mana yang PALING tepat dan aman?',
    termNote:
      'First-Pass Yield: persentase unit yang langsung memenuhi standar kualitas sejak proses pertama tanpa perlu perbaikan ulang.',
    options: [
      {
        id: 'a',
        text: 'Langsung menaikkan suhu heater mesin sendiri agar plastik lebih lunak',
      },
      {
        id: 'b',
        text: 'Mengabaikan temuan karena bagian sudut berada di dalam kulkas',
      },
      {
        id: 'c',
        text: 'Mendokumentasikan lokasi sudut, jumlah sampel terdampak, dan waktu kejadian lalu melaporkannya ke operator/teknisi berwenang untuk investigasi',
      },
      {
        id: 'd',
        text: 'Membongkar lubang ventilasi mold tanpa memberi tahu supervisor',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Peserta magang tidak boleh mengubah setelan mesin atau melakukan perawatan tanpa otorisasi. Praktik PE yang tepat adalah mengamati, mengumpulkan data terukur (lokasi, frekuensi, waktu), dan berkoordinasi dengan personel berwenang.',
  },
];

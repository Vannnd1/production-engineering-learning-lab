import type { LessonContent } from '../../types/learning';

export const MODULE_02_PART_3: LessonContent[] = [
  {
    lessonId: 'm02-l07',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-rockwell-lit', 'ref-festo-pneumatics', 'ref-general-theory'],
    diagramKey: 'sensors-actuators',
    diagramCaption:
      'Simulasi edukatif hubungan input sensor (Proximity, Photoelektrik, Limit Switch) dengan output aktuator (Konveyor, Clamp, Indikator).',
    objectives: [
      'Membedakan fungsi sensor sebagai "indera" dan aktuator sebagai "otot" dalam sistem otomasi.',
      'Mengenali sensor proximity, photoelektrik, limit switch, serta aktuator motor/silinder/solenoid.',
      'Memahami dampak langsung kegagalan deteksi sensor terhadap henti mesin.',
    ],
    introduction: [
      'Mesin otomatis tidak memiliki mata maupun tangan seperti manusia. Ia mengetahui keberadaan sebuah kabinet kulkas atau posisi pintu menggunakan sensor, lalu melakukan gerakan fisik melalui aktuator.',
    ],
    glossary: [
      {
        term: 'Proximity Sensor',
        idMeaning: 'Sensor tanpa sentuhan yang mendeteksi keberadaan objek di dekatnya (tipe induktif khusus logam).',
        example: 'Mendeteksi panel baja sudah tiba di depan stopper tanpa bersentuhan langsung.',
      },
      {
        term: 'Photoelectric Sensor',
        idMeaning: 'Sensor berbasis berkas cahaya untuk mendeteksi keberadaan benda pada jarak lebih jauh (termasuk plastik/karton).',
        example: 'Mendeteksi unit kulkas melintas masuk ke area packing.',
      },
      {
        term: 'Actuator (aktuator)',
        idMeaning: 'Perangkat yang mengubah sinyal energi listrik/udara/oli menjadi gerak mekanis.',
        example: 'Silinder pneumatik, motor listrik, dan katup solenoid.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbandingan Singkat Sensor Umum di Lantai Produksi',
        paragraphs: ['Pemilihan sensor selalu disesuaikan dengan material objek dan kondisi lingkungan:'],
        comparisonTable: {
          headers: ['Sensor', 'Objek yang Dideteksi', 'Keterbatasan Umum'],
          rows: [
            ['Proximity (Induktif)', 'Benda logam jarak pendek', 'Tidak mendeteksi plastik/karton murni'],
            ['Photoelektrik', 'Hampir semua material padat', 'Sensitif terhadap debu/kotoran lensa & cahaya silau'],
            ['Limit Switch', 'Kontak mekanis posisi', 'Rentan aus karena sentuhan berulang'],
            ['Reed / Magnetic Switch', 'Posisi piston di dalam silinder', 'Dapat meleset jika baut klem bergeser'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Deteksi Kondisi (Input)',
        input: 'Keberadaan unit atau posisi mekanis',
        process: 'Sensor mengubah kondisi fisik menjadi sinyal listrik (umumnya ON/OFF 0 atau 1).',
        output: 'Sinyal input dikirim ke pengendali.',
      },
      {
        step: '2',
        title: 'Pengambilan Keputusan',
        input: 'Kombinasi sinyal sensor',
        process: 'Pengendali mengevaluasi apakah syarat operasi terpenuhi.',
        output: 'Perintah output dikirim.',
      },
      {
        step: '3',
        title: 'Aksi Fisik (Output)',
        input: 'Perintah listrik ke aktuator/valve',
        process: 'Motor atau silinder bergerak melakukan aksi yang diminta.',
        output: 'Unit berpindah, terjepit, atau ditandai.',
      },
    ],
    machines: [
      {
        name: 'Pasangan Sensor–Aktuator Stasiun Konveyor',
        function: 'Menghentikan, menjepit, atau mendorong unit pada posisi tepat.',
        principle: 'Umpan balik biner dari sensor memicu aktivasi terkoordinasi aktuator.',
        components: ['Sensor proximity/photoelektrik', 'Limit switch', 'Silinder clamp', 'Motor konveyor', 'Lampu indikator'],
        inputOutput: 'Input: keberadaan fisik part → Output: gerakan terkendali + status.',
        considerations: 'Sensor yang sedikit bergeser beberapa milimeter saja dapat menghentikan seluruh lini.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Penjelasan jenis sensor dan aktuator mengikuti dokumentasi industri umum (Rockwell & Festo sebagai referensi belajar netral; tidak mengklaim merek sensor di PMI).',
    },
    defects: [
      {
        name: 'Sensor Gagal Mendeteksi Material (False Negative)',
        appearance: 'Unit sudah berada di depan stasiun, tetapi mesin tetap diam menunggu.',
        causes: 'Lensa kotor/berdebu, posisi braket sensor bergeser, atau pantulan permukaan berubah.',
        impact: 'Unplanned downtime dan penumpukan antrean di konveyor.',
        inspection: 'Periksa lampu indikator kecil pada bodi sensor dari jarak aman (bersama operator).',
        prevention: 'Pembersihan lensa berkala, penguncian braket yang kokoh, dan catatan lokasi rawan getar.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Baut braket sensor longgar akibat getaran konveyor',
        effect: 'Arah deteksi bergeser → kadang terbaca, kadang tidak (intermittent fault) sehingga sangat membingungkan operator.',
        detection: 'Indikator sensor berkedip tak menentu atau henti acak di stasiun yang sama.',
        peAnalysis: 'Catat pola frekuensi henti per shift dan minta teknisi memeriksa kekencangan serta posisi sensor.',
      },
    ],
    productionEngineering: {
      summary:
        'Sebagian besar henti singkat (minor stop) pada lini otomatis berasal dari masalah sensor sederhana seperti debu, pergeseran braket, atau perubahan pantulan warna kemasan.',
      coreQuestions: {
        howItWorks: 'Sensor menerjemahkan kondisi fisik (keberadaan/posisi) menjadi sinyal listrik yang memicu aktuator bergerak sesuai aturan kendali.',
        potentialIssues: 'Gagal deteksi (lensa kotor/geser), deteksi ganda, serta aktuator melambat atau tidak terkonfirmasi.',
        howPeEvaluates: 'Mencatat frekuensi henti per stasiun sensor, memisahkan fault konstan vs acak, dan bekerja sama dengan teknisi untuk verifikasi posisi.',
      },
      pillars: [
        { label: 'Minor Stop Hunting', insight: 'Satu sensor kotor yang memicu henti 30 detik/jam memangkas output signifikan.' },
        { label: 'Intermittent Data', insight: 'Pola waktu kejadian membantu teknisi melacak gangguan yang hilang-timbul.' },
        { label: 'No Bypass', insight: 'Sensor yang bermasalah tidak boleh diakali/di-bypass demi terus jalan.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Sensor Gagal Mendeteksi Karton Warna Baru',
        situation: 'Setelah berganti varian kemasan karton dengan warna permukaan berbeda, sensor photoelektrik sesekali tidak membaca unit.',
        steps: [
          'Catat kapan gejala mulai muncul (tepat setelah ganti varian karton).',
          'Amati dari area aman apakah lampu indikator sensor menyala konsisten saat karton lewat.',
          'Laporkan korelasi warna/material kemasan vs kegagalan deteksi kepada teknisi otomasi/maintenance.',
          'Dilarang memutar potensiometer sensitivitas sensor sendiri.',
        ],
      },
    },
    takeaways: [
      'Sensor adalah input (indera mesin) dan aktuator adalah output (otot mesin).',
      'Proximity induktif mendeteksi logam; photoelektrik mendeteksi beragam benda tetapi sensitif debu/pantulan.',
      'Mencatat korelasi waktu & varian material mempercepat troubleshooting sensor.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Sebuah sensor photoelektrik bekerja sempurna pada karton cokelat kemarin, namun hari ini sering gagal pada karton putih mengilap. Apa pendekatan paling tepat?',
        hint: 'Perhatikan sifat pantulan cahaya sensor photoelektrik dan laporkan korelasi perubahan material ke teknisi berwenang.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Pada simulasi di atas, mengapa Motor Konveyor otomatis mati begitu Limit Switch stopper bernilai ON?',
        hint: 'Hubungkan tujuan penghentian konveyor ketika unit sudah tepat berada di posisi penjepitan.',
      },
    ],
  },
  {
    lessonId: 'm02-l08',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-plcopen', 'ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
    diagramKey: 'plc-scan-cycle',
    diagramCaption:
      'Visualisasi interaktif siklus scan PLC (Input → Logika → Output) dengan ladder logic sederhana. Klik tombol input untuk melihat perubahan Coil Q0.0.',
    objectives: [
      'Menjelaskan peran Programmable Logic Controller (PLC) dalam otomasi industri.',
      'Memahami tiga tahap utama siklus scan PLC: baca input, eksekusi logika, perbarui output.',
      'Membaca konsep dasar Ladder Diagram (IEC 61131-3) untuk logika AND sederhana.',
    ],
    introduction: [
      'Bagi lulusan Informatika, PLC paling mudah dibayangkan sebagai "komputer industri tangguh" yang menjalankan perulangan (infinite loop) sangat cepat dan deterministik untuk membaca sensor serta mengendalikan aktuator tanpa mudah terganggu debu, panas, atau getaran.',
    ],
    glossary: [
      {
        term: 'PLC Scan Cycle',
        idMeaning: 'Siklus berulang PLC: membaca seluruh input → menjalankan logika program → memperbarui seluruh output.',
        example: 'Siklus ini berlangsung dalam hitungan milidetik agar respon mesin terasa seketika.',
      },
      {
        term: 'IEC 61131-3',
        idMeaning: 'Standar internasional bahasa pemrograman PLC netral-merek (Ladder Diagram, FBD, Structured Text, SFC).',
        example: 'Konsep ini berlaku lintas merek controller, seperti yang dipromosikan PLCopen.',
      },
      {
        term: 'Ladder Diagram (LD)',
        idMeaning: 'Bahasa grafis PLC yang menyerupai diagram rangkaian relay listrik (kontak di kiri, koil output di kanan).',
        example: 'Dua kontak disusun seri berarti logika AND: keduanya harus aktif agar output menyala.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Mengapa Pabrik Memakai PLC, Bukan PC Biasa?',
        paragraphs: [
          'PLC dirancang khusus untuk keandalan tinggi: tahan getaran/suhu lantai pabrik, punya modul I/O industri (24V DC, dll.), waktu respon deterministik, serta sangat cepat restart saat listrik pulih.',
          'Berdasarkan standar IEC 61131-3 (PLCopen), lima bahasa utama yang dikenal secara umum meliputi Ladder Diagram (LD), Function Block Diagram (FBD), Structured Text (ST), dan Sequential Function Chart (SFC) — catatan: Instruction List (IL) telah dihentikan pada edisi terbaru standar.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Read Input (Baca Input)',
        input: 'Tegangan/status fisik dari tombol, sensor, limit switch',
        process: 'PLC menyalin semua status input ke tabel memori input.',
        output: 'Gambaran kondisi mesin tersimpan konsisten untuk 1 scan.',
      },
      {
        step: '2',
        title: 'Execute Logic (Eksekusi Program)',
        input: 'Tabel memori input & aturan program (mis. ladder)',
        process: 'CPU mengevaluasi setiap baris logika dari atas ke bawah.',
        output: 'Status hasil disimpan di tabel memori output.',
      },
      {
        step: '3',
        title: 'Update Output (Kirim Output)',
        input: 'Tabel memori output',
        process: 'Modul output menyalakan/mematikan kontaktor, katup solenoid, atau lampu.',
        output: 'Perubahan gerak fisik di mesin.',
      },
    ],
    machines: [
      {
        name: 'Unit PLC Industri (Netral-Merek)',
        function: 'Mengatur urutan logika otomatis, penguncian keselamatan (interlock), dan komunikasi ke HMI.',
        principle: 'Eksekusi siklik deterministik Input → Logika → Output.',
        components: ['Power supply', 'CPU', 'Modul Digital/Analog Input', 'Modul Output', 'Port komunikasi'],
        inputOutput: 'Input: sinyal sensor/tombol → Output: perintah aktuator/HMI.',
        considerations: 'Modifikasi program PLC hanya boleh dilakukan engineer otomasi berwenang melalui prosedur perubahan resmi.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Materi mengacu pada standar netral-merek IEC 61131-3 (PLCopen) serta dokumentasi edukasi Siemens SCE dan Rockwell Automation. Tidak menyatakan merek PLC apa pun digunakan di PMI.',
    },
    defects: [
      {
        name: 'Mesin Berhenti Karena Salah Satu Syarat Logika Belum Terpenuhi',
        appearance: 'Tombol Start ditekan tetapi mesin tidak mau jalan sama sekali.',
        causes: 'Salah satu input prasyarat (mis. sensor part atau E-Stop) bernilai FALSE.',
        impact: 'Downtime sementara hingga kondisi input yang hilang ditemukan.',
        inspection: 'Baca indikator status atau pesan alarm pada HMI bersama operator.',
        prevention: 'Desain pesan HMI yang jelas menyebutkan syarat mana yang belum terpenuhi.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Satu kontak syarat seri (mis. sensor konfirmasi posisi) gagal membaca TRUE',
        effect: 'Aliran logika terputus → koil output Q0.0 tetap OFF sehingga urutan berhenti di tengah siklus.',
        detection: 'Indikator status input di HMI/panel menunjukkan kondisi yang belum terpenuhi.',
        peAnalysis: 'Koordinasi dengan teknisi untuk melacak input fisik mana yang hilang sebelum menyimpulkan kerusakan CPU PLC.',
      },
    ],
    productionEngineering: {
      summary:
        'Bagi intern berlatar belakang Informatika, memahami logika AND/OR dan siklus scan PLC membantu berkomunikasi jernih dengan tim otomasi ketika membaca alasan mesin berhenti.',
      coreQuestions: {
        howItWorks: 'PLC menjalankan siklus berulang: membaca semua input sensor, mengevaluasi logika program, lalu memperbarui output aktuator.',
        potentialIssues: 'Input prasyarat hilang, kesalahan kondisi interlock, salah urutan langkah, atau timeout menunggu sensor.',
        howPeEvaluates: 'Membaca ringkasan status/alarm di HMI, mengumpulkan urutan kejadian saat berhenti, dan mendiskusikannya bersama engineer otomasi.',
      },
      pillars: [
        { label: 'Deterministic Logic', insight: 'Jika output mati, selalu ada syarat logika di hulu yang bernilai salah.' },
        { label: 'Change Control', insight: 'Program PLC tidak boleh diubah sembarangan karena berdampak ke keselamatan.' },
        { label: 'Clear Diagnostics', insight: 'Pesan alarm informatif memangkas waktu troubleshooting drastis.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Mesin Tak Mau Start Setelah Istirahat',
        situation: 'Tombol Start menyala sesaat namun konveyor tidak bergerak.',
        steps: [
          'Cek tampilan HMI bersama operator untuk melihat apakah ada alarm E-Stop atau syarat sensor belum siap.',
          'Catat urutan lampu indikator yang terlihat tanpa membuka panel PLC.',
          'Sampaikan hasil observasi ke supervisor atau teknisi otomasi berwenang.',
        ],
      },
    },
    takeaways: [
      'PLC bekerja melalui 3 tahap berulang: Read Input → Execute Logic → Update Output.',
      'Standar IEC 61131-3 menyediakan bahasa pemrograman lintas merek seperti Ladder Diagram.',
      'Lulusan Informatika unggul dalam membaca alur logika — namun tetap wajib mematuhi batas otorisasi pabrik.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Pada ladder diagram simulasi di atas, jika Tombol Start = ON dan Sensor Part = ADA tetapi E-Stop ditekan, mengapa Konveyor tetap OFF?',
        hint: 'Perhatikan struktur seri (AND): semua kontak wajib bernilai TRUE agar arus logika mencapai koil Q0.0.',
      },
      {
        kind: 'Skenario PE',
        question: 'Ketika mesin gagal mulai karena input PLC belum terpenuhi, mengapa langkah pertama adalah memeriksa sensor/kondisi fisik bukan langsung mengganti modul CPU?',
        hint: 'Mayoritas henti lini berasal dari perangkat lapangan (sensor, kabel, tombol) dibanding kerusakan internal CPU.',
      },
    ],
  },
  {
    lessonId: 'm02-l09',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
    diagramKey: 'hmi-monitoring',
    diagramCaption:
      'Contoh interaktif layar HMI edukatif untuk monitoring status mesin dan alarm. Coba ketiga mode untuk memahami tampilan normal, warning, dan fault.',
    objectives: [
      'Menjelaskan fungsi Human-Machine Interface (HMI) sebagai jembatan operator dan mesin.',
      'Mengenali elemen penting HMI: status operasi, penghitung output, cycle time, dan alarm log.',
      'Memahami cara menggunakan informasi HMI untuk pencatatan data awal PE.',
    ],
    introduction: [
      'Jika PLC bekerja tersembunyi di dalam panel logam, bagaimana operator dan teknisi mengetahui apa yang sedang terjadi? Melalui HMI (Human-Machine Interface) — layar sentuh atau tampilan monitoring yang menerjemahkan sinyal mesin menjadi visual yang mudah dipahami.',
    ],
    glossary: [
      {
        term: 'HMI (Human-Machine Interface)',
        idMeaning: 'Antarmuka grafis tempat operator memantau status, melihat alarm, dan memasukkan perintah yang diizinkan.',
        example: 'Layar sentuh stasiun yang menampilkan status RUNNING, jumlah produksi, dan pesan alarm.',
      },
      {
        term: 'Alarm Log (riwayat peringatan)',
        idMeaning: 'Catatan kronologis waktu dan kode gangguan yang pernah terjadi pada mesin.',
        example: 'Sangat berguna bagi PE untuk melihat alarm mana yang paling sering berulang dalam seminggu.',
      },
      {
        term: 'Acknowledge Alarm',
        idMeaning: 'Konfirmasi dari operator bahwa peringatan telah dilihat/diketahui (bukan berarti masalah otomatis hilang).',
        example: 'Setelah sensor dibersihkan, alarm baru dapat direset sesuai prosedur.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbedaan Status Normal, Warning, dan Fault',
        paragraphs: ['Desain HMI industri yang baik memisahkan tingkat keparahan pesan agar operator tidak panik dan tahu prioritas tindakan:'],
        comparisonTable: {
          headers: ['Status', 'Arti', 'Tindakan Umum'],
          rows: [
            ['RUNNING (Hijau)', 'Operasi normal dalam batas waktu siklus', 'Pemantauan berkala'],
            ['WARNING (Kuning)', 'Gejala melambat / bahan menipis (belum berhenti)', 'Waspada & lapor sebelum menjadi henti penuh'],
            ['FAULT / STOP (Merah)', 'Gangguan aktif atau pengaman terpicu', 'Ikuti SOP eskalasi & keselamatan'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pengambilan Data dari PLC',
        input: 'Tag/memori status di dalam PLC',
        process: 'HMI membaca variabel secara berkala (kecepatan, jumlah unit, kode alarm).',
        output: 'Data terbaru siap divisualisasikan.',
      },
      {
        step: '2',
        title: 'Visualisasi ke Pengguna',
        input: 'Data terproses',
        process: 'Menampilkan angka, warna status, dan kalimat alarm yang jelas.',
        output: 'Operator/PE memahami kondisi mesin sekilas pandang.',
      },
      {
        step: '3',
        title: 'Pencatatan & Tindak Lanjut',
        input: 'Alarm log / jumlah output shift',
        process: 'Data dirangkum menjadi bahan analisis harian.',
        output: 'Prioritas perbaikan berbasis fakta.',
      },
    ],
    machines: [
      {
        name: 'Panel Layar HMI Industri',
        function: 'Menampilkan status mesin, alarm, dan kontrol yang diizinkan.',
        principle: 'Komunikasi dua arah dengan PLC melalui jaringan industri.',
        components: ['Layar sentuh industri', 'Tampilan ringkasan & alarm', 'Hak akses pengguna (operator vs teknisi)'],
        inputOutput: 'Input: perintah sentuh berizin & data PLC → Output: visualisasi status & alarm.',
        considerations: 'Jangan mengubah setelan parameter produksi di HMI tanpa izin tertulis/arahan supervisor.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Mockup HMI bersifat edukatif dan netral-merek; tidak menampilkan perangkat lunak, tata letak layar, maupun data pabrik PMI.',
    },
    defects: [
      {
        name: 'Pesan Alarm Terlalu Umum / Tidak Informatif',
        appearance: 'Layar hanya menulis "Error 01" tanpa lokasi atau arti.',
        causes: 'Rancangan tampilan alarm kurang memikirkan kebutuhan operator di lapangan.',
        impact: 'Waktu diagnosis (MTTR) menjadi jauh lebih lama.',
        inspection: 'Tinjau daftar alarm yang sering muncul dan tanyakan ke operator apakah pesannya jelas.',
        prevention: 'Sertakan kode, nama stasiun, dan petunjuk awal pada desain HMI yang baik.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Peringatan kuning (Warning) diabaikan karena dianggap mesin masih jalan',
        effect: 'Penurunan bertahap berujung pada henti total (Fault Stop) yang merusak target output shift.',
        detection: 'Tren Warning log meningkat dari hari ke hari sebelum breakdown besar terjadi.',
        peAnalysis: 'Kumpulkan frekuensi Warning harian sebagai sinyal dini pemeliharaan preventif.',
      },
    ],
    productionEngineering: {
      summary:
        'Bagi intern berlatar belakang Informatika, HMI adalah pintu masuk paling akrab untuk menghubungkan data mesin dengan analisis dashboard produksi.',
      coreQuestions: {
        howItWorks: 'HMI membaca status dan tag memori dari PLC lalu menyajikannya sebagai angka, indikator warna, dan riwayat alarm.',
        potentialIssues: 'Pesan alarm tidak jelas, operator mengabaikan Warning, atau salah klik parameter jika hak akses tidak dipisah.',
        howPeEvaluates: 'Menganalisis frekuensi kode alarm dari riwayat HMI (Pareto) untuk menentukan gangguan paling sering menyita waktu produksi.',
      },
      pillars: [
        { label: 'Alarm Pareto', insight: 'Tiga alarm teratas sering menyumbang sebagian besar waktu henti.' },
        { label: 'Role Access', insight: 'Level operator, teknisi, dan engineer dipisah agar aman dari salah setel.' },
        { label: 'Early Warning', insight: 'Merespons status Warning mencegah breakdown mahal.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Output Mesin Tidak Konsisten Antar Shift',
        situation: 'Data harian menunjukkan shift malam memiliki output sedikit lebih rendah dengan beberapa peringatan W-104.',
        steps: [
          'Ambil catatan riwayat alarm dan output per jam dari laporan HMI (dengan izin pembimbing).',
          'Kelompokkan peringatan yang paling sering muncul dan durasi berhentinya.',
          'Diskusikan hasil ringkasan dengan supervisor kedua shift untuk mencari perbedaan kondisi kerja.',
        ],
      },
    },
    takeaways: [
      'HMI menerjemahkan status PLC menjadi informasi visual bagi operator, teknisi, dan PE.',
      'Acknowledge alarm hanya berarti peringatan telah dibaca, bukan masalah selesai.',
      'Riwayat alarm HMI adalah sumber data berharga untuk mengurangi henti berulang.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Apa bahayanya jika operator terbiasa langsung menekan Acknowledge pada peringatan Warning Cycle Time tanpa melapor?',
        hint: 'Gejala perlambatan dibiarkan memburuk hingga berujung pada breakdown penuh atau kehilangan output besar.',
      },
      {
        kind: 'Skenario PE',
        question: 'Dari data alarm log HMI selama satu minggu, grafik apa yang paling membantu menentukan masalah mana yang harus ditangani lebih dulu?',
        hint: 'Pikirkan urutan frekuensi dan total durasi henti dari yang terbesar ke terkecil (diagram Pareto).',
      },
    ],
  },
];

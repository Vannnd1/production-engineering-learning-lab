import type { LessonContent } from '../../types/learning';

export const MODULE_02_PART_2: LessonContent[] = [
  {
    lessonId: 'm02-l04',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
    diagramKey: 'power-transmission',
    diagramCaption:
      'Motor listrik adalah penggerak awal yang menyuplai energi putar ke transmisi mekanis dan beban konveyor.',
    objectives: [
      'Menjelaskan prinsip dasar motor listrik industri (AC induksi sebagai contoh umum).',
      'Memahami fungsi komponen kendali motor dasar: contactor, overload relay, circuit breaker, dan VFD.',
      'Menghubungkan kestabilan putaran/arus motor dengan performa produksi.',
    ],
    introduction: [
      'Hampir setiap konveyor, pompa, dan kipas di pabrik kulkas digerakkan oleh motor listrik. Agar motor berjalan aman, tidak mudah terbakar saat kelebihan beban, dan bisa diatur kecepatannya, diperlukan rangkaian kendali motor (motor control).',
    ],
    glossary: [
      {
        term: 'Contactor (kontaktor)',
        idMeaning: 'Sakelar elektromagnetik tugas berat yang menyambung atau memutus arus daya besar menuju motor berdasarkan sinyal kontrol kecil.',
        example: 'Sinyal 24V dari PLC mengaktifkan koil kontaktor agar daya motor menyala.',
      },
      {
        term: 'Overload Relay',
        idMeaning: 'Perangkat proteksi yang memutus kendali bila arus motor berlebih terlalu lama agar gulungan motor tidak panas dan terbakar.',
        example: 'Saat konveyor macet fisik, arus naik lalu overload trip untuk melindungi motor.',
      },
      {
        term: 'VFD / Inverter (Variable Frequency Drive)',
        idMeaning: 'Pengatur kecepatan motor AC dengan mengubah frekuensi dan tegangan masukan secara halus.',
        example: 'Digunakan saat kecepatan konveyor perlu disesuaikan dengan laju produksi tanpa mengganti pulley.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Urutan Dasar Daya & Proteksi Motor',
        paragraphs: [
          'Dalam panel kendali industri secara umum, daya ke motor selalu melewati jalur pengamanan berlapis:',
        ],
        comparisonTable: {
          headers: ['Komponen', 'Fungsi Utama', 'Peristiwa Jika Bekerja'],
          rows: [
            ['Circuit Breaker (MCB/MCCB)', 'Proteksi hubung singkat (short circuit)', 'Memutus daya seketika saat korsleting'],
            ['Contactor', 'Sakelar hidup/mati daya motor', 'Menyalakan/mematikan motor dari tombol atau PLC'],
            ['Overload Relay', 'Proteksi beban lebih termal', 'Trip bila motor menarik arus tinggi terlalu lama'],
            ['VFD / Inverter (bila ada)', 'Pengatur kecepatan & soft start/stop', 'Mengurangi hentakan awal & menyesuaikan RPM'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Perintah Start',
        input: 'Tombol Start atau perintah PLC + interlock aman',
        process: 'Sinyal kontrol mengaktifkan koil kontaktor atau input VFD.',
        output: 'Daya listrik dialirkan ke terminal motor.',
      },
      {
        step: '2',
        title: 'Konversi Listrik → Gerak',
        input: 'Arus listrik AC pada stator motor',
        process: 'Medan magnet berputar memutar rotor motor secara kontinu.',
        output: 'Tenaga putar disalurkan ke gearbox/beban.',
      },
      {
        step: '3',
        title: 'Proteksi Aktif',
        input: 'Kenaikan arus saat beban macet',
        process: 'Overload relay atau VFD mendeteksi anomali lalu memutus daya.',
        output: 'Motor berhenti aman sebelum rusak permanen.',
      },
    ],
    machines: [
      {
        name: 'Motor AC Induksi + Panel Kontrol Dasar',
        function: 'Menghasilkan tenaga putar stabil dan aman untuk lini produksi.',
        principle: 'Induksi elektromagnetik yang dikendalikan oleh sakelar/proteksi panel.',
        components: ['Stator & rotor', 'Kipas pendingin motor', 'Contactor', 'Overload', 'VFD (opsional)'],
        inputOutput: 'Input: daya listrik + perintah kontrol → Output: putaran poros terkendali.',
        considerations: 'Bahaya tegangan tinggi — hanya teknisi listrik berwenang yang boleh membuka panel.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Prinsip kendali motor mengacu pada dokumentasi edukasi industri umum (Siemens SCE & Rockwell Literature Library sebagai referensi netral; tidak menyatakan merek motor/VFD di PMI).',
    },
    defects: [
      {
        name: 'Overload Trip Berulang',
        appearance: 'Motor tiba-tiba berhenti saat beban normal atau saat baru dinyalakan.',
        causes: 'Hambatan mekanis di konveyor, bearing berat, ventilasi motor kotor, atau setelan arus perlu dicek.',
        impact: 'Unplanned downtime berulang dan potensi keausan motor.',
        inspection: 'Catat waktu trip, kode tampilan VFD (bila ada), dan kondisi beban saat kejadian.',
        prevention: 'Jaga kebersihan kipas motor dan jadwal inspeksi mekanis/kelistrikan oleh tim berwenang.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Kipas pendingin motor tertutup debu tebal atau beban mekanis seret',
        effect: 'Suhu motor naik → efisiensi turun dan overload relay memutus operasi untuk mencegah motor terbakar.',
        detection: 'Badan motor terasa lebih panas dari biasa (dicek oleh teknisi dengan alat ukur) atau alarm overload muncul.',
        peAnalysis: 'Catat pola jam terjadinya trip dan diskusikan jadwal pembersihan/PM bersama tim maintenance.',
      },
    ],
    productionEngineering: {
      summary:
        'Trip motor berulang jarang berdiri sendiri — sering kali ia justru "gejala" dari beban mekanis yang macet, bukan melulu kerusakan listrik.',
      coreQuestions: {
        howItWorks: 'Listrik dikendalikan kontaktor/VFD melewati proteksi breaker & overload untuk menggerakkan rotor motor secara aman.',
        potentialIssues: 'Overload trip, motor panas, hentakan start/stop, serta kecepatan konveyor tak konsisten.',
        howPeEvaluates: 'Mencatat frekuensi trip, waktu kejadian vs beban lini, serta mengoordinasikan pemeriksaan arus/suhu ke teknisi listrik berwenang.',
      },
      pillars: [
        { label: 'Electrical Safety', insight: 'Dilarang menyentuh isi panel, mereset breaker berulang, atau mengubah parameter VFD.' },
        { label: 'Root Cause View', insight: 'Selalu tanyakan apakah overload disebabkan masalah mekanis atau listrik.' },
        { label: 'Speed Control', insight: 'VFD membantu menyelaraskan kecepatan konveyor dengan target Takt Time.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Overload Trip Dua Kali dalam Satu Shift',
        situation: 'Motor konveyor berhenti dua kali saat produksi berjalan penuh.',
        steps: [
          'Catat jam henti, durasi restart, dan kondisi jumlah unit di atas konveyor saat itu.',
          'Tanyakan kepada operator apakah terasa gesekan atau bunyi aneh sebelum motor berhenti.',
          'Serahkan catatan tersebut kepada teknisi listrik/maintenance berwenang.',
          'Dilarang memaksa restart berulang tanpa pemeriksaan penyebab trip.',
        ],
      },
    },
    takeaways: [
      'Contactor menyambung/memutus daya, overload relay melindungi dari beban lebih, dan VFD mengatur kecepatan motor AC.',
      'Overload trip yang berulang sering dipicu hambatan mekanis pada beban, bukan hanya kerusakan motor.',
      'Panel listrik bertegangan tinggi berada di luar kewenangan intervensi peserta magang.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Sebuah motor konveyor mengalami overload trip setiap kali beban unit mencapai titik maksimum. Mengapa mereset relay berulang kali tanpa memeriksa beban mekanis adalah tindakan berisiko?',
        hint: 'Overload bekerja untuk melindungi gulungan motor; mengabaikannya dapat menyebabkan panas berlebih dan kerusakan permanen.',
      },
      {
        kind: 'Sebab–Akibat',
        question: 'Keuntungan apa yang diberikan VFD dibanding langsung menyambungkan motor penuh lewat kontaktor pada konveyor yang membawa kabinet kulkas?',
        hint: 'Pikirkan hentakan awal (start/stop halus) dan kemudahan penyesuaian kecepatan terhadap target produksi.',
      },
    ],
  },
  {
    lessonId: 'm02-l05',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-festo-pneumatics', 'ref-general-theory'],
    diagramKey: 'pneumatic-system',
    diagramCaption:
      'Diagram interaktif sistem pneumatik: unit FRL → katup 5/2 solenoid → double-acting cylinder. Uji kedua tombol untuk melihat perubahan jalur udara bertekanan.',
    objectives: [
      'Menjelaskan mengapa udara bertekanan (pneumatik) banyak dipilih untuk gerak cepat dan bersih di pabrik.',
      'Mengidentifikasi fungsi kompresor, unit FRL, katup kontrol arah (5/2), dan silinder kerja ganda.',
      'Memahami penyebab umum silinder bergerak lambat atau tidak konsisten.',
    ],
    introduction: [
      'Saat melihat lengan penjepit (clamp), pendorong (pusher), atau stopper bergerak cepat "tek-tek!" di atas konveyor, besar kemungkinan penggeraknya adalah sistem pneumatik yang menggunakan udara bertekanan.',
    ],
    glossary: [
      {
        term: 'FRL Unit (Filter–Regulator–Lubricator)',
        idMeaning: 'Perangkat penyiap udara bertekanan yang menyaring air/kotoran (Filter), menstabilkan tekanan (Regulator), dan melumasi bila diperlukan (Lubricator).',
        example: 'Udara lembap yang lolos tanpa disaring dapat membuat katup macet dan silinder berkarat.',
      },
      {
        term: 'Directional Control Valve (Katup 5/2)',
        idMeaning: 'Katup pengarah udara yang mengatur port mana menerima tekanan dan port mana membuang udara (exhaust).',
        example: 'Saat solenoid aktif, katup mengarahkan udara agar silinder bergerak memanjang (extend).',
      },
      {
        term: 'Double-Acting Cylinder',
        idMeaning: 'Silinder pneumatik yang menggunakan tekanan udara untuk kedua arah gerak (extend dan retract).',
        example: 'Dipakai untuk menjepit fixture atau mendorong part di jalur otomatis.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Kelebihan & Keterbatasan Pneumatik',
        paragraphs: [
          'Merujuk referensi edukasi fluida (Festo Didactic/LX dan teori umum), udara bersifat bersih (tidak meneteskan oli seperti hidrolik), cepat, dan tahan beban kejut. Namun karena udara dapat dimampatkan (compressible), gaya dorong pneumatik cocok untuk beban ringan–menengah, bukan tekanan logam super berat.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Penyediaan & Pengolahan Udara',
        input: 'Udara tekan dari jaringan pabrik',
        process: 'Unit FRL menyaring kotoran/air dan menjaga tekanan kerja tetap stabil.',
        output: 'Udara bersih bertekanan terkontrol.',
      },
      {
        step: '2',
        title: 'Pengarahan Aliran (Katup)',
        input: 'Sinyal listrik dari PLC menuju solenoid katup',
        process: 'Katup 5/2 berpindah posisi membuka suplai ke ruang piston aktif dan jalur exhaust di sisi lawan.',
        output: 'Perbedaan tekanan di kedua sisi piston.',
      },
      {
        step: '3',
        title: 'Gerak Silinder',
        input: 'Tekanan udara pada piston',
        process: 'Piston bergerak memanjang (extend) atau memendek (retract) menjalankan fungsi clamp/pusher.',
        output: 'Aksi mekanis selesai & terdeteksi sensor posisi.',
      },
    ],
    machines: [
      {
        name: 'Sub-Sistem Aktuator Pneumatik Umum',
        function: 'Melakukan gerak dorong, tarik, jepit, atau henti (stopper) berkecepatan tinggi.',
        principle: 'Pergerakan piston oleh perbedaan tekanan udara terolah melalui katup pengarah.',
        components: ['Unit FRL', 'Selang & fitting', 'Katup 5/2 solenoid', 'Speed controller', 'Silinder & sensor reed'],
        inputOutput: 'Input: udara bertekanan + sinyal solenoid → Output: gerak linier.',
        considerations: 'Suara desis udara bocor adalah tanda pemborosan energi dan penurunan tekanan lini.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Konsep pneumatik mengacu pada referensi edukasi Festo dan teori fluida umum. Tidak menyatakan merek silinder, katup, atau tekanan bar aktual PMI.',
    },
    defects: [
      {
        name: 'Silinder Bergerak Lambat / Tersendat',
        appearance: 'Gerakan clamp atau pusher lebih lambat dari biasanya sehingga cycle time naik.',
        causes: 'Tekanan suplai turun akibat kebocoran selang, air masuk dari filter penuh, atau silencer exhaust tersumbat.',
        impact: 'Cycle time stasiun meningkat dan risiko part belum terjepit penuh saat proses lanjut.',
        inspection: 'Catat durasi langkah silinder, amati kebisingan desis bocor dari jarak aman.',
        prevention: 'Pemeriksaan drainase air pada FRL dan cek kebocoran udara saat audit PM rutin.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Air kondensasi lolos dari filter FRL atau kebocoran selang tidak diperbaiki',
        effect: 'Tekanan efektif turun dan katup/silinder cepat aus → gerakan melambat, tidak stabil, dan konsumsi listrik kompresor pabrik melonjak.',
        detection: 'Bunyi desis bocor, mangkuk filter penuh air, atau gerakan aktuator terasa berat.',
        peAnalysis: 'Catat lokasi indikasi kebocoran dan waktu melambatnya siklus untuk ditindaklanjuti tim maintenance.',
      },
    ],
    productionEngineering: {
      summary:
        'Udara bertekanan adalah utilitas mahal di pabrik. Kebocoran kecil dan air di saluran udara langsung merugikan dua hal sekaligus: kecepatan siklus (cycle time) dan tagihan listrik kompresor.',
      coreQuestions: {
        howItWorks: 'Udara bersih dari FRL diarahkan katup 5/2 ke salah satu sisi silinder agar bergerak extend/retract, sementara sisi lawan membuang udara.',
        potentialIssues: 'Kebocoran selang/fitting, air di saluran, katup lengket, serta kecepatan silinder melambat.',
        howPeEvaluates: 'Mengukur cycle time langkah silinder, mencatat lokasi desis bocor, dan memantau tren tekanan/status filter bersama tim utilitas & maintenance.',
      },
      pillars: [
        { label: 'Energy Loss', insight: 'Kebocoran udara adalah pemborosan energi tersembunyi yang berlangsung 24 jam.' },
        { label: 'Cycle Time', insight: 'Gerak clamp lambat 0,5 detik/unit terasa besar pada ribuan unit per hari.' },
        { label: 'Air Quality', insight: 'Kebersihan dan kekeringan udara menentukan umur pakai katup solenoid.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Silinder Pendorong Bergerak Lambat',
        situation: 'Operator mengeluhkan pusher di stasiun transfer terasa melambat terutama saat lini ramai.',
        steps: [
          'Amati perbandingan waktu gerak extend/retract terhadap waktu standar sebelumnya.',
          'Catat apakah terdengar suara desis bocor di sekitar selang atau fitting.',
          'Laporkan pengamatan ke teknisi maintenance untuk memeriksa regulator FRL, filter, dan kebocoran — jangan memutar pengatur tekanan sendiri.',
          'Pantau apakah cycle time kembali normal setelah perbaikan.',
        ],
      },
    },
    takeaways: [
      'Unit FRL menyiapkan udara bersih, stabil, dan kering sebelum masuk katup & silinder.',
      'Katup 5/2 mengatur jalur suplai dan exhaust untuk menggerakkan silinder kerja ganda.',
      'Silinder melambat umumnya menandakan penurunan tekanan, kebocoran, atau sumbatan pada exhaust/filter.',
    ],
    knowledgePreview: [
      {
        kind: 'Diagnosis',
        question: 'Sebuah silinder pneumatik bergerak sangat lambat saat kembali (retract) dan terdengar bunyi desis kecil di dekat sambungan selang. Apa kaitan sebab–akibat yang paling masuk akal?',
        hint: 'Kebocoran mengurangi tekanan efektif yang mendorong piston sehingga gaya dorong dan kecepatan turun.',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa kebocoran udara kecil di beberapa stasiun tetap perlu dicatat oleh tim PE meski mesin masih bisa berjalan?',
        hint: 'Hubungkan dengan pemborosan energi kompresor dan risiko penurunan tekanan pada stasiun lain saat beban puncak.',
      },
    ],
  },
  {
    lessonId: 'm02-l06',
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
    sourceIds: ['ref-festo-pneumatics', 'ref-iso-12100', 'ref-general-theory'],
    diagramKey: 'hydraulic-system',
    diagramCaption:
      'Visualisasi interaktif sistem hidrolik dan katup pengaman (relief valve). Uji pilihan beban untuk melihat kapan jalur bypass aktif.',
    objectives: [
      'Menjelaskan prinsip dasar tekanan fluida tak termampatkan (hukum Pascal) pada sistem hidrolik.',
      'Membandingkan kapan industri memilih hidrolik vs pneumatik.',
      'Memahami fungsi tangki, pompa, katup pengatur arah, relief valve, dan silinder hidrolik.',
    ],
    introduction: [
      'Ketika mesin membutuhkan gaya tekan sangat besar dan stabil — misalnya untuk mengepres logam tebal atau mengangkat beban berat — udara bertekanan tidak lagi cukup kuat. Di situlah sistem hidrolik (berbasis oli bertekanan tinggi) berperan.',
    ],
    glossary: [
      {
        term: 'Prinsip Pascal',
        idMeaning: 'Tekanan yang diberikan pada fluida tertutup diteruskan sama besar ke segala arah.',
        example: 'Gaya kecil pada piston kecil dapat menghasilkan gaya besar pada piston berluas penampang besar.',
      },
      {
        term: 'Relief Valve (katup pelepas tekanan)',
        idMeaning: 'Katup pengaman yang membuang kelebihan tekanan kembali ke tangki agar pipa atau silinder tidak pecah saat beban berlebih.',
        example: 'Saat mesin mengalami macet berat, relief valve aktif mencegah kerusakan sistem.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Perbandingan Singkat: Pneumatik vs Hidrolik',
        paragraphs: ['Pemilihan fluida bergantung pada besarnya gaya, kecepatan, dan tuntutan kebersihan:'],
        comparisonTable: {
          headers: ['Aspek', 'Pneumatik (Udara)', 'Hidrolik (Oli)'],
          rows: [
            ['Sifat Fluida', 'Dapat dimampatkan (compressible)', 'Hampir tak termampatkan'],
            ['Gaya Keluaran', 'Ringan sampai menengah', 'Sangat besar & stabil'],
            ['Kecepatan', 'Sangat cepat', 'Lebih terkendali & halus'],
            ['Risiko Kebocoran', 'Bising & boros energi', 'Kotoran oli, bahaya licin & lingkungan'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Pemompaan Oli',
        input: 'Oli bersih di tangki (reservoir)',
        process: 'Pompa hidrolik mengalirkan oli bertekanan menuju sistem.',
        output: 'Aliran fluida bertekanan tinggi.',
      },
      {
        step: '2',
        title: 'Pengaturan & Proteksi',
        input: 'Tekanan kerja dari pompa',
        process: 'Control valve mengarahkan oli; relief valve menjaga batas tekanan aman.',
        output: 'Tekanan terkendali masuk ke aktuator.',
      },
      {
        step: '3',
        title: 'Eksekusi Beban Berat',
        input: 'Oli menekan area piston',
        process: 'Silinder menghasilkan gaya tekan besar & stabil.',
        output: 'Kerja mekanis berat terlaksana lalu oli kembali ke tangki.',
      },
    ],
    machines: [
      {
        name: 'Power Pack & Aktuator Hidrolik (Umum)',
        function: 'Menghasilkan gaya tekan/angkat besar yang presisi dan stabil.',
        principle: 'Sirkulasi oli bertekanan tinggi di rangkaian tertutup.',
        components: ['Reservoir & filter oli', 'Pompa hidrolik', 'Relief valve', 'Control valve', 'Silinder & selang tekanan tinggi'],
        inputOutput: 'Input: daya motor pompa → Output: gaya tekan/angkat besar.',
        considerations: 'Bahaya semburan oli bertekanan tinggi & lantai licin — wajib mematuhi SOP keselamatan.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Materi ini menyajikan teori umum fluida hidrolik dan keselamatan mesin; tidak menyatakan mesin tertentu di PMI menggunakan penggerak hidrolik.',
    },
    defects: [
      {
        name: 'Kebocoran Oli atau Suhu Oli Berlebih',
        appearance: 'Tetesan oli di sekitar seal silinder, lantai licin, atau penurunan kekuatan tekan.',
        causes: 'Seal aus, oli kotor/terkontaminasi, atau relief valve bekerja terus-menerus.',
        impact: 'Risiko keselamatan terpeleset, kualitas tekan turun, dan potensi kebakaran/pencemaran.',
        inspection: 'Inspeksi visual kebocoran dan pantauan indikator suhu/level oli (oleh personel berwenang).',
        prevention: 'Penggantian filter & pemeriksaan seal berkala dalam jadwal PM.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    causeEffectAnalysis: [
      {
        condition: 'Beban macet sehingga relief valve terus membuka jalur bypass',
        effect: 'Energi pompa berubah menjadi panas → suhu oli naik cepat, viskositas turun, seal lebih cepat rusak.',
        detection: 'Bunyi mendesing khas dan kenaikan suhu tangki oli pada pemantauan rutin.',
        peAnalysis: 'Catat korelasi kejadian panas/suara dengan kondisi beban produksi untuk laporan ke tim maintenance.',
      },
    ],
    productionEngineering: {
      summary:
        'Pada sistem hidrolik, fokus Production Engineer adalah mencegah kebocoran (keselamatan & kualitas lingkungan), menjaga kebersihan oli, dan mengenali gejala beban berlebih.',
      coreQuestions: {
        howItWorks: 'Pompa mengalirkan oli tak termampatkan melalui katup pengarah & relief valve ke silinder untuk menghasilkan gaya besar yang stabil.',
        potentialIssues: 'Kebocoran seal, oli kotor/panas, lantai licin, dan kerja relief valve terus-menerus saat beban macet.',
        howPeEvaluates: 'Mengamati indikasi tetesan oli, mencatat gejala perubahan kecepatan/suara, dan mengoordinasikan inspeksi preventif bersama tim maintenance.',
      },
      pillars: [
        { label: 'Safety Hazard', insight: 'Jangan pernah memeriksa kebocoran selang hidrolik bertekanan dengan tangan.' },
        { label: 'Housekeeping', insight: 'Tetesan oli sekecil apa pun adalah bahaya terpeleset yang wajib segera dilaporkan.' },
        { label: 'Fluid Health', insight: 'Kebersihan oli menentukan umur pakai pompa, katup, dan seal.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Tetesan Oli di Dekat Seal Silinder',
        situation: 'Saat observasi area, Anda melihat rembesan oli tipis di bawah mesin.',
        steps: [
          'Tandai area secara aman (ikuti prosedur pabrik) agar tidak menimbulkan risiko terpeleset.',
          'Catat lokasi perkiraan dan waktu ditemukan tanpa menyentuh selang bertekanan.',
          'Laporkan segera kepada supervisor dan tim maintenance.',
          'Tindak lanjuti catatan perbaikan ke dalam riwayat pemantauan area.',
        ],
      },
    },
    takeaways: [
      'Hidrolik memanfaatkan fluida oli yang hampir tak termampatkan untuk menghasilkan gaya besar & stabil.',
      'Relief valve melindungi sistem dari kerusakan ketika terjadi beban berlebih (overload).',
      'Kebocoran oli dan suhu panas merupakan gejala penting terkait keselamatan serta keandalan mesin.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Apa yang terjadi pada keselamatan mesin jika relief valve tidak ada saat aktuator hidrolik mengalami kemacetan total?',
        hint: 'Pompa terus mendorong oli ke ruang tertutup sehingga tekanan naik tanpa batas hingga komponen lemah pecah.',
      },
      {
        kind: 'Skenario PE',
        question: 'Untuk menggerakkan stopper ringan di konveyor perakitan kulkas, mengapa pneumatik umumnya lebih dipilih dibanding hidrolik?',
        hint: 'Bandingkan kecepatan gerak, kebutuhan gaya, biaya, dan risiko kebersihan tetesan oli.',
      },
    ],
  },
];

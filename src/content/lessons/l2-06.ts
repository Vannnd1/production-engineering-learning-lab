import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-06',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-rockwell-lit', 'ref-festo-pneumatics', 'ref-general-theory'],
  diagramKey: 'sensors-actuators',
  diagramCaption:
    'Katalog interaktif Sensor & Aktuator: klik berbagai jenis sensor dan aktuator untuk melihat rantai Input → Keputusan → Output.',
  visualGallery: [
    {
      key: 'sensors-actuators',
      label: 'Katalog Sensor & Aktuator',
      caption:
        'Perbandingan cara kerja proximity induktif, kapasitif, photoelectric, limit switch, dan aktuator industri.',
    },
  ],
  relatedLab: {
    label: 'LAB-02 Simulator Konveyor & PLC',
    to: '/interactive-lab/conveyor-plc',
    description:
      'Uji langsung interaksi sensor pendeteksi barang, motor konveyor, dan aktuator pendorong di simulator.',
  },
  tldr: [
    'Sensor adalah "indra" mesin (mengubah kondisi fisik menjadi sinyal listrik Input); Aktuator adalah "otot" mesin (mengubah perintah listrik Output menjadi gerak fisik).',
    'Pilih sensor sesuai material benda: Inductive Proximity khusus logam, Capacitive untuk logam & non-logam, Photoelectric pakai cahaya untuk jarak lebih jauh (dus/plastik), dan Limit Switch lewat sentuhan fisik.',
    'Sebagian besar henti singkat (minor stop) di lini otomatis dipicu lensa sensor kotor atau braket sedikit bergeser — lampu LED kecil di bodi sensor adalah petunjuk tercepat.',
  ],
  analogy: {
    title: 'Pintu Otomatis di Mal',
    text: 'Sensor di atas pintu mendeteksi Anda mendekat (Input = true) → pengendali memproses → motor pintu membuka daun pintu (Aktuator / Output). Bagi mahasiswa Informatika, ini seperti event listener fisik yang memicu aksi nyata!',
  },
  objectives: [
    'Membedakan peran Input (Sensor) dan Output (Aktuator) dalam rantai kendali mesin.',
    'Memilih jenis sensor yang tepat untuk logam, plastik/karton, posisi silinder, dan kontak mekanis.',
    'Mengenali gejala umum false trigger dan false negative pada sensor lini produksi.',
    'Mengetahui cara mengamati LED indikator sensor secara aman.',
  ],
  introduction: [
    'Mesin otomatis tidak punya mata maupun tangan untuk menebak kapan unit kulkas tiba di stasiun. Ia membaca keadaan fisik melalui sensor (sinyal ON/OFF atau analog), lalu melakukan gerakan melalui aktuator seperti motor, silinder, atau katup solenoid.',
  ],
  glossary: [
    {
      term: 'Inductive Proximity Sensor',
      idMeaning:
        'Sensor tanpa sentuhan berbasis medan elektromagnetik yang hanya mendeteksi benda logam dari jarak dekat (mm).',
      example:
        'Mendeteksi pelat baja pintu sudah tepat berada di atas jig.',
    },
    {
      term: 'Photoelectric Sensor',
      idMeaning:
        'Sensor berbasis berkas cahaya (inframerah/laser) untuk mendeteksi hampir semua benda padat dari jarak lebih jauh.',
      example:
        'Menghitung jumlah dus karton kulkas yang lewat di konveyor packing.',
    },
    {
      term: 'Limit Switch & Reed Switch',
      idMeaning:
        'Limit switch adalah saklar mekanis yang aktif saat tersentuh fisik; Reed/Magnetic switch mendeteksi posisi piston di dalam silinder.',
      example:
        'Limit switch memastikan pintu pengaman tertutup atau unit menyentuh ujung stopper.',
    },
    {
      term: 'Actuator (Aktuator)',
      idMeaning:
        'Perangkat yang mengubah sinyal energi listrik/udara/oli menjadi gerak mekanis atau indikator.',
      example:
        'Motor konveyor, silinder clamp, katup solenoid, dan lampu Andon.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Memilih Sensor Sesuai Material Objek',
      paragraphs: [
        'Salah memilih jenis sensor membuat mesin "buta" terhadap benda kerja atau sering salah hitung:',
      ],
      comparisonTable: {
        headers: ['Jenis Sensor', 'Objek yang Dideteksi', 'Rentan Terhadap'],
        rows: [
          ['Inductive Proximity', 'Logam saja (tanpa sentuh)', 'Jarak geser terlalu jauh (beberapa mm)'],
          ['Capacitive Proximity', 'Logam & non-logam (plastik, cairan)', 'Kelembapan tinggi atau tumpukan debu'],
          ['Photoelectric', 'Hampir semua benda padat (jarak jauh)', 'Lensa berdebu, reflektor miring, cahaya silau'],
          ['Limit Switch', 'Kontak mekanis langsung', 'Tuas aus atau longgar karena benturan berulang'],
          ['Reed / Magnetic Switch', 'Magnet piston di dalam silinder', 'Klem sensor bergeser karena getaran'],
        ],
      },
    },
    {
      heading: 'Rantai Input → Proses → Output',
      paragraphs: [
        'Saat sebuah sensor gagal mengirim sinyal TRUE (false negative), pengendali menganggap barang belum tiba sehingga mesin diam menunggu. Sebaliknya, jika sensor berkedip dua kali untuk satu dus (false trigger / double-count), angka counter output di layar langsung meleset dari fisik.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Deteksi Fisik (Sensor)',
      input: 'Unit hadir atau bagian mesin mencapai posisi',
      process: 'Sensor mengubah kondisi fisik menjadi sinyal listrik (mis. ON/OFF 24V).',
      output: 'Sinyal input terkirim ke pengendali.',
    },
    {
      step: '2',
      title: 'Evaluasi Logika',
      input: 'Kombinasi sinyal berbagai sensor',
      process: 'Pengendali mengecek apakah syarat urutan terpenuhi.',
      output: 'Perintah output diterbitkan.',
    },
    {
      step: '3',
      title: 'Gerak Fisik (Aktuator)',
      input: 'Sinyal perintah output',
      process: 'Motor berputar, solenoid bergeser, silinder bergerak, atau lampu menyala.',
      output: 'Unit berpindah, terjepit, atau tertandai.',
    },
  ],
  machines: [
    {
      name: 'Pasangan Sensor–Aktuator Stasiun Konveyor',
      function: 'Menghentikan, menjepit, mendorong, dan menghitung unit secara otomatis.',
      principle: 'Umpan balik sensor biner memicu aktivasi terkoordinasi aktuator.',
      components: ['Inductive/Photoelectric sensor', 'Limit switch', 'Motor konveyor', 'Silinder & solenoid'],
      inputOutput: 'Input: kondisi fisik benda → Output: gerakan terkendali + status indikator.',
      considerations: 'Pergeseran braket beberapa milimeter saja dapat menghentikan seluruh lini.',
    },
  ],
  industrialApplication: [
    'Mendeteksi keberadaan panel baja atau bodi plastik sebelum proses stamping/assembly.',
    'Menghitung output otomatis per jam di jalur packing menggunakan sensor photoelectric.',
    'Memastikan silinder clamp sudah menjepit atau mundur penuh sebelum konveyor boleh jalan.',
  ],
  panasonicContext: {
    generalNote:
      'Klasifikasi sensor (inductive, capacitive, photoelectric, limit/reed switch) dan aktuator merujuk pada dokumentasi otomasi umum (Rockwell & Festo).',
    limitationNote:
      'Tidak mengklaim merek sensor atau aktuator tertentu digunakan di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'False Negative / Double Counting',
      appearance: 'Mesin berhenti padahal barang sudah ada, atau angka counter di layar lebih besar dari jumlah dus fisik.',
      causes: 'Lensa photoelectric berdebu, reflektor miring, braket longgar, atau celah pita kemasan memotong berkas cahaya dua kali.',
      impact: 'Minor stop berulang dan ketidakakuratan data output shift.',
      inspection: 'Amati kedipan LED kecil pada bodi sensor saat satu unit melintas dari jarak aman.',
      prevention: 'Pembersihan lensa berkala, penguncian braket kokoh, dan penyesuaian sudut atau debounce filter oleh engineer.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Mayoritas henti singkat (minor stop 10–30 detik) di lini otomatis bukan disebabkan rusaknya PLC, melainkan sensor kotor atau braket bergeser.',
    coreQuestions: {
      howItWorks: 'Sensor membaca fakta fisik menjadi sinyal Input; aktuator menerima perintah Output untuk melakukan kerja mekanis.',
      potentialIssues: 'Salah jenis sensor terhadap material, lensa kotor, jarak meleset, atau double-trigger.',
      howPeEvaluates: 'Mengamati indikator LED sensor, membandingkan hitungan fisik vs layar HMI, dan memetakan lokasi minor stop tersering.',
    },
    pillars: [
      { label: 'LED First', insight: 'Lampu indikator mungil di bodi sensor memberi jawaban cepat apakah sinyal terbaca.' },
      { label: 'Right Sensor', insight: 'Logam gunakan induktif; plastik/karton gunakan photoelectric atau kapasitif.' },
      { label: 'Data Accuracy', insight: 'Sensor penghitung yang meleset langsung merusak validitas laporan shift.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Counter Layar Selalu Lebih Besar dari Jumlah Dus Fisik',
      situation:
        'Secara fisik hanya 100 dus yang keluar dari lini packing, tetapi layar menghitung 115 dus.',
      steps: [
        'Amati LED indikator pada sensor photoelectric saat 5 dus melintas — perhatikan apakah LED berkedip dua kali pada satu dus.',
        'Catat bagian dus atau celah kemasan yang memicu pantulan ganda tersebut.',
        'Laporkan temuan ke engineer otomasi agar sudut sensor atau filter waktu (debounce) disesuaikan.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Sensor & Aktuator',
    instruction: 'Pilih sensor atau tindakan yang paling tepat untuk kondisi berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-06-p1',
        prompt:
          'Sebuah stasiun gagal mendeteksi bodi plastik ABS karena memakai Inductive Proximity Sensor. Mengapa?',
        options: [
          {
            id: 'a',
            label: 'Karena Inductive Proximity hanya mendeteksi objek logam, bukan plastik non-logam',
            feedback: 'Benar! Untuk plastik/karton diperlukan sensor photoelectric atau capacitive proximity.',
          },
          {
            id: 'b',
            label: 'Karena sensor induktif hanya bekerja di ruang gelap',
            feedback: 'Kurang tepat. Sensor induktif bekerja memakai medan elektromagnetik, bukan cahaya.',
          },
          {
            id: 'c',
            label: 'Karena konveyor harus berjalan dua kali lebih cepat',
            feedback: 'Kurang tepat. Masalahnya ada pada jenis material terhadap prinsip kerja sensor.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-06-p2',
        prompt:
          'Di sebuah stasiun otomatis, mana yang termasuk contoh Aktuator (Output)?',
        options: [
          {
            id: 'a',
            label: 'Photoelectric sensor',
            feedback: 'Kurang tepat. Sensor adalah perangkat Input (indra), bukan aktuator.',
          },
          {
            id: 'b',
            label: 'Silinder pneumatik dan motor konveyor',
            feedback: 'Tepat! Keduanya mengubah energi/perintah menjadi gerak mekanis nyata.',
          },
          {
            id: 'c',
            label: 'Limit switch pintu',
            feedback: 'Kurang tepat. Limit switch adalah saklar Input pendeteksi posisi.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Sensor berperan sebagai indra (Input) dan aktuator sebagai otot (Output) dalam otomasi.',
    'Inductive khusus logam; Capacitive untuk logam/non-logam; Photoelectric untuk beragam benda jarak jauh; Limit switch untuk kontak fisik.',
    'Lampu LED indikator pada bodi sensor adalah petunjuk tercepat untuk mengenali sensor kotor atau meleset.',
    'Coba praktikkan langsung rantai Sensor → Aktuator di LAB-02 Simulator Konveyor & PLC.',
  ],
};

export default content;

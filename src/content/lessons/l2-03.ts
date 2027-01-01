import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-03',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
  diagramKey: 'electric-motor',
  diagramCaption:
    'Telusuri jalur daya dan proteksi motor: Breaker → Contactor / VFD → Overload Relay → Motor AC Induksi 3 fasa.',
  visualGallery: [
    {
      key: 'electric-motor',
      label: 'Motor Listrik & VFD',
      caption:
        'Komponen kendali, pengaman arus lebih, dan pengatur kecepatan (VFD/Inverter) pada motor industri.',
    },
  ],
  tldr: [
    'Motor induksi AC 3 fasa adalah penggerak putar paling umum di pabrik karena tangguh, sederhana, dan tahan operasi terus-menerus.',
    'Listrik menuju motor selalu melewati perlindungan berlapis: Circuit Breaker (korsleting), Contactor (saklar kontrol), dan Overload Relay (arus lebih).',
    'VFD / Inverter mengatur frekuensi listrik agar kecepatan motor bisa diubah secara halus (soft start/stop) tanpa hentakan.',
  ],
  analogy: {
    title: 'Otot & Dimmer Lampu',
    text: 'Motor AC adalah "otot" yang mengubah listrik menjadi tenaga putar. Contactor seperti saklar besar jarak jauh, Overload Relay seperti sekring pintar yang memutus sebelum otot kram/terbakar, dan VFD seperti dimmer yang mengatur seberapa kencang putaran motor secara mulus.',
  },
  objectives: [
    'Menjelaskan fungsi dasar motor induksi AC 3 fasa sebagai penggerak utama pabrik.',
    'Membedakan peran Circuit Breaker, Contactor, Overload Relay, dan VFD dalam panel kendali motor.',
    'Menjelaskan mengapa beban mekanis berlebih dapat memicu overload trip.',
    'Memahami batas keselamatan panel listrik bagi PE Intern.',
  ],
  introduction: [
    'Hampir setiap konveyor, pompa pendingin, kipas blower, dan kompresor di pabrik digerakkan oleh motor listrik. Agar motor tidak mudah terbakar saat terjadi hambatan mekanis dan bisa diatur kecepatannya dengan mulus, motor selalu dipasangkan dengan rangkaian kendali dan proteksi.',
  ],
  glossary: [
    {
      term: 'Motor Induksi AC 3 Fasa',
      idMeaning:
        'Motor listrik industri yang memanfaatkan medan magnet berputar pada stator untuk memutar rotor tanpa sikat karbon.',
      example:
        'Penggerak utama konveyor perakitan, pompa hidrolik, dan kipas exhaust.',
    },
    {
      term: 'Contactor',
      idMeaning:
        'Saklar elektromagnetik tugas berat untuk menyambung atau memutus arus daya besar ke motor lewat sinyal kontrol kecil.',
      example:
        'Sinyal 24V dari PLC mengaktifkan koil contactor agar daya 3 fasa masuk ke motor.',
    },
    {
      term: 'Overload Relay',
      idMeaning:
        'Proteksi termal/elektronik yang memutus kendali bila arus motor melampaui batas aman terlalu lama.',
      example:
        'Saat roller konveyor macet, arus melonjak lalu overload trip untuk mencegah gulungan motor terbakar.',
    },
    {
      term: 'VFD / Inverter',
      idMeaning:
        'Variable Frequency Drive — alat elektronik pengubah frekuensi listrik untuk mengatur kecepatan motor AC secara halus.',
      example:
        'Membuat konveyor mulai berjalan pelan lalu cepat (soft start) agar kabinet kulkas tidak terguncang.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Proteksi Berlapis pada Jalur Kendali Motor',
      paragraphs: [
        'Dalam panel industri standar, daya listrik menuju motor tidak pernah disambung langsung dari sumber utama tanpa proteksi:',
      ],
      comparisonTable: {
        headers: ['Komponen Panel', 'Fungsi Utama', 'Saat Terjadi Masalah'],
        rows: [
          ['Circuit Breaker (MCB/MCCB)', 'Proteksi hubung singkat (short circuit)', 'Memutus daya seketika saat korsleting'],
          ['Contactor', 'Saklar hidup/mati daya motor jarak jauh', 'Menyalakan/mematikan motor atas perintah tombol/PLC'],
          ['Overload Relay', 'Proteksi arus berlebih (beban berat)', 'Trip bila motor menarik arus tinggi terlalu lama'],
          ['VFD / Inverter (opsional)', 'Pengatur kecepatan & soft start/stop', 'Mengurangi hentakan awal & menampilkan kode alarm arus/suhu'],
        ],
      },
    },
    {
      heading: 'Mengapa Arus Naik Saat Beban Mekanis Macet?',
      paragraphs: [
        'Ketika sebuah unit tersangkut di konveyor atau bearing mulai seret, motor berusaha lebih keras mempertahankan putarannya sehingga arus listrik yang ditarik melonjak. Overload Relay sengaja memutus daya untuk menyelamatkan lilitan stator dari panas berlebih.',
        'Karena itu, menaikkan setelan batas arus atau mereset paksa berulang kali tanpa mengecek beban mekanis justru berisiko membakar motor.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Perintah Start Aman',
      input: 'Tombol Start / perintah PLC + interlock aman',
      process: 'Sinyal kontrol kecil mengaktifkan koil contactor atau input run pada VFD.',
      output: 'Daya 3 fasa terhubung terkendali ke motor.',
    },
    {
      step: '2',
      title: 'Konversi Listrik ke Putaran',
      input: 'Arus AC pada kumparan stator',
      process: 'Medan magnet berputar menarik rotor sehingga poros motor berputar.',
      output: 'Tenaga putar disalurkan ke gearbox/transmisi.',
    },
    {
      step: '3',
      title: 'Pemantauan & Proteksi Overload',
      input: 'Arus beban yang masuk ke motor',
      process: 'Jika beban macet membuat arus melewati ambang, Overload Relay atau VFD memutus daya.',
      output: 'Motor berhenti aman sebelum lilitan rusak permanen.',
    },
  ],
  machines: [
    {
      name: 'Motor Induksi AC 3 Fasa + Panel Kendali VFD',
      function: 'Mengubah energi listrik menjadi gerak putar kontinu yang dapat diatur kecepatannya.',
      principle: 'Induksi elektromagnetik pada rotor dengan pengaturan frekuensi dan proteksi arus.',
      components: ['Stator & Rotor', 'Kipas pendingin', 'Circuit Breaker', 'Contactor & Overload', 'VFD / Inverter'],
      inputOutput: 'Input: daya listrik 3 fasa + perintah kontrol → Output: putaran poros terkendali.',
      considerations: 'Bahaya tegangan tinggi — hanya teknisi listrik berwenang yang boleh membuka panel.',
    },
  ],
  industrialApplication: [
    'Menggerakkan konveyor dengan fitur soft start/stop agar produk tidak jatuh atau terguncang.',
    'Menyesuaikan kecepatan laju lini mengikuti perubahan Takt Time tanpa bongkar puli.',
    'Mengendalikan pompa fluida dan kipas pendingin sesuai kebutuhan beban.',
  ],
  panasonicContext: {
    generalNote:
      'Konsep motor AC induksi, contactor, overload relay, dan VFD mengacu pada dokumentasi edukasi industri umum (Siemens SCE & Rockwell Literature Library).',
    limitationNote:
      'Tidak menyatakan merek motor, inverter/VFD, atau konfigurasi panel listrik aktual di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Overload Trip Berulang',
      appearance: 'Motor berhenti tiba-tiba saat beban penuh disertai indikator trip pada overload relay atau layar VFD.',
      causes: 'Hambatan mekanis (unit tersangkut, bearing seret, gesekan berlebih), kipas pendingin motor kotor, atau setelan proteksi perlu diperiksa.',
      impact: 'Unplanned downtime berulang dan risiko panas berlebih merusak isolasi gulungan motor.',
      inspection: 'Catat waktu kejadian, kondisi beban saat trip, dan kode alarm di layar VFD/HMI bersama operator.',
      prevention: 'Atasi akar hambatan mekanisnya, bersihkan sirip pendingin motor secara rutin, dan jangan pernah memaksa reset berulang.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Saat motor trip overload, pertanyaan pertama PE bukanlah "kenapa sekringnya kecil?", melainkan "apa beban mekanis yang membuat arus motor melonjak?"',
    coreQuestions: {
      howItWorks: 'Panel menyalurkan daya lewat proteksi menuju stator motor AC; VFD mengatur frekuensi bila kecepatan perlu variabel.',
      potentialIssues: 'Beban macet/gesekan tinggi memicu arus berlebih (overload), motor terlalu panas, atau pengaturan VFD berubah.',
      howPeEvaluates: 'Merekap frekuensi overload trip, kode alarm VFD, dan korelasinya dengan kondisi beban produksi.',
    },
    pillars: [
      { label: 'Protect First', insight: 'Overload relay bekerja menyelamatkan motor — jangan diabaikan atau diakali.' },
      { label: 'Smooth Start', insight: 'VFD membantu start/stop halus dan efisiensi penyesuaian kecepatan lini.' },
      { label: 'Electrical Boundary', insight: 'PE Intern tidak membuka panel bertegangan atau mereset VFD sendiri.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Motor Konveyor Trip Dua Kali di Jam Sibuk',
      situation:
        'Motor penggerak konveyor mati otomatis dua kali dengan kode overload saat unit kulkas sedang berjejer padat.',
      steps: [
        'Catat jam kejadian, jumlah/kondisi beban di atas konveyor, dan kode alarm VFD bersama leader.',
        'Minta teknisi berwenang memeriksa apakah ada roller macet, bearing seret, atau gesekan guide yang menaikkan arus.',
        'Jangan menyarankan menaikkan batas arus atau melakukan reset paksa berulang kali tanpa inspeksi penyebab mekanis.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Motor Listrik & Kendali VFD',
    instruction: 'Pilih jawaban yang tepat berdasarkan fungsi proteksi motor dan cara kerja VFD.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-03-p1',
        prompt:
          'Komponen apa yang mengatur kecepatan putar motor AC secara halus (soft start/stop) dengan mengubah frekuensi listrik?',
        options: [
          {
            id: 'a',
            label: 'Overload Relay',
            feedback: 'Kurang tepat. Overload Relay bertugas memutus daya saat arus berlebih, bukan mengatur kecepatan.',
          },
          {
            id: 'b',
            label: 'VFD / Inverter',
            feedback: 'Benar! VFD (Variable Frequency Drive) mengubah frekuensi untuk mengatur kecepatan motor secara mulus.',
          },
          {
            id: 'c',
            label: 'Circuit Breaker (MCB)',
            feedback: 'Kurang tepat. Circuit Breaker berfungsi melindungi rangkaian dari hubung singkat (korsleting).',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l2-03-p2',
        prompt:
          'Jika Overload Relay berulang kali memutus motor konveyor saat beban penuh, langkah mana yang paling aman dan benar?',
        options: [
          {
            id: 'a',
            label: 'Menaikkan batas arus overload supaya motor tidak sering mati',
            feedback: 'Bahaya! Menaikkan batas arus menghilangkan proteksi dan dapat membakar gulungan motor.',
          },
          {
            id: 'b',
            label: 'Melaporkan kejadian & kode alarm agar teknisi mengecek hambatan mekanis (roller macet / bearing seret)',
            feedback: 'Tepat! Kenaikan arus overload paling sering dipicu beban mekanis yang meningkat, sehingga akar fisiknya harus diperiksa.',
          },
          {
            id: 'c',
            label: 'Membuka panel listrik sendiri sambil produksi berjalan',
            feedback: 'Tidak aman! Panel motor memiliki bahaya tegangan tinggi dan hanya boleh dibuka teknisi berwenang.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Motor induksi AC 3 fasa adalah penggerak putar utama yang andal untuk operasi kontinu pabrik.',
    'Urutan proteksi panel: Circuit Breaker (korsleting) → Contactor (saklar kontrol) → Overload Relay (arus lebih).',
    'VFD / Inverter mengatur frekuensi untuk start/stop halus dan penyesuaian kecepatan sesuai irama produksi.',
    'Overload trip berulang adalah sinyal untuk mengecek beban mekanis, bukan alasan menaikkan batas arus.',
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-05',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-festo-pneumatics', 'ref-iso-12100', 'ref-general-theory'],
  diagramKey: 'hydraulic-system',
  diagramCaption:
    'Visualisasi interaktif sistem hidrolik: Tangki → Pompa → Relief Valve → Katup Pengarah → Silinder Oli. Uji perubahan beban untuk melihat jalur bypass bekerja.',
  visualGallery: [
    {
      key: 'hydraulic-system',
      label: 'Sistem Hidrolik (Oli)',
      caption:
        'Prinsip Pascal pada fluida oli bertekanan tinggi untuk menghasilkan gaya tekan besar dengan pengaman Relief Valve.',
    },
  ],
  tldr: [
    'Hidrolik memakai oli bertekanan tinggi yang hampir tidak bisa dimampatkan (incompressible) sehingga menghasilkan gaya tekan raksasa dan posisi yang sangat stabil.',
    'Prinsip Pascal: tekanan yang diberikan pada cairan di ruang tertutup diteruskan merata ke segala arah sehingga luas piston lebih besar melipatgandakan gaya.',
    'Relief Valve wajib melindungi sistem dari pecah saat beban macet; kebocoran oli adalah bahaya keselamatan serius (lantai licin & semburan tekanan tinggi).',
  ],
  analogy: {
    title: 'Dongkrak Mobil',
    text: 'Kalau pneumatik itu pompa ban yang cepat dan ringan, hidrolik itu dongkrak mobil berisi oli: Anda menggerakkannya pelan, tetapi sanggup mengangkat mobil 2 ton dengan kokoh tanpa membal!',
  },
  objectives: [
    'Menjelaskan prinsip Pascal dan alasan oli dipilih untuk beban tekan sangat besar.',
    'Mengidentifikasi peran tangki (reservoir), pompa, relief valve, katup pengarah, dan silinder hidrolik.',
    'Membandingkan langsung kapan pabrik memilih Pneumatik vs Hidrolik.',
    'Memahami bahaya keselamatan tekanan tinggi dan kebocoran oli hidrolik.',
  ],
  introduction: [
    'Saat pabrik harus menekan lembaran baja tebal atau mengangkat beban ribuan kilogram dengan presisi tinggi, udara pneumatik tidak lagi cukup kuat. Di situlah sistem hidrolik hadir memanfaatkan sifat oli yang hampir tidak dapat dimampatkan.',
  ],
  glossary: [
    {
      term: 'Hukum / Prinsip Pascal',
      idMeaning:
        'Tekanan pada fluida cair dalam ruang tertutup diteruskan sama besar ke segala arah (Gaya = Tekanan × Luas Piston).',
      example:
        'Dengan tekanan oli yang sama, piston penampang besar mampu mendorong beban berkali-kali lebih berat.',
    },
    {
      term: 'Incompressible Fluid (Tak Termampatkan)',
      idMeaning:
        'Sifat cairan oli yang volumenya nyaris tidak menyusut walau ditekan sangat kuat.',
      example:
        'Inilah alasan gerakan silinder hidrolik terasa kokoh dan stabil dibanding udara yang membal.',
    },
    {
      term: 'Relief Valve (Katup Pengaman Tekanan)',
      idMeaning:
        'Katup pengaman yang otomatis membuang oli kembali ke tangki jika tekanan melewati batas aman.',
      example:
        'Tanpa relief valve, selang atau silinder bisa pecah seketika saat beban macet total.',
    },
    {
      term: 'Reservoir (Tangki Oli)',
      idMeaning:
        'Penampung oli sekaligus tempat pendinginan dan pengendapan kotoran sebelum oli dipompa ulang.',
      example:
        'Level dan suhu oli dipantau melalui sight glass pada dinding tangki.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Perbandingan Cepat: Pneumatik vs Hidrolik',
      paragraphs: [
        'Insinyur manufaktur selalu memilih media fluida berdasarkan keseimbangan gaya, kecepatan, biaya, dan kebersihan:',
      ],
      comparisonTable: {
        headers: ['Aspek', 'Pneumatik (Udara)', 'Hidrolik (Oli)'],
        rows: [
          ['Media Kerja', 'Udara terkompresi (dapat dimampatkan)', 'Oli khusus (hampir tidak termampatkan)'],
          ['Kekuatan Gaya', 'Ringan – Menengah (~4–7 bar)', 'Sangat Besar (puluhan hingga ratusan bar)'],
          ['Kecepatan & Kekakuan', 'Cepat, sedikit membal', 'Lebih lambat, sangat kokoh & stabil'],
          ['Risiko Kebocoran', 'Bersih (hanya suara desis)', 'Lantai licin & bahaya semprotan tekanan tinggi'],
          ['Contoh Penggunaan', 'Stopper konveyor, clamp, pusher', 'Mesin press baja berat, lifter beban besar'],
        ],
      },
    },
    {
      heading: 'Mengapa Relief Valve & Kebersihan Oli Sangat Kritis?',
      paragraphs: [
        'Pompa hidrolik terus mendorong volume oli selama motor berputar. Jika silinder mentok atau macet dan tidak ada Relief Valve, tekanan melonjak tanpa batas hingga selang pecah. Sebaliknya, jika Relief Valve terus terbuka karena beban macet, energi berubah menjadi panas berlebih yang merusak viskositas oli dan seal.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Pemompaan dari Reservoir',
      input: 'Oli bersih dari tangki (reservoir)',
      process: 'Pompa hidrolik mengalirkan oli melewati filter menuju rangkaian bertekanan.',
      output: 'Aliran oli siap bertekanan.',
    },
    {
      step: '2',
      title: 'Proteksi Relief Valve & Pengarahan',
      input: 'Aliran oli dari pompa',
      process: 'Relief valve membatasi tekanan maksimum; katup pengarah membuka jalur ke sisi kerja silinder.',
      output: 'Tekanan terkendali masuk ke aktuator.',
    },
    {
      step: '3',
      title: 'Gaya Kerja Berat & Balik Tangki',
      input: 'Oli menekan penampang piston',
      process: 'Silinder menghasilkan gaya tekan besar & stabil, sementara oli sisi lawan kembali ke tangki.',
      output: 'Kerja tekan/angkat selesai aman.',
    },
  ],
  machines: [
    {
      name: 'Hydraulic Power Pack & Silinder Tekan',
      function: 'Menghasilkan gaya tekan atau angkat sangat besar secara stabil dan terkendali.',
      principle: 'Sirkulasi tertutup fluida oli tak termampatkan dengan batas tekanan oleh relief valve.',
      components: ['Reservoir & filter oli', 'Pompa hidrolik', 'Relief valve', 'Control valve', 'Silinder & selang tekanan tinggi'],
      inputOutput: 'Input: daya motor pompa → Output: gaya tekan/angkat besar.',
      considerations: 'Bahaya semprotan oli bertekanan tinggi — JANGAN pernah meraba kebocoran selang dengan tangan!',
    },
  ],
  industrialApplication: [
    'Mesin press berat untuk membentuk pelat baja struktural atau stamping.',
    'Lifter hidrolik beban berat dan meja penyesuai tinggi material.',
    'Unit penjepit cetakan (mold clamping) yang membutuhkan gaya tahan raksasa tanpa bergeser.',
  ],
  panasonicContext: {
    generalNote:
      'Prinsip hukum Pascal, relief valve, dan keselamatan hidrolik mengacu pada teori fluida industri umum dan standar keselamatan ISO 12100.',
    limitationNote:
      'Tidak menyatakan mesin tertentu di PT Panasonic Manufacturing Indonesia menggunakan penggerak hidrolik atau merek power pack tertentu.',
  },
  defects: [
    {
      name: 'Kebocoran Seal / Suhu Oli Berlebih',
      appearance: 'Rembesan atau tetesan oli di bawah silinder, lantai licin, tenaga tekan melemah, atau suara mendesing panas.',
      causes: 'Seal aus, oli kotor terkontaminasi, atau relief valve membuka terus-menerus saat beban macet.',
      impact: 'Risiko cedera terpeleset, bahaya semburan tekanan tinggi, dan penurunan mutu hasil press.',
      inspection: 'Observasi visual dari jarak aman dan pantauan indikator suhu/level pada tangki oleh personel berwenang.',
      prevention: 'Penggantian filter oli dan pemeriksaan seal/selang getas secara berkala dalam jadwal PM.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Pada sistem hidrolik, prioritas PE adalah keselamatan kebocoran oli, kestabilan suhu, dan kebersihan fluida demi menjaga keandalan pompa dan seal.',
    coreQuestions: {
      howItWorks: 'Pompa mengalirkan oli tak termampatkan melalui relief valve dan katup pengarah ke silinder untuk menghasilkan gaya besar.',
      potentialIssues: 'Rembesan seal, selang getas, lantai licin, oli panas akibat bypass berlebih, dan kontaminasi oli.',
      howPeEvaluates: 'Mencatat temuan tetesan oli, tren perubahan suara/suhu tangki, serta disiplin jadwal ganti filter PM.',
    },
    pillars: [
      { label: 'No Bare Hands', insight: 'Jangan pernah memeriksa kebocoran selang hidrolik bertekanan memakai jari tangan.' },
      { label: 'Slip Hazard', insight: 'Tetesan oli sekecil apa pun wajib segera ditandai dan dilaporkan.' },
      { label: 'Oil Cleanliness', insight: 'Oli bersih memperpanjang umur pompa, katup, dan seal secara drastis.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Ditemukan Rembesan Oli di Bawah Silinder Press',
      situation:
        'Saat berjalan melewati jalur pengamatan aman, Anda melihat genangan tipis oli di dekat seal silinder mesin.',
      steps: [
        'Jangan menyentuh selang atau sambungan hidrolik bertekanan dengan tangan kosong.',
        'Pastikan area tersebut ditandai sesuai prosedur pabrik agar tidak ada yang terpeleset.',
        'Catat lokasi dan waktu temuan lalu segera laporkan kepada supervisor dan tim maintenance.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Sistem Hidrolik',
    instruction: 'Uji pemahaman Anda mengenai sifat oli, relief valve, dan keselamatan hidrolik.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-05-p1',
        prompt:
          'Apa peran vital Relief Valve dalam sebuah rangkaian pompa hidrolik?',
        options: [
          {
            id: 'a',
            label: 'Membuang oli kembali ke tangki saat tekanan melewati batas aman agar selang/silinder tidak pecah',
            feedback: 'Benar! Relief valve adalah katup pengaman tekanan berlebih ketika beban macet atau mentok.',
          },
          {
            id: 'b',
            label: 'Mencampur udara ke dalam oli supaya gerakan lebih cepat',
            feedback: 'Salah! Masuknya udara ke sistem hidrolik justru merusak kestabilan tekan dan pompa.',
          },
          {
            id: 'c',
            label: 'Menggantikan fungsi tangki penampung oli',
            feedback: 'Kurang tepat. Reservoir/tangki tetap dibutuhkan untuk menampung dan mendinginkan oli.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-05-p2',
        prompt:
          'Untuk menggerakkan stopper ringan di konveyor perakitan yang harus naik-turun cepat 30 kali/menit dan tetap bersih, mana yang umumnya lebih tepat?',
        options: [
          {
            id: 'a',
            label: 'Hidrolik, karena selalu lebih bersih',
            feedback: 'Kurang tepat. Hidrolik berisiko meneteskan oli bila seal bocor dan gerakannya lebih lambat.',
          },
          {
            id: 'b',
            label: 'Pneumatik, karena cepat, bersih, dan tidak butuh gaya tekan puluhan ton',
            feedback: 'Tepat! Pneumatik unggul di kecepatan, kebersihan, dan beban ringan–menengah.',
          },
          {
            id: 'c',
            label: 'Keduanya selalu identik untuk semua aplikasi',
            feedback: 'Kurang tepat. Udara dan oli memiliki sifat kompresibilitas dan rentang gaya yang sangat berbeda.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Hidrolik memanfaatkan oli yang hampir tak termampatkan (incompressible) untuk gaya tekan sangat besar dan stabil.',
    'Prinsip Pascal memungkinkan gaya besar melalui perbandingan tekanan dan luas penampang piston.',
    'Relief Valve melindungi sistem dari tekanan berlebih saat beban macet.',
    'Tetesan oli adalah bahaya terpeleset, dan semburan oli bertekanan tinggi tidak boleh diperiksa dengan tangan kosong.',
  ],
};

export default content;

import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-04',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'vacuum-forming',
  diagramCaption:
    'Animasi siklus mesin Vacuum Forming: jepit lembaran, panaskan, naikkan mold, isap vakum, dinginkan, lalu lepaskan hasil cetak.',
  secondaryDiagramKey: 'inner-liner-thermoforming',
  secondaryDiagramCaption:
    'Alur makro jalur plastik (Inner Liner & Inner Door) dari persiapan lembaran hingga trimming dan inspeksi.',
  visualGallery: [
    {
      key: 'vacuum-forming',
      label: 'Simulasi Vacuum Forming',
      caption: 'Enam tahap gerakan mesin: clamping → heating → mold up → vacuum draw → cooling → demolding.',
    },
    {
      key: 'inner-liner-thermoforming',
      label: 'Alur Thermoforming',
      caption: 'Urutan besar pembuatan Inner Liner & Inner Door dari sheet datar sampai part siap rakit.',
    },
  ],
  tldr: [
    'Inner Liner (dinding dalam) dan Inner Door (pintu dalam) dibuat dari lembaran plastik termoplastik (seperti HIPS/ABS) lewat Vacuum Forming.',
    'Prinsipnya sederhana: lembaran dipanaskan sampai lunak, udara di bawahnya disedot vakum, lalu tekanan udara luar mendorong plastik menempel ke cetakan (mold).',
    'Keseimbangan suhu antar zona heater adalah kunci agar sudut terdalam tidak terlalu tipis (thinning) atau berkerut (webbing).',
  ],
  analogy: {
    title: 'Menyedot Plastik Pembungkus di Atas Cetakan',
    text: 'Bayangkan plastik lunak dibentangkan di atas loyang kue, lalu udara di dalam loyang disedot dengan vacuum cleaner. Seketika plastik tertarik rapat mengikuti setiap lekuk — itulah prinsip Vacuum Forming.',
  },
  objectives: [
    'Mengurutkan tahapan siklus Vacuum Forming: clamping, heating, vacuum draw, cooling, dan demolding.',
    'Menjelaskan mengapa area sudut berisiko mengalami penipisan dinding (thinning).',
    'Mengenali cacat utama thermoforming: uneven thickness, incomplete forming, dan webbing/kerutan.',
  ],
  introduction: [
    'Ruang dalam kulkas yang putih mulus tanpa sambungan las, lengkap dengan tonjolan penyangga rak, tidak dicetak dari plastik cair melainkan dibentuk dari satu lembar plastik datar menggunakan metode Vacuum Forming (bagian dari Thermoforming).',
    'Jalankan animasi mesin dan buka tab alur di atas untuk memahami hubungan pemanasan, isapan vakum, dan kestabilan bentuk.',
  ],
  glossary: [
    {
      term: 'Vacuum Pressure (Tekanan Vakum)',
      idMeaning: 'Penyedotan udara di rongga antara plastik lunak dan cetakan agar tekanan atmosfer mendorong plastik menempel rapat.',
      example: 'Bekerja lewat pori-pori atau lubang vakum halus pada permukaan mold.',
    },
    {
      term: 'Mold (Cetakan)',
      idMeaning: 'Bentuk rongga negatif/positif yang menentukan kontur akhir Inner Liner atau Inner Door.',
      example: 'Debu yang menempel di mold akan tercetak menjadi bintik permanen pada plastik.',
    },
    {
      term: 'Thinning / Uneven Thickness',
      idMeaning: 'Kondisi dinding sudut terlalu tipis karena tarikan peregangan berlebih saat forming.',
      example: 'Sudut tipis berisiko retak saat menerima tekanan ekspansi busa PU.',
    },
    {
      term: 'Demolding',
      idMeaning: 'Proses melepaskan part plastik dari cetakan setelah suhu cukup dingin dan bentuk sudah kaku.',
      example: 'Melepas terlalu dini saat masih panas membuat part melengkung (warpage).',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Distribusi Panas Multi-Zona Sangat Kritis?',
      paragraphs: [
        'Ketika lembaran datar ditarik masuk ke rongga yang dalam, area sudut dan dasar mengalami peregangan paling besar dibanding permukaan datar. Jika pemanas (heater) tidak terbagi dan seimbang per zona, area yang terlalu dingin gagal mengikuti lekukan (incomplete forming), sedangkan area yang terlalu panas melendut berlebih dan menipis.',
      ],
    },
    {
      heading: 'Cacat Umum Vacuum Forming (Teori Umum)',
      paragraphs: ['Tiga pola cacat berikut paling sering dipantau oleh operator dan tim PE:'],
      comparisonTable: {
        headers: ['Cacat', 'Tanda Fisik', 'Penyebab Umum'],
        rows: [
          ['Uneven Thickness / Thinning', 'Sudut/dasar jauh lebih tipis dari area datar', 'Distribusi panas tidak seragam atau tarikan terlalu dalam'],
          ['Incomplete Forming', 'Lekuk sudut membulat/tidak tajam mengikuti mold', 'Suhu terlalu rendah atau isapan vakum lemah/tersumbat'],
          ['Webbing / Kerutan', 'Lipatan plastik di sudut dinding', 'Lembaran terlalu panas hingga melendut berlebih'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Sheet Prep & Clamping',
      input: 'Lembaran plastik HIPS/ABS datar yang bersih',
      process: 'Periksa permukaan dari debu/gores lalu jepit seluruh tepinya pada clamping frame.',
      output: 'Lembaran terjepit rapat siap dipanaskan.',
    },
    {
      step: '2',
      title: 'Heating',
      input: 'Lembaran terjepit',
      process: 'Panaskan lembaran menggunakan heater multi-zona sampai lunak dan lentur merata.',
      output: 'Lembaran termoplastik lunak siap cetak.',
    },
    {
      step: '3',
      title: 'Vacuum Draw (Forming)',
      input: 'Plastik lunak + mold',
      process: 'Naikkan mold dan sedot udara melalui lubang vakum sehingga plastik menempel ketat ke cetakan.',
      output: 'Bentuk rongga Inner Liner atau Inner Door.',
    },
    {
      step: '4',
      title: 'Cooling & Demolding',
      input: 'Part panas pada mold',
      process: 'Dinginkan hingga plastik kembali kaku lalu lepaskan dari mold tanpa merusak sudut.',
      output: 'Hasil cetak siap masuk pemangkasan tepi (trimming) di tahap berikutnya.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Sebelum Clamping',
      check: 'Kebersihan permukaan lembaran dan kondisi mold.',
      standard: 'Bebas debu, minyak, atau goresan agar tidak tercetak permanen.',
    },
    {
      stage: 'Pasca Demolding',
      check: 'Ketebalan dinding pada titik sudut kritis dan ketajaman kontur dudukan rak.',
      standard: 'Tidak ada sudut terlalu tipis/transparan, webbing, atau lekuk gagal terbentuk.',
    },
    {
      stage: 'Tampilan Permukaan',
      check: 'Pemeriksaan visual di bawah cahaya merata.',
      standard: 'Bebas bintik kotor, gelembung, atau retak rambut.',
    },
  ],
  machines: [
    {
      name: 'Mesin Vacuum Forming / Thermoforming',
      function: 'Membentuk lembaran plastik datar menjadi rongga dalam kulkas secara otomatis dan berulang.',
      principle: 'Pemanasan terkontrol multi-zona + tarikan vakum melalui pori cetakan + pendinginan cepat.',
      components: ['Clamping Frame', 'Heater Multi-Zona', 'Mold berpori vakum', 'Pompa Vakum', 'Kipas Pendingin'],
      inputOutput: 'Lembaran plastik datar → Rongga Inner Liner / Inner Door belum dipangkas.',
      considerations: 'Jaga kebersihan lubang vakum mold dan konsistensi profil suhu heater.',
    },
  ],
  industrialApplication: [
    'Karena Inner Liner memasok kabinet dan Inner Door memasok pintu, downtime di mesin Vacuum Forming langsung mengancam dua cabang lini sekaligus.',
    'Pergantian cetakan (mold changeover) antar model kulkas perlu dijadwalkan rapi supaya tidak memicu antrean atau kekurangan stok.',
    'Pemantauan tren ketebalan sudut membantu menangkap pergeseran kondisi heater sebelum produk retak di tahap foaming.',
  ],
  panasonicContext: {
    pmiNote:
      'Inner Liner & Inner Door Manufacturing merupakan tahap pertama pada alur historis PMI (Hedi Nata, 2018/2019).',
    generalNote:
      'Urutan clamping–heating–vacuum draw–cooling–demolding dan analisis cacat thermoforming merujuk pada teori pengolahan polimer umum.',
    limitationNote:
      'Suhu pemanasan, tekanan vakum, waktu siklus, desain mold, dan merek mesin PMI tidak tersedia secara publik.',
  },
  defects: [
    {
      name: 'Uneven Thickness (Penipisan Sudut)',
      appearance: 'Dinding pojok terasa sangat tipis atau bahkan pecah saat ditekan.',
      causes: 'Pemanasan tidak seragam antar zona heater atau laju tarikan terlalu cepat.',
      impact: 'Liner rawan retak saat disuntik busa PU atau saat menahan beban rak di rumah pelanggan.',
      inspection: 'Ukur ketebalan sampel di titik sudut kritis secara berkala.',
      prevention: 'Verifikasi profil suhu heater per zona dan lakukan pencatatan tren ketebalan.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Incomplete Forming (Pembentukan Kurang Tajam)',
      appearance: 'Lekukan sudut atau dudukan rak tampak membulat tidak mengikuti cetakan.',
      causes: 'Plastik belum cukup lunak atau daya isap vakum melemah karena pori mold tersumbat.',
      impact: 'Komponen pendukung tidak pas saat dirakit di Inner Liner Assembly.',
      inspection: 'Inspeksi visual sudut dan uji kecocokan komponen.',
      prevention: 'Bersihkan saluran vakum mold sesuai jadwal perawatan dan pantau tekanan pompa vakum.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Di hulu jalur plastik, PE menjaga stabilitas distribusi suhu, memantau scrap hasil forming, dan mengevaluasi waktu changeover mold.',
    pillars: [
      { label: 'Stabilkan Proses', insight: 'Perubahan suhu heater kecil langsung memengaruhi ketebalan sudut di seluruh batch.' },
      { label: 'Batas Kewenangan', insight: 'Intern mencatat pola cacat dan frekuensi — penyetelan suhu dilakukan operator/teknisi berwenang.' },
    ],
    scenario: {
      title: 'Skenario: Sudut Kiri Bawah Terus Menipis Saat Shift Siang',
      situation: 'Pengecekan sampel menemukan dinding sudut kiri bawah selalu lebih tipis dibanding sudut kanan pada lima unit berurutan.',
      steps: [
        'Pastikan seluruh temuan terjadi pada nomor cetakan/mesin yang sama.',
        'Dokumentasikan lokasi sudut, waktu kejadian, dan nomor lot lembaran plastik.',
        'Laporkan ke operator & pembimbing untuk mengecek zona heater terkait dan kondisi mold.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Vacuum Forming',
    instruction: 'Uji pemahamanmu mengenai siklus dan cacat Vacuum Forming.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-04-p1',
        prompt: 'Urutan siklus Vacuum Forming yang benar adalah?',
        options: [
          { id: 'a', label: 'Clamping → Heating → Vacuum Draw → Cooling → Demolding', feedback: 'Benar! Lembaran harus dijepit dan dilunakkan dulu sebelum diisap vakum dan didinginkan.' },
          { id: 'b', label: 'Heating → Demolding → Cooling → Clamping', feedback: 'Salah — part tidak bisa dilepas sebelum dibentuk dan didinginkan.' },
          { id: 'c', label: 'Cooling → Vacuum Draw → Clamping → Heating', feedback: 'Salah — plastik kaku yang dingin tidak akan mengikuti lekuk mold.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-04-p2',
        prompt: 'Jika sudut bawah Inner Liner terlihat retak akibat thinning, langkah awal paling tepat bagi PE Intern adalah?',
        options: [
          { id: 'a', label: 'Langsung menaikkan suhu heater secara mandiri tanpa memberi tahu operator', feedback: 'Tidak tepat — intern tidak berwenang mengubah parameter mesin secara langsung.' },
          { id: 'b', label: 'Mengamati pola, mencatat lokasi/frekuensi/lot material, lalu melapor kepada operator & pembimbing', feedback: 'Tepat! Kumpulkan fakta terstruktur terlebih dahulu sebelum koordinasi tindakan korektif.' },
          { id: 'c', label: 'Meloloskan unit retak karena nanti tertutup busa PU', feedback: 'Salah — tekanan busa PU justru dapat memperparah retakan dan merusak kabinet.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Vacuum Forming membentuk lembaran plastik termoplastik (HIPS/ABS) lewat panas dan tekanan vakum.',
    'Lima urutan inti: clamping, heating, vacuum draw, cooling, dan demolding.',
    'Thinning di sudut, incomplete forming, dan webbing adalah cacat utama yang dipantau lewat cek ketebalan & visual.',
  ],
};

export default content;

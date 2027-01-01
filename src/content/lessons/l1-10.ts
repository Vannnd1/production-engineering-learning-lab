import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-10',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  sourceIds: [
    'ref-pmi-gunadarma',
    'ref-panasonic-global-test',
    'ref-panasonic-global-fridge',
    'ref-panasonic-id-video',
    'ref-general-theory',
  ],
  diagramKey: 'quality-testing',
  diagramCaption:
    'Perbandingan dua lapis pengujian: inspeksi wajib 100% di lini produksi vs 5 pengujian kualitas resmi Panasonic Global (panasonic.com/global/consumer/jq/fridge/test.html).',
  visualGallery: [
    {
      key: 'quality-testing',
      label: 'Uji Lini & 5 Uji Panasonic Global',
      caption: 'Temperature Distribution, Impact Resistance, Operating Noise, Inclination, dan Copper Pipe Durability.',
    },
  ],
  tldr: [
    'Kulkas yang sudah dirakit wajib melewati dua lapis gerbang kualitas: Inspeksi Lini (100% unit) dan Uji Keandalan Produk (sampling/lab).',
    'Panasonic Global memublikasikan 5 uji kualitas resmi: Temperature Distribution, Impact Resistance, Operating Noise, Inclination (Anti-Tipping), dan Copper Pipe Durability.',
    'Uji keamanan listrik dan kebocoran tidak boleh ditawar — setiap unit gagal wajib ditahan, diperbaiki, dan diuji ulang penuh.',
  ],
  analogy: {
    title: 'Pemeriksaan Sebelum Terbang vs Uji Ketahanan Pesawat',
    text: 'Inspeksi lini seperti cek kelayakan wajib pada SETIAP unit sebelum dikirim (aman listrik, tidak bocor, dingin, mulus). Sementara 5 uji Panasonic Global seperti uji ketahanan ekstrem pada sampel untuk membuktikan desainnya tangguh dalam penggunaan nyata.',
  },
  objectives: [
    'Membedakan tujuan inspeksi rutin lini (100% unit) dari pengujian ketahanan/reliabilitas produk (sampling).',
    'Menjelaskan fungsi kelima pengujian resmi Panasonic Global beserta risiko yang dicegah.',
    'Memahami pentingnya kriteria pass/fail dan disiplin menahan unit gagal uji (hold area).',
  ],
  introduction: [
    'Unit kulkas yang menyala dingin di ujung Final Assembly belum otomatis boleh masuk kardus. Setiap produk harus melewati gerbang verifikasi keselamatan, kebocoran, performa dasar, dan estetika.',
    'Materi ini merujuk langsung pada dokumentasi publik resmi Panasonic Global mengenai lima pengujian kualitas kulkas, ditambah referensi video publik Panasonic Indonesia pada Pustaka Referensi.',
  ],
  glossary: [
    {
      term: 'In-Line Inspection',
      idMeaning: 'Pemeriksaan cepat pada 100% unit di lini produksi sebelum masuk tahap pengemasan.',
      example: 'Meliputi keselamatan listrik, kebocoran, fungsi dasar pendinginan, dan visual.',
    },
    {
      term: 'Product Quality / Reliability Test',
      idMeaning: 'Pengujian mendalam atau kondisi berat pada sampel unit untuk memastikan ketahanan jangka panjang.',
      example: 'Lima pengujian resmi Panasonic Global termasuk dalam kategori uji kualitas produk.',
    },
    {
      term: 'Electrical Safety Check',
      idMeaning: 'Uji tegangan tinggi dan kontinuitas arde (grounding) agar tidak ada arus bocor ke bodi logam.',
      example: 'Mencegah risiko tersengat listrik saat pengguna menyentuh pintu atau bodi kulkas.',
    },
    {
      term: 'First Pass Yield (FPY)',
      idMeaning: 'Persentase unit yang langsung lulus inspeksi sekali jalan tanpa perlu perbaikan ulang (rework).',
      example: 'FPY tinggi menandakan proses di hulu berjalan stabil.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Lima Pengujian Kualitas Resmi Panasonic Global',
      paragraphs: [
        'Berdasarkan halaman resmi Panasonic Global Quality (panasonic.com/global/consumer/jq/fridge/test.html), berikut lima pengujian yang didokumentasikan secara publik:',
      ],
      comparisonTable: {
        headers: ['Pengujian (Panasonic Global)', 'Tujuan Pengujian', 'Risiko yang Dicegah'],
        rows: [
          ['Temperature Distribution Test', 'Uji performa di lingkungan suhu rendah dan tinggi', 'Pendinginan tidak merata atau gagal menjaga rentang suhu desain'],
          ['Impact Resistance Test', 'Uji jatuh/benturan sisi, bawah, dan sudut unit terkemas', 'Kerusakan bodi/fungsi akibat guncangan transportasi'],
          ['Operating Noise Test', 'Mengukur tingkat kebisingan operasi sebelum kirim', 'Bunyi dengung/getaran berlebih yang mengganggu kenyamanan'],
          ['Inclination (Anti-Tipping) Test', 'Uji stabilitas pada sudut kemiringan tertentu', 'Risiko kulkas mudah miring atau terguling saat dipakai'],
          ['Copper Pipe Durability Test', 'Evaluasi ketahanan jangka panjang sistem pipa tembaga', 'Kebocoran refrigeran atau kelelahan pipa akibat getaran'],
        ],
      },
    },
    {
      heading: 'Mengapa Uji Lini dan Uji Lab Sama-Sama Diperlukan?',
      paragraphs: [
        'Uji laboratorium ekstrem (seperti impact resistance atau uji pipa jangka panjang) memakan waktu lama dan dapat menekan fisik produk, sehingga dilakukan pada sampel representatif. Sebaliknya, uji keamanan listrik, kebocoran, dan visual dilakukan cepat terhadap 100% unit di lini agar tidak ada unit cacat produksi yang lolos ke pembeli.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Inspeksi Visual & Dimensi (100% Lini)',
      input: 'Unit selesai Final Assembly',
      process: 'Periksa bodi luar/dalam dari goresan, penyok, kelengkapan rak, serta kerapatan pintu dan gasket.',
      output: 'Unit lulus visual atau diberi tanda perbaikan kosmetik.',
    },
    {
      step: '2',
      title: 'Uji Keselamatan Listrik & Kebocoran (100% Lini)',
      input: 'Unit lulus visual',
      process: 'Jalankan electrical safety check (isolasi & grounding), uji kebocoran refrigeran, dan cek nyala/suhu awal.',
      output: 'Keputusan Pass / Fail terverifikasi otomatis.',
      note: 'Unit gagal keselamatan listrik wajib masuk area tahanan (hold) dan diuji ulang penuh setelah perbaikan.',
    },
    {
      step: '3',
      title: 'Pengujian Sampel / Kualitas Produk (Lab)',
      input: 'Sampel representatif per model/periode',
      process: 'Lakukan uji mendalam sesuai kategori seperti distribusi suhu, suara operasi, kemiringan, benturan, dan ketahanan pipa tembaga.',
      output: 'Laporan validasi keandalan desain dan proses.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Keselamatan Listrik (Lini)',
      check: 'Uji kebocoran arus dan kontinuitas grounding.',
      standard: 'Wajib 100% Pass; tidak boleh ada kompromi atau bypass.',
    },
    {
      stage: 'Fungsi & Kebisingan',
      check: 'Penurunan suhu awal, kebocoran gas, dan bunyi operasi abnormal.',
      standard: 'Sesuai rentang spesifikasi produk; suara getaran berlebih ditahan.',
    },
    {
      stage: 'Visual & Kelengkapan',
      check: 'Kondisi cat pintu, gasket rapat, label internal, dan kelengkapan rak.',
      standard: 'Bebas cacat kosmetik terlihat dan 100% sesuai model.',
    },
  ],
  machines: [
    {
      name: 'Electrical Safety Tester & Fasilitas Uji Akustik/Suhu (Umum)',
      function: 'Memverifikasi keamanan listrik 100% di lini serta stabilitas suhu dan kebisingan di laboratorium.',
      principle: 'Tester lini memberi tegangan uji terukur; ruang uji merekam sensor suhu multi-titik dan desibel suara.',
      components: ['Tester Isolasi & Grounding', 'Detektor Kebocoran', 'Sensor Suhu Multi-Titik', 'Ruang Uji Kedap Suara'],
      inputOutput: 'Unit rakitan → Data Pass/Fail dan grafik performa.',
      considerations: 'Kalibrasi alat uji wajib terjaga agar tidak meloloskan unit gagal (false pass).',
    },
  ],
  industrialApplication: [
    'Data gagal uji akhir (reject log) dianalisis mundur ke hulu supaya perbaikan menyentuh akar masalah, bukan sekadar memperbaiki gejala.',
    'Temperature Distribution Test melindungi performa di iklim tropis/dingin, sedangkan Impact Resistance Test memvalidasi desain kemasan.',
    'Video publik Panasonic Indonesia dapat ditonton dari Pustaka Referensi untuk memperkaya gambaran visual pengujian.',
  ],
  panasonicContext: {
    pmiNote:
      'Inspeksi akhir berlangsung sebelum tahap pengemasan pada alur produksi kulkas historis PMI (Hedi Nata, 2018/2019).',
    globalNote:
      'Lima pengujian resmi (Temperature Distribution, Impact Resistance, Operating Noise, Inclination, Copper Pipe Durability) bersumber langsung dari dokumentasi publik Panasonic Global.',
    generalNote:
      'Konsep First Pass Yield, pemisahan in-line inspection vs reliability test, dan electrical safety check adalah praktik standar industri.',
    limitationNote:
      'Ambang angka suhu, desibel suara, tegangan uji, dan sudut kemiringan spesifik internal tidak ditampilkan karena bukan bagian data publik kurikulum ini.',
  },
  defects: [
    {
      name: 'Suara / Getaran Operasi Berlebih',
      appearance: 'Bunyi dengung, derit, atau getaran terasa keras saat kompresor berjalan.',
      causes: 'Pipa saling bersentuhan, baut dudukan kompresor kendur, atau bantalan peredam kurang pas.',
      impact: 'Mengganggu kenyamanan rumah tangga dan dapat memicu kelelahan pipa jangka panjang.',
      inspection: 'Operating Noise Test pada sampel dan pengecekan dengung/getaran di pos uji lini.',
      prevention: 'Pastikan jarak aman antar pipa saat Final Assembly dan torsi dudukan kompresor tepat.',
      sourceLabel: 'Panasonic Global',
    },
    {
      name: 'Performa Pendinginan Tidak Merata',
      appearance: 'Satu rak dingin ekstrem sementara area lain tetap hangat saat diuji.',
      causes: 'Saluran udara (duct) terhalang, kebocoran gasket, atau void pada insulasi PU.',
      impact: 'Makanan cepat rusak dan kompresor bekerja terus-menerus.',
      inspection: 'Temperature Distribution Test pada sampel dan pemeriksaan fungsi dasar di lini.',
      prevention: 'Jaga kualitas foaming, perakitan duct, dan uji kerapatan pintu di tahap sebelumnya.',
      sourceLabel: 'Panasonic Global',
    },
  ],
  productionEngineering: {
    summary:
      'PE tidak hanya melihat berapa unit yang lulus hari ini, tetapi juga menggunakan tren data gagal uji untuk melacak dan menghilangkan akar masalah di proses hulu.',
    pillars: [
      { label: 'First Pass Yield', insight: 'Semakin sedikit unit perlu perbaikan ulang di akhir lini, semakin efisien biaya dan waktu.' },
      { label: 'Kalibrasi & Akurasi', insight: 'Alat uji yang belum terkalibrasi sama bahayanya dengan tidak melakukan pengujian.' },
    ],
    scenario: {
      title: 'Skenario: Keluhan Suara Dengung Meningkat di Shift Sore',
      situation: 'Inspeksi akhir melaporkan 4 unit dalam satu shift ditahan karena suara operasi lebih keras dari biasanya.',
      steps: [
        'Catat nomor seri, model, dan asal lokasi bunyi (apakah dari area kompresor, kipas, atau pipa belakang).',
        'Amati apakah ada pola kesamaan perakitan pada shift tersebut bersama leader Final Assembly.',
        'Dokumentasikan temuan untuk evaluasi torsi dudukan dan jarak antar pipa.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Quality Control & Testing',
    instruction: 'Uji pemahamanmu mengenai inspeksi lini dan 5 uji resmi Panasonic Global.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-10-p1',
        prompt: 'Mengapa Panasonic Global melakukan Temperature Distribution Test selain sekadar mengecek kulkas terasa dingin?',
        options: [
          { id: 'a', label: 'Untuk memastikan warna lampu LED merata', feedback: 'Salah — uji ini fokus pada keseragaman suhu pendinginan, bukan warna lampu.' },
          { id: 'b', label: 'Untuk memastikan seluruh kompartemen stabil sesuai rentang suhu desain pada kondisi lingkungan berbeda', feedback: 'Benar! Dingin di satu titik tidak cukup jika area lain gagal menjaga suhu makanan.' },
          { id: 'c', label: 'Untuk menggantikan kebutuhan uji keselamatan listrik', feedback: 'Salah — uji keselamatan listrik tetap wajib 100% di lini produksi.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l1-10-p2',
        prompt: 'Pengujian resmi Panasonic Global mana yang bertujuan mencegah kebocoran refrigeran akibat getaran operasi jangka panjang?',
        options: [
          { id: 'a', label: 'Inclination (Anti-Tipping) Test', feedback: 'Kurang tepat — uji kemiringan mengevaluasi stabilitas kulkas agar tidak mudah terguling.' },
          { id: 'b', label: 'Copper Pipe Durability Test', feedback: 'Tepat! Uji ini mengevaluasi ketahanan sistem pipa tembaga terhadap kelelahan dan getaran.' },
          { id: 'c', label: 'Impact Resistance Test', feedback: 'Kurang tepat — uji benturan menilai perlindungan kemasan dan bodi saat distribusi.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Inspeksi lini memeriksa 100% unit (aman listrik, bocor, fungsi dasar, visual), sedangkan uji lab memeriksa ketahanan sampel.',
    '5 uji resmi Panasonic Global: Temperature Distribution, Impact Resistance, Operating Noise, Inclination, dan Copper Pipe Durability.',
    'Setiap unit gagal uji keselamatan wajib ditahan, diperbaiki, dan diuji ulang penuh.',
  ],
};

export default content;

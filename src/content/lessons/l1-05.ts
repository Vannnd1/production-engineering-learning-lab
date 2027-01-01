import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-05',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'liner-assembly',
  diagramCaption:
    'Alur Inner Liner Assembly: trimming tepi, pemasangan mullion, saluran udara (duct), bracket, serta penutupan celah (sealing) sebelum masuk kabinet logam.',
  visualGallery: [
    {
      key: 'liner-assembly',
      label: 'Alur Inner Liner Assembly',
      caption: 'Persiapan akhir ruang dalam plastik agar siap dipadukan dengan outer cabinet.',
    },
  ],
  tldr: [
    'Setelah keluar dari cetakan Vacuum Forming, Inner Liner masih harus dipangkas tepinya (trimming) dan dilengkapi aksesori internal.',
    'Komponen utama yang dipasang meliputi mullion (sekat tengah), saluran udara (duct), bracket kipas/lampu, drainase defrost, dan pita segel (sealing tape).',
    'Setiap celah wajib ditutup rapat di sini — kebocoran sekecil apa pun akan membuat busa PU merembes keluar pada tahap foaming.',
  ],
  analogy: {
    title: 'Menyelesaikan Interior Sebelum Cor Dinding',
    text: 'Ibarat membangun rumah, pipa air, dudukan lampu, dan sekat pintu harus terpasang rapi dan celahnya ditutup sebelum beton dicor. Kalau ada lubang yang terlewat, semen cair akan tumpah ke ruang dalam.',
  },
  objectives: [
    'Mengurutkan tahapan trimming, punching/drilling lubang, pemasangan aksesori, dan inspeksi pra-kabinet.',
    'Menjelaskan fungsi mullion, duct, bracket, dan pita segel pada Inner Liner.',
    'Mengenali dampak berantai bila terjadi salah posisi mullion atau kebocoran segel saat foaming.',
  ],
  introduction: [
    'Hasil cetak Vacuum Forming belum siap langsung dimasukkan ke bodi logam kulkas. Masih ada sisa pinggiran plastik yang harus dipotong rapi, lubang yang perlu dibuat, serta sekat dan saluran udara yang wajib terpasang presisi.',
    'Tahap Inner Liner Assembly adalah gerbang kualitas penting sebelum ruang dalam plastik terkunci permanen oleh busa insulasi.',
  ],
  glossary: [
    {
      term: 'Trimming & Punching',
      idMeaning: 'Memotong sisa tepi plastik hasil forming dan melubangi titik jalur kabel, lampu, serta saluran udara.',
      example: 'Bibir liner yang tidak rata membuat sambungan ke outer cabinet tidak rapat.',
    },
    {
      term: 'Mullion',
      idMeaning: 'Batang sekat depan yang memisahkan kompartemen freezer dan ruang pendingin biasa.',
      example: 'Posisi mullion harus lurus agar kedua pintu menutup simetris.',
    },
    {
      term: 'Air Duct',
      idMeaning: 'Saluran terarah yang menyalurkan udara dingin dari evaporator ke ruang penyimpanan.',
      example: 'Duct yang miring atau tersumbat mengganggu pemerataan suhu.',
    },
    {
      term: 'Sealing Tape',
      idMeaning: 'Pita penutup celah di sekitar lubang kabel, sambungan, dan sudut liner sebelum proses foaming.',
      example: 'Mencegah cairan busa PU merembes ke permukaan dalam kulkas.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Cacat di Sini Jauh Lebih Mahal di Hilir?',
      paragraphs: [
        'Pada tahap ini, seluruh bagian dalam plastik masih terbuka sehingga mudah diperbaiki atau ditukar bila ada bracket lepas atau pita segel kurang rapat. Begitu masuk tahap Cabinet Assembly dan Urethane Foaming, busa kaku akan mengunci semua bagian secara permanen.',
        'Karena itu, pemeriksaan posisi (alignment) dan penutupan celah di Inner Liner Assembly berfungsi sebagai filter utama untuk mencegah scrap kabinet berbiaya tinggi.',
      ],
    },
    {
      heading: 'Aktivitas Inti Inner Liner Assembly',
      paragraphs: [
        'Operator biasanya bekerja dengan bantuan jig/fixture agar posisi komponen pendukung seragam di setiap unit. Komponen kecil seperti klip, pita segel, drainase air defrost, hingga mullion harus dipasang lengkap sesuai model yang sedang berjalan di jadwal produksi.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Trimming & Punching Lubang',
      input: 'Inner Liner hasil Vacuum Forming',
      process: 'Pangkas sisa pinggiran di jig trimming dan buat lubang jalur kabel/lampu/drainase.',
      output: 'Inner Liner sesuai dimensi luar dan daftar lubang.',
    },
    {
      step: '2',
      title: 'Pemasangan Mullion, Duct & Bracket',
      input: 'Liner rapi + aksesori sesuai model',
      process: 'Pasang sekat mullion, saluran udara (air duct), bracket penyangga, dan jalur drainase memakai alat bantu posisi.',
      output: 'Inner Liner lengkap dengan sub-komponen.',
    },
    {
      step: '3',
      title: 'Sealing Celah & Lubang',
      input: 'Inner Liner beraksesori',
      process: 'Tutup seluruh sambungan dan celah lubang yang berisiko dilalui busa cair dengan sealing tape.',
      output: 'Inner Liner kedap siap masuk kabinet.',
    },
    {
      step: '4',
      title: 'Inspeksi Pra-Kabinet',
      input: 'Inner Liner rakitan lengkap',
      process: 'Cek kelengkapan komponen, kelurusan mullion, tepi potongan rata, serta kerapatan tape.',
      output: 'Inner Liner lolos ke Cabinet Forming & Assembly.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Pasca Trimming',
      check: 'Kerapian tepi bibir liner dan akurasi lubang punching.',
      standard: 'Tepi rata bebas serpihan tajam (burr plastik) dan tidak berlebih.',
    },
    {
      stage: 'Pasca Pemasangan Aksesori',
      check: 'Kelengkapan serta kesejajaran mullion, duct, dan bracket sesuai model.',
      standard: 'Semua komponen terpasang kokoh dan tidak meleset dari posisi jig.',
    },
    {
      stage: 'Inspeksi Pra-Kabinet',
      check: 'Kerapatan sealing tape di setiap lubang dan sudut sambungan.',
      standard: 'Tidak ada celah terbuka yang dapat ditembus cairan busa PU.',
    },
  ],
  machines: [
    {
      name: 'Jig Trimming & Stasiun Assembly Fixture',
      function: 'Menahan posisi liner selama pemangkasan tepi dan perakitan komponen pendukung.',
      principle: 'Pin penahan (locator) mengunci liner pada titik acuan agar potongan dan posisi mullion konsisten.',
      components: ['Jig/Fixture Assembly', 'Alat Potong/Punching', 'Fastening Tools', 'Tray Komponen per Model'],
      inputOutput: 'Liner belum rapi → Inner Liner lengkap & tersegel.',
      considerations: 'Pisau trimming tumpul dan pin jig aus langsung menyebabkan tepi bergerigi atau salah posisi.',
    },
  ],
  industrialApplication: [
    'Tata letak rak komponen kecil (tray/kitting) per model mengurangi risiko salah ambil mullion atau bracket saat lini cepat.',
    'Pemisahan warna/label box membantu penerapan poka-yoke ketika beberapa tipe kulkas diproduksi bergantian.',
    'Pemeriksaan cepat sebelum meninggalkan stasiun mencegah biaya rework besar setelah foaming.',
  ],
  panasonicContext: {
    pmiNote:
      'Inner Liner Assembly tercatat secara eksplisit sebagai tahap besar kedua dalam dokumentasi historis perencanaan produksi PMI (Hedi Nata, 2018/2019).',
    generalNote:
      'Alur trimming, pemasangan mullion/duct, sealing pra-foaming, dan inspeksi visual mengacu pada teori umum perakitan kulkas.',
  },
  defects: [
    {
      name: 'Komponen Pendukung Terlewat / Salah Pasang',
      appearance: 'Bracket miring, mullion meleset beberapa mm, atau saluran udara tidak sesuai varian.',
      causes: 'Kitting komponen tercampur antar model atau operator melewati urutan kerja standar.',
      impact: 'Menyebabkan celah pintu, gangguan aliran dingin, atau terhambat saat perakitan kabinet.',
      inspection: 'Checklist visual sesuai model dan verifikasi posisi pada fixture.',
      prevention: 'Pisahkan wadah per model dan gunakan panduan visual (work instruction) di stasiun.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Sealing Kurang Rapat / Tepi Trimming Berlebih',
      appearance: 'Pita segel terlipat meninggalkan celah, atau tepi liner bergerigi/melebar.',
      causes: 'Pemasangan tape terburu-buru atau pisau trimming mulai tumpul.',
      impact: 'Busa PU merembes ke sisi dalam saat foaming atau liner sulit masuk ke outer cabinet.',
      inspection: 'Periksa seluruh sambungan lubang dan raba kerataan tepi bibir liner.',
      prevention: 'Ganti/asah pisau secara terjadwal dan cek kerapatan tape di setiap sudut kritis.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Di stasiun manual-semi otomatis seperti Inner Liner Assembly, PE berfokus pada penataan kerja yang ergonomis, kejelasan urutan kerja, dan pencegahan salah pasang.',
    pillars: [
      { label: 'Pencegahan Salah Pasang', insight: 'Poka-yoke pada jig dan pemisahan tray model menekan defect perakitan.' },
      { label: 'Kontrol Umur Pisau', insight: 'Tepi trimming tidak rata sering berakar dari pisau tumpul, bukan kelalaian operator.' },
    ],
    scenario: {
      title: 'Skenario: Rembesan Busa PU Muncul di Sudut Liner Saat Foaming',
      situation: 'Tim foaming melaporkan tiga kabinet berurutan mengalami rembesan busa kecil di dekat lubang kabel dalam.',
      steps: [
        'Tandai unit bermasalah dan catat nomor model serta shift perakitannya.',
        'Lacak kembali ke stasiun sealing Inner Liner untuk memeriksa cara penempelan tape di area lubang kabel.',
        'Koordinasikan penyegaran instruksi kerja atau penambahan tanda visual pada titik wajib segel.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Inner Liner Assembly',
    instruction: 'Pilih jawaban paling tepat untuk situasi perakitan Inner Liner.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-05-p1',
        prompt: 'Jika posisi mullion meleset beberapa milimeter pada Inner Liner Assembly, apa risiko terbesar di tahap berikutnya?',
        options: [
          { id: 'a', label: 'Busa PU akan meluruskan mullion secara otomatis', feedback: 'Salah — tekanan busa justru mengunci posisi yang meleset secara permanen.' },
          { id: 'b', label: 'Memicu celah, pintu/gasket tidak simetris, serta kebocoran busa saat foaming', feedback: 'Benar! Kesalahan alignment di hulu merembet ke kebocoran busa dan kerapian pintu.' },
          { id: 'c', label: 'Kecepatan motor conveyor langsung meningkat', feedback: 'Tidak ada hubungan antara posisi mullion dan kecepatan conveyor.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l1-05-p2',
        prompt: 'Mengapa tepi liner yang bergerigi akibat pisau trimming tumpul harus ditangani sebelum dikirim ke kabinet?',
        options: [
          { id: 'a', label: 'Karena mengganggu kecocokan pemasangan ke outer cabinet dan berisiko menyisakan celah', feedback: 'Tepat! Tepi bersih memudahkan mating dan menjaga kerapatan sambungan.' },
          { id: 'b', label: 'Supaya warna plastik menjadi lebih cerah', feedback: 'Salah — ketajaman pisau memengaruhi kerapian dimensi, bukan warna.' },
          { id: 'c', label: 'Agar lembaran tidak perlu divakum ulang', feedback: 'Kurang tepat — proses vakum sudah selesai sebelum trimming.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Inner Liner Assembly mencakup trimming, punching lubang, pemasangan mullion/duct/bracket, dan sealing.',
    'Kesejajaran mullion dan kerapatan sealing tape mencegah celah pintu serta kebocoran busa PU.',
    'Menangkap cacat sebelum keluar stasiun ini jauh lebih murah daripada memperbaikinya pasca-foaming.',
  ],
};

export default content;

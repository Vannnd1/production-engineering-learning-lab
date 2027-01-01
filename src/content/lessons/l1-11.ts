import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-11',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'packing-flow',
  diagramCaption:
    'Alur pengemasan hingga gudang barang jadi: pembersihan & pengamanan interior, bantalan pelindung & dokumen, pelabelan nomor seri/barcode, serta penyimpanan FIFO.',
  visualGallery: [
    {
      key: 'packing-flow',
      label: 'Alur Packing & Gudang FIFO',
      caption: 'Melindungi produk yang sudah lulus QC agar tiba utuh di tangan pelanggan.',
    },
  ],
  tldr: [
    'Kemasan adalah sistem perlindungan rekayasa, bukan sekadar pembungkus — ia bekerja menjaga kulkas selama guncangan pengiriman.',
    'Pelabelan nomor seri dan pemindaian barcode (traceability) menghubungkan setiap unit dengan tanggal, shift, dan batch pembuatannya.',
    'Gudang barang jadi menerapkan prinsip FIFO (First-In, First-Out) dan batas tumpukan aman agar kualitas tetap terjaga.',
  ],
  analogy: {
    title: 'Sabuk Pengaman & Paspor Produk',
    text: 'Bantalan pelindung sudut dan karton itu seperti helm serta sabuk pengaman kulkas selama perjalanan di truk. Sementara label nomor seri dan barcode adalah "paspor" yang mencatat identitas serta riwayat pembuatannya.',
  },
  objectives: [
    'Mengurutkan tahapan akhir dari pembersihan, pengamanan rak, perlindungan kemasan, pelabelan, hingga penyimpanan gudang.',
    'Menjelaskan pentingnya nomor seri dan kecocokan label (barcode matching) untuk traceability.',
    'Memahami prinsip FIFO (First-In, First-Out) serta pencegahan kerusakan saat handling gudang.',
  ],
  introduction: [
    'Setelah kulkas lulus seluruh pengujian kualitas, masih ada satu risiko besar: kerusakan selama pengemasan, penyimpanan gudang, dan perjalanan menuju toko maupun rumah pembeli.',
    'Di tahap Packaging and Warehouse, tugas pabrik adalah menjaga produk tetap utuh, akurat identitasnya, dan mengalir keluar secara tertib.',
  ],
  glossary: [
    {
      term: 'Transit Protection',
      idMeaning: 'Sistem bantalan sudut, alas dasar, dan karton yang meredam benturan serta getaran selama pengiriman.',
      example: 'Bekerja bersama hasil Impact Resistance Test agar bodi kulkas tidak penyok di truk.',
    },
    {
      term: 'Traceability Label (Nomor Seri)',
      idMeaning: 'Label identitas unik berisi model dan nomor seri pada unit maupun dus karton.',
      example: 'Memungkinkan pabrik melacak tanggal, lini, dan batch komponen bila muncul keluhan di pasar.',
    },
    {
      term: 'FIFO (First-In, First-Out)',
      idMeaning: 'Aturan rotasi gudang di mana stok yang selesai diproduksi lebih dulu harus dikirim keluar lebih dulu.',
      example: 'Mencegah stok lama menumpuk dan menjaga kesegaran kemasan/stok.',
    },
    {
      term: 'Finished Goods Warehouse',
      idMeaning: 'Gudang penyimpanan produk jadi yang telah lulus QC dan siap dikirim ke distributor.',
      example: 'Mengatur zonasi model, batas tinggi tumpukan, dan jalur aman forklift/troli.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Mengapa Kemasan Termasuk Bagian dari Kualitas?',
      paragraphs: [
        'Produk yang lulus sempurna di pabrik tetap akan dianggap cacat oleh pembeli jika tiba dengan pintu penyok, rak pecah karena tidak diikat, atau buku garansi tertinggal. Karena itu, pembersihan, pengamanan aksesori dalam dengan selotip khusus, pemasangan pelindung sudut, serta penyisipan dokumen merupakan bagian resmi dari alur kualitas.',
      ],
    },
    {
      heading: 'Barcode Matching & Rotasi FIFO',
      paragraphs: [
        'Kesalahan klasik di akhir lini adalah nomor seri pada unit tidak cocok dengan label pada dus karton. Pemindaian silang (barcode matching) mencegah kesalahan tersebut sehingga rantai traceability tetap utuh. Di gudang barang jadi, setiap palet disusun menurut kode model dan dikeluarkan sesuai urutan FIFO tanpa melewati batas tinggi tumpukan aman.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Final Cleaning & Securing',
      input: 'Unit kulkas lulus QC',
      process: 'Bersihkan permukaan luar/dalam, ikat/kunci rak dan laci agar tidak bergeser saat perjalanan.',
      output: 'Unit bersih dan interior terkunci aman.',
    },
    {
      step: '2',
      title: 'Protection & Documentation',
      input: 'Unit aman + dokumen garansi/manual + bantalan pelindung',
      process: 'Masukkan buku panduan/kartu garansi, pasang pelindung sudut serta alas dasar peredam bentur.',
      output: 'Unit terlindung siap masuk karton.',
    },
    {
      step: '3',
      title: 'Labeling & Carton Boxing',
      input: 'Unit terlindung + dus karton + label model/seri',
      process: 'Masukkan karton, ikat (strapping), tempel label barcode, dan lakukan pemindaian cocok silang (unit vs dus).',
      output: 'Unit terkemas berlabel valid siap gudang.',
    },
    {
      step: '4',
      title: 'Warehouse Handling (FIFO) & Shipping',
      input: 'Unit terkemas terverifikasi',
      process: 'Pindai masuk gudang barang jadi, susun sesuai batas tumpukan aman, dan kirim mengikuti urutan FIFO.',
      output: 'Produk dikirim ke distributor/pelanggan.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Pengamanan Interior',
      check: 'Rak, laci, pintu, dan kabel daya terikat aman; dokumen lengkap.',
      standard: 'Tidak ada komponen longgar yang bisa pecah atau terbentur saat terguncang.',
    },
    {
      stage: 'Barcode & Label Matching',
      check: 'Kecocokan kode model dan nomor seri antara bodi unit, kartu garansi, dan dus luar.',
      standard: '100% cocok melalui pemindaian scanner (bukan tebak visual).',
    },
    {
      stage: 'Penyimpanan Gudang',
      check: 'Kondisi karton, tinggi tumpukan, jalur kering, dan urutan FIFO.',
      standard: 'Bebas karton robek/basah, tidak melebihi batas tumpuk, stok terlama keluar lebih dulu.',
    },
  ],
  machines: [
    {
      name: 'Conveyor Packing, Strapping & Barcode Scanner',
      function: 'Memindahkan unit terkemas, mengikat karton rapat, dan memverifikasi identitas barcode secara otomatis.',
      principle: 'Konveyor rol mengalirkan karton ke alat strapping lalu sensor/scanner mencocokkan kode unit ke sistem gudang.',
      components: ['Roller Conveyor', 'Strapping / Banding Tool', 'Barcode Scanner', 'Hand Pallet / Forklift (area gudang)'],
      inputOutput: 'Unit lulus QC → Produk terkemas terdata di gudang FIFO.',
      considerations: 'Jaga jalur forklift terpisah dari pejalan kaki dan patuhi batas beban tumpukan.',
    },
  ],
  industrialApplication: [
    'Traceability nomor seri memungkinkan pabrik melakukan penelusuran cepat jika ditemukan masalah komponen dari batch tertentu.',
    'Manajemen gudang FIFO mencegah penumpukan kardus terlalu lama yang rentan lembap atau melengkung.',
    'Tata letak jalur angkut yang aman mengurangi risiko penyok akibat benturan troli/forklift.',
  ],
  panasonicContext: {
    pmiNote:
      'Packing merupakan penutup tahap kelima (Final Assembly and Packing) dalam dokumentasi historis PT Panasonic Manufacturing Indonesia (Hedi Nata, 2018/2019).',
    generalNote:
      'Konsep transit protection, barcode matching, traceability, dan manajemen gudang FIFO mengacu pada teori manufaktur dan logistik umum.',
  },
  defects: [
    {
      name: 'Salah Label / Dokumen Tertukar',
      appearance: 'Kode model atau nomor seri pada dus luar tidak sesuai dengan unit di dalam.',
      causes: 'Pemindaian barcode terlewat atau tumpukan label antar model tercampur.',
      impact: 'Traceability terputus, salah kirim ke distributor, dan klaim retur meningkat.',
      inspection: 'Pemindaian cocok silang (barcode matching) otomatis sebelum karton disegel.',
      prevention: 'Kunci sistem pencetakan label agar hanya aktif setelah kode unit berhasil dipindai.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Kemasan / Produk Penyok Saat Handling',
      appearance: 'Sudut karton robek/ringsek atau bodi kulkas penyok di toko.',
      causes: 'Bantalan pelindung terpasang tidak tepat, tumpukan melampaui batas, atau benturan alat angkut.',
      impact: 'Keluhan pelanggan meski unit sebenarnya lulus uji pabrik.',
      inspection: 'Cek visual kondisi karton saat keluar lini packing dan saat dimuat ke truk.',
      prevention: 'Patuhi tinggi tumpukan standar, pasang pelindung sudut lengkap, dan jaga kecepatan alat angkut.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Bagi PE, mutu produk belum selesai sebelum unit keluar gerbang pabrik dengan kemasan utuh, data nomor seri akurat, dan rotasi gudang tertib.',
    pillars: [
      { label: 'Traceability Utuh', insight: 'Satu pemindaian barcode menyelamatkan waktu pelacakan bila kelak ada keluhan pasar.' },
      { label: 'Disiplin FIFO', insight: 'Rotasi jelas memudahkan pemantauan usia stok dan ruang lantai gudang.' },
    ],
    scenario: {
      title: 'Skenario: Dua Dus Mengalami Ketidakcocokan Nomor Seri',
      situation: 'Saat pemeriksaan acak di area gudang, nomor seri pada label dus tidak sama dengan unit yang baru dibuka.',
      steps: [
        'Tahan seluruh palet yang berasal dari shift dan model yang sama untuk verifikasi.',
        'Periksa alur stasiun labeling: apakah scanner sedang error sehingga operator menempel label secara manual.',
        'Catat kronologi temuan dan koordinasikan perbaikan disiplin barcode matching dengan leader packing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Packaging & Warehouse',
    instruction: 'Pilih jawaban terbaik terkait pengemasan, traceability, dan FIFO.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-11-p1',
        prompt: 'Mengapa kelengkapan label nomor seri dan bantalan pelindung karton tetap menjadi perhatian kualitas penting?',
        options: [
          { id: 'a', label: 'Karena penyok saat transportasi atau salah label langsung menurunkan kepuasan pelanggan meski unit lulus uji pabrik', feedback: 'Benar! Kualitas mencakup kondisi produk saat tiba di tangan pelanggan dan akurasi identitasnya.' },
          { id: 'b', label: 'Karena bantalan karton meningkatkan daya dingin evaporator', feedback: 'Salah — kemasan berfungsi melindungi fisik saat distribusi, bukan mendinginkan.' },
          { id: 'c', label: 'Tidak berhubungan sama sekali dengan catatan keluhan pelanggan', feedback: 'Kurang tepat — kerusakan distribusi dan salah kirim termasuk sumber keluhan utama.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l1-11-p2',
        prompt: 'Apa tujuan utama penerapan aturan FIFO di gudang barang jadi?',
        options: [
          { id: 'a', label: 'Mengirim unit yang paling baru diproduksi lebih dulu dan menimbun unit lama', feedback: 'Salah — itu LIFO, kebalikan dari prinsip FIFO.' },
          { id: 'b', label: 'Mengirim stok yang selesai diproduksi lebih dulu agar tidak ada barang menumpuk terlalu lama', feedback: 'Tepat! FIFO (First-In, First-Out) menjaga rotasi stok dan kondisi kemasan.' },
          { id: 'c', label: 'Menghilangkan kebutuhan pemindaian barcode', feedback: 'Salah — FIFO justru sangat terbantu oleh pencatatan nomor seri/tanggal masuk.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Kemasan (bantalan sudut, karton, penguncian rak) melindungi kulkas selama distribusi.',
    'Pemindaian barcode cocok silang menjaga traceability dari pabrik sampai pelanggan.',
    'Prinsip FIFO dan batas tumpukan aman menjaga kualitas serta keselamatan di gudang barang jadi.',
  ],
};

export default content;

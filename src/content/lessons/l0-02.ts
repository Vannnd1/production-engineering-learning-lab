import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l0-02',
  lessonType: 'conceptual',
  sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  sourceIds: [
    'ref-pmi-gunadarma',
    'ref-panasonic-global-fridge',
    'ref-panasonic-kusatsu',
    'ref-general-theory',
  ],
  diagramKey: 'pmi-flow',
  diagramCaption:
    'Peta makro 5 tahap manufaktur kulkas: jalur plastik dan logam berjalan paralel sebelum bertemu di perakitan kabinet dan Final Assembly.',
  visualGallery: [
    {
      key: 'pmi-flow',
      label: 'Peta 5 Tahap Pabrik',
      caption:
        'Alur paralel pembuatan Inner Liner, kabinet logam, pintu, hingga Final Assembly dan Packing.',
    },
    {
      key: 'production-flow-wip',
      label: 'Aliran Material & WIP',
      caption:
        'Gambaran umum aliran bahan baku (Raw Material) → barang setengah jadi (WIP) → barang jadi (Finished Goods).',
    },
  ],
  tldr: [
    'Pabrik manufaktur kulkas tidak bekerja dalam satu garis lurus, melainkan menggabungkan jalur paralel (plastik, kabinet logam, dan pintu).',
    'Dokumentasi akademik historis PMI (2018/2019) memetakan 5 tahap besar produksi kulkas dari Inner Liner sampai Final Assembly & Packing.',
    'Kita wajib membedakan fakta dokumentasi historis PMI, referensi Panasonic Global (termasuk pabrik induk Kusatsu), dan teori manufaktur umum.',
  ],
  analogy: {
    title: 'Dapur Restoran Cepat Saji',
    text: 'Saat membuat satu paket makanan, roti tidak menunggu daging selesai digoreng baru dipanggang. Setiap stasiun memasak bagiannya secara paralel, lalu semua bertemu di meja perakitan akhir agar pesanan selesai tepat waktu. Begitu pula jalur plastik, bodi logam, dan pintu di pabrik kulkas.',
  },
  objectives: [
    'Menjelaskan ekosistem dasar pabrik manufaktur dari bahan baku hingga barang jadi.',
    'Mengidentifikasi 5 tahap besar alur produksi kulkas secara garis besar.',
    'Memisahkan sumber informasi PMI historis, Panasonic Global, dan teori manufaktur umum.',
  ],
  introduction: [
    'Sebelum masuk ke rincian proses pembuatan kulkas di Level 1, Anda perlu melihat peta besarnya terlebih dahulu. Memahami bagaimana sub-lini saling terhubung mencegah kita melihat masalah secara sempit.',
    'Selain itu, sebagai calon engineer yang disiplin terhadap sumber informasi, kita juga akan membiasakan diri membedakan fakta historis pabrik, standar global, dan teori umum.',
  ],
  glossary: [
    {
      term: 'Jalur Paralel (Parallel Line)',
      idMeaning:
        'Beberapa sub-proses yang berjalan bersamaan di area terpisah sebelum digabung pada titik perakitan.',
      example:
        'Pintu kulkas dibuat bersamaan dengan kabinet agar tiba serentak di Final Assembly.',
    },
    {
      term: 'Raw Material → WIP → Finished Goods',
      idMeaning:
        'Perjalanan wujud barang di pabrik: bahan baku mentah, barang setengah jadi yang sedang menunggu/diproses, hingga produk akhir siap kirim.',
      example:
        'Lembaran baja (raw material) → panel pintu belum dirakit (WIP) → kulkas lolos uji dalam dus (finished goods).',
    },
    {
      term: 'Mother Factory',
      idMeaning:
        'Pabrik induk percontohan teknologi dan standar kualitas (contoh pada liputan publik: pabrik Kusatsu di Jepang).',
      example:
        'Praktik di mother factory memberi konteks global, bukan asumsi bahwa mesin di semua negara identik.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Lima Tahap Besar Produksi Kulkas (Konteks Historis)',
      paragraphs: [
        'Berdasarkan dokumentasi akademik historis (Hedi Nata, 2018/2019), alur besar pembuatan refrigerator dapat dipahami melalui lima tahap yang saling terhubung:',
      ],
      comparisonTable: {
        headers: ['Tahap', 'Fokus Proses', 'Keluaran Utama'],
        rows: [
          ['1. Inner Liner & Inner Door', 'Membentuk lembaran plastik menjadi dinding dalam', 'Komponen plastik dalam'],
          ['2. Inner Liner Assembly', 'Memotong tepi & memasang sekat/bracket/saluran udara', 'Sub-rakitan ruang dalam'],
          ['3. Cabinet Forming & Assembly', 'Membentuk bodi baja, menggabung inner liner, & mengisi busa PU', 'Kabinet berinsulasi'],
          ['4. Door Manufacturing & Assembly', 'Membentuk panel pintu, insulasi busa, & gasket magnet', 'Pintu siap rakit'],
          ['5. Final Assembly & Packing', 'Memasang mesin pendingin, pintu, uji kualitas, & kemas', 'Kulkas jadi siap kirim'],
        ],
      },
    },
    {
      heading: 'Mengapa Klasifikasi Sumber Sangat Penting?',
      paragraphs: [
        'Dalam belajar industri secara profesional, mencampuradukkan fakta historis, liputan pabrik negara lain, dan teori umum dapat menimbulkan salah asumsi. Di platform ini setiap informasi selalu diberi label sumber yang jelas.',
        'Catatan historis PMI hanya dipakai untuk memetakan alur makro (bukan SOP aktif saat ini). Liputan Panasonic Global/Kusatsu dipakai untuk memahami filosofi kualitas global. Prinsip mekanisme teknis, aliran WIP, dan analisis engineering bersandar pada teori manufaktur umum.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Masuknya Bahan Baku',
      input: 'Lembaran baja, plastik HIPS/ABS, bahan busa PU, komponen pendingin',
      process: 'Penyimpanan teratur dan distribusi menuju masing-masing cabang produksi.',
      output: 'Material siap olah di hulu jalur plastik dan jalur logam.',
    },
    {
      step: '2',
      title: 'Cabang Paralel Sub-Proses',
      input: 'Material di masing-masing sub-lini',
      process: 'Pembuatan Inner Liner, panel kabinet, dan pintu berjalan bersamaan.',
      output: 'Sub-rakitan setengah jadi (WIP) yang harus sinkron tiba di titik temu.',
    },
    {
      step: '3',
      title: 'Integrasi, Uji & Pengemasan',
      input: 'Kabinet berinsulasi, pintu, komponen refrigerasi, kabel',
      process: 'Final Assembly merakit unit utuh, dilanjutkan pengujian kualitas dan pengemasan.',
      output: 'Barang jadi (Finished Goods) yang siap masuk gudang.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Saat jalur pintu melambat sementara jalur kabinet normal, titik temu Final Assembly langsung merasakan dampaknya: kabinet menumpuk dan perakitan akhir menunggu pintu.',
    'Pemetaan aliran makro membantu PE Intern memahami di area mana sebuah Work Order atau laporan defect berada.',
    'Sebelum menyebut suatu metode sebagai "prosedur pabrik", PE Intern memverifikasi dulu sumbernya kepada pembimbing di lapangan.',
  ],
  panasonicContext: {
    pmiNote:
      'Peta 5 tahap produksi merujuk pada dokumentasi akademik historis PT Panasonic Manufacturing Indonesia (Hedi Nata, Universitas Gunadarma, 2018/2019). Ini bukan SOP aktif atau spesifikasi lini PMI saat ini.',
    globalNote:
      'Referensi Panasonic Global dan liputan pabrik induk Kusatsu (Jepang) digunakan sebatas konteks filosofi kualitas global; tingkat otomasi dan spesifikasi mesin Kusatsu tidak diasumsikan sama dengan pabrik lokal di Indonesia.',
    generalNote:
      'Konsep jalur paralel, transformasi Raw Material → WIP → Finished Goods, dan disiplin verifikasi sumber merupakan teori manufaktur umum.',
    limitationNote:
      'Tata letak lini aktual, merek mesin, dan parameter proses internal tidak tersedia untuk publik.',
  },
  defects: [
    {
      name: 'Salah Mengasumsikan Kondisi Pabrik dari Sumber Berbeda',
      appearance: 'Menulis parameter teknis dari pabrik negara lain atau teori umum seolah-olah adalah SOP resmi pabrik lokal.',
      causes: 'Tidak memeriksa label kategori sumber (PMI historis vs Global vs teori umum).',
      impact: 'Menimbulkan miskomunikasi dalam laporan dan rekomendasi yang tidak relevan dengan kondisi nyata.',
      inspection: 'Periksa label sumber dan catatan batasan (limitationNote) sebelum mengutip fakta.',
      prevention: 'Selalu beri konteks apakah pernyataan berasal dari teori umum, referensi global, atau observasi langsung.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Ekosistem manufaktur bekerja seperti jaringan aliran yang saling bergantung; melihat gambar besar lebih dulu membantu PE memahami dampak satu hambatan terhadap seluruh pabrik.',
    pillars: [
      {
        label: 'Sinkronisasi Jalur',
        insight: 'Pada sistem paralel, kecepatan output akhir ditentukan oleh sub-lini yang paling terlambat memasok komponen.',
      },
      {
        label: 'Integritas Sumber',
        insight: 'Pisahkan fakta dokumentasi lokal, standar global, dan teori umum agar analisis tetap kredibel.',
      },
    ],
    scenario: {
      title: 'Kasus Makro: Antrean Kabinet Menumpuk Sebelum Final Assembly',
      situation:
        'Di papan monitoring terlihat jalur kabinet sudah selesai 100 unit, tetapi Final Assembly hanya merakit 75 unit karena pintu baru tersedia 75 set.',
      steps: [
        'Kenali pola ketidaksinkronan jalur paralel: 25 kabinet tertahan menjadi WIP.',
        'Jangan memaksa jalur kabinet mempercepat produksi karena akan memperburuk penumpukan.',
        'Arahkan penelusuran ke hulu cabang pintu (plastik inner door, logam pintu, atau foaming pintu) bersama leader.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Konsep: Ekosistem & Sumber Informasi',
    instruction:
      'Uji pemahaman Anda tentang alur paralel manufaktur kulkas dan disiplin pemisahan sumber.',
    steps: [
      {
        kind: 'choice',
        id: 'gp-l0-02-1',
        prompt:
          'Mengapa pembuatan Inner Liner plastik, kabinet logam, dan pintu dilakukan pada jalur paralel?',
        options: [
          {
            id: 'a',
            label: 'Agar setiap bagian dapat dibuat bersamaan sehingga total waktu tunggu lebih singkat sebelum bertemu di perakitan.',
            feedback:
              'Tepat! Jalur paralel memangkas waktu tunggu produksi dibandingkan mengerjakan satu per satu secara berurutan.',
          },
          {
            id: 'b',
            label: 'Agar pabrik tidak perlu melakukan pengawasan kualitas pada sub-komponen.',
            feedback:
              'Kurang tepat. Justru tiap jalur paralel membutuhkan kontrol kualitas agar cacat tidak terbawa ke perakitan akhir.',
          },
          {
            id: 'c',
            label: 'Karena bahan plastik dan baja selalu memakai satu mesin cetak yang sama.',
            feedback:
              'Keliru. Plastik dibentuk dengan thermoforming/vacuum forming, sedangkan baja dengan proses sheet metal.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'gp-l0-02-2',
        prompt:
          'Saat membaca artikel tentang pabrik kulkas Panasonic di Kusatsu (Jepang), bagaimana sikap yang tepat bagi PE Intern?',
        options: [
          {
            id: 'a',
            label: 'Langsung menyimpulkan mesin dan parameter proses di pabrik Indonesia pasti identik.',
            feedback:
              'Keliru. Artikel pabrik induk di Jepang tidak boleh diasumsikan sama dengan konfigurasi pabrik lokal.',
          },
          {
            id: 'b',
            label: 'Memakainya sebagai konteks filosofi kualitas global dan membedakannya dari kondisi aktual pabrik lokal.',
            feedback:
              'Tepat! Disiplin memisahkan sumber global, historis, dan kondisi lapangan adalah ciri engineer profesional.',
          },
          {
            id: 'c',
            label: 'Memasukkannya ke laporan harian sebagai SOP aktif PT Panasonic Manufacturing Indonesia.',
            feedback:
              'Salah besar. Konten publik global bukan pengganti SOP resmi pabrik.',
          },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Produksi kulkas menggabungkan beberapa jalur paralel sebelum menyatu di perakitan kabinet dan Final Assembly.',
    'Lima tahap makro historis membantu memetakan di mana posisi tiap proses, mesin, dan laporan.',
    'Selalu pisahkan label PMI Documentation (historis), Panasonic Global, dan General Manufacturing Theory.',
    'Ketidaksinkronan antar jalur paralel langsung terlihat sebagai tumpukan WIP dan waktu tunggu di titik temu.',
  ],
};

export default content;

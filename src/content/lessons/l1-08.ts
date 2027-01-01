import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l1-08',
  lessonType: 'process',
  sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-pmi-gunadarma', 'ref-general-theory'],
  diagramKey: 'door-assembly',
  diagramCaption:
    'Exploded View 3D lapisan pintu kulkas, stasiun jig foaming pintu, serta pemasangan gasket magnet — klik pin komponen untuk melihat fungsinya.',
  visualGallery: [
    {
      key: 'door-assembly',
      label: 'Visual 3D & Rakit Pintu',
      caption: 'Panel logam depan, door cap, insulasi busa PU, inner door, dan karet magnet (gasket).',
    },
  ],
  tldr: [
    'Pintu dibuat di jalur paralel dengan struktur mirip kabinet: panel logam depan + door cap + inner door plastik + insulasi busa PU.',
    'Pintu harus diisi busa PU karena mencakup luas permukaan depan yang besar — tanpa insulasi, dingin mudah bocor dan pintu berembun.',
    'Karet magnet (door gasket) dan kesejajaran engsel menjaga pintu menutup rapat tanpa celah udara lembap.',
  ],
  analogy: {
    title: 'Pintu Mobil yang Harus "Klek" Rapat',
    text: 'Pintu kulkas adalah wajah depan produk seperti pintu mobil: permukaannya harus mulus bebas penyok, isinya kedap panas, dan karet kelilingnya menutup rata tanpa celah sekecil kertas pun.',
  },
  objectives: [
    'Mengenali lima elemen utama pintu kulkas: panel depan, door cap, inner door, busa PU, dan door gasket.',
    'Menjelaskan mengapa pintu juga harus melalui proses foaming di dalam jig datar.',
    'Mengenali cacat utama pintu: penyok kosmetik, celah gasket (air leak), dan pintu miring.',
  ],
  introduction: [
    'Pintu adalah bagian yang paling sering dilihat dan dibuka-tutup oleh pengguna setiap hari. Karena itu, jalur Door Manufacturing menuntut standar kerapian visual tinggi sekaligus ketepatan insulasi dan kerapatan karet perapat.',
    'Putar dan klik pin pada visual 3D di atas untuk melihat susunan lapisan pintu dari luar sampai dalam.',
  ],
  glossary: [
    {
      term: 'Door Cap',
      idMeaning: 'Penutup plastik di tepi atas dan bawah pintu untuk mengunci rangka serta membentuk dudukan engsel.',
      example: 'Menahan cairan busa PU agar tidak bocor keluar saat proses foaming pintu.',
    },
    {
      term: 'Door Gasket',
      idMeaning: 'Karet fleksibel bermagnet di keliling pintu yang menempel rapat pada rangka baja kabinet.',
      example: 'Menjadi penghalang utama agar udara hangat dan lembap tidak menyusup ke ruang dingin.',
    },
    {
      term: 'Door Alignment',
      idMeaning: 'Kesejajaran ketinggian, celah, dan kemiringan pintu terhadap kabinet maupun antar pintu.',
      example: 'Kemiringan kecil pada engsel langsung tampak jelas oleh pembeli.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Susunan Lima Elemen Utama Pintu',
      paragraphs: [
        'Panel logam depan dari Sheet Metal digabung dengan door cap atas–bawah dan inner door dari jalur plastik. Setelah rongganya diisi busa PU di dalam jig datar (agar wajah pintu tidak bergelombang), barulah gasket magnet dan handle dipasang.',
        'Karena luas permukaan pintu sangat besar dibanding sisi kulkas lain, kualitas insulasi pintu menentukan apakah panas luar tertahan dan apakah permukaan depan tetap kering bebas embun.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Rakit Panel Depan, Door Cap & Inner Door',
      input: 'Panel logam pintu, door cap atas/bawah, inner door plastik',
      process: 'Gabungkan rangka pintu secara lurus dan pastikan penutup sudut rapat.',
      output: 'Rangka pintu kosong siap isi insulasi.',
    },
    {
      step: '2',
      title: 'Door Urethane Foaming',
      input: 'Rangka pintu + campuran bahan PU',
      process: 'Jepit di jig foaming datar, suntikkan busa, biarkan mengembang dan curing hingga kaku.',
      output: 'Pintu berinsulasi rata dan kokoh.',
    },
    {
      step: '3',
      title: 'Pasang Gasket & Finishing',
      input: 'Pintu berinsulasi, gasket magnet, handle',
      process: 'Tekan karet gasket rata ke seluruh alur tanpa terlipat, lalu pasang handle dan pelindung permukaan.',
      output: 'Pintu utuh siap inspeksi.',
    },
    {
      step: '4',
      title: 'Inspeksi Visual & Sinkronisasi Model',
      input: 'Pintu rakitan lengkap',
      process: 'Cek permukaan depan dari penyok/gores, kerataan gasket, dan cocokkan model/warna dengan jadwal Final Assembly.',
      output: 'Pintu lolos kirim ke titik temu Final Assembly.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Permukaan Jig Foaming',
      check: 'Kebersihan pelat datar jig pintu dari remahan busa keras atau debu.',
      standard: 'Permukaan bersih rata agar tidak membekas jadi penyok titik (dent).',
    },
    {
      stage: 'Pemasangan Gasket',
      check: 'Kerataan karet magnet di sepanjang keliling alur, terutama di empat sudut.',
      standard: 'Masuk penuh ke alur tanpa terpelintir atau tertarik terlalu kencang.',
    },
    {
      stage: 'Inspeksi Kosmetik & Model',
      check: 'Kondisi cat/lapisan depan dan kesesuaian kode warna/model.',
      standard: 'Bebas gores/gelombang dan tiba sesuai urutan jadwal kabinet.',
    },
  ],
  machines: [
    {
      name: 'Door Foaming Jig & Press',
      function: 'Menahan panel pintu tetap datar dan kaku selama injeksi serta curing busa PU.',
      principle: 'Pelat jig presisi menekan kedua sisi pintu agar tekanan ekspansi tidak menimbulkan gelombang.',
      components: ['Pelat Jig Datar', 'Klem Pengunci', 'Nozzle Injeksi', 'Roller Penekan Gasket (stasiun finishing)'],
      inputOutput: 'Rangka pintu + PU → Pintu datar berinsulasi.',
      considerations: 'Satu remahan kecil pada pelat jig dapat menghasilkan penyok berulang di posisi yang sama.',
    },
  ],
  industrialApplication: [
    'Karena pintu adalah sisi visual utama, goresan ringan bisa memaksa penolakan seluruh unit pintu meski fungsinya baik.',
    'Jalur pintu berjalan paralel dengan kabinet sehingga sinkronisasi warna dan urutan model ke Final Assembly sangat kritis.',
  ],
  panasonicContext: {
    pmiNote:
      'Door Manufacturing and Assembly tercatat sebagai tahap besar keempat pada alur historis PMI (Hedi Nata, 2018/2019).',
    generalNote:
      'Struktur lapisan pintu, fungsi door cap dan gasket magnet, serta pengecekan kosmetik mengacu pada teori umum manufaktur kulkas.',
  },
  defects: [
    {
      name: 'Penyok Halus / Permukaan Bergelombang',
      appearance: 'Ada cekungan kecil di titik yang sama atau pantulan cahaya tampak bergelombang.',
      causes: 'Kotoran/sisa busa di permukaan jig foaming pintu, atau curing belum selesai saat dilepas.',
      impact: 'Reject kosmetik tinggi karena langsung terlihat pada sisi depan kulkas.',
      inspection: 'Inspeksi visual di bawah pencahayaan miring (glare inspection).',
      prevention: 'Bersihkan pelat jig sesuai checklist awal shift dan patuhi waktu curing.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Gasket Terlipat / Celah Udara (Air Leak)',
      appearance: 'Karet tidak menempel rata ke bodi kabinet terutama di sudut pintu.',
      causes: 'Gasket tertarik terlalu kencang atau terpelintir saat ditekan ke alur.',
      impact: 'Udara lembap masuk memicu bunga es, embun, dan pemborosan listrik.',
      inspection: 'Cek kerataan visual serta uji selip kertas saat pintu terpasang.',
      prevention: 'Pasang sudut gasket lebih dulu secara santai sebelum menekan sisi lurus.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Di jalur pintu, PE menggabungkan pemetaan lokasi cacat kosmetik (defect mapping) dengan pengawasan sinkronisasi model terhadap lini Final Assembly.',
    pillars: [
      { label: 'Pola Lokasi Cacat', insight: 'Penyok di titik yang selalu sama menandakan masalah alat/jig (systematic cause), bukan kebetulan.' },
      { label: 'Proteksi Visual', insight: 'Bantalan troli dan urutan handling harus mencegah gesekan antar pintu.' },
    ],
    scenario: {
      title: 'Skenario: Penyok Titik Muncul pada 10 Pintu Berturut-turut',
      situation: 'Inspeksi kosmetik menemukan penyok halus di area kiri tengah dengan posisi identik pada 10 pintu dari jalur yang sama.',
      steps: [
        'Hentikan pengamatan acak dan catat nomor jig foaming pintu yang menghasilkan unit tersebut.',
        'Periksa (bersama leader) permukaan pelat jig di posisi kiri tengah dari sisa busa keras atau serpihan logam.',
        'Tambahkan cek kebersihan pelat jig ke rutinitas awal shift dan pantau hasil 10 unit berikutnya.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Door Manufacturing',
    instruction: 'Uji pemahamanmu mengenai pembuatan dan inspeksi pintu kulkas.',
    steps: [
      {
        kind: 'choice',
        id: 'l1-08-p1',
        prompt: 'Mengapa pintu kulkas juga diisi busa PU seperti kabinet utama?',
        options: [
          { id: 'a', label: 'Agar pintu jauh lebih berat dan sulit dibuka', feedback: 'Salah — tujuan utamanya bukan menambah berat.' },
          { id: 'b', label: 'Karena luas permukaan depan pintu besar sehingga perlu penghambat panas dan kekakuan mekanis', feedback: 'Benar! Tanpa insulasi di pintu, panas bebas masuk dan panel depan mudah berembun.' },
          { id: 'c', label: 'Untuk menggantikan kebutuhan kompresor di belakang', feedback: 'Kurang tepat — insulasi hanya menghambat panas, tetap butuh kompresor.' },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'l1-08-p2',
        prompt: 'Penyok halus ditemukan di titik yang persis sama pada 10 pintu berturut-turut. Penyebab paling mungkin adalah?',
        options: [
          { id: 'a', label: 'Operator menjatuhkan pintu secara acak', feedback: 'Kurang mungkin — kejadian jatuh acak biasanya menghasilkan lokasi penyok berbeda-beda.' },
          { id: 'b', label: 'Ada kotoran atau sisa busa keras yang menempel di permukaan jig foaming pintu', feedback: 'Tepat! Pola lokasi identik mengarah pada penyebab berulang (systematic cause) pada jig.' },
          { id: 'c', label: 'Warna karet gasket berubah', feedback: 'Salah — gasket tidak memengaruhi cetakan permukaan depan logam.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Pintu terdiri dari panel logam depan, door cap, inner door, busa PU, dan door gasket.',
    'Busa PU memberi kekakuan sekaligus mencegah kebocoran dingin lewat permukaan depan yang luas.',
    'Gasket rata, engsel sejajar, dan kebersihan jig foaming menjaga mutu fungsional maupun kosmetik.',
  ],
};

export default content;

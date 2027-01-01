import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l5-03',
  lessonType: 'workplace',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-flow-wip',
  diagramCaption:
    'Pola aliran material dan penumpukan WIP: amati dari jalur aman untuk mengenali gejala bottleneck, minor stop, dan cacat berulang.',
  visualGallery: [
    {
      key: 'production-flow-wip',
      label: 'Aliran Material & WIP',
      caption:
        'Tumpukan WIP di depan satu stasiun disertai area hilir yang kosong adalah indikator visual kuat adanya hambatan aliran.',
    },
  ],
  relatedLab: {
    label: 'Buka Simulasi Factory Observation',
    to: '/work-simulation/factory-observation',
    description:
      'Latih observasi aman pada 4 zona lantai pabrik (OBS-01 s.d. OBS-04): minor stop, WIP buildup, kenaikan CT, dan defect berulang.',
  },
  tldr: [
    'Prinsip observasi PE: Amati dari jalur aman → Kumpulkan fakta terukur → Diskusikan analisis (jangan pernah menyentuh mesin atau menyalahkan operator).',
    'Empat pola penting di simulasi: minor stop berulang (OBS-01), tumpukan 14 unit WIP sebelum WS 3 (OBS-02), Cycle Time naik 50 → 64 dtk (OBS-03), dan gores berulang di posisi sama (OBS-04).',
    'Gangguan kecil yang berulang (mis. 14 detik × 500 unit ≈ 116 menit) sama bahayanya dengan breakdown besar.',
  ],
  analogy: {
    title: 'Pengamat Lalu Lintas dari Jembatan Penyeberangan',
    text: 'Untuk tahu di mana kemacetan dimulai, Anda tidak perlu turun ke tengah jalan raya dan mengatur mobil sendiri. Dari jembatan aman di atas, Anda bisa langsung melihat lajur mana yang antre panjang (WIP), lajur mana yang kosong (starvation), dan lampu mana yang berkedip terlalu sering (minor stop).',
  },
  objectives: [
    'Menerapkan aturan observasi aman (zero contact) saat turun ke lantai produksi (Gemba).',
    'Mengidentifikasi data paling bernilai untuk dicatat pada empat skenario pengamatan (OBS-01 s.d. OBS-04).',
    'Membedakan gejala teramati dari asumsi penyebab sebelum berdiskusi dengan leader, QC, atau pembimbing.',
  ],
  introduction: [
    'Angka di komputer sering kali hanya menampilkan akibat akhir. Untuk memahami mengapa target meleset, Production Engineer perlu turun melihat proses nyata di lapangan — tetapi seorang intern wajib mematuhi jalur aman dan etika pengamatan.',
    'Jelajahi keempat skenario pada simulasi Factory Observation, lalu selesaikan pertanyaan debrief untuk menguji ketajaman pengamatan Anda.',
  ],
  glossary: [
    {
      term: 'Minor Stop',
      idMeaning:
        'Berhenti singkat berulang (mis. 2–3 menit) yang sering tidak tercatat sebagai breakdown besar tetapi menggerus output kumulatif.',
      example:
        'OBS-01: conveyor berhenti sesaat beberapa kali dalam satu jam di depan sensor keluaran.',
    },
    {
      term: 'WIP Buildup & Starvation',
      idMeaning:
        'Penumpukan barang setengah jadi di depan satu stasiun sementara stasiun sesudahnya menganggur menunggu unit.',
      example:
        'OBS-02: 14 unit kabinet mengantre sebelum Workstation 3, sedangkan area hilir hampir kosong.',
    },
    {
      term: 'Tracing Hulu',
      idMeaning:
        'Menelusuri arah balik aliran proses bersama leader/QC untuk menemukan titik awal munculnya cacat berulang.',
      example:
        'OBS-04: tiga unit berurutan tergores di sisi kanan pintu — periksa titik kontak meja/rel sebelum inspeksi.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Panduan Pengamatan Empat Skenario (OBS-01 s.d. OBS-04)',
      paragraphs: [
        'Setiap skenario mengajarkan fokus pencatatan data yang berbeda tanpa melampaui batas aman:',
      ],
      comparisonTable: {
        headers: ['Kode & Zona', 'Gejala Teramati', 'Data Paling Bernilai'],
        rows: [
          ['OBS-01 · Conveyor', 'Henti singkat 2–3 mnt berulang', 'Frekuensi, jam mulai, durasi tiap henti, kode alarm HMI'],
          ['OBS-02 · Buffer', '14 unit WIP sebelum WS 3; hilir kosong', 'Jumlah WIP per jam & Cycle Time aktual WS 2, 3, 4'],
          ['OBS-03 · Assembly', 'Cycle Time naik 50 → 64 dtk tanpa alarm', '5–10 sampel waktu siklus per elemen & jarak jangkau'],
          ['OBS-04 · Inspeksi', '3 unit berturut-turut gores posisi sama', 'Posisi/foto sesuai izin, batch, & tracing titik kontak hulu'],
        ],
      },
    },
    {
      heading: 'Mengapa Masalah Kecil Terakumulasi Besar?',
      paragraphs: [
        'Pada OBS-03, kenaikan Cycle Time sebesar 14 detik per unit tampak sepele bila dilihat sekali jalan. Namun dalam shift 500 unit, 14 detik × 500 unit = 7.000 detik (sekitar 116 menit waktu produktif hilang)!',
        'Begitu pula minor stop 2 menit yang terjadi 15 kali dalam satu shift menghabiskan 30 menit — setara dengan satu henti mesin besar, namun sering luput jika hanya mencatat alarm mayor.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Posisi Aman & Izin Area',
      input: 'Pendampingan leader/pembimbing & jalur pejalan kaki aman',
      process: 'Amati tanpa menyentuh mesin, panel, sensor, atau membuka guard pengaman.',
      output: 'Pengamatan aman sesuai standar keselamatan pabrik.',
    },
    {
      step: '2',
      title: 'Pencatatan Gejala & Angka',
      input: 'Kondisi nyata di area pengamatan',
      process: 'Catat waktu, frekuensi, jumlah WIP, sampel CT, atau lokasi cacat identik secara objektif.',
      output: 'Catatan fakta siap dibandingkan lintas jam/batch.',
    },
    {
      step: '3',
      title: 'Konfirmasi & Diskusi',
      input: 'Data observasi dan pertanyaan terbuka',
      process: 'Verifikasi temuan bersama leader, QC, atau pembimbing tanpa menyalahkan operator.',
      output: 'Dasar akurat untuk analisis akar masalah atau tindak lanjut WO.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Pada OBS-02, mengukur Cycle Time aktual WS 2, 3, dan 4 membedakan bottleneck permanen dari gangguan sementara — bukan dengan menyuruh hulu bekerja lebih cepat.',
    'Pada OBS-04, pola lokasi gores yang identik biasanya mengarah ke satu titik fisik (tepi rel, bantalan aus, atau kotoran) yang jauh lebih cepat ditemukan melalui tracing hulu.',
    'Mengambil 5–10 sampel waktu siklus secara sopan di OBS-03 memberi bukti objektif bagi perbaikan tata letak rak komponen.',
  ],
  panasonicContext: {
    generalNote:
      'Prinsip Gemba observation, identifikasi minor stop, bottleneck, dan tracing cacat adalah metode baku Production Engineering lintas industri manufaktur.',
    limitationNote:
      'Keempat skenario OBS-01 sampai OBS-04 menggunakan kondisi fiktif untuk latihan aman sebelum turun ke lantai pabrik sesungguhnya.',
  },
  defects: [
    {
      name: 'Menyentuh Mesin atau Menyalahkan Operator Saat Observasi',
      appearance: 'Intern menggeser bracket sensor saat conveyor berhenti atau menegur operator supaya bekerja lebih cepat.',
      causes: 'Mengabaikan aturan zero contact dan langsung melompat ke kesimpulan manusia.',
      impact: 'Risiko cedera serius (conveyor hidup tiba-tiba tanpa LOTO), konflik tim, dan akar masalah alat tetap tersembunyi.',
      inspection: 'Tinjau ulang catatan observasi: apakah fokus pada proses/angka atau penilaian personal.',
      prevention: 'Selalu berdiri di jalur aman, catat gejala proses, dan konsultasikan setiap temuan ke pembimbing.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Observasi yang hebat menghasilkan bukti sederhana namun tajam yang membuat akar masalah terlihat jelas tanpa harus menebak.',
    pillars: [
      {
        label: 'Zero Contact Safety',
        insight: 'Saat mesin berhenti sesaat, jangan pernah menganggapnya aman untuk disentuh tanpa prosedur LOTO personel berwenang.',
      },
      {
        label: 'Blame the Process',
        insight: 'Fokus pada jarak jangkau, titik kontak material, dan ritme aliran — bukan menyalahkan operator.',
      },
    ],
    scenario: {
      title: 'Kasus Gabungan: 14 Unit Antre di Depan Stasiun 3',
      situation:
        'Saat observasi pagi, Anda melihat tumpukan 14 kabinet sebelum Workstation 3 sementara area sesudahnya hampir kosong dan tidak ada alarm merah menyala.',
      steps: [
        'Hitung jumlah WIP secara pasti dan pantau apakah tumpukan bertambah pada jam berikutnya.',
        'Catat sampel Cycle Time aktual Workstation 2, 3, dan 4 dari jalur aman.',
        'Tanyakan secara sopan apakah ada kendala alat atau material, lalu diskusikan indikasi bottleneck dengan pembimbing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Simulasi & Debrief: Factory Observation',
    instruction:
      'Kunjungi simulasi Factory Observation dan telusuri zona A sampai D, lalu selesaikan pertanyaan debrief.',
    steps: [
      {
        kind: 'confirm',
        id: 'gp-l5-03-sim',
        prompt:
          'Buka simulasi Factory Observation dan pelajari gejala, data yang perlu dicatat, serta batas aman pada OBS-01 hingga OBS-04.',
        simulationRoute: '/work-simulation/factory-observation',
        simulationLabel: 'Buka Simulasi Observation',
        simulationKey: 'observation',
        checklist: [
          'Catat pola data kunci pada OBS-01 (frekuensi/durasi/alarm) dan OBS-02 (WIP & CT antar stasiun).',
          'Hitung ulang dampak akumulasi kenaikan 14 detik/unit pada OBS-03 untuk shift 500 unit.',
          'Pahami alasan mengapa tracing hulu dipakai pada gores berulang OBS-04.',
        ],
        reflectionPrompt:
          'Skenario mana yang paling sering luput dari perhatian jika hanya melihat laporan alarm mesin? Mengapa?',
      },
      {
        kind: 'choice',
        id: 'gp-l5-03-q1',
        prompt:
          'Pada OBS-02, 14 unit kabinet menumpuk sebelum Workstation 3 sementara stasiun hilir kosong. Langkah pertama paling tepat adalah?',
        options: [
          {
            id: 'a',
            label: 'Menyuruh stasiun 1 dan 2 bekerja lebih cepat lagi agar aliran lancar.',
            feedback:
              'Justru memperparah tumpukan WIP dan mempersempit jalur aman.',
          },
          {
            id: 'b',
            label: 'Menghitung WIP, mencatat Cycle Time aktual stasiun sekitar, memeriksa hambatan sementara, lalu mendiskusikan indikasi bottleneck dengan pembimbing.',
            feedback:
              'Tepat! Pengukuran CT membedakan bottleneck struktural dari gangguan sesaat.',
          },
          {
            id: 'c',
            label: 'Langsung memindahkan elemen kerja operator stasiun 3 ke stasiun 4 sendiri.',
            feedback:
              'Mengubah pembagian kerja lini memerlukan kajian dan persetujuan supervisor/pembimbing.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'gp-l5-03-q2',
        prompt:
          'Saat mengamati OBS-01 (conveyor berhenti singkat 2–3 menit berulang) dari jalur aman, apa data paling bernilai yang perlu dicatat?',
        options: [
          {
            id: 'a',
            label: 'Frekuensi kejadian, waktu, durasi tiap henti, serta pesan alarm HMI yang muncul.',
            feedback:
              'Tepat! Pola minor stop hanya terlihat jelas ketika frekuensi dan durasi dicatat per kejadian.',
          },
          {
            id: 'b',
            label: 'Tidak perlu dicatat karena setiap berhenti kurang dari 5 menit.',
            feedback:
              'Minor stop berulang menyumbang kehilangan waktu dan Performance yang besar.',
          },
          {
            id: 'c',
            label: 'Menggeser bracket sensor sendiri selagi conveyor berhenti sesaat.',
            feedback:
              'Sangat berbahaya! Conveyor bisa hidup kembali sewaktu-waktu tanpa LOTO.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Lakukan observasi dari jalur aman dengan aturan zero contact — mesin yang berhenti sesaat tetap berbahaya.',
    'Catat data spesifik: frekuensi/durasi minor stop, jumlah WIP, sampel Cycle Time, dan lokasi cacat identik.',
    'Kenaikan kecil seperti 14 detik/unit berakumulasi menjadi hampir 2 jam waktu hilang pada shift 500 unit.',
    'Selalu fokus pada perbaikan proses dan alat bersama tim terkait, bukan menyalahkan operator.',
  ],
};

export default content;

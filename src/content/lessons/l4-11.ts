import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-11',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'maintenance-documentation-flow',
  diagramCaption:
    'Alur dokumentasi dan tindak lanjut: pencatatan faktual 5W1H, arsip Machine History Log, handover shift, dan verifikasi efektivitas H+7.',
  tldr: [
    'Machine History Log yang spesifik (5W1H) menjaga ingatan teknis pabrik agar tidak hilang saat personel berganti shift.',
    'Jangan menutup Work Order hanya dengan tulisan "Done / OK" — catat gejala eksak, durasi, suku cadang, dan tindakan nyata.',
    'Lakukan follow-up verifikasi H+7 pada perbaikan besar untuk memastikan masalah benar-benar tuntas dan tidak kambuh.',
  ],
  analogy: {
    title: 'Buku Servis Mobil & Riwayat Medis',
    text: 'Jika dokter atau bengkel hanya menulis "sudah beres" di setiap kunjungan, saat keluhan yang sama muncul enam bulan kemudian mereka harus menebak ulang dari nol. Riwayat lengkap menghemat waktu, biaya, dan mencegah salah diagnosa.',
  },
  objectives: [
    'Menyusun entri Machine History Log yang ringkas namun lengkap menggunakan struktur 5W1H.',
    'Melaksanakan serah terima (handover) perawatan lintas shift yang jelas.',
    'Menerapkan verifikasi follow-up H+7 untuk memastikan perbaikan bersifat permanen.',
  ],
  introduction: [
    'Keluhan klasik di lantai pabrik berbunyi: "Mesin ini kemarin malam baru dibetulkan, kok pagi ini berhenti lagi?" Akar masalahnya sering kali bukan kurangnya keahlian teknisi, melainkan putusnya catatan riwayat dan tidak adanya tindak lanjut pasca perbaikan.',
    'Kerapian dokumentasi dan ketekunan melakukan follow-up adalah nilai tambah langsung yang dapat diberikan oleh seorang PE Intern sejak minggu pertama.',
  ],
  glossary: [
    {
      term: 'Machine History Log',
      idMeaning: 'Catatan kronologis seluruh PM, CM, BM, dan penggantian suku cadang pada satu aset/mesin.',
      example: 'Menunjukkan bahwa sensor yang sama sudah diganti 3 kali dalam 4 bulan terakhir.',
    },
    {
      term: 'Handover Log',
      idMeaning: 'Catatan serah terima ringkas status pekerjaan terbuka dan perhatian khusus saat pergantian shift.',
      example: 'Memberi tahu shift pagi bahwa conveyor B masih dalam pemantauan suhu pasca penggantian bearing.',
    },
    {
      term: 'Follow-up H+7',
      idMeaning: 'Pengecekan singkat 7 hari setelah perbaikan besar untuk memastikan gejala dan downtime tidak kembali.',
      example: 'Memeriksa log alarm selama seminggu setelah penyetelan ulang sensor keluaran.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Membandingkan Catatan Buruk vs Catatan 5W1H Berkualitas',
      paragraphs: ['Catatan yang bernilai tinggi tidak perlu panjang — cukup faktual, spesifik, dan mudah dicari kembali:'],
      comparisonTable: {
        headers: ['Bagian Catatan', 'Contoh Kurang Baik', 'Contoh Berkualitas (5W1H)'],
        rows: [
          ['Gejala (What/Where)', '"Mesin mati"', '"Alarm overload muncul di siklus ke-45 pada motor conveyor A"'],
          ['Waktu (When)', '"Lumayan lama"', '"Berhenti 10:12 – 10:47 (durasi 35 menit)"'],
          ['Tindakan & Siapa (How/Who)', '"Sudah dibetulkan"', '"Cek arus & kencangkan terminal longgar oleh teknisi piket"'],
          ['Follow-up', '(kosong)', '"Pantau arus & alarm 7 hari (cek ulang H+7); tinjau di PM"'],
        ],
      },
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Catat Fakta 5W1H Segera Setelah Selesai',
      input: 'Temuan fisik, waktu henti, dan tindakan perbaikan',
      process: 'Isi Machine History Log dengan kode mesin konsisten, gejala spesifik, durasi eksak, dan suku cadang terpakai.',
      output: 'Riwayat mesin mutakhir.',
    },
    {
      step: '2',
      title: 'Handover Lintas Shift',
      input: 'Daftar mesin dalam pemantauan atau belum tuntas',
      process: 'Sampaikan kondisi khusus dan risiko yang perlu diawasi oleh shift berikutnya secara tertulis dan lisan singkat.',
      output: 'Transisi shift aman tanpa informasi hilang.',
    },
    {
      step: '3',
      title: 'Verifikasi Efektivitas H+7',
      input: 'Log operasi 5–7 hari pasca perbaikan',
      process: 'Periksa apakah alarm, minor stop, atau defect terkait kembali muncul. Kelompokkan: stabil vs kambuh/perlu RCA.',
      output: 'Konfirmasi penutupan permanen atau eskalasi lanjutan.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Pengisian History Log',
      check: 'Kelengkapan 5W1H dan konsistensi asset ID',
      standard: '100% WO selesai mencantumkan waktu eksak, gejala, penyebab/tindakan, dan nama mesin baku',
    },
    {
      stage: 'Tinjauan Follow-up H+7',
      check: 'Ketiadaan gejala berulang pasca perbaikan besar',
      standard: 'Catatan status H+7 terisi: Stabil (ditutup) atau Berulang (eskalasi ke RCA / pembaruan PM)',
    },
  ],
  machines: [
    {
      name: 'Arsip Riwayat Mesin & Follow-up (Konseptual)',
      function: 'Menjaga jejak teknis untuk perhitungan MTBF/MTTR, Pareto, dan pencegahan gangguan berulang.',
      principle: 'Catatan singkat berbasis fakta jauh lebih berguna dibanding laporan panjang yang terlambat.',
      components: ['Machine History Log', 'Handover Log shift', 'Daftar cek H+7'],
      inputOutput: 'Input: hasil pekerjaan perawatan → Output: pembelajaran organisasi & keandalan jangka panjang.',
      considerations: 'Jaga konsistensi penamaan asset ID dan format tanggal agar mudah dicari kembali saat analisis.',
    },
  ],
  industrialApplication: [
    'Mendeteksi pola komponen boros dengan meninjau frekuensi penggantian suku cadang yang sama pada History Log.',
    'Menyusun rekap mingguan follow-up 5 mesin prioritas pasca breakdown untuk dibahas bersama pembimbing.',
    'Menyiapkan bahan data bersih bagi tim Maintenance sebelum rapat evaluasi keandalan bulanan.',
  ],
  panasonicContext: {
    generalNote:
      'Praktik Machine History Log 5W1H, handover shift, dan verifikasi H+7 merupakan standar umum manajemen perawatan industri.',
  },
  defects: [
    {
      name: 'WO Ditutup Tanpa Detail & Tanpa Follow-up',
      appearance: 'Catatan hanya berbunyi "Done / OK", lalu masalah yang sama kambuh seminggu kemudian.',
      causes: 'Tidak ada kolom wajib akar penyebab/komponen dan tidak ada jadwal cek ulang H+7.',
      impact: 'Data MTTR tidak akurat, pola kerusakan kronis tak terlacak, dan teknisi bekerja dua kali.',
      inspection: 'Audit kelengkapan 5W1H pada sampel tiket tertutup minggu ini.',
      prevention: 'Sediakan pilihan kode gejala/penyebab sederhana serta tambahkan tanggal cek ulang H+7 pada rekap.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Perbaikan belum benar-benar tuntas hanya karena mesin menyala hari ini — PE memastikan hasilnya bertahan pada operasi normal selama hari-hari berikutnya.',
    pillars: [
      { label: 'Write Facts', insight: 'Gunakan jam eksak, kode mesin, gejala, dan komponen nyata.' },
      { label: 'No Lost Handover', insight: 'Shift berikutnya wajib tahu mesin mana yang masih dalam pantauan.' },
      { label: 'Close the Loop (H+7)', insight: 'Verifikasi pasca perbaikan memutus siklus gangguan berulang.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Follow-up H+7 pada Lima Mesin Prioritas',
      situation: 'Pembimbing meminta pengecekan status pada 5 mesin yang mengalami breakdown minggu lalu.',
      steps: [
        'Tarik log harian selama 7 hari terakhir untuk masing-masing mesin.',
        'Kelompokkan hasil: 3 mesin stabil tanpa alarm, 1 masih muncul warning ringan, 1 belum tuntas uji beban.',
        'Laporkan ringkasan satu tabel agar tim segera menindaklanjuti 2 mesin yang belum stabil.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Menyusun Log & Follow-up',
    instruction: 'Pilih praktik dokumentasi yang paling tepat pada dua kasus berikut.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-11-p1',
        prompt: 'Apa kerugian jangka panjang jika catatan perbaikan selalu hanya ditulis "sudah dibetulkan"?',
        options: [
          { id: 'a', label: 'MTTR sulit dihitung akurat, komponen berulang rusak tak terlihat, dan pengetahuan hilang saat ganti shift', feedback: 'Tepat! Tanpa detail 5W1H, pabrik terus mengulangi kesalahan yang sama.' },
          { id: 'b', label: 'Kapasitas listrik pabrik otomatis turun', feedback: 'Kurang tepat. Dampaknya ada pada kualitas data dan keandalan pemeliharaan.' },
          { id: 'c', label: 'Tidak ada kerugian selama mesin bisa menyala', feedback: 'Kurang tepat. Pola gangguan kronis jadi mustahil dianalisis.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-11-p2',
        prompt: 'Mengapa follow-up H+7 disarankan setelah perbaikan besar selesai?',
        options: [
          { id: 'a', label: 'Untuk memverifikasi secara objektif bahwa gejala dan downtime tidak kambuh di kondisi operasi normal', feedback: 'Tepat! Verifikasi pasca perbaikan menutup siklus pembelajaran.' },
          { id: 'b', label: 'Untuk menggantikan kebutuhan Preventive Maintenance bulanan', feedback: 'Kurang tepat. Follow-up H+7 melengkapi, bukan menggantikan jadwal PM.' },
          { id: 'c', label: 'Hanya sebagai formalitas tanda tangan laporan', feedback: 'Kurang tepat. Tujuannya mencegah kegagalan berulang.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Gunakan struktur 5W1H pada Machine History Log agar catatan faktual, singkat, dan mudah dicari kembali.',
    'Handover shift yang jelas mencegah informasi mesin dalam pantauan hilang saat pergantian jadwal.',
    'Follow-up H+7 membuktikan secara objektif apakah perbaikan benar-benar tuntas.',
  ],
  knowledgePreview: [
    {
      kind: 'Skenario PE',
      question: 'Apa saja elemen minimal dalam entri Machine History Log agar berguna untuk analisis bulan depan?',
      hint: 'Asset ID, waktu mulai–selesai (durasi), gejala spesifik, komponen/tindakan, dan rencana cek ulang.',
    },
  ],
};

export default content;

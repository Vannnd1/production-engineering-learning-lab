import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-02',
  lessonType: 'process',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'production-monitoring-board',
  diagramCaption:
    'Papan pantau Hour-by-Hour dan indikator visual Andon membantu tim mendeteksi deviasi lebih cepat sebelum kerugian menumpuk di akhir shift.',
  tldr: [
    'Monitoring berarti melihat dan mencatat kondisi nyata; Control berarti merespons penyimpangan lewat eskalasi hingga proses pulih.',
    'Papan Hour-by-Hour dan lampu Andon (hijau/kuning/merah) menciptakan umpan balik cepat setiap jam, bukan menunggu akhir shift.',
    'Budaya lapor cepat tanpa menyalahkan (blameless) membuat masalah kecil cepat tertolong sebelum berubah menjadi breakdown besar.',
  ],
  analogy: {
    title: 'Melihat GPS Tiap 10 Menit',
    text: 'Saat berkendara menuju kota sebelah dengan target tiba jam 17.00, Anda mengecek peta secara berkala untuk tahu macet sejak awal — bukan baru sadar terlambat saat jam sudah menunjukkan pukul 17.00.',
  },
  objectives: [
    'Membedakan aktivitas Monitoring (memantau status) dan Control (mengambil tindakan koreksi).',
    'Memahami fungsi papan output per jam (hour-by-hour board) dan arti warna sinyal Andon.',
    'Menjelaskan alur eskalasi berjenjang ketika target per jam mulai menyimpang.',
  ],
  introduction: [
    'Mengetahui bahwa shift meleset 80 unit saat bel pulang berbunyi sudah terlambat — tidak ada lagi waktu memulihkan produksi di shift tersebut. Pemantauan produksi yang baik menghadirkan visibilitas tiap jam agar tim masih punya ruang bertindak.',
    'Namun memantau saja tidak cukup. Papan monitoring yang rapi tapi penuh angka merah tanpa ada tindak lanjut hanya menjadi aktivitas "report only" yang tidak memperbaiki kinerja lini.',
  ],
  glossary: [
    {
      term: 'Hour-by-Hour Board',
      idMeaning: 'Papan pantau visual yang mencatat target, aktual, kumulatif, dan alasan penyimpangan pada setiap jam kerja.',
      example: 'Pada jam ke-3 tertulis Target 65, Aktual 48, Selisih −17, Alasan: minor stop conveyor.',
    },
    {
      term: 'Andon',
      idMeaning: 'Sistem sinyal visual atau suara di area lini untuk menunjukkan status operasi dan meminta bantuan cepat.',
      example: 'Hijau = normal; Kuning = butuh bantuan leader/material; Merah = lini berhenti butuh tindakan segera.',
    },
    {
      term: 'Escalation Flow',
      idMeaning: 'Urutan resmi siapa yang harus dihubungi bila gangguan tidak selesai dalam batas waktu tertentu.',
      example: 'Operator → Leader Lini → Teknisi Maintenance / PE → Supervisor.',
    },
    {
      term: 'Fast Feedback Loop',
      idMeaning: 'Siklus pendek dari munculnya masalah, deteksi, hingga respons koreksi di shift yang sama.',
      example: 'Gangguan jam ke-2 langsung dieskalasi pada jam ke-2 sehingga tidak berulang sampai jam ke-8.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Monitoring vs Control di Lantai Produksi',
      paragraphs: ['Keduanya harus berjalan berpasangan; monitoring tanpa respons tidak pernah menutup deviasi.'],
      comparisonTable: {
        headers: ['Aspek', 'Monitoring', 'Control'],
        rows: [
          ['Pertanyaan Inti', 'Apa yang sedang terjadi sekarang?', 'Apa tindakan yang harus segera diambil?'],
          ['Aktivitas', 'Mencatat output, melihat lampu Andon, cek tren', 'Eskalasi ke PIC, koordinasi solusi, verifikasi pulih'],
          ['Keluaran', 'Status lini yang transparan dan akurat', 'Proses kembali ke irama target'],
        ],
      },
    },
    {
      heading: 'Arti Praktis Sinyal Visual Andon',
      paragraphs: ['Setiap pabrik dapat memiliki aturan warna detail berbeda, tetapi logika umumnya seragam:'],
      bullets: [
        'Hijau (Normal): proses berjalan sesuai irama target tanpa kendala berarti.',
        'Kuning (Warning): ada gejala melambat, stok material menipis, atau butuh bantuan leader sambil lini tetap berjalan.',
        'Merah (Stop): lini atau stasiun berhenti karena gangguan mesin, mutu, atau keselamatan — butuh respons segera.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Catat Status Setiap Jam',
      input: 'Output aktual dari stasiun akhir atau HMI',
      process: 'Bandingkan aktual vs target per jam pada papan monitoring dan tulis singkat alasan jika meleset.',
      output: 'Visibilitas status dan selisih jam berjalan.',
    },
    {
      step: '2',
      title: 'Picu Sinyal & Eskalasi',
      input: 'Warna kuning/merah atau deviasi melewati batas wajar',
      process: 'Segera hubungi PIC sesuai alur eskalasi (leader, maintenance, QC, atau logistik material).',
      output: 'Tim berwenang tiba lebih cepat.',
    },
    {
      step: '3',
      title: 'Verifikasi Pemulihan pada Jam Berikutnya',
      input: 'Tindakan koreksi selesai dilakukan',
      process: 'Pantau apakah output jam berikutnya kembali mengikuti target serta catat status penutupan isu.',
      output: 'Loop kontrol tertutup dengan bukti.',
    },
  ],
  qualityCheckpoints: [
    {
      stage: 'Pengisian Papan Per Jam',
      check: 'Ketepatan waktu pengisian dan alasan deviasi',
      standard: 'Diisi setiap jam berjalan; setiap angka di bawah target memiliki catatan alasan faktual',
    },
    {
      stage: 'Respons Andon / Deviasi',
      check: 'Kejelasan PIC dan batas waktu tindak lanjut',
      standard: 'Setiap anomali berulang memiliki PIC yang jelas dan waktu cek ulang tercatat',
    },
  ],
  machines: [
    {
      name: 'Papan Hour-by-Hour & Andon (Umum)',
      function: 'Menampilkan target vs aktual secara transparan agar masalah terlihat dalam hitungan detik.',
      principle: 'Visual management: mempermudah seluruh tim membaca kondisi tanpa harus membuka spreadsheet tebal.',
      components: ['Kolom target & aktual per jam', 'Angka kumulatif', 'Catatan gangguan', 'Sinyal lampu Andon'],
      inputOutput: 'Input: hasil per jam & status stasiun → Output: eskalasi dan respons cepat tim.',
      considerations: 'Warna merah di papan adalah tanda sistem meminta bantuan, bukan alasan untuk menyalahkan operator.',
    },
  ],
  industrialApplication: [
    'Briefing berdiri singkat (5–10 menit) di depan papan Hour-by-Hour untuk menyelaraskan prioritas shift.',
    'Menelusuri jam tertentu yang selalu merah selama beberapa hari berturut-turut (mis. pola kekurangan material menjelang istirahat).',
    'Mengukur waktu tunggu respons sejak Andon menyala hingga PIC tiba di lokasi.',
  ],
  panasonicContext: {
    generalNote:
      'Konsep Andon, papan Hour-by-Hour, dan visual management merupakan teori manajemen operasi umum. Aturan ambang eskalasi spesifik mengikuti SOP masing-masing pabrik.',
  },
  defects: [
    {
      name: 'Monitoring "Report Only" Tanpa Tindak Lanjut',
      appearance: 'Angka merah berulang di jam yang sama selama beberapa hari tanpa perubahan kondisi.',
      causes: 'Tidak ada PIC tindak lanjut atau tim takut melaporkan kondisi nyata.',
      impact: 'Tim kehilangan kepercayaan pada papan pantau dan kerugian produksi terus terulang.',
      inspection: 'Tinjau persentase isu merah pada papan yang memiliki PIC dan status verifikasi.',
      prevention: 'Pastikan setiap anomali berulang ditindaklanjuti dalam rapat harian dan di-close setelah terverifikasi.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'PE memastikan papan monitoring benar-benar menjadi alat kontrol: bukan sekadar tempat mencatat angka bagus, melainkan pemicu respons cepat berbasis fakta.',
    pillars: [
      { label: 'See–Act–Verify', insight: 'Tutup selalu lingkaran dari deteksi deviasi hingga verifikasi jam berikutnya.' },
      { label: 'Blameless Culture', insight: 'Melaporkan angka merah lebih awal jauh lebih baik daripada menyembunyikannya.' },
      { label: 'Track Response Time', insight: 'Catat jeda waktu antara munculnya gangguan dan tibanya bantuan.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Jam ke-6 Selalu Tertinggal Tiga Hari Berturut-turut',
      situation: 'Papan Hour-by-Hour menunjukkan output jam ke-6 selalu di bawah target 15 unit selama tiga hari berturut-turut dengan catatan "tunggu komponen kecil".',
      steps: [
        'Kumpulkan bukti tanggal, jam kejadian, dan jumlah kekurangan dari papan tiga hari terakhir.',
        'Konfirmasi dengan leader lini kapan pengisian ulang komponen biasanya dilakukan.',
        'Sampaikan pola berulang tersebut ke pembimbing dan tim material agar jadwal suplai dimajukan sebelum jam ke-6.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Membaca Papan Pantau & Eskalasi',
    instruction: 'Jawab dua pertanyaan singkat berikut terkait pemantauan harian.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-02-p1',
        prompt: 'Sebuah papan Hour-by-Hour terisi rapi setiap jam, tetapi setiap ada kotak merah tidak pernah ada PIC yang datang menindaklanjuti. Kondisi ini disebut?',
        options: [
          { id: 'a', label: 'Baru menjalankan Monitoring, belum menjalankan Control', feedback: 'Tepat! Control membutuhkan eskalasi, tindakan koreksi, dan verifikasi agar output kembali normal.' },
          { id: 'b', label: 'Sudah mencapai Closed-Loop Control sempurna', feedback: 'Kurang tepat. Tanpa respons koreksi, lingkaran kontrol belum tertutup.' },
          { id: 'c', label: 'Bukti bahwa jadwal Preventive Maintenance sudah optimal', feedback: 'Kurang tepat. Papan merah berulang justru menandakan ada masalah yang belum tertangani.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-02-p2',
        prompt: 'Mengapa budaya "takut menuliskan angka merah" di papan monitoring sangat merugikan lini?',
        options: [
          { id: 'a', label: 'Karena tinta papan menjadi cepat habis', feedback: 'Kurang tepat. Alasannya terkait keterbukaan data masalah.' },
          { id: 'b', label: 'Karena masalah tersembunyi sehingga tidak pernah mendapat perbaikan dan terus membocorkan efisiensi', feedback: 'Tepat! Visibilitas jujur adalah syarat utama agar tim bisa membantu memperbaiki akar masalah.' },
          { id: 'c', label: 'Karena laporan akhir shift otomatis akan berubah menjadi nol', feedback: 'Kurang tepat. Angka tetap meleset hanya saja tidak terlacak penyebabnya.' },
        ],
        correctOptionId: 'b',
      },
    ],
  },
  takeaways: [
    'Monitoring melihat kondisi nyata; Control merespons penyimpangan hingga pulih.',
    'Pemantauan per jam dengan papan Hour-by-Hour dan Andon mencegah kerugian menumpuk di akhir shift.',
    'Setiap deviasi merah wajib disertai catatan alasan singkat, PIC, dan verifikasi jam berikutnya.',
  ],
  knowledgePreview: [
    {
      kind: 'Skenario PE',
      question: 'Mengapa pemantauan per jam jauh lebih efektif dibanding rekap tunggal di akhir shift?',
      hint: 'Umpan balik cepat memungkinkan leader dan teknisi bertindak di shift yang sama.',
    },
  ],
};

export default content;

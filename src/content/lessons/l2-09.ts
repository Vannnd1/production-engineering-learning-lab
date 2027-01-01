import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-09',
  lessonType: 'conceptual',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-plcopen', 'ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
  diagramKey: 'automation-layers',
  diagramCaption:
    'Peta 3 lapisan otomasi pabrik: Field Layer (sensor/aktuator) ↔ Control Layer (PLC/VFD) ↔ Monitoring Layer (HMI/SCADA/MES) serta perbandingan Open vs Closed-Loop.',
  visualGallery: [
    {
      key: 'automation-layers',
      label: '3 Lapisan Otomasi',
      caption:
        'Bagaimana perangkat lantai mesin terhubung ke logika pengendali hingga layar pemantauan manajemen.',
    },
  ],
  tldr: [
    'Otomasi menyatukan seluruh komponen (motor, fluida, sensor, PLC, HMI) dalam 3 lapisan rapi: Field Layer → Control Layer → Monitoring Layer.',
    'Kendali Open-Loop menjalankan perintah berdasar waktu/urutan saja tanpa mengecek hasil; kendali Closed-Loop membaca umpan balik sensor (feedback) lalu mengoreksi output secara otomatis.',
    'Gangguan pada lapisan bawah (mis. sensor kotor atau salah hitung) selalu merambat merusak akurasi data pada dashboard di lapisan atas.',
  ],
  analogy: {
    title: 'AC Ruangan & Cruise Control',
    text: 'Kipas angin bertimer itu Open-Loop: menyala 10 menit tanpa peduli kamar sudah dingin atau masih gerah. AC ruangan bersuhu otomatis itu Closed-Loop: sensor terus mengecek suhu aktual lalu menyesuaikan kerja pendingin sampai tepat di 22°C!',
  },
  objectives: [
    'Memetakan perangkat lantai produksi ke dalam 3 lapisan otomasi (Field, Control, Monitoring).',
    'Membedakan sistem kendali Open-Loop dan Closed-Loop beserta contoh nyatanya di pabrik.',
    'Menjelaskan bagaimana aliran data sensor naik menjadi informasi kinerja produksi.',
    'Mengenali risiko ketidaksesuaian antara kondisi fisik lapangan dan data monitoring.',
  ],
  introduction: [
    'Sekarang Anda sudah mengenal motor listrik, sistem fluida, sensor, PLC, dan HMI sebagai potongan puzzle terpisah. Materi konseptual ini menyatukan semuanya menjadi gambaran arsitektur otomasi industri yang utuh.',
  ],
  glossary: [
    {
      term: 'Field Layer (Lapisan Lapangan)',
      idMeaning:
        'Lapisan paling bawah berisi sensor, tombol, motor, silinder, dan katup yang berinteraksi langsung dengan material fisik.',
      example:
        'Sensor photoelectric penghitung dus dan silinder stopper di atas konveyor.',
    },
    {
      term: 'Control Layer (Lapisan Kendali)',
      idMeaning:
        'Lapisan pengambil keputusan real-time (PLC, VFD, safety relay) yang memproses sinyal dari lapangan.',
      example:
        'PLC mengevaluasi interlock dan mengatur kapan solenoid aktif dalam milidetik.',
    },
    {
      term: 'Monitoring Layer (Lapisan Pantau)',
      idMeaning:
        'Lapisan visualisasi & pencatatan (HMI, Andon, SCADA, dashboard produksi) untuk operator dan manajemen.',
      example:
        'Menampilkan angka output harian, tren OEE, dan riwayat alarm.',
    },
    {
      term: 'Open-Loop vs Closed-Loop',
      idMeaning:
        'Open-loop memberi perintah tanpa umpan balik hasil; Closed-loop memakai feedback sensor untuk membandingkan hasil aktual terhadap target (setpoint).',
      example:
        'Heater dengan sensor suhu termokopel (closed-loop) menjaga suhu pemanasan plastik tetap stabil.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Tiga Lapisan Arsitektur Otomasi Sederhana',
      paragraphs: [
        'Tidak perlu langsung menghafal seluruh piramida pabrik yang rumit — kuasai 3 lapisan inti ini untuk melacak di mana masalah berada:',
      ],
      comparisonTable: {
        headers: ['Lapisan', 'Isi Perangkat Utama', 'Peran di Pabrik'],
        rows: [
          ['1. Field Layer', 'Sensor, tombol, motor, silinder, katup', 'Berinteraksi langsung dengan produk fisik'],
          ['2. Control Layer', 'PLC, VFD, relay, safety controller', 'Menjalankan urutan logika & proteksi dalam milidetik'],
          ['3. Monitoring Layer', 'HMI, Andon, SCADA / MES dashboard', 'Menyajikan status, alarm log, & data evaluasi produksi'],
        ],
      },
    },
    {
      heading: 'Mengapa Proses Kritis Membutuhkan Closed-Loop?',
      paragraphs: [
        'Pada sistem open-loop berbasis timer semata, perubahan beban atau tekanan udara langsung membuat hasil melenceng (mis. langkah berikut terlanjur jalan sebelum penjepit menutup penuh).',
        'Sistem closed-loop menutup celah tersebut: sensor mengonfirmasi kondisi aktual (suhu, tekanan, atau posisi ujung silinder) sehingga pengendali selalu menyesuaikan atau menunggu sampai target tercapai.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Sinyal dari Field Layer',
      input: 'Kondisi fisik material dan mesin',
      process: 'Sensor membaca posisi, jumlah, atau suhu lalu mengirim sinyal listrik.',
      output: 'Data mentah masuk ke lapisan kendali.',
    },
    {
      step: '2',
      title: 'Keputusan di Control Layer',
      input: 'Data sensor + aturan logika/setpoint',
      process: 'PLC membandingkan kondisi aktual dengan syarat target dan mengaktifkan aktuator.',
      output: 'Aksi terkendali di lapangan & pembaruan memori status.',
    },
    {
      step: '3',
      title: 'Informasi di Monitoring Layer',
      input: 'Status, alarm, dan hitungan siklus',
      process: 'HMI/dashboard merangkum data menjadi angka dan grafik siap baca.',
      output: 'Visibilitas bagi operator, teknisi, dan PE.',
    },
  ],
  machines: [],
  industrialApplication: [
    'Mengintegrasikan sensor suhu heater (closed-loop) agar proses pemanasan stabil meski suhu ruangan berubah.',
    'Menghubungkan counter output dan kode alarm dari banyak stasiun ke satu layar pemantauan lini.',
    'Mempermudah PE menelusuri apakah anomali angka berasal dari perangkat lapangan, logika, atau sistem pelaporan.',
  ],
  panasonicContext: {
    generalNote:
      'Kerangka 3 lapisan otomasi dan kendali open-loop vs closed-loop mengacu pada teori otomasi industri umum (PLCopen, Siemens SCE, Rockwell).',
    limitationNote:
      'Tidak mengasumsikan konfigurasi jaringan pabrik, SCADA, atau sistem MES aktual di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Data Monitoring Tidak Cocok dengan Fisik Lapangan',
      appearance: 'Angka output di layar dashboard berbeda dengan hitungan aktual unit di ujung lini.',
      causes: 'Sensor menghitung ganda di Field Layer, koneksi terputus, atau reset counter tidak selaras jam shift.',
      impact: 'Evaluasi efisiensi, KPI, dan laporan shift menjadi keliru.',
      inspection: 'Lakukan pencocokan silang (rekonsiliasi) sampel hitungan fisik terhadap tampilan layar.',
      prevention: 'Verifikasi berkala akurasi sensor dan aturan reset data pergantian shift.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Semakin bagus visualisasi dashboard di Monitoring Layer, tetap tidak berguna jika data dari Field Layer kotor. Selalu telusuri integritas data dari bawah ke atas.',
    coreQuestions: {
      howItWorks: 'Field Layer mengumpulkan kondisi fisik, Control Layer mengeksekusi logika (idealnya closed-loop untuk proses kritis), dan Monitoring Layer memvisualisasikan data.',
      potentialIssues: 'Open-loop gagal menghadapi variasi beban, atau kesalahan sensor di bawah merusak angka laporan di atas.',
      howPeEvaluates: 'Merekonsiliasi data dashboard terhadap observasi fisik dan memisahkan masalah perangkat keras vs logika vs pencatatan.',
    },
    pillars: [
      { label: 'End-to-End Trace', insight: 'Pahami jalur data dari sensor fisik hingga grafik laporan.' },
      { label: 'Closed-Loop Stability', insight: 'Umpan balik sensor menjaga mutu tetap konsisten meski kondisi berubah.' },
      { label: 'Garbage In, Garbage Out', insight: 'Validasi sensor wajib dilakukan sebelum mempercayai angka dashboard.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Angka Dashboard Berbeda dengan Laporan Gudang',
      situation:
        'Dashboard Monitoring menunjukkan 430 unit selesai, sedangkan gudang barang jadi hanya menerima 418 unit.',
      steps: [
        'Cek apakah selisih 12 unit tertahan secara fisik di area inspeksi atau rework.',
        'Periksa di Field Layer apakah sensor penghitung di ujung lini mengalami double-count.',
        'Catat penyebab selisih tersebut sebelum data digunakan dalam laporan KPI harian.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Arsitektur Otomasi & Loop Kendali',
    instruction: 'Pilih jawaban terbaik terkait lapisan otomasi dan kendali umpan balik.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-09-p1',
        prompt: 'Apa perbedaan paling mendasar antara sistem kendali Open-Loop dan Closed-Loop?',
        options: [
          {
            id: 'a',
            label: 'Closed-Loop memakai umpan balik sensor untuk membandingkan hasil aktual dengan target dan mengoreksi output; Open-Loop tidak',
            feedback: 'Benar! Feedback sensor memungkinkan sistem closed-loop menjaga konsistensi walau ada gangguan atau perubahan beban.',
          },
          {
            id: 'b',
            label: 'Open-Loop selalu menggunakan PLC mahal, sedangkan Closed-Loop murni manual',
            feedback: 'Kurang tepat. Justru closed-loop membutuhkan sensor umpan balik dan pengendali yang memproses koreksi.',
          },
          {
            id: 'c',
            label: 'Closed-Loop hanya dipakai untuk lampu penerangan ruangan',
            feedback: 'Kurang tepat. Closed-loop dipakai luas di kontrol suhu, tekanan, kecepatan, dan posisi industri.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-09-p2',
        prompt:
          'Dalam arsitektur 3 lapisan otomasi, berada di lapisan manakah sensor photoelectric, motor konveyor, dan silinder pneumatik?',
        options: [
          {
            id: 'a',
            label: 'Monitoring Layer',
            feedback: 'Kurang tepat. Monitoring Layer berisi HMI, Andon, dan dashboard pelaporan.',
          },
          {
            id: 'b',
            label: 'Control Layer',
            feedback: 'Kurang tepat. Control Layer berisi PLC, VFD, dan relay pengendali.',
          },
          {
            id: 'c',
            label: 'Field Layer',
            feedback: 'Tepat! Semua perangkat yang berinteraksi langsung dengan material fisik berada di Field Layer.',
          },
        ],
        correctOptionId: 'c',
      },
    ],
  },
  takeaways: [
    'Arsitektur otomasi terdiri atas Field Layer (sensor/aktuator) → Control Layer (PLC/VFD) → Monitoring Layer (HMI/dashboard).',
    'Open-Loop berjalan tanpa mengecek hasil; Closed-Loop memakai feedback sensor agar proses tetap akurat di target.',
    'Akurasi dashboard selalu bergantung pada kualitas sinyal yang dihasilkan perangkat di Field Layer.',
    'Pemetaan 3 lapisan mempercepat pelacakan apakah masalah ada di perangkat keras, logika, atau sistem laporan.',
  ],
};

export default content;

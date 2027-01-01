import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l2-07',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-plcopen', 'ref-siemens-sce', 'ref-rockwell-lit', 'ref-general-theory'],
  diagramKey: 'plc-scan-cycle',
  diagramCaption:
    'Visualisasi interaktif PLC Scan Cycle: klik tombol input untuk melihat siklus Read Input → Execute Logic → Update Output pada Ladder Diagram.',
  visualGallery: [
    {
      key: 'plc-scan-cycle',
      label: 'Arsitektur & Scan Cycle PLC',
      caption:
        'CPU PLC membaca tabel input, mengevaluasi logika Ladder (seri = AND, paralel = OR), lalu memperbarui output secara berulang dalam milidetik.',
    },
  ],
  relatedLab: {
    label: 'LAB-02 Simulator Konveyor & PLC',
    to: '/interactive-lab/conveyor-plc',
    description:
      'Uji langsung perubahan tombol Start, sensor part, dan E-Stop pada logika PLC konveyor.',
  },
  tldr: [
    'PLC (Programmable Logic Controller) adalah komputer industri super tangguh yang menjalankan urutan otomatis mesin secara deterministik 24 jam.',
    'Satu siklus scan PLC selalu berurutan: Baca Input → Eksekusi Logika → Update Output — berulang tiap beberapa milidetik.',
    'Standar internasional IEC 61131-3 mendefinisikan bahasa lintas merek seperti Ladder Diagram (seri = AND, paralel = OR, NC = fail-safe untuk Stop/E-Stop).',
  ],
  analogy: {
    title: 'Loop while(true) di Pemrograman',
    text: 'Buat mahasiswa Informatika, PLC sangat mudah dibayangkan: ia seperti mikrokontroler kelas pabrik yang terus menjalankan `while(true) { readInputs(); runLogic(); writeOutputs(); }` secara stabil meski terkena panas, debu, dan getaran lantai produksi.',
  },
  objectives: [
    'Menjelaskan 3 tahap inti PLC Scan Cycle secara berurutan.',
    'Membaca logika dasar Ladder Diagram (kontak seri = AND, paralel = OR, NO vs NC).',
    'Mengenali bahasa pemrograman PLC standar internasional IEC 61131-3.',
    'Memahami batas wewenang PE Intern terhadap modifikasi program PLC.',
  ],
  introduction: [
    'Dulu pabrik mengatur urutan mesin memakai ratusan kabel dan relay fisik — mengubah satu langkah saja bisa membongkar panel seharian. Sekarang PLC menyederhanakan semuanya: logika kendali disimpan di program sehingga jauh lebih rapi, cepat dilacak, dan mudah dikembangkan.',
  ],
  glossary: [
    {
      term: 'PLC Scan Cycle',
      idMeaning:
        'Putaran kerja CPU PLC yang berulang dalam milidetik: baca semua input → eksekusi logika program → perbarui semua output.',
      example:
        'Karena berjalan dalam milidetik, respon mesin terhadap sensor terasa seketika.',
    },
    {
      term: 'Ladder Diagram (LD)',
      idMeaning:
        'Bahasa grafis PLC menyerupai rangkaian saklar listrik: kontak seri berarti logika AND, cabang paralel berarti logika OR.',
      example:
        'Motor jalan HANYA JIKA (Tombol Start = ON) AND (Sensor Part = ADA) AND (E-Stop = Aman).',
    },
    {
      term: 'NO vs NC Contact',
      idMeaning:
        'NO (Normally Open) mengalirkan sinyal saat aktif; NC (Normally Closed) memutus sinyal saat aktif (dipakai untuk Stop/E-Stop).',
      example:
        'Jika kabel E-Stop putus, rangkaian NC otomatis memutus sinyal sehingga mesin berhenti aman (fail-safe).',
    },
    {
      term: 'IEC 61131-3',
      idMeaning:
        'Standar internasional bahasa pemrograman PLC yang netral-merek (LD, FBD, ST, SFC).',
      example:
        'Konsep yang dipelajari pada satu merek PLC tetap relevan di merek lainnya.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Bahasa Pemrograman Standar PLC (IEC 61131-3)',
      paragraphs: [
        'PLCopen dan standar IEC 61131-3 menyediakan beberapa gaya pemrograman agar teknisi listrik maupun programmer sama-sama mudah bekerja:',
      ],
      bullets: [
        'Ladder Diagram (LD): paling populer di lantai pabrik karena mudah dipantau online saat troubleshooting.',
        'Function Block Diagram (FBD): menghubungkan blok fungsi (timer, counter, PID) secara visual.',
        'Structured Text (ST): bahasa teks mirip Pascal/C untuk perhitungan dan pengolahan data kompleks.',
        'Sequential Function Chart (SFC): memetakan mesin yang berjalan langkah demi langkah (step-by-step).',
      ],
    },
    {
      heading: 'Mengapa Mesin Sering "Tidak Mau Start" Meski Sehat?',
      paragraphs: [
        'Di Ladder Diagram, syarat keselamatan dan kesiapan mesin disusun seri (logika AND). Bila satu saja syarat input bernilai FALSE (misal pintu guard belum rapat atau silinder belum mundur penuh), arus logika terputus sehingga output tetap OFF. Inilah yang disebut interlock hold.',
        'Karena sebagian besar kasus berasal dari perangkat lapangan (sensor/tombol/kabel), langkah pertama adalah mengecek syarat input fisik bersama operator — bukan langsung mencurigai CPU PLC rusak.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Baca Input (Input Scan)',
      input: 'Sinyal 24V dari sensor, limit switch, & tombol',
      process: 'PLC menyalin kondisi seluruh input (ON/OFF) ke memori tabel input secara serentak.',
      output: 'Snapshot kondisi lapangan yang konsisten untuk 1 scan.',
    },
    {
      step: '2',
      title: 'Eksekusi Logika (Program Execution)',
      input: 'Tabel input + program Ladder/ST/FBD',
      process: 'CPU mengevaluasi setiap baris logika dari atas ke bawah.',
      output: 'Keputusan ON/OFF disimpan ke tabel memori output.',
    },
    {
      step: '3',
      title: 'Update Output (Output Scan)',
      input: 'Tabel memori output',
      process: 'Modul output mengirim sinyal ke contactor motor, solenoid katup, atau lampu indikator.',
      output: 'Aktuator bergerak sesuai keputusan logika.',
    },
  ],
  machines: [
    {
      name: 'Unit PLC Industri (Netral-Merek)',
      function: 'Menjadi otak pengatur urutan kerja, timer/counter, dan interlock keselamatan mesin.',
      principle: 'Eksekusi siklik deterministik: Baca Input → Eksekusi Logika → Update Output.',
      components: ['Power supply', 'CPU', 'Modul Input', 'Modul Output', 'Port komunikasi ke HMI'],
      inputOutput: 'Input: sinyal tombol & sensor → Output: perintah aktuator & status HMI.',
      considerations: 'Modifikasi program PLC hanya boleh dilakukan engineer otomasi berwenang melalui prosedur resmi.',
    },
  ],
  industrialApplication: [
    'Mengatur urutan otomatis stopper, penjepit (clamp), pemrosesan, dan pelepasan unit di konveyor.',
    'Menjalankan penguncian interlock keselamatan agar mesin tidak jalan saat guard terbuka.',
    'Menghitung output siklus dan mengirim kode alarm real-time menuju layar HMI.',
  ],
  panasonicContext: {
    generalNote:
      'Konsep Scan Cycle dan bahasa pemrograman merujuk pada standar terbuka IEC 61131-3 (PLCopen), Siemens SCE, dan Rockwell Literature Library.',
    limitationNote:
      'Tidak menyatakan merek PLC atau perangkat lunak pemrograman tertentu yang digunakan di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Interlock Hold (Mesin Diam Menunggu Syarat Input)',
      appearance: 'Mesin tampak normal tanpa bunyi kerusakan, namun tidak mau memulai siklus berikutnya saat tombol Start ditekan.',
      causes: 'Satu kontak syarat seri (mis. sensor posisi silinder, pintu guard, atau tekanan FRL) belum bernilai TRUE.',
      impact: 'Downtime sementara yang bisa memakan waktu lama jika operator tidak tahu syarat mana yang kurang.',
      inspection: 'Baca pesan syarat/alarm pada layar HMI bersama operator tanpa membuka panel PLC.',
      prevention: 'Rancang pesan HMI yang eksplisit menyebut input atau sensor mana yang belum terpenuhi.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'PE Intern tidak bertugas mengubah program PLC, tetapi memahami logika Input → Logika → Output membuat Anda cepat membaca akar henti dan berkomunikasi jernih dengan tim otomasi.',
    coreQuestions: {
      howItWorks: 'PLC mengulang 3 langkah cepat: baca input sensor, jalankan logika program, lalu kirim perintah ke output aktuator.',
      potentialIssues: 'Syarat input interlock bernilai FALSE, timeout menunggu sensor, atau kabel tombol putus.',
      howPeEvaluates: 'Mencatat urutan lampu/alarm HMI yang muncul sebelum henti dan menyerahkan temuan faktual ke engineer otomasi.',
    },
    pillars: [
      { label: 'Deterministic Logic', insight: 'Jika output mati, selalu ada satu syarat logika di hulu yang bernilai salah.' },
      { label: 'Fail-Safe NC', insight: 'Stop dan E-Stop memakai kontak NC agar kabel putus otomatis menghentikan mesin.' },
      { label: 'Change Control', insight: 'Dilarang mengubah program PLC sembarangan karena menyangkut keselamatan.' },
    ],
    scenario: {
      title: 'Kasus Lapangan: Mesin Tidak Mau Start Setelah Istirahat',
      situation:
        'Operator menekan tombol hijau Start setelah jam istirahat, tetapi konveyor sama sekali tidak bergerak.',
      steps: [
        'Berpikir seperti logika AND di Ladder: semua syarat aman harus bernilai TRUE sekaligus.',
        'Periksa 3 syarat umum bersama operator dari zona aman: tombol E-Stop sudah dilepas, pintu guard tertutup rapat, dan tekanan FRL di zona hijau.',
        'Baca pesan pada layar HMI untuk melihat input mana yang masih FALSE.',
        'Catat temuan dan eskalasikan ke teknisi berwenang — jangan membuka panel PLC atau mem-bypass sensor.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terpandu: Dasar PLC & Ladder Logic',
    instruction: 'Pilih jawaban terbaik berdasarkan siklus scan PLC dan logika kontak.',
    steps: [
      {
        kind: 'choice',
        id: 'l2-07-p1',
        prompt:
          'Pada Ladder Diagram, dua kontak input (Sensor Part dan Guard Closed) dipasang sejajar satu baris (seri) sebelum koil motor. Artinya?',
        options: [
          {
            id: 'a',
            label: 'Logika AND — motor hanya menyala jika KEDUA syarat aktif bersamaan',
            feedback: 'Benar! Kontak seri dalam Ladder Diagram membentuk gerbang logika AND.',
          },
          {
            id: 'b',
            label: 'Logika OR — motor menyala cukup jika salah satu aktif',
            feedback: 'Kurang tepat. Logika OR digambarkan dengan cabang paralel, bukan seri.',
          },
          {
            id: 'c',
            label: 'Motor akan selalu menyala tanpa syarat',
            feedback: 'Kurang tepat. Setiap kontak seri harus terpenuhi agar arus logika mencapai koil output.',
          },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l2-07-p2',
        prompt:
          'Mengapa tombol Emergency Stop (E-Stop) memakai rangkaian Normally Closed (NC) dibanding Normally Open (NO)?',
        options: [
          {
            id: 'a',
            label: 'Agar bersifat fail-safe: jika kabel putus atau tombol ditekan, sinyal langsung terputus dan mesin berhenti aman',
            feedback: 'Tepat! Prinsip fail-safe memastikan gangguan kabel tidak pernah membuat tombol darurat gagal menghentikan mesin.',
          },
          {
            id: 'b',
            label: 'Agar warna tombol selalu lebih terang',
            feedback: 'Kurang tepat. Warna dan desain tombol bukan alasan pemilihan kontak NC.',
          },
          {
            id: 'c',
            label: 'Agar menghemat konsumsi listrik motor 50%',
            feedback: 'Kurang tepat. Rangkaian kontrol E-Stop berarus kecil dan tujuannya adalah keselamatan.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'PLC bekerja berulang dalam hitungan milidetik: Baca Input → Eksekusi Logika → Update Output.',
    'Dalam Ladder Diagram (IEC 61131-3), kontak seri = AND, cabang paralel = OR, dan E-Stop memakai kontak NC (fail-safe).',
    'Jika mesin mogok tanpa bunyi rusak, curigai satu syarat input sensor/interlock yang masih FALSE.',
    'Modifikasi program PLC adalah wewenang engineer otomasi resmi — PE Intern berfokus pada observasi fakta & alarm.',
  ],
};

export default content;

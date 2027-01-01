import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-10',
  lessonType: 'calculation',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'mtbf-mttr-timeline',
  diagramCaption:
    'Garis waktu operasi vs perbaikan menjelaskan arti langsung MTBF (jarak antar kerusakan) dan MTTR (durasi pemulihan).',
  inlineCalculator: 'mtbf-mttr',
  tldr: [
    'MTBF = Total Operating Time ÷ Jumlah Kegagalan (makin TINGGI makin andal); MTTR = Total Repair Time ÷ Jumlah Kegagalan (makin RENDAH makin cepat pulih).',
    'Ingat! Operating Time = Planned Time − Total Repair/Downtime — jangan langsung membagi Planned Time saat menghitung MTBF.',
    'Baca MTBF dan MTTR berpasangan bersama Downtime Rate dan PM Compliance untuk menentukan perbaikan keandalan vs pemulihan.',
  ],
  analogy: {
    title: 'Daya Tahan Tubuh vs Kecepatan Sembuh',
    text: 'MTBF adalah seberapa lama Anda sehat tanpa sakit (makin panjang makin bagus). MTTR adalah berapa lama Anda sembuh begitu jatuh sakit (makin singkat makin bagus). Keduanya menceritakan hal berbeda dan wajib dibaca bersama.',
  },
  objectives: [
    'Menghitung MTBF, MTTR, Downtime Rate, dan PM Compliance menggunakan satuan waktu yang konsisten.',
    'Membedakan penggunaan Planned Time vs Operating Time pada rumus MTBF.',
    'Menafsirkan pasangan tren MTBF dan MTTR untuk menentukan fokus perbaikan PE.',
  ],
  introduction: [
    'Tanpa angka, evaluasi perawatan mesin mudah terjebak opini seperti "mesin ini rasanya makin sering rusak". Empat KPI Maintenance berikut mengubah kesan subjektif tersebut menjadi ukuran objektif antarbulan dan antarmesin.',
    'Perhatikan baik-baik pembilang pada tiap rumus dan gunakan kalkulator interaktif di bawah untuk menguji berbagai skenario angka.',
  ],
  glossary: [
    {
      term: 'MTBF (Mean Time Between Failures)',
      idMeaning: 'Rata-rata waktu operasi produktif di antara dua kegagalan. Makin tinggi makin andal.',
      example: '192 jam operasi ÷ 4 kali gagal = 48,0 jam/kegagalan.',
    },
    {
      term: 'MTTR (Mean Time To Repair)',
      idMeaning: 'Rata-rata lama waktu perbaikan untuk memulihkan mesin dari gagal hingga siap operasi. Makin rendah makin baik.',
      example: '8 jam total perbaikan ÷ 4 kali gagal = 2,0 jam/kegagalan.',
    },
    {
      term: 'Downtime Rate (%)',
      idMeaning: 'Persentase waktu henti tak terencana terhadap total Planned Production Time.',
      example: '(8 jam ÷ 200 jam) × 100% = 4,0%.',
    },
    {
      term: 'PM Compliance (%)',
      idMeaning: 'Persentase tugas PM terjadwal yang selesai tepat waktu sesuai rencana.',
      example: '(17 ÷ 20) × 100% = 85,0%.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Cara Membaca Kombinasi MTBF dan MTTR',
      paragraphs: ['Satu angka saja bisa menyesatkan. Selalu pasangkan kedua metrik ini:'],
      comparisonTable: {
        headers: ['Pola KPI', 'Arti Kondisi', 'Fokus Perbaikan PE'],
        rows: [
          ['MTBF Rendah, MTTR Rendah', 'Cepat diperbaiki, tapi terlalu sering rusak', 'Lakukan RCA & perkuat kualitas PM untuk naikkan keandalan'],
          ['MTBF Tinggi, MTTR Tinggi', 'Jarang rusak, tapi sekali rusak lama pulih', 'Rapikan panduan diagnosis & stok suku cadang kritis'],
          ['MTBF Tinggi, MTTR Rendah', 'Jarang rusak dan cepat pulih', 'Pertahankan standar & bagikan praktik baik ke mesin lain'],
        ],
      },
    },
  ],
  formulas: [
    {
      name: 'Operating Time',
      expression: 'Planned Production Time − Total Repair / Downtime',
      variables: [
        'Planned Production Time: total waktu kerja mesin yang dijadwalkan',
        'Total Repair / Downtime: total durasi henti akibat kegagalan',
      ],
      unitNote: 'Samakan satuan (jam atau menit) sebelum mengurangkan.',
    },
    {
      name: 'MTBF (Mean Time Between Failures)',
      expression: 'Total Operating Time ÷ Jumlah Kegagalan',
      variables: [
        'Total Operating Time: waktu bersih mesin beroperasi',
        'Jumlah Kegagalan: frekuensi breakdown (n > 0)',
      ],
      unitNote: 'Satuan jam/kegagalan atau menit/kegagalan. Makin TINGGI makin andal.',
    },
    {
      name: 'MTTR (Mean Time To Repair)',
      expression: 'Total Repair Time ÷ Jumlah Kegagalan',
      variables: [
        'Total Repair Time: total waktu pemulihan seluruh kegagalan',
        'Jumlah Kegagalan: frekuensi breakdown (n > 0)',
      ],
      unitNote: 'Satuan jam/kegagalan atau menit/kegagalan. Makin RENDAH makin baik.',
    },
    {
      name: 'Downtime Rate (%)',
      expression: '(Unplanned Downtime ÷ Planned Production Time) × 100%',
      variables: ['Unplanned Downtime: total waktu henti tak terencana', 'Planned Production Time: waktu jadwal'],
      unitNote: 'Hasil dalam persen (%). Makin RENDAH makin baik.',
    },
    {
      name: 'PM Compliance (%)',
      expression: '(PM Selesai Tepat Waktu ÷ Total PM Terjadwal) × 100%',
      variables: ['PM Selesai Tepat Waktu: jumlah tugas PM yang tuntas sesuai jadwal', 'Total PM Terjadwal: rencana tugas PM'],
      unitNote: 'Hasil dalam persen (%). Makin dekat 100% makin disiplin.',
    },
  ],
  workedExample: {
    title: 'Contoh Terverifikasi: Bulan Operasi 200 Jam dengan 4 Kegagalan',
    given: [
      'Planned Production Time = 200 jam',
      'Jumlah kegagalan (breakdown) = 4 kali',
      'Total waktu perbaikan (repair time / unplanned downtime) = 8 jam',
      'PM terjadwal = 20 tugas; PM selesai tepat waktu = 17 tugas',
    ],
    steps: [
      'Operating Time = 200 − 8 = 192 jam (ingat: kurangkan waktu perbaikan dari waktu terencana!)',
      'MTBF = 192 ÷ 4 = 48,0 jam per kegagalan',
      'MTTR = 8 ÷ 4 = 2,0 jam per kegagalan (120 menit)',
      'Downtime Rate = (8 ÷ 200) × 100% = 4,0% (sehingga Availability = 96,0%)',
      'PM Compliance = (17 ÷ 20) × 100% = 85,0%',
    ],
    result: 'MTBF = 48 jam · MTTR = 2 jam · Downtime Rate = 4,0% · PM Compliance = 85,0%',
  },
  workflow: [],
  machines: [
    {
      name: 'Kartu Skor KPI Maintenance (Konseptual)',
      function: 'Merangkum keandalan dan kecepatan pemulihan mesin secara bulanan.',
      principle: 'Mengubah opini subjektif menjadi perbandingan angka yang dapat diaudit.',
      components: ['MTBF', 'MTTR', 'Downtime Rate', 'PM Compliance'],
      inputOutput: 'Input: log breakdown & jadwal PM → Output: prioritas peningkatan keandalan aset.',
      considerations: 'Target numerik spesifik tiap KPI berbeda di tiap industri; gunakan tren internal sebagai tolok ukur awal.',
    },
  ],
  industrialApplication: [
    'Membandingkan dua mesin sejenis untuk memilih mana yang butuh perbaikan keandalan (RCA) vs penguatan stok spare part.',
    'Melacak dampak perubahan jadwal PM terhadap tren MTBF selama beberapa bulan.',
    'Memastikan minor stop ikut tercatat agar nilai MTBF tidak tampak tinggi secara semu.',
  ],
  panasonicContext: {
    generalNote:
      'Rumus MTBF, MTTR, Downtime Rate, dan PM Compliance adalah standar teori rekayasa keandalan umum. Angka 200 jam / 4 gagal / 8 jam / 17 dari 20 PM bersifat sintetis untuk latihan.',
  },
  defects: [
    {
      name: 'Kesalahan Pembilang MTBF (Memakai Planned Time)',
      appearance: 'Menghitung MTBF = 200 ÷ 4 = 50 jam, bukan 192 ÷ 4 = 48 jam.',
      causes: 'Lupa mengurangkan total repair time (8 jam) dari Planned Time.',
      impact: 'MTBF tampak lebih tinggi dari kenyataan terutama saat downtime besar.',
      inspection: 'Selalu tulis baris Operating Time = Planned − Downtime sebelum membagi jumlah gagal.',
      prevention: 'Gunakan rumus otomatis di spreadsheet atau kalkulator MTBF/MTTR.',
      sourceLabel: 'General Manufacturing Theory',
    },
    {
      name: 'Menilai Perawatan Hanya dari MTTR',
      appearance: 'MTTR tampak sangat cepat (15 menit), tetapi mesin berhenti 20 kali seminggu.',
      causes: 'Mengabaikan tren MTBF dan frekuensi total kejadian.',
      impact: 'Tim terjebak memadamkan api kecil terus-menerus tanpa menghilangkan akar penyebab.',
      inspection: 'Selalu tampilkan grafik MTBF, MTTR, dan jumlah kegagalan secara berdampingan.',
      prevention: 'Review empat KPI sekaligus dalam evaluasi bulanan.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Ingat pasangan kompasnya: naikkan MTBF (jarang rusak) dan turunkan MTTR (cepat pulih), sambil menjaga disiplin PM Compliance.',
    pillars: [
      { label: 'MTBF ↑ = Reliability', insight: 'Rendah berarti fokus pada RCA dan efektivitas PM.' },
      { label: 'MTTR ↓ = Maintainability', insight: 'Tinggi berarti fokus pada panduan diagnosis dan ketersediaan spare part.' },
      { label: 'Consistent Units', insight: 'Selalu pastikan jam vs menit seragam sebelum membagi.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Membandingkan Mesin A dan Mesin B',
      situation: 'Dalam 200 jam rencana: Mesin A memiliki MTBF 100 jam & MTTR 4 jam; Mesin B memiliki MTBF 20 jam & MTTR 0,5 jam.',
      steps: [
        'Mesin A jarang rusak, tetapi setiap rusak butuh 4 jam → prioritaskan diagnosis cepat & stok suku cadang kritis (turunkan MTTR).',
        'Mesin B cepat diperbaiki (30 menit), tetapi terlalu sering rusak → prioritaskan RCA gangguan berulang & audit PM (naikkan MTBF).',
        'Sajikan rekomendasi berbeda tersebut sesuai karakteristik masing-masing mesin.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Hitung & Tafsir KPI Maintenance',
    instruction: 'Selesaikan perhitungan berikut berdasarkan contoh 200 jam dan kasus baru.',
    steps: [
      {
        kind: 'numeric',
        id: 'l4-10-n1',
        prompt: 'Sebuah mesin dijadwalkan beroperasi 200 jam, mengalami 4 kali breakdown dengan total waktu perbaikan 8 jam. Hitung MTBF mesin tersebut (dalam jam).',
        answer: 48,
        tolerance: 0.1,
        unit: 'jam',
        hint: 'Hitung dulu Operating Time = 200 − 8 = 192 jam, lalu bagi 4 kegagalan.',
        solution: [
          'Operating Time = 200 − 8 = 192 jam',
          'MTBF = 192 ÷ 4 = 48 jam per kegagalan',
        ],
      },
      {
        kind: 'numeric',
        id: 'l4-10-n2',
        prompt: 'Dari 20 jadwal PM bulan ini, 17 tugas selesai tepat waktu. Berapa PM Compliance mesin tersebut (dalam %)?',
        answer: 85,
        tolerance: 0.1,
        unit: '%',
        hint: 'Rumus: (PM tepat waktu ÷ PM terjadwal) × 100%.',
        solution: [
          'PM Compliance = (17 ÷ 20) × 100% = 85%',
        ],
      },
      {
        kind: 'choice',
        id: 'l4-10-c1',
        prompt: 'Jika suatu mesin memiliki MTBF rendah (sering rusak) tetapi MTTR sangat cepat (15 menit), apa fokus perbaikan PE yang paling tepat?',
        options: [
          { id: 'a', label: 'Lakukan RCA gangguan berulang dan tinjau kualitas PM untuk menaikkan MTBF', feedback: 'Tepat! Masalahnya ada pada keandalan (frekuensi gagal), bukan kecepatan pemulihan.' },
          { id: 'b', label: 'Minta teknisi bekerja dua kali lebih cepat agar MTTR menjadi 7 menit', feedback: 'Kurang tepat. Mengurangi beberapa menit tidak menghentikan pola kerusakan berulang.' },
          { id: 'c', label: 'Abaikan karena MTTR sudah terlihat sangat baik', feedback: 'Kurang tepat. Gangguan kecil yang sering berulang tetap mengganggu output dan kualitas.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'MTBF = Operating Time ÷ Jumlah Gagal (makin tinggi makin andal); jangan lupa mengurangkan downtime dari Planned Time.',
    'MTTR = Total Repair Time ÷ Jumlah Gagal (makin rendah makin cepat pulih).',
    'Kasus 200 jam, 4 gagal, 8 jam repair, 17/20 PM → MTBF 48 jam, MTTR 2 jam, Downtime Rate 4,0%, PM Compliance 85,0%.',
    'Selalu baca MTBF, MTTR, Downtime Rate, dan PM Compliance bersama-sama.',
  ],
  knowledgePreview: [
    {
      kind: 'Interpretasi Data',
      question: 'Planned Time = 200 jam, Repair Time = 8 jam, Failure = 4 kali. Berapa MTBF, MTTR, dan Downtime Rate?',
      hint: 'Operating = 192 jam → MTBF = 48 jam, MTTR = 2 jam, Downtime Rate = 4,0%.',
    },
  ],
};

export default content;

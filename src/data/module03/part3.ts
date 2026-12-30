import type { LessonContent } from '../../types/learning';

export const MODULE_03_PART_3: LessonContent[] = [
  {
    lessonId: 'm03-l07',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'bottleneck-conveyor',
    diagramCaption:
      'Dalam lini serial, satu stasiun paling lambat (bottleneck) membatasi output keseluruhan lini.',
    objectives: [
      'Menjelaskan pengertian bottleneck dan mengapa output lini tidak lebih cepat dari stasiun paling lambat.',
      'Mengenali gejala visual bottleneck di lantai produksi (antrean hulu & kekosongan hilir).',
      'Memahami langkah dasar mengevaluasi dan mengurangi dampak bottleneck.',
    ],
    introduction: [
      'Bayangkan menuang air melalui corong: selebar apa pun mulut atasnya, laju air tetap dibatasi leher tersempit di tengah. Dalam manufaktur, leher tersempit itulah yang disebut bottleneck.',
    ],
    glossary: [
      {
        term: 'Bottleneck (hambatan utama)',
        idMeaning: 'Stasiun atau proses dengan kapasitas paling rendah (Cycle Time terbesar) yang membatasi output seluruh lini.',
        example: 'Pada lini 5 stasiun [40, 55, 38, 42, 45] detik, stasiun 55 detik adalah bottleneck.',
      },
      {
        term: 'Starvation & Blocking',
        idMeaning: 'Starvation = stasiun hilir menganggur menunggu barang. Blocking = stasiun hulu tak bisa mengirim barang karena di depannya penuh.',
        example: 'Tepat sebelum bottleneck sering terjadi blocking; sesudah bottleneck sering terjadi starvation.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Mengapa Mempercepat Stasiun Non-Bottleneck Tidak Membantu?',
        paragraphs: [
          'Contoh verifikasi: Lini memiliki 5 stasiun berurutan dengan waktu [40, 55, 38, 42, 45] detik/unit. Output maksimum lini dalam 450 menit (27.000 detik) = floor(27.000 / 55) = 490 unit.',
          'Jika Anda mempercepat Stasiun 1 dari 40 detik menjadi 30 detik sementara Stasiun 2 tetap 55 detik, output maksimum lini tetap 490 unit — Anda hanya memperbesar tumpukan WIP sebelum Stasiun 2.',
          'Sebaliknya, menurunkan waktu Stasiun 2 dari 55 detik menjadi 45 detik (menyamai stasiun terlama berikutnya) menaikkan output maksimum menjadi floor(27.000 / 45) = 600 unit (+22,4%!).',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Ukur Waktu Tiap Stasiun',
        input: 'Daftar stasiun berurutan',
        process: 'Lakukan pengamatan waktu siklus (dengan izin supervisor).',
        output: 'Profil Cycle Time per stasiun.',
      },
      {
        step: '2',
        title: 'Temukan Nilai Maksimum',
        input: 'Profil Cycle Time',
        process: 'Pilih stasiun terlama dan verifikasi gejala tumpukan WIP.',
        output: 'Lokasi bottleneck terkonfirmasi.',
      },
      {
        step: '3',
        title: 'Fokus Perbaikan pada Bottleneck',
        input: 'Elemen kerja di stasiun bottleneck',
        process: 'Usulkan pengurangan gerak tak perlu atau pemindahan elemen kerja ke stasiun senggang.',
        output: 'Output seluruh lini meningkat nyata.',
      },
    ],
    machines: [
      {
        name: 'Alat Bantu Observasi: Simulator Line Balancing (LAB-03)',
        function: 'Menguji dampak penurunan waktu bottleneck secara interaktif.',
        principle: 'Simulasi deterministik perbandingan CT stasiun vs Takt Time.',
        components: ['Editor waktu stasiun', 'Grafik batang vs garis Takt Time', 'Kalkulasi output maksimum'],
        inputOutput: 'Input: waktu tiap stasiun → Output: bottleneck & kapasitas lini.',
        considerations: 'Uji ide Anda dulu di LAB-03 sebelum menyusun rekomendasi.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Konsep bottleneck (Theory of Constraints) bersifat universal pada seluruh lini perakitan manufaktur.',
    },
    defects: [
      {
        name: 'Shifting Bottleneck (Hambatan Berpindah)',
        appearance: 'Setelah Stasiun 2 diperbaiki, kini Stasiun 5 menjadi sumber antrean baru.',
        causes: 'Hal alami dalam perbaikan berkelanjutan begitu hambatan lama lebih cepat dari stasiun lain.',
        impact: 'Perlu pemantauan ulang setelah setiap perubahan besar.',
        inspection: 'Lakukan pengukuran ulang waktu seluruh stasiun pasca-perbaikan.',
        prevention: 'Evaluasi keseimbangan lini secara berkala.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Aturan emas Production Engineering: satu menit yang hilang di stasiun bottleneck adalah satu menit yang hilang bagi seluruh pabrik.',
      coreQuestions: {
        howItWorks: 'Output lini serial selalu ditentukan oleh stasiun dengan kapasitas paling rendah (Cycle Time tertinggi).',
        potentialIssues: 'Downtime di bottleneck, penumpukan WIP di hulu (blocking), dan pengangguran operator di hilir (starvation).',
        howPeEvaluates: 'Memetakan Cycle Time seluruh stasiun, mengamati tumpukan WIP, dan mensimulasikan dampak perbaikan lewat LAB-03.',
      },
      pillars: [
        { label: 'Focus Leverage', insight: 'Fokuskan energi perbaikan pada leher tersempit terlebih dahulu.' },
        { label: 'Protect It', insight: 'Jangan biarkan bottleneck berhenti karena kurang material atau tunggu alat.' },
        { label: 'Re-Measure', insight: 'Setelah bottleneck hilang, temukan hambatan berikutnya.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Troli Menumpuk di Stasiun 2',
        situation: 'Area sebelum Stasiun 2 selalu penuh sementara Stasiun 3 dan 4 sering menunggu.',
        steps: [
          'Amati dan catat waktu siklus Stasiun 1 s.d. 5.',
          'Konfirmasi bahwa Stasiun 2 adalah nilai tertinggi.',
          'Pecah elemen kerja Stasiun 2 untuk melihat apakah ada tugas kecil yang bisa dipindah ke Stasiun 3 (diskusikan bersama supervisor).',
        ],
      },
    },
    takeaways: [
      'Output maksimum lini serial = Available Time / Cycle Time Bottleneck.',
      'Mempercepat stasiun non-bottleneck hanya menambah tumpukan WIP.',
      'Tanda visual paling jelas: penuh sebelum bottleneck, kosong sesudah bottleneck.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Lini memiliki waktu stasiun [35, 50, 40, 45] detik. Jika Stasiun 1 dipercepat menjadi 25 detik, berapa peningkatan output maksimum lini tersebut?',
        hint: '0%! Karena Stasiun 2 (50 detik) masih menjadi bottleneck yang mengunci output seluruh lini.',
      },
      {
        kind: 'Diagnosis',
        question: 'Saat berkeliling lini, Anda melihat tumpukan barang kosong sebelum Stasiun 4 namun menumpuk sesudah Stasiun 3. Di mana kemungkinan bottleneck berada?',
        hint: 'Perhatikan stasiun di belakang tumpukan WIP: barang menumpuk di depan stasiun yang paling lambat.',
      },
    ],
  },
  {
    lessonId: 'm03-l08',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'line-balancing-visual',
    diagramCaption:
      'Line Balancing meratakan beban kerja antar stasiun agar waktu tunggu (Idle Time) sekecil mungkin. Coba langsung di LAB-03!',
    objectives: [
      'Menghitung Total Work Content, Idle Time, dan Line Efficiency (%).',
      'Menjelaskan tujuan penyeimbangan lini terhadap produktivitas dan keadilan beban operator.',
      'Menerapkan konsep tersebut langsung pada Simulator Line Balancing (LAB-03).',
    ],
    introduction: [
      'Line Balancing adalah seni membagi elemen kerja secara adil ke setiap stasiun agar tidak ada operator yang kewalahan sementara rekannya di sebelah terus menunggu. Hasilnya bukan hanya output lebih tinggi, tetapi juga suasana kerja lebih sehat.',
    ],
    glossary: [
      {
        term: 'Total Work Content',
        idMeaning: 'Jumlah total waktu seluruh stasiun kerja untuk menyelesaikan satu unit produk.',
        example: '40 + 55 + 38 + 42 + 45 = 220 detik.',
      },
      {
        term: 'Idle Time (waktu menganggur)',
        idMeaning: 'Selisih waktu antara kapasitas maksimum (N × CT Bottleneck) dan Total Work Content.',
        example: '(5 × 55) − 220 = 275 − 220 = 55 detik waktu menganggur per unit.',
      },
      {
        term: 'Line Efficiency (efisiensi lini)',
        idMeaning: 'Persentase waktu yang benar-benar produktif dibanding total waktu yang disediakan di seluruh stasiun.',
        example: '(220 / 275) × 100% = 80,0%.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Contoh Perhitungan Sebelum vs Sesudah Penyeimbangan',
        paragraphs: [
          'Kondisi awal (5 stasiun): [40, 55, 38, 42, 45] detik → Total = 220 dtk, Bottleneck = 55 dtk, Total Waktu Disediakan = 5 × 55 = 275 dtk → Idle Time = 55 dtk, Line Efficiency = 220 / 275 × 100% = 80,0%.',
          'Kondisi setelah diratakan (Total tetap 220 dtk): [44, 46, 44, 43, 43] detik → Bottleneck = 46 dtk, Total Waktu Disediakan = 5 × 46 = 230 dtk → Idle Time = 10 dtk, Line Efficiency = 220 / 230 × 100% = 95,7%!',
          'Lihat efeknya: tanpa menambah jumlah operator dan tanpa mengurangi Total Work Content, Idle Time turun dari 55 menjadi 10 detik dan efisiensi lini melonjak dari 80,0% ke 95,7%.',
        ],
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Catat Elemen Kerja & Waktunya',
        input: 'Observasi tiap stasiun',
        process: 'Pecah pekerjaan menjadi tugas kecil yang bisa dipindah.',
        output: 'Daftar elemen kerja + durasi.',
      },
      {
        step: '2',
        title: 'Hitung Takt & Bottleneck',
        input: 'Waktu stasiun & target demand',
        process: 'Bandingkan tiap stasiun terhadap garis Takt Time.',
        output: 'Peta ketidakseimbangan.',
      },
      {
        step: '3',
        title: 'Uji Ulang di LAB-03',
        input: 'Skenario pemindahan tugas',
        process: 'Pindahkan tugas kecil (tanpa melanggar urutan teknis) dan cek Line Efficiency.',
        output: 'Rancangan lini lebih seimbang.',
      },
    ],
    machines: [
      {
        name: 'LAB-03 — Simulator Line Balancing',
        function: 'Memungkinkan uji coba perubahan jumlah stasiun dan durasi kerja secara instan.',
        principle: 'Kalkulasi langsung Takt Time, Bottleneck, Idle Time, dan Line Efficiency.',
        components: ['Editor workstation', 'Grafik Recharts + garis Takt Time'],
        inputOutput: 'Input: waktu proses & demand → Output: Line Efficiency & estimasi output.',
        considerations: 'Dalam praktik nyata, urutan teknis (precedence) dan ergonomi tetap wajib dipatuhi.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Metode Line Balancing dan angka contoh [40, 55, 38, 42, 45] detik adalah simulasi edukatif umum, bukan data lini aktual PMI.',
    },
    defects: [
      {
        name: 'Memindahkan Tugas Melanggar Urutan Teknis',
        appearance: 'Angka efisiensi tinggi di kertas, tetapi tidak mungkin dikerjakan di lantai produksi.',
        causes: 'Tidak memperhatikan syarat precedence (mis. mengisi baut sebelum panel terpasang).',
        impact: 'Rancangan ditolak operator dan gagal saat uji coba.',
        inspection: 'Validasi selalu urutan fisik bersama leader dan operator berpengalaman.',
        prevention: 'Gunakan pertimbangan ergonomis & urutan teknis sebelum memindahkan elemen kerja.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Line Balancing menunjukkan keindahan teknik industri: hasil produksi naik signifikan bukan karena orang disuruh bekerja tergesa-gesa, melainkan karena waktu tunggu dihilangkan.',
      coreQuestions: {
        howItWorks: 'Membagi Total Work Content merata di antara N stasiun sehingga Cycle Time maksimum mendekati Takt Time dan Idle Time mengecil.',
        potentialIssues: 'Beban kerja timpang, operator kelelahan di stasiun tertentu, dan output tidak memenuhi demand.',
        howPeEvaluates: 'Menghitung Line Efficiency, Idle Time, dan menguji skenario pemindahan beban menggunakan LAB-03.',
      },
      pillars: [
        { label: 'Fair Workload', insight: 'Beban merata mengurangi kelelahan & keluhan operator.' },
        { label: 'Precedence Rule', insight: 'Selalu cek kelayakan urutan fisik sebelum merekomendasikan.' },
        { label: 'LAB-03 Practice', insight: 'Coba langsung skenario seimbang vs tidak seimbang di Lab Interaktif.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Beban Perakitan Tak Seimbang',
        situation: 'Pada 5 stasiun perakitan kulkas, satu stasiun mencapai 56 dtk sementara stasiun lain 38–44 dtk.',
        steps: [
          'Masukkan data tersebut ke LAB-03 Simulator Line Balancing.',
          'Identifikasi berapa Idle Time dan Line Efficiency saat ini.',
          'Uji pemindahan 10 detik elemen kerja yang layak ke stasiun senggang untuk diajukan ke pembimbing.',
        ],
      },
    },
    takeaways: [
      'Line Efficiency = Total Work Content / (Jumlah Stasiun × CT Bottleneck) × 100%.',
      'Idle Time berkurang drastis ketika beban diratakan antar stasiun.',
      'Rancangan keseimbangan yang baik selalu memperhatikan urutan teknis dan ergonomi.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Empat stasiun punya waktu [30, 30, 30, 30] detik (Total 120 dtk). Berapa Idle Time dan Line Efficiency-nya?',
        hint: 'N×CT = 4×30 = 120 dtk → Idle Time = 0 dtk, Line Efficiency = 120/120 = 100% (ideal teoretis).',
      },
      {
        kind: 'Skenario PE',
        question: 'Mengapa seorang PE tidak boleh hanya mengandalkan angka spreadsheet saat memindahkan tugas antar stasiun?',
        hint: 'Harus memperhitungkan urutan pemasangan fisik (precedence), jangkauan alat, keselamatan, dan kenyamanan operator.',
      },
    ],
  },
  {
    lessonId: 'm03-l09',
    sourceLabels: ['General Manufacturing Theory'],
    sourceIds: ['ref-general-theory'],
    diagramKey: 'oee-dashboard',
    diagramCaption:
      'OEE menggabungkan tiga kerugian besar manufaktur — Availability, Performance, dan Quality — dalam satu metrik ringkas. Uji langsung di LAB-04!',
    objectives: [
      'Menghitung Availability, Performance, Quality, dan OEE dengan satuan konsisten.',
      'Menjelaskan arti bisnis dan teknis setiap faktor OEE.',
      'Menginterpretasikan komponen OEE terendah untuk menentukan prioritas perbaikan PE.',
    ],
    introduction: [
      'Overall Equipment Effectiveness (OEE) adalah standar emas global untuk mengukur seberapa efektif sebuah mesin atau lini mengubah waktu yang dijadwalkan menjadi produk berkualitas baik.',
    ],
    glossary: [
      {
        term: 'Availability',
        idMeaning: 'Persentase waktu terjadwal di mana mesin benar-benar berjalan (mengukur kerugian Downtime).',
        example: '405 / 450 = 90,0%.',
      },
      {
        term: 'Performance',
        idMeaning: 'Persentase kecepatan aktual dibanding kecepatan ideal selama waktu operasi (mengukur perlambatan & minor stop).',
        example: '(0,8 × 425) / 405 = 340 / 405 = 83,95%.',
      },
      {
        term: 'Quality',
        idMeaning: 'Persentase unit bagus dari seluruh unit yang diproduksi (mengukur kerugian cacat/rework).',
        example: '408 / 425 = 96,0%.',
      },
    ],
    technicalExplanation: [
      {
        heading: 'Contoh Perhitungan OEE Lengkap (Terverifikasi Eksak)',
        paragraphs: [
          'Diketahui data simulasi satu shift: Planned Production Time = 450 menit, Downtime = 45 menit, Ideal Cycle Time = 48 detik/unit (0,8 menit/unit), Total Production Count = 425 unit, Good Count = 408 unit, Reject Count = 17 unit.',
          '1. Operating Time = 450 − 45 = 405 menit.',
          '2. Availability = 405 / 450 = 0,9000 (90,0%).',
          '3. Performance = (0,8 menit × 425 unit) / 405 menit = 340 / 405 = 0,8395 (83,95%).',
          '4. Quality = 408 / 425 = 0,9600 (96,0%).',
          '5. OEE = Availability × Performance × Quality = 0,9000 × 0,839506 × 0,9600 = 0,7253 (72,5%!).',
          'Interpretasi: Dari contoh ini, faktor terendah adalah Performance (83,95%), disusul Availability (90,0%), lalu Quality (96,0%). Artinya fokus investigasi pertama adalah mengapa kecepatan aktual lebih lambat dari 48 detik/unit (atau apakah ada minor stop yang tidak tercatat).',
        ],
        comparisonTable: {
          headers: ['Komponen', 'Rumus', 'Hasil Contoh', 'Kerugian yang Diukur'],
          rows: [
            ['Availability', 'Operating Time / Planned Time', '90,0%', 'Breakdown & changeover'],
            ['Performance', '(Ideal CT × Total Count) / Operating Time', '84,0% (83,95%)', 'Kecepatan lambat & minor stop'],
            ['Quality', 'Good Count / Total Count', '96,0%', 'Cacat / scrap / rework'],
            ['OEE Total', 'A × P × Q', '72,5%', 'Efektivitas keseluruhan'],
          ],
        },
      },
    ],
    workflow: [
      {
        step: '1',
        title: 'Kumpulkan 6 Data Dasar Shift',
        input: 'Planned time, downtime, ideal CT, total, good, reject',
        process: 'Validasi tidak ada nilai negatif dan Good + Reject = Total.',
        output: 'Data bersih.',
      },
      {
        step: '2',
        title: 'Hitung A, P, Q, lalu OEE',
        input: 'Data valid dengan satuan sama (menit atau detik)',
        process: 'Gunakan rumus atau buka LAB-04 Kalkulator OEE.',
        output: 'Skor OEE + faktor terendah.',
      },
    ],
    machines: [
      {
        name: 'LAB-04 — Kalkulator OEE Interaktif',
        function: 'Menghitung otomatis Operating Time, A, P, Q, dan OEE dengan validasi input.',
        principle: 'OEE = Availability × Performance × Quality disertai indikator visual & peringatan.',
        components: ['Form input tervalidasi', '4 skenario contoh', 'Grafik Recharts & diagnosa'],
        inputOutput: 'Input: data shift → Output: persen OEE & prioritas observasi PE.',
        considerations: 'Nilai Performance > 100% menandakan Ideal CT perlu ditinjau atau ada salah catat.',
      },
    ],
    panasonicContext: {
      generalNote:
        'Angka 72,5% di atas dan acuan umum 85% "world-class" adalah referensi teori manufaktur umum, BUKAN target atau data OEE PMI.',
    },
    defects: [
      {
        name: 'Menyembunyikan Reject dari Total Count atau Memperlonggar Ideal CT',
        appearance: 'OEE tampak tinggi secara kosmetik padahal pabrik merugi.',
        causes: 'Salah definisi input atau tekanan laporan.',
        impact: 'Masalah nyata tidak pernah diperbaiki.',
        inspection: 'Audit definisi Ideal CT dan rekonsiliasi jumlah unit fisik.',
        prevention: 'Gunakan rumus baku dan dokumentasi asumsi yang transparan.',
        sourceLabel: 'General Manufacturing Theory',
      },
    ],
    productionEngineering: {
      summary:
        'Nilai OEE tunggal tidak memberi tahu apa yang harus dilakukan — ketiga komponennya (A, P, Q) lah yang memberi peta jalan perbaikan.',
      coreQuestions: {
        howItWorks: 'OEE mengalikan tiga rasio (Availability × Performance × Quality) untuk menunjukkan berapa porsi waktu terjadwal yang menghasilkan unit baik pada kecepatan ideal.',
        potentialIssues: 'Penurunan karena downtime (A), kecepatan lambat/minor stop (P), atau cacat produksi (Q).',
        howPeEvaluates: 'Menghitung A, P, Q secara terpisah lewat LAB-04, lalu memfokuskan investigasi pada faktor dengan skor terendah.',
      },
      pillars: [
        { label: 'Multiply Effect', insight: '90% × 90% × 90% bukanlah 90%, melainkan hanya 72,9%!' },
        { label: 'Three Losses', insight: 'Bedakan masalah stop (A), lambat (P), dan cacat (Q).' },
        { label: 'LAB-04 Ready', insight: 'Buka Kalkulator OEE untuk menguji keempat skenario.' },
      ],
      scenario: {
        title: 'Skenario Hipotetis: Dua Mesin Sama-Sama Ber-OEE 70%',
        situation: 'Mesin X memiliki A rendah (75%), sedangkan Mesin Y memiliki Q rendah (78%).',
        steps: [
          'Pisahkan rekomendasi! Untuk Mesin X, fokus pada pengurangan downtime/changeover bersama maintenance.',
          'Untuk Mesin Y, fokus pada investigasi cacat & pengendalian proses bersama QC.',
          'Uji perbandingan angka tersebut di LAB-04 Kalkulator OEE.',
        ],
      },
    },
    takeaways: [
      'OEE = Availability × Performance × Quality.',
      'Efek perkalian membuat tiga kelemahan kecil (90% × 90% × 90%) turun jauh ke 72,9%.',
      'Selalu baca A, P, dan Q secara terpisah agar tindakan perbaikan tepat sasaran.',
    ],
    knowledgePreview: [
      {
        kind: 'Sebab–Akibat',
        question: 'Sebuah mesin punya Availability 95%, Performance 95%, dan Quality 95%. Apakah OEE-nya 95%? Hitung perkiraannya.',
        hint: 'Tidak! 0,95 × 0,95 × 0,95 = 0,857 (sekitar 85,7%).',
      },
      {
        kind: 'Diagnosis',
        question: 'Jika Kalkulator OEE menampilkan Performance 108%, apa dugaan paling logis yang wajib dicek ulang oleh PE?',
        hint: 'Kemungkinan Ideal Cycle Time yang dimasukkan terlalu lambat dibanding kemampuan aktual mesin, atau ada kesalahan pencatatan waktu/jumlah unit.',
      },
    ],
  },
];

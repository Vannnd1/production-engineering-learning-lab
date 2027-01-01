import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l5-06',
  lessonType: 'workplace',
  sourceLabels: ['General Manufacturing Theory'],
  sourceIds: ['ref-general-theory'],
  diagramKey: 'kaizen-pdca',
  diagramCaption:
    'Siklus PDCA dalam eksperimen peningkatan proses: pilih masalah berbasis data, uji perubahan seimbang, dan evaluasi trade-off metrik.',
  visualGallery: [
    {
      key: 'kaizen-pdca',
      label: 'Siklus Kaizen PDCA',
      caption:
        'Plan (diagnosis & target) → Do (uji solusi seimbang) → Check (evaluasi before vs after) → Act (standarisasi).',
    },
  ],
  relatedLab: {
    label: 'Buka PE Improvement Simulator',
    to: '/improvement-simulator',
    description:
      'Uji 5 skenario Kaizen (Bottleneck, Downtime, Defect, WIP & Lead Time, serta Production Achievement) dan amati dampak before/after.',
  },
  tldr: [
    'Lima skenario simulator melatih keputusan perbaikan terpadu: Bottleneck (SIM-IMP-01), Downtime (SIM-IMP-02), Defect (SIM-IMP-03), WIP (SIM-IMP-04), dan Achievement/OEE (SIM-IMP-05).',
    'Waspadai trade-off negatif: mempercepat mesin tanpa kendali mutu menaikkan scrap; menghapus PM memicu breakdown; memotong WIP terlalu ekstrem memicu starvation.',
    'Solusi Kaizen terbaik selalu menyeimbangkan output, kualitas, keandalan mesin, dan keselamatan kerja sesuai SQCD.',
  ],
  analogy: {
    title: 'Menyetel Suspensi Sepeda Motor',
    text: 'Jika Anda menyetel suspensi terlalu keras hanya agar cepat di jalan mulus, motor justru memantul berbahaya saat melewati lubang. Perbaikan sistem produksi juga begitu: menarik satu metrik terlalu ekstrem tanpa melihat trade-off justru merusak metrik lainnya.',
  },
  objectives: [
    'Mengidentifikasi akar masalah dominan dari lima skenario perbaikan menggunakan CT, Fishbone, Pareto, 5 Whys, dan komponen OEE.',
    'Membandingkan dampak before vs after untuk memilih usulan Kaizen yang paling seimbang dan aman.',
    'Menjelaskan risiko trade-off dari keputusan jalan pintas seperti mempercepat non-bottleneck atau memangkas jadwal PM.',
  ],
  introduction: [
    'Inilah puncak perjalanan belajar Anda: memadukan seluruh konsep Level 1–4 ke dalam lima eksperimen peningkatan proses nyata. Di simulator ini setiap keputusan punya konsekuensi terukur pada output, kualitas, waktu henti, maupun keselamatan.',
    'Coba minimal beberapa skenario di PE Improvement Simulator, amati perbedaan metrik before vs after, lalu selesaikan debrief penutup.',
  ],
  glossary: [
    {
      term: 'Trade-off Metrik',
      idMeaning:
        'Kondisi ketika memaksa satu angka membaik justru memperburuk angka penting lainnya (mis. kecepatan vs defect atau output hari ini vs breakdown besok).',
      example:
        'SIM-IMP-02: menghapus jadwal PM terlihat hemat 2 jam sementara tetapi menjatuhkan keandalan bulan berikutnya.',
    },
    {
      term: 'Rebalancing (Penyeimbangan)',
      idMeaning:
        'Memindahkan sebagian elemen kerja dari stasiun bottleneck ke stasiun berbeban lebih ringan agar seluruh stasiun di bawah Takt Time.',
      example:
        'SIM-IMP-01: memindahkan beban dari S2 (58 dtk) ke S3 dan S5 sehingga bottleneck turun ke 46 dtk (< Takt 54 dtk).',
    },
    {
      term: 'Before vs After',
      idMeaning:
        'Perbandingan angka objektif sebelum dan sesudah usulan perbaikan diterapkan untuk membuktikan efektivitas Kaizen.',
      example:
        'SIM-IMP-04: memangkas WIP 72 → 32 unit menurunkan Lead Time dari 4,0 jam menjadi 1,6 jam tanpa starvation.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Ringkasan Lima Skenario PE Improvement Simulator',
      paragraphs: [
        'Setiap skenario melatih satu alat analisis dan satu pelajaran trade-off utama:',
      ],
      comparisonTable: {
        headers: ['Kode & Fokus', 'Kondisi Awal', 'Usulan Seimbang & Trade-off'],
        rows: [
          ['SIM-IMP-01 · Bottleneck', 'S2 = 58 dtk > Takt 54 dtk (est. 465 unit)', 'Rebalance S2 → S3/S5 (bottleneck 46 dtk). Jangan percepat S1 saja'],
          ['SIM-IMP-02 · Downtime', '16 jam downtime, MTBF 23 jam, PM 70%', 'Lindungi jendela PM + stok part kritis. Jangan hapus PM'],
          ['SIM-IMP-03 · Defect', '42 defect (8,4%), Gasket 24 & Gores 12', 'Containment batch + cek jig/bantalan. Jangan percepat tanpa QC'],
          ['SIM-IMP-04 · WIP/LT', 'WIP 72 ÷ 18 unit/jam = Lead Time 4,0 jam', 'Batasi WIP 32 unit (LT 1,6 jam). Jangan potong < 12 (starvation)'],
          ['SIM-IMP-05 · Achievement', '500 vs 420 (84%), OEE 74,4% (65 mnt, 18 def)', 'Follow-up WO Conveyor + Pareto QC. Jangan kejar speed semu'],
        ],
      },
    },
    {
      heading: 'Mengapa Perbaikan Berkelanjutan Selalu Terukur?',
      paragraphs: [
        'Pada SIM-IMP-05, target akhir bukan sekadar menaikkan angka Actual secara semu, melainkan mendorong ketiga pilar OEE secara seimbang (menurunkan downtime 65 → 32 mnt dan defect 18 → 10 unit sehingga Achievement ≥ 94% dan OEE > 82%) sambil tetap mematuhi prosedur aman.',
        'Semua perubahan proses di lantai pabrik nyata tetap memerlukan validasi supervisor, pembaruan SOP resmi, dan verifikasi efek samping (Check dalam siklus PDCA) sebelum distandarisasi.',
      ],
    },
  ],
  workflow: [
    {
      step: '1',
      title: 'Plan: Diagnosis & Akar Masalah',
      input: 'Tab data produksi, mesin, kualitas, dan proses',
      process: 'Pilih metode RCA yang tepat (CT Analysis, Fishbone, Pareto, atau 5 Whys) dan identifikasi penyumbang terbesar.',
      output: 'Rumusan masalah berbasis data.',
    },
    {
      step: '2',
      title: 'Do: Uji Solusi Seimbang',
      input: 'Opsi proposal perbaikan & parameter simulasi',
      process: 'Pilih tindakan yang aman, sesuai wewenang, dan periksa dampak pada beberapa metrik sekaligus.',
      output: 'Data simulasi After untuk dibandingkan.',
    },
    {
      step: '3',
      title: 'Check & Act: Evaluasi Trade-off',
      input: 'Perbandingan metrik Before vs After',
      process: 'Pastikan perbaikan tidak memindahkan bottleneck, memicu starvation, atau mengorbankan Safety/Quality.',
      output: 'Rekomendasi Kaizen matang siap diajukan ke pembimbing.',
    },
  ],
  machines: [],
  industrialApplication: [
    'SIM-IMP-01 menunjukkan bahwa rata-rata waktu stasiun (44 dtk) bisa menipu karena bottleneck nyata ada di S2 (58 dtk > Takt 54 dtk).',
    'SIM-IMP-03 membuktikan prinsip Pareto 80/20: menangani Gasket Miring (57,1%) dan Gores Pintu (28,6%) langsung mengatasi lebih dari 85% total defect.',
    'SIM-IMP-04 memvisualisasikan batas aman Little’s Law — mengurangi WIP memangkas waktu tunggu, tetapi buffer terlalu kecil memutus suplai hilir.',
  ],
  panasonicContext: {
    generalNote:
      'Kelima skenario peningkatan proses menerapkan prinsip universal Kaizen, PDCA, Line Balancing, Little’s Law, Pareto, dan OEE pada dataset sintetis.',
    limitationNote:
      'Angka before/after dan parameter simulasi tidak mencerminkan target proyek perbaikan internal di PT Panasonic Manufacturing Indonesia.',
  },
  defects: [
    {
      name: 'Optimasi Sempit pada Satu Metrik (Sub-Optimization)',
      appearance: 'Output stasiun awal naik drastis atau jadwal PM dikosongkan, tetapi WIP menumpuk atau breakdown melonjak esok hari.',
      causes: 'Hanya mengejar satu KPI tanpa memeriksa efek samping pada keselamatan, mutu, dan keandalan.',
      impact: 'Kinerja keseluruhan lini memburuk meskipun satu angka sementara tampak bagus.',
      inspection: 'Bandingkan semua metrik Before vs After (output, Good Output/FPY, Lead Time, MTBF, dan skor Safety).',
      prevention: 'Evaluasi setiap proposal perbaikan lewat kacamata SQCD dan pilar OEE secara utuh.',
      sourceLabel: 'General Manufacturing Theory',
    },
  ],
  productionEngineering: {
    summary:
      'Puncak kedewasaan berpikir seorang PE adalah menyadari bahwa setiap keputusan punya trade-off — solusi terbaik adalah solusi paling seimbang, aman, dan berkelanjutan.',
    pillars: [
      {
        label: 'Systems Thinking',
        insight: 'Perbaikan di satu titik harus meningkatkan aliran sistem keseluruhan, bukan sekadar memindahkan masalah.',
      },
      {
        label: 'Safe & Sustainable',
        insight: 'Usulan Kaizen yang mengorbankan Safety, Quality, atau jadwal PM bukan perbaikan sejati.',
      },
    ],
    scenario: {
      title: 'Kasus Penutup: Mengangkat Shift A (500 vs 420) Secara Seimbang',
      situation:
        'Pada SIM-IMP-05, Achievement 84,0% dan OEE 74,4% (A 85,6%, P 90,9%, Q 95,7%) akibat gabungan 65 mnt downtime dan 18 defect.',
      steps: [
        'Tolak opsi jalan pintas menaikkan kecepatan mesin karena berisiko memperparah defect dan keselamatan.',
        'Jalankan program gabungan: follow-up WO Conveyor untuk menekan downtime dan Pareto QC untuk defect dominan.',
        'Bandingkan Before vs After (target downtime ~32 mnt, defect ~10 unit, Achievement ≥ 94%, OEE > 82%) sebelum mengusulkan standarisasi.',
      ],
    },
  },
  guidedPractice: {
    title: 'Simulasi & Debrief: PE Improvement Simulator',
    instruction:
      'Jalankan eksperimen pada PE Improvement Simulator untuk melihat perbandingan before/after, lalu jawab dua pertanyaan debrief.',
    steps: [
      {
        kind: 'confirm',
        id: 'gp-l5-06-sim',
        prompt:
          'Buka PE Improvement Simulator dan uji perubahan parameter pada minimal dua skenario (disarankan SIM-IMP-01 dan SIM-IMP-05).',
        simulationRoute: '/improvement-simulator',
        simulationLabel: 'Buka Improvement Simulator',
        simulationKey: 'improvement',
        checklist: [
          'Bandingkan kondisi Before vs After pada SIM-IMP-01 (S2 58 dtk → ≤ 46 dtk terhadap Takt 54 dtk).',
          'Amati risiko memotong WIP terlalu rendah (< 12 unit) pada SIM-IMP-04 atau menunda PM pada SIM-IMP-02.',
          'Evaluasi dampak gabungan downtime + defect terhadap OEE pada SIM-IMP-05.',
        ],
        reflectionPrompt:
          'Trade-off mana yang paling membuka wawasan Anda selama menjalankan simulator? Mengapa solusi "paling cepat" belum tentu yang terbaik?',
      },
      {
        kind: 'choice',
        id: 'gp-l5-06-q1',
        prompt:
          'Pada SIM-IMP-01 (CT: S1=42, S2=58, S3=40, S4=44, S5=36 dtk; Takt Time 54 dtk), usulan perbaikan mana yang paling efektif dan aman?',
        options: [
          {
            id: 'a',
            label: 'Mempercepat S1 menjadi 25 dtk tanpa mengubah S2.',
            feedback:
              'Tidak menaikkan output total dan justru memperbesar tumpukan WIP di depan S2.',
          },
          {
            id: 'b',
            label: 'Rebalancing sebagian elemen kerja aman dari S2 ke S3 dan S5 agar seluruh stasiun di bawah Takt Time 54 dtk.',
            feedback:
              'Tepat! Menurunkan bottleneck (58 → ~46 dtk) meningkatkan Line Efficiency tanpa mengorbankan keselamatan.',
          },
          {
            id: 'c',
            label: 'Tidak mengubah apa-apa karena rata-rata waktu semua stasiun sudah 44 dtk.',
            feedback:
              'Rata-rata menyembunyikan bottleneck nyata S2 yang menahan seluruh output lini.',
          },
        ],
        correctOptionId: 'b',
      },
      {
        kind: 'choice',
        id: 'gp-l5-06-q2',
        prompt:
          'Apa risiko trade-off utama bila Anda memotong WIP dari 72 unit langsung menjadi di bawah 12 unit pada SIM-IMP-04?',
        options: [
          {
            id: 'a',
            label: 'Stasiun hilir rentan kehabisan unit (starvation) sehingga throughput justru anjlok.',
            feedback:
              'Tepat! Mengurangi WIP perlu seimbang (seperti 32 unit) agar Lead Time turun tanpa memutus aliran.',
          },
          {
            id: 'b',
            label: 'Mesin akan otomatis bertambah cepat dua kali lipat.',
            feedback:
              'Tidak benar. Kapasitas proses tetap terbatas oleh Cycle Time dan kesiapan stasiun.',
          },
          {
            id: 'c',
            label: 'Tidak ada risiko sama sekali karena semakin kosong selalu semakin bagus.',
            feedback:
              'Keliru. Tanpa buffer pengaman minimal, gangguan kecil langsung menghentikan stasiun hilir.',
          },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'Pilih metode analisis sesuai jenis masalah: CT Analysis (bottleneck), Fishbone (downtime), Pareto (defect), 5 Whys (WIP).',
    'Rata-rata menyembunyikan bottleneck; selalu bandingkan stasiun paling lambat terhadap Takt Time.',
    'Waspadai trade-off negatif saat memangkas PM, memotong WIP terlalu ekstrem, atau memaksa kecepatan tanpa kendali mutu.',
    'Usulan Kaizen terbaik meningkatkan sistem secara menyeluruh dalam kerangka SQCD dan OEE.',
  ],
};

export default content;

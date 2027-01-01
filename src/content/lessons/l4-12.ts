import type { LessonContent } from '../../types/learning';

const content: LessonContent = {
  lessonId: 'l4-12',
  lessonType: 'technical',
  sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  sourceIds: ['ref-iso-12100', 'ref-osha-loto', 'ref-osha-loto-topic', 'ref-general-theory'],
  diagramKey: 'loto-concept',
  diagramCaption:
    'Ilustrasi konseptual 6 sumber energi berbahaya dan prinsip Lockout/Tagout (LOTO) berdasarkan OSHA 29 CFR 1910.147. Edukasi konseptual — bukan instruksi pelaksanaan mandiri.',
  tldr: [
    'LOTO (Lockout/Tagout) mengunci sumber energi secara fisik (gembok pribadi) + label identitas agar mesin mustahil dinyalakan saat perawatan.',
    'Bahaya bukan cuma listrik! Ada 6 energi berbahaya: Listrik, Pneumatik, Hidrolik, Mekanis/Gravitasi, Termal, dan Kimia.',
    'Tombol Emergency Stop TIDAK menggantikan isolasi fisik LOTO. PE Intern berstatus Affected — dilarang keras melakukan, menyentuh, atau melepas LOTO!',
  ],
  analogy: {
    title: 'Mengunci Saklar Utama & Mengantongi Kuncinya Sendiri',
    text: 'Saat memperbaiki instalasi lampu, menempel kertas peringatan saja tidak cukup jika orang lain tidak membaca. Mengunci saklar secara fisik, mengantongi kuncinya sendiri, lalu menguji tidak ada arus tersisa adalah inti keselamatan LOTO.',
  },
  objectives: [
    'Menjelaskan tujuan konseptual Lockout (kunci fisik) dan Tagout (label peringatan) serta mengapa E-Stop tidak cukup.',
    'Mengenali enam jenis sumber energi berbahaya tersimpan selain listrik.',
    'Membedakan peran Authorized Employee vs Affected Employee serta batas tegas keselamatan PE Intern.',
  ],
  introduction: [
    'Banyak kecelakaan serius di pabrik justru terjadi ketika mesin sedang dalam perbaikan — saat seseorang mengira mesin "sudah mati" karena tombol Stop ditekan, padahal masih ada energi tersimpan atau orang lain menyalakannya dari panel berbeda.',
    'Halaman ini menyajikan konsep pengendalian energi berbahaya berdasarkan referensi publik internasional OSHA 29 CFR 1910.147 dan ISO 12100. Materi ini murni untuk pemahaman konseptual dan perencanaan aman, bukan prosedur kerja resmi situs tertentu dan bukan izin melaksanakan LOTO mandiri.',
  ],
  glossary: [
    {
      term: 'Lockout vs Tagout',
      idMeaning: 'Lockout = pengunci fisik (gembok pribadi) yang menahan pemutus energi di posisi OFF; Tagout = label identitas peringatan.',
      example: 'Label saja tidak mengunci fisik — konsep OSHA mengutamakan penguncian fisik bila perangkat memungkinkan.',
    },
    {
      term: 'Hazardous Energy (Energi Berbahaya)',
      idMeaning: 'Setiap sumber energi yang dapat melukai manusia bila terlepas tanpa kendali selama servis mesin.',
      example: 'Udara bertekanan di silinder, beban ram menggantung, atau permukaan heater panas.',
    },
    {
      term: 'Zero Energy State (Try-Start)',
      idMeaning: 'Kondisi aman nol energi yang diverifikasi setelah isolasi, pelepasan energi sisa, dan uji coba tidak bisa menyala.',
      example: 'Mekanisme verifikasi wajib oleh teknisi berwenang sebelum memasuki area berbahaya.',
    },
    {
      term: 'Authorized vs Affected Employee',
      idMeaning: 'Authorized = personel terlatih & bersertifikat yang berwenang memasang/melepas LOTO; Affected = pekerja sekitar (termasuk PE Intern) yang wajib mematuhi rambu dan larangan menyentuh mesin ber-LOTO.',
      example: 'PE Intern selalu berstatus Affected dan hanya mengamati dari jalur aman.',
    },
  ],
  technicalExplanation: [
    {
      heading: 'Enam Sumber Energi Berbahaya (Konsep OSHA 29 CFR 1910.147)',
      paragraphs: ['Listrik hanyalah salah satu sumber bahaya. Saat saklar utama mati pun lima energi lain tetap bisa aktif:'],
      comparisonTable: {
        headers: ['Sumber Energi', 'Contoh Risiko Tersimpan di Manufaktur'],
        rows: [
          ['1. Listrik', 'Tegangan utama panel serta muatan kapasitor tersimpan pada inverter/VFD'],
          ['2. Pneumatik', 'Udara bertekanan yang masih terjebak di tabung dan selang silinder'],
          ['3. Hidrolik', 'Tekanan oli tersisa di saluran atau akumulator mesin press'],
          ['4. Mekanis / Gravitasi', 'Pegas tertekan atau ram mesin berat yang dapat turun oleh gravitasi'],
          ['5. Termal', 'Elemen pemanas vacuum forming atau pipa hasil brazing yang masih panas'],
          ['6. Kimia', 'Saluran bahan cairan busa PU atau bahan pembersih bertekanan'],
        ],
      },
    },
    {
      heading: 'Enam Tahap Konseptual LOTO & Batas Kewenangan Intern',
      paragraphs: ['Secara konseptual dalam OSHA 1910.147, isolasi energi oleh personel berwenang mencakup urutan berikut:'],
      bullets: [
        '1. Persiapan & pemberitahuan -> 2. Shutdown normal -> 3. Isolasi fisik seluruh sumber energi -> 4. Pasang Lock & Tag pribadi -> 5. Kendalikan/buang energi tersimpan -> 6. Verifikasi nol energi (try-out).',
        'Batas tegas PE Intern: dilarang memasang, memindahkan, atau melepas gembok/tag LOTO; dilarang masuk ke dalam area guard mesin yang sedang diservis tanpa pendampingan resmi dan izin K3.',
      ],
    },
  ],
  workflow: [],
  machines: [
    {
      name: 'Sistem Isolasi Energi & Guarding (Konseptual)',
      function: 'Mencegah start-up tak terduga dan pelepasan energi berbahaya selama aktivitas perawatan.',
      principle: 'Satu orang, satu gembok pribadi — tombol Emergency Stop hanya memutus sinyal kontrol, bukan isolasi energi fisik.',
      components: ['Gembok pribadi (Lock)', 'Label identitas (Tag)', 'Titik isolasi saklar/katup', 'Rambu zona aman'],
      inputOutput: 'Input: disiplin keselamatan kerja → Output: lingkungan perawatan bebas cedera.',
      considerations: 'Materi ini bersifat edukasi konseptual umum; pelaksanaan aktual wajib mengikuti pelatihan dan SOP K3 resmi perusahaan.',
    },
  ],
  industrialApplication: [
    'Memasukkan estimasi waktu pemasangan dan verifikasi LOTO ke dalam rencana Planned Downtime agar teknisi tidak pernah terburu-buru.',
    'Menghormati seluruh zona bertanda gembok/tag LOTO saat melakukan pengamatan atau pencatatan waktu henti.',
    'Melaporkan segera kepada pembimbing atau petugas K3 bila menemukan praktik tak aman seperti pengaman diganjal atau label tanpa gembok.',
  ],
  panasonicContext: {
    generalNote:
      'Penting: Materi ini merujuk murni pada konsep standar internasional ISO 12100 dan regulasi publik OSHA 29 CFR 1910.147. Halaman ini BUKAN SOP internal PT Panasonic Manufacturing Indonesia dan bukan panduan pelaksanaan LOTO mandiri.',
    limitationNote:
      'Pelaksanaan LOTO fisik di lingkungan pabrik nyata hanya boleh dilakukan oleh Authorized Personnel yang telah mengikuti pelatihan dan sertifikasi K3 resmi perusahaan setempat.',
  },
  defects: [
    {
      name: 'Mengandalkan Tombol E-Stop Sebagai Pengganti LOTO',
      appearance: 'Ada pihak memasuki area kerja mesin hanya karena tombol Emergency Stop sudah ditekan.',
      causes: 'Keliru menyamakan pemutus sinyal kontrol (stop) dengan pemutus energi fisik (isolasi).',
      impact: 'Risiko cedera fatal akibat start-up tak disengaja atau energi tersimpan yang lepas mendadak.',
      inspection: 'Audit K3 berkala dan penyegaran edukasi keselamatan di area kerja.',
      prevention: 'Tegaskan pembedaan jelas antara mode stop kontrol dan prosedur isolasi energi LOTO.',
      sourceLabel: 'Technical Documentation',
    },
    {
      name: 'Tagout Tanpa Lockout atau Melepas Gembok Orang Lain',
      appearance: 'Saklar hanya ditempeli kertas tanpa gembok fisik, atau pihak lain mencoba melepas gembok yang bukan miliknya.',
      causes: 'Mengabaikan prinsip satu orang satu gembok dan tergesa-gesa mengejar target.',
      impact: 'Saklar dapat dinyalakan kembali ketika teknisi masih berada di area bahaya.',
      inspection: 'Observasi kepatuhan K3 dari luar zona aman oleh pengawas resmi.',
      prevention: 'Hormati penuh setiap gembok/tag terpasang; laporkan pelanggaran ke pembimbing atau petugas K3.',
      sourceLabel: 'Technical Documentation',
    },
  ],
  productionEngineering: {
    summary:
      'Keselamatan kerja adalah fondasi pertama SQCD. PE yang matang tidak pernah memotong waktu keselamatan LOTO demi mengejar angka MTTR atau target output.',
    pillars: [
      { label: 'Conceptual Only', insight: 'Pahami konsepnya untuk perencanaan aman, bukan untuk dilakukan sendiri.' },
      { label: 'Zero Shortcuts', insight: 'Berikan alokasi waktu LOTO yang realistis dalam jadwal kerja dan analisis MTTR.' },
      { label: 'Affected Role', insight: 'PE Intern selalu berada di luar batas aman dan mematuhi aba-aba personel berwenang.' },
    ],
    scenario: {
      title: 'Kasus Hipotetis: Target Shift Hampir Habis Saat Gembok LOTO Masih Terpasang',
      situation: 'Anda memantau perawatan conveyor yang masih terpasang gembok dan label merah LOTO sementara sisa waktu shift tinggal 30 menit.',
      steps: [
        'Jangan pernah menyentuh, memindahkan, atau meminta siapa pun melepas gembok selain pemilik resminya.',
        'Tetap berdiri di jalur aman di luar pembatas area perawatan.',
        'Catat durasi downtime aktual apa adanya dan sampaikan pembaruan status objektif kepada pembimbing.',
      ],
    },
  },
  guidedPractice: {
    title: 'Latihan Terbimbing: Konsep LOTO & Batas Aman Intern',
    instruction: 'Uji pemahaman konseptual dan sikap keselamatan Anda.',
    steps: [
      {
        kind: 'choice',
        id: 'l4-12-p1',
        prompt: 'Mengapa menekan tombol Emergency Stop (E-Stop) TIDAK cukup menggantikan prosedur LOTO?',
        options: [
          { id: 'a', label: 'E-Stop hanya memutus sinyal kontrol; energi berbahaya fisik (listrik/udara/oli/gravitasi) belum terisolasi dan terkunci', feedback: 'Tepat! Energi tersimpan atau pengaktifan ulang tak sengaja tetap mengancam keselamatan.' },
          { id: 'b', label: 'Karena warna tombol E-Stop terlalu mudah terlihat', feedback: 'Kurang tepat. Justru warna merahnya agar mudah ditemukan saat darurat.' },
          { id: 'c', label: 'Karena E-Stop hanya berfungsi pada mesin manual', feedback: 'Kurang tepat. E-Stop adalah bagian rangkaian kontrol pada mesin otomatis.' },
        ],
        correctOptionId: 'a',
      },
      {
        kind: 'choice',
        id: 'l4-12-p2',
        prompt: 'Jika listrik mesin press sudah dimatikan dan digembok, mengapa ram bagian atas tetap berpotensi berbahaya?',
        options: [
          { id: 'a', label: 'Karena energi mekanis/gravitasi dan sisa tekanan hidrolik masih bisa tersimpan', feedback: 'Tepat! Itu sebabnya konsep LOTO mencakup pengendalian energi tersimpan selain listrik.' },
          { id: 'b', label: 'Karena tidak ada risiko sama sekali bila listrik sudah OFF', feedback: 'Kurang tepat. 5 sumber energi non-listrik tetap dapat menyebabkan cedera serius.' },
          { id: 'c', label: 'Karena cat mesin menjadi licin saat listrik mati', feedback: 'Kurang tepat. Bahaya utamanya adalah pelepasan energi gravitasi dan tekanan sisa.' },
        ],
        correctOptionId: 'a',
      },
    ],
  },
  takeaways: [
    'LOTO mengunci sumber energi secara fisik (Lock) dan memasang identitas (Tag) serta mewajibkan verifikasi nol energi.',
    'Waspadai 6 sumber energi berbahaya: Listrik, Pneumatik, Hidrolik, Mekanis/Gravitasi, Termal, dan Kimia.',
    'Tombol Emergency Stop tidak menggantikan isolasi fisik LOTO.',
    'PE Intern berstatus Affected: materi ini bersifat konseptual, bukan izin melakukan LOTO sendiri.',
  ],
  knowledgePreview: [
    {
      kind: 'Sebab–Akibat',
      question: 'Apa beda peran Authorized Employee dan Affected Employee pada konsep OSHA 1910.147?',
      hint: 'Authorized adalah teknisi terlatih/berizin yang menerapkan LOTO; Affected adalah pekerja sekitar (termasuk intern) yang wajib mematuhi larangan menyentuh.',
    },
  ],
};

export default content;

import type { KnowledgeQuestion } from '../types';

export const LEVEL_4_QUESTIONS: KnowledgeQuestion[] = [
  // ===================== l4-01 — Production Planning and Scheduling (3) =====================
  {
    id: 'q-m04-07',
    lessonId: 'l4-01',
    kind: 'Pemahaman Konsep',
    prompt: 'Apa perbedaan utama antara Production Planning dan Production Control?',
    options: [
      {
        id: 'a',
        label: 'Planning menyusun rencana/target sebelum shift; Control memantau pelaksanaan aktual vs rencana dan mengoordinasikan respons atas deviasi',
        feedback: 'Tepat! Planning menyiapkan arah kerja, sedangkan Control memastikan eksekusi aktual tetap selaras dengan rencana.',
      },
      {
        id: 'b',
        label: 'Planning hanya untuk gudang, Control hanya untuk ruang rapat direksi',
        feedback: 'Kurang tepat. Keduanya terhubung langsung ke jadwal dan operasi lantai produksi.',
      },
      {
        id: 'c',
        label: 'Keduanya berarti hal yang sama persis tanpa perbedaan fungsi',
        feedback: 'Kurang tepat. Planning berfokus pada penyusunan rencana, sedangkan Control berfokus pada pemantauan dan koreksi.',
      },
      {
        id: 'd',
        label: 'Control hanya dilakukan sekali setahun saat audit keuangan',
        feedback: 'Kurang tepat. Production Control berjalan terus-menerus setiap jam dan setiap shift.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Tanpa Production Control, rencana terbaik di atas kertas tidak akan mendeteksi hambatan material, downtime, atau cacat yang muncul selama operasi berlangsung.',
  },
  {
    id: 'q-m04-08',
    lessonId: 'l4-01',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa risiko utama jika jadwal produksi sering diubah mendadak di tengah shift (schedule instability) tanpa koordinasi ke cabang paralel?',
    options: [
      {
        id: 'a',
        label: 'Waktu changeover membengkak, komponen paralel berpotensi tidak cocok/terlambat, dan risiko salah label meningkat',
        feedback: 'Tepat! Perubahan mendadak mengacaukan kesiapan cetakan, label, serta sinkronisasi jalur paralel.',
      },
      {
        id: 'b',
        label: 'Semua mesin press otomatis bekerja dua kali lebih cepat',
        feedback: 'Kurang tepat. Pergantian jadwal mendadak tidak mempercepat mesin, justru menambah waktu setup.',
      },
      {
        id: 'c',
        label: 'Stok gudang selalu menjadi nol tanpa dampak pengiriman',
        feedback: 'Kurang tepat. Ketidaksinkronan komponen justru memicu penumpukan WIP atau line stop.',
      },
      {
        id: 'd',
        label: 'Preventive Maintenance menjadi tidak pernah diperlukan',
        feedback: 'Kurang tepat. Kebutuhan perawatan mesin tetap berjalan bahkan sering terganggu akibat jadwal tidak stabil.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pada perakitan kulkas yang memiliki cabang paralel (liner plastik vs panel logam vs pintu), perubahan urutan mendadak menyebabkan ketidaksinkronan komponen serta pemborosan waktu setup.',
  },
  {
    id: 'q-l4-01-03',
    lessonId: 'l4-01',
    kind: 'Perhitungan',
    prompt:
      'Dalam satu shift dengan waktu tersedia 450 menit, dilakukan 5 kali changeover masing-masing 15 menit. Berapa persen waktu produksi tersedia yang habis untuk changeover?',
    options: [
      {
        id: 'a',
        label: '3,3%',
        feedback: 'Kurang tepat. Itu hanya 15 ÷ 450 (satu kali changeover), bukan 5 kali.',
      },
      {
        id: 'b',
        label: '16,7%',
        feedback: 'Tepat! Total changeover = 5 × 15 = 75 menit, sehingga 75 ÷ 450 × 100% = 16,7%.',
      },
      {
        id: 'c',
        label: '25,0%',
        feedback: 'Kurang tepat. Periksa kembali hasil perkalian 5 × 15 dan pembagian terhadap 450.',
      },
      {
        id: 'd',
        label: '75,0%',
        feedback: 'Kurang tepat. 75 adalah jumlah menitnya, bukan persentase dari 450 menit.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Total waktu changeover = 5 × 15 = 75 menit. Persentase kehilangan waktu = (75 ÷ 450) × 100% = 16,7%.',
  },

  // ===================== l4-02 — Production Monitoring (3) =====================
  {
    id: 'q-m04-09',
    lessonId: 'l4-02',
    kind: 'Skenario PE',
    prompt:
      'Mengapa pemantauan output per jam (hour-by-hour) jauh lebih efektif dibanding hanya merekap total produksi sekali di akhir shift?',
    options: [
      {
        id: 'a',
        label: 'Agar penyimpangan di jam ke-2 atau ke-3 langsung terlihat dan bisa segera dieskalasi sebelum kerugian menumpuk sampai akhir shift',
        feedback: 'Tepat! Pemantauan per jam memberi umpan balik cepat agar tim masih punya waktu bertindak di shift yang sama.',
      },
      {
        id: 'b',
        label: 'Karena operator tidak diperbolehkan menulis di akhir shift',
        feedback: 'Kurang tepat. Rekap akhir shift tetap ada, tetapi hanya sebagai ringkasan, bukan alat deteksi dini.',
      },
      {
        id: 'c',
        label: 'Supaya grafik laporan memiliki lebih banyak warna',
        feedback: 'Kurang tepat. Tujuan utamanya adalah kecepatan deteksi dan respons koreksi.',
      },
      {
        id: 'd',
        label: 'Agar masalah defect otomatis menghilang sendiri',
        feedback: 'Kurang tepat. Pencatatan tidak menghilangkan defect tanpa eskalasi dan tindakan perbaikan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pemantauan berkala menciptakan umpan balik cepat (fast feedback loop) sehingga leader, QC, dan maintenance masih punya waktu bertindak di shift yang sama.',
  },
  {
    id: 'q-l4-02-02',
    lessonId: 'l4-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada papan visual monitoring, banyak kotak merah tercatat setiap jam tetapi tidak pernah ada PIC yang datang menindaklanjuti. Apa kelemahan utamanya?',
    options: [
      {
        id: 'a',
        label: 'Sistem baru menjalankan Monitoring pasif ("report only") dan belum menjalankan Control',
        feedback: 'Tepat! Control menuntut adanya eskalasi, tindakan koreksi, dan verifikasi pemulihan.',
      },
      {
        id: 'b',
        label: 'Target produksi per jam seharusnya dihapus saja',
        feedback: 'Kurang tepat. Menghapus target hanya menghilangkan standar pembanding.',
      },
      {
        id: 'c',
        label: 'Lampu Andon seharusnya dimatikan agar ruangan lebih tenang',
        feedback: 'Kurang tepat. Mematikan sinyal justru menyembunyikan gangguan dari tim pendukung.',
      },
      {
        id: 'd',
        label: 'Data tersebut pasti salah hitung secara otomatis',
        feedback: 'Kurang tepat. Masalahnya ada pada ketiadaan tindak lanjut, bukan otomatis pada rumus.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Monitoring melihat kondisi nyata, sedangkan Control mengoordinasikan respons dan memastikan proses kembali mengikuti irama target.',
  },
  {
    id: 'q-l4-02-03',
    lessonId: 'l4-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam logika umum sinyal visual Andon di lantai produksi, apa arti lampu Kuning?',
    options: [
      {
        id: 'a',
        label: 'Lini aman dan tidak perlu perhatian apa pun',
        feedback: 'Kurang tepat. Kondisi normal umumnya ditunjukkan oleh lampu hijau.',
      },
      {
        id: 'b',
        label: 'Peringatan dini: operator butuh bantuan/material atau ada gejala melambat meski lini belum berhenti total',
        feedback: 'Tepat! Lampu kuning memanggil dukungan lebih awal sebelum berkembang menjadi henti total (merah).',
      },
      {
        id: 'c',
        label: 'Lampu penghemat energi saat jam istirahat',
        feedback: 'Kurang tepat. Andon adalah sinyal status produksi dan eskalasi bantuan.',
      },
      {
        id: 'd',
        label: 'Tanda mesin sedang dalam penguncian LOTO',
        feedback: 'Kurang tepat. Status LOTO ditunjukkan oleh gembok dan tag fisik resmi di titik isolasi.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Hijau berarti normal, kuning menandakan peringatan butuh bantuan dini sebelum berhenti, dan merah menandakan lini berhenti yang butuh tindakan segera.',
  },

  // ===================== l4-03 — Production Control Dashboard (3) =====================
  {
    id: 'q-m04-01',
    lessonId: 'l4-03',
    kind: 'Interpretasi Data',
    prompt:
      'Pada kasus Production Control Dashboard: Target = 500 unit, Aktual Total = 420 unit, Defect = 18 unit, Downtime = 65 mnt. Berapa Good Output dan selisih efektif unit baik terhadap target?',
    options: [
      {
        id: 'a',
        label: 'Good Output 420 unit; selisih −80 unit',
        feedback: 'Kurang tepat. 420 unit masih mencakup 18 unit defect yang tidak layak kirim.',
      },
      {
        id: 'b',
        label: 'Good Output 402 unit; selisih efektif −98 unit baik terhadap target 500',
        feedback: 'Tepat! 420 − 18 = 402 unit layak kirim, sehingga selisih efektifnya 402 − 500 = −98 unit baik.',
      },
      {
        id: 'c',
        label: 'Good Output 438 unit; selisih −62 unit',
        feedback: 'Kurang tepat. Defect harus dikurangkan dari Aktual Total, bukan ditambahkan.',
      },
      {
        id: 'd',
        label: 'Good Output 482 unit; selisih −18 unit',
        feedback: 'Kurang tepat. Itu mengurangi defect dari Target, bukan dari Aktual Total.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Good Output = 420 − 18 = 402 unit layak kirim. Meskipun Production Variance total tertulis −80 unit (420 − 500), kekurangan efektif unit baik siap kirim sebenarnya −98 unit (402 − 500).',
  },
  {
    id: 'q-m04-02',
    lessonId: 'l4-03',
    kind: 'Skenario PE',
    prompt:
      'Masih pada kasus Target 500, Aktual 420, Defect 18, Downtime 65 mnt: data tambahan apa yang WAJIB Anda minta sebelum dapat menghitung angka OEE secara pasti?',
    options: [
      {
        id: 'a',
        label: 'Warna seragam operator dan harga jual kulkas',
        feedback: 'Kurang tepat. Informasi tersebut tidak termasuk komponen perhitungan OEE.',
      },
      {
        id: 'b',
        label: 'Planned Production Time dan Ideal Cycle Time',
        feedback: 'Tepat! Planned Production Time dibutuhkan untuk Availability, sedangkan Ideal Cycle Time dibutuhkan untuk Performance.',
      },
      {
        id: 'c',
        label: 'Jumlah kursi di ruang istirahat pabrik',
        feedback: 'Kurang tepat. Tidak relevan dengan perhitungan kinerja mesin atau lini.',
      },
      {
        id: 'd',
        label: 'Nama vendor cat gedung pabrik',
        feedback: 'Kurang tepat. Data tersebut tidak digunakan dalam rumus A × P × Q.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Untuk menghitung Availability dibutuhkan Planned Production Time; untuk menghitung Performance dibutuhkan Ideal Cycle Time. Tanpa keduanya, OEE tidak boleh ditebak.',
  },
  {
    id: 'q-l4-03-03',
    lessonId: 'l4-03',
    kind: 'Perhitungan',
    prompt:
      'Berdasarkan kasus sintetis Aktual Total = 420 unit dan Defect = 18 unit (Target = 500 unit), berapa nilai Production Achievement dan Defect Rate?',
    options: [
      {
        id: 'a',
        label: 'Achievement = 84,0%; Defect Rate = 4,29%',
        feedback: 'Tepat! Achievement = (420 ÷ 500) × 100% = 84,0% dan Defect Rate = (18 ÷ 420) × 100% = 4,29%.',
      },
      {
        id: 'b',
        label: 'Achievement = 80,4%; Defect Rate = 3,60%',
        feedback: 'Kurang tepat. 3,60% membagi 18 dengan Target 500, bukan Aktual Total 420.',
      },
      {
        id: 'c',
        label: 'Achievement = 84,0%; Defect Rate = 18,0%',
        feedback: 'Kurang tepat. 18 adalah jumlah unit cacat, bukan persentase.',
      },
      {
        id: 'd',
        label: 'Achievement = 95,7%; Defect Rate = 4,29%',
        feedback: 'Kurang tepat. 95,7% adalah nilai Quality Rate (402 ÷ 420), bukan Achievement terhadap Target 500.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Production Achievement = (420 ÷ 500) × 100% = 84,0%. Defect Rate = (18 ÷ 420) × 100% = 4,29% dari total unit aktual.',
  },

  // ===================== l4-04 — Production Data Collection (3) =====================
  {
    id: 'q-m04-03',
    lessonId: 'l4-04',
    kind: 'Diagnosis Masalah',
    prompt:
      'Saat merekap data mingguan, ternyata 45% durasi downtime tertulis sebagai kategori "Lain-lain". Apa langkah paling tepat bagi intern PE?',
    options: [
      {
        id: 'a',
        label: 'Menghapus semua baris "Lain-lain" supaya grafik terlihat rapi',
        feedback: 'Kurang tepat. Menghapusnya justru menghilangkan hampir separuh kehilangan waktu nyata.',
      },
      {
        id: 'b',
        label: 'Menelusuri catatan mentah/operator untuk memahami kejadian sebenarnya, lalu mengusulkan kode alasan lebih spesifik kepada pembimbing',
        feedback: 'Tepat! Mengurai kategori umum mengembalikan nilai analisis Pareto.',
      },
      {
        id: 'c',
        label: 'Membagi rata 45% tersebut ke kategori kerusakan listrik',
        feedback: 'Kurang tepat. Mengubah kategori tanpa bukti membuat analisis akar masalah menyesatkan.',
      },
      {
        id: 'd',
        label: 'Mengubah satuan menit menjadi jam agar terlihat lebih kecil',
        feedback: 'Kurang tepat. Mengubah satuan tidak memperbaiki ketiadaan detail penyebab.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Kategori umum yang mendominasi membuat Pareto kehilangan manfaat analisis. Telusuri fakta lapangan dan rapikan daftar kode alasan bersama pembimbing & supervisor.',
  },
  {
    id: 'q-l4-04-02',
    lessonId: 'l4-04',
    kind: 'Skenario PE',
    prompt:
      'Counter HMI mencatat 432 unit, tetapi rekap akhir shift operator hanya mencatat 420 unit. Apa tindakan rekonsiliasi yang benar?',
    options: [
      {
        id: 'a',
        label: 'Langsung mengganti angka HMI menjadi 420 agar laporan terlihat sinkron',
        feedback: 'Kurang tepat. Menimpa data tanpa pemeriksaan menghapus jejak masalah nyata.',
      },
      {
        id: 'b',
        label: 'Menelusuri fisik selisih 12 unit (rework, double-count sensor, atau unit di conveyor) lalu mencatat penjelasan secara transparan',
        feedback: 'Tepat! Rekonsiliasi menjelaskan sebab selisih sehingga perbaikan dapat tepat sasaran.',
      },
      {
        id: 'c',
        label: 'Mengambil rata-rata keduanya (426 unit) tanpa mengecek ke lini',
        feedback: 'Kurang tepat. Angka rata-rata hanyalah tebakan tanpa bukti fisik.',
      },
      {
        id: 'd',
        label: 'Mengabaikan selisih karena angkanya di bawah 20 unit',
        feedback: 'Kurang tepat. Selisih kecil yang berulang setiap shift dapat menjadi ratusan unit per bulan.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Selisih antara dua sumber independen selalu menjadi petunjuk berharga (mis. sensor counter menghitung ulang unit rework atau beda batas waktu cut-off shift).',
  },
  {
    id: 'q-l4-04-03',
    lessonId: 'l4-04',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Apa dampak langsung jika Shift A mencatat downtime dalam satuan menit sedangkan Shift B dalam jam pada satu spreadsheet gabungan tanpa label satuan?',
    options: [
      {
        id: 'a',
        label: 'Total downtime dan KPI turunan (seperti Availability) akan meleset drastis saat dijumlahkan',
        feedback: 'Tepat! Penjumlahan satuan berbeda merusak akurasi seluruh analisis.',
      },
      {
        id: 'b',
        label: 'Spreadsheet otomatis mengetahui dan mengonversi kedua satuan tersebut',
        feedback: 'Kurang tepat. Spreadsheet hanya menghitung angka mentah kecuali dikonversi oleh rumus eksplisit.',
      },
      {
        id: 'c',
        label: 'Tidak berdampak selama jumlah total unit akurat',
        feedback: 'Kurang tepat. Data waktu tetap wajib seragam agar perhitungan downtime dan OEE benar.',
      },
      {
        id: 'd',
        label: 'Defect Rate otomatis berubah menjadi nol',
        feedback: 'Kurang tepat. Kesalahan satuan waktu merusak metrik waktu, bukan menghapus unit defect.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Konsistensi satuan adalah salah satu dari empat syarat data valid (Akurat, Lengkap, Tepat Waktu, Konsisten).',
  },

  // ===================== l4-05 — Reporting and Documentation (3) =====================
  {
    id: 'q-l4-05-01',
    lessonId: 'l4-05',
    kind: 'Pemahaman Konsep',
    prompt:
      'Setelah selesai mengamati area transfer perakitan dari jalur aman dan menemukan 3 kali minor stop, template simulasi mana yang paling sesuai digunakan?',
    options: [
      {
        id: 'a',
        label: 'TPL-A — Daily Activity Report',
        feedback: 'Kurang tepat. TPL-A merangkum seluruh aktivitas harian secara umum, bukan detail lokasi dan waktu observasi.',
      },
      {
        id: 'b',
        label: 'TPL-B — Production Observation Report',
        feedback: 'Tepat! TPL-B memuat lokasi, proses, waktu, kondisi aktual, data, temuan awal, dan verifikasi lanjutan.',
      },
      {
        id: 'c',
        label: 'TPL-C — Maintenance Follow-up Report',
        feedback: 'Kurang tepat. TPL-C khusus untuk memantau status tiket Work Order.',
      },
      {
        id: 'd',
        label: 'TPL-D — Production Performance Summary',
        feedback: 'Kurang tepat. TPL-D merangkum KPI shift (Target, Aktual, Achievement, Defect, Downtime).',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Gunakan template sesuai konteks: TPL-A (harian), TPL-B (observasi aman di lini), TPL-C (follow-up Work Order), dan TPL-D (ringkasan KPI shift).',
  },
  {
    id: 'q-l4-05-02',
    lessonId: 'l4-05',
    kind: 'Skenario PE',
    prompt:
      'Manakah kalimat laporan di bawah ini yang paling objektif, faktual, dan sesuai batas wewenang PE Intern?',
    options: [
      {
        id: 'a',
        label: '"Operator sepertinya kurang fokus sehingga mesin sering berhenti pagi ini"',
        feedback: 'Kurang tepat. Menyalahkan orang tanpa bukti data terukur.',
      },
      {
        id: 'b',
        label: '"Terjadi 3 henti singkat (±30 mnt kumulatif) pada jam 10:00 di sensor keluaran; perlu verifikasi teknisi berwenang"',
        feedback: 'Tepat! Memisahkan fakta (jumlah, durasi, jam, lokasi) dari kesimpulan penyebab yang belum diverifikasi.',
      },
      {
        id: 'c',
        label: '"Sensor sudah pasti rusak dan harus segera diganti siang ini"',
        feedback: 'Kurang tepat. Menetapkan diagnosa final tanpa verifikasi teknis bukan wewenang intern.',
      },
      {
        id: 'd',
        label: '"Kondisi lini lumayan lancar meski ada beberapa kendala kecil"',
        feedback: 'Kurang tepat. Terlalu kabur tanpa angka, waktu, atau tindak lanjut jelas.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Laporan teknis profesional selalu memuat angka/waktu/lokasi terukur, memisahkan fakta dari dugaan, dan mencantumkan kebutuhan verifikasi oleh pihak berwenang.',
  },
  {
    id: 'q-l4-05-03',
    lessonId: 'l4-05',
    kind: 'Pemahaman Konsep',
    prompt:
      'Pada TPL-D (Production Performance Summary), mengapa mencantumkan keterbatasan data seperti "OEE belum dihitung karena Planned Time belum tersedia" sangat penting?',
    options: [
      {
        id: 'a',
        label: 'Menjaga kejujuran analisis agar pembaca tidak mengambil keputusan dari angka tebakan',
        feedback: 'Tepat! Transparansi data kurang meningkatkan kredibilitas laporan dan memicu pengumpulan data yang benar.',
      },
      {
        id: 'b',
        label: 'Supaya laporan terlihat lebih panjang tanpa harus menghitung KPI lain',
        feedback: 'Kurang tepat. Achievement, Variance, Good Output, dan Defect Rate tetap dihitung.',
      },
      {
        id: 'c',
        label: 'Karena OEE tidak pernah dipakai di industri manufaktur',
        feedback: 'Kurang tepat. OEE sangat umum dipakai bila data inputnya lengkap dan tervalidasi.',
      },
      {
        id: 'd',
        label: 'Agar supervisor tidak boleh bertanya soal KPI',
        feedback: 'Kurang tepat. Justru catatan ini membuka koordinasi untuk melengkapi data ke PPIC/leader.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Lebih baik menyatakan jujur data mana yang masih kurang daripada menuliskan angka OEE hasil asumsi yang berisiko menyesatkan rapat manajemen.',
  },

  // ===================== l4-06 — Maintenance Fundamentals (3) =====================
  {
    id: 'q-l4-06-01',
    lessonId: 'l4-06',
    kind: 'Pemahaman Konsep',
    prompt:
      'Teknisi menjadwalkan penggantian seal silinder yang mulai merembes tipis pada jam istirahat besok sebelum mesin berhenti. Ini termasuk strategi?',
    options: [
      {
        id: 'a',
        label: 'Breakdown Maintenance (BM)',
        feedback: 'Kurang tepat. BM baru terjadi secara darurat setelah mesin berhenti total.',
      },
      {
        id: 'b',
        label: 'Corrective Maintenance (CM)',
        feedback: 'Tepat! CM memperbaiki anomali atau gejala awal secara terencana sebelum terjadi henti mendadak.',
      },
      {
        id: 'c',
        label: 'Bukan bagian dari Maintenance',
        feedback: 'Kurang tepat. Penanganan gejala dini justru inti dari perawatan proaktif.',
      },
      {
        id: 'd',
        label: 'Reactive Firefighting',
        feedback: 'Kurang tepat. Perbaikan dijadwalkan saat jam istirahat sehingga terkendali, bukan panik darurat.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Tiga strategi utama: Preventive (terjadwal sebelum rusak), Corrective (terencana saat ditemukan gejala awal), dan Breakdown (darurat setelah mesin mati).',
  },
  {
    id: 'q-l4-06-02',
    lessonId: 'l4-06',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa ciri utama pabrik yang terjebak dalam budaya "pemadam kebakaran" (reactive maintenance)?',
    options: [
      {
        id: 'a',
        label: 'Sebagian besar jam kerja teknisi habis menangani breakdown mendadak sementara jadwal PM terbengkalai',
        feedback: 'Tepat! Pola reaktif memicu siklus kerusakan berulang dan stres kerja tinggi.',
      },
      {
        id: 'b',
        label: 'Slot PM dilindungi dengan baik di dalam jadwal Gantt produksi',
        feedback: 'Kurang tepat. Melindungi slot PM adalah ciri budaya perawatan proaktif.',
      },
      {
        id: 'c',
        label: 'Riwayat kerusakan mesin selalu tercatat lengkap dalam format 5W1H',
        feedback: 'Kurang tepat. Dokumentasi rapi justru mendukung transisi ke perawatan terencana.',
      },
      {
        id: 'd',
        label: 'Unplanned downtime sangat rendah dan stabil setiap bulan',
        feedback: 'Kurang tepat. Itu hasil dari program pemeliharaan yang matang, bukan reaktif.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pabrik yang sehat menggeser porsi pekerjaan dari perbaikan darurat (BM) menuju perawatan terjadwal (PM) dan korektif terencana (CM).',
  },
  {
    id: 'q-l4-06-03',
    lessonId: 'l4-06',
    kind: 'Skenario PE',
    prompt:
      'Bagaimana bentuk kolaborasi paling ideal antara Production Engineer (PE) dan tim Maintenance?',
    options: [
      {
        id: 'a',
        label: 'PE memantau dampak output/downtime serta tren data, sementara Maintenance memimpin pemulihan teknis mesin secara aman',
        feedback: 'Tepat! Kolaborasi berbasis data dan saling menghormati batas keahlian.',
      },
      {
        id: 'b',
        label: 'PE Intern membongkar mesin sendiri agar beban teknisi berkurang',
        feedback: 'Kurang tepat. Intern tidak memiliki izin atau sertifikasi K3 untuk perbaikan fisik mesin.',
      },
      {
        id: 'c',
        label: 'PE menyalahkan Maintenance setiap kali target produksi meleset',
        feedback: 'Kurang tepat. Budaya menyalahkan merusak keterbukaan laporan dan kerja sama tim.',
      },
      {
        id: 'd',
        label: 'Keduanya bekerja terpisah tanpa berbagi data downtime maupun jadwal PM',
        feedback: 'Kurang tepat. Tanpa koordinasi, slot PM mudah berbenturan dengan target produksi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'PE dan Maintenance berbagi tujuan yang sama: mesin aman, andal, dan mampu memenuhi jadwal produksi.',
  },

  // ===================== l4-07 — Preventive Maintenance (3) =====================
  {
    id: 'q-m04-10',
    lessonId: 'l4-07',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pabrik terus menunda jadwal Preventive Maintenance (PM) selama berminggu-minggu demi mengejar target output harian. Apa konsekuensi paling umum yang terjadi?',
    options: [
      {
        id: 'a',
        label: 'Keausan menumpuk hingga memicu Breakdown Maintenance mendadak yang durasi & biayanya jauh lebih besar dibanding jendela PM yang ditunda',
        feedback: 'Tepat! Menunda PM menumpuk risiko unplanned downtime besar di kemudian hari.',
      },
      {
        id: 'b',
        label: 'Komponen mesin otomatis memperbaiki diri selama produksi penuh',
        feedback: 'Kurang tepat. Keausan mekanis bersifat kumulatif dan tidak bisa pulih sendiri.',
      },
      {
        id: 'c',
        label: 'Konsumsi energi mesin selalu turun drastis',
        feedback: 'Kurang tepat. Gesekan dan sumbatan filter justru membuat mesin bekerja lebih berat.',
      },
      {
        id: 'd',
        label: 'PM Compliance otomatis tetap bernilai 100%',
        feedback: 'Kurang tepat. Tugas PM yang melewati jadwal akan menurunkan nilai PM Compliance.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Menunda PM demi output jangka pendek mendorong pabrik ke budaya "pemadam kebakaran" (reactive maintenance), meningkatkan unplanned downtime dan risiko keselamatan.',
  },
  {
    id: 'q-m04-11',
    lessonId: 'l4-07',
    kind: 'Diagnosis Masalah',
    prompt:
      'Sebuah mesin mencatat PM Compliance 100% selama 3 bulan berturut-turut, namun kerusakan sensor yang sama tetap muncul 4 kali sebulan. Evaluasi apa yang paling tepat?',
    options: [
      {
        id: 'a',
        label: 'Tinjau isi dan kualitas checklist PM — bisa jadi area/komponen penyebab belum tercakup, kriteria OK/NG kabur, atau frekuensi PM kurang rapat',
        feedback: 'Tepat! Kepatuhan jadwal harus diimbangi kualitas isi checklist dan efektivitas nyata.',
      },
      {
        id: 'b',
        label: 'Rayakan hasil karena PM Compliance sudah 100%',
        feedback: 'Kurang tepat. Kerusakan berulang menandakan program PM belum efektif menjaga keandalan.',
      },
      {
        id: 'c',
        label: 'Hentikan seluruh program PM karena dianggap tidak ada gunanya',
        feedback: 'Kurang tepat. Menghapus PM justru akan memicu kerusakan lain yang lebih parah.',
      },
      {
        id: 'd',
        label: 'Sembunyikan catatan kerusakan sensor dari laporan bulanan',
        feedback: 'Kurang tepat. Menyembunyikan data menghambat perbaikan akar masalah.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Keberhasilan PM diukur dari menurunnya unplanned downtime (efektivitas), bukan sekadar jumlah kertas tercentang (kepatuhan).',
  },
  {
    id: 'q-l4-07-03',
    lessonId: 'l4-07',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa perbedaan utama antara Time-Based Maintenance (TBM) dan Condition-Based Maintenance (CBM)?',
    options: [
      {
        id: 'a',
        label: 'TBM mengikuti jadwal kalender/jam operasi tetap, sedangkan CBM dipicu pembacaan kondisi aktual mesin (suhu, getaran, tekanan)',
        feedback: 'Tepat! TBM berbasis waktu, sementara CBM berbasis gejala fisik terukur.',
      },
      {
        id: 'b',
        label: 'TBM hanya untuk mesin listrik, CBM hanya untuk mesin plastik',
        feedback: 'Kurang tepat. Keduanya dapat diterapkan di berbagai jenis mesin sesuai karakteristik keausan.',
      },
      {
        id: 'c',
        label: 'CBM baru dilakukan setelah mesin mati mendadak',
        feedback: 'Kurang tepat. CBM mendeteksi gejala dini sebelum kegagalan total terjadi.',
      },
      {
        id: 'd',
        label: 'Keduanya tidak memerlukan checklist maupun standar OK/NG',
        feedback: 'Kurang tepat. Standar batas kondisi sangat penting bagi konsistensi inspeksi PM.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'TBM cocok untuk komponen dengan umur pakai terprediksi; CBM ideal untuk mesin kritis agar komponen diganti tepat saat gejalanya mulai melewati ambang.',
  },

  // ===================== l4-08 — Corrective Maintenance (3) =====================
  {
    id: 'q-m04-04',
    lessonId: 'l4-08',
    kind: 'Diagnosis Masalah',
    prompt:
      'Dari total breakdown 90 menit, perbaikan fisik teknisi ternyata hanya 20 menit, sedangkan 45 menit habis untuk mencari suku cadang dan 25 menit sisanya deteksi/tunggu. Di mana peluang perbaikan terbesar?',
    options: [
      {
        id: 'a',
        label: 'Memaksa teknisi memperbaiki 2 kali lebih cepat sambil melewatkan pengecekan',
        feedback: 'Kurang tepat. Berisiko terhadap K3 dan hanya menyentuh porsi kecil (20 menit).',
      },
      {
        id: 'b',
        label: 'Mengevaluasi tata letak, identifikasi, dan ketersediaan stok suku cadang kritis',
        feedback: 'Tepat! Separuh waktu henti (45 menit) habis pada waktu tunggu suku cadang.',
      },
      {
        id: 'c',
        label: 'Menghapus proses pencatatan Work Order',
        feedback: 'Kurang tepat. Menghapus pencatatan menghilangkan visibilitas penyebab downtime.',
      },
      {
        id: 'd',
        label: 'Melewati langkah verifikasi aman setelah mesin hidup',
        feedback: 'Kurang tepat. Melewatkan verifikasi berbahaya bagi operator dan kualitas produk.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Separuh waktu henti (45 dari 90 menit) berada pada waktu tunggu suku cadang. Menata stok dan identifikasi spare part kritis memangkas MTTR jauh lebih efektif dan aman.',
  },
  {
    id: 'q-l4-08-03',
    lessonId: 'l4-08',
    kind: 'Skenario PE',
    prompt:
      'Dalam urutan observasi gangguan dasar oleh intern PE saat mesin bermasalah, apa hal terpenting yang TIDAK boleh dilampaui?',
    options: [
      {
        id: 'a',
        label: 'Membongkar sensor dan mengencangkan kabel panel sendiri agar cepat selesai',
        feedback: 'Kurang tepat. Intern dilarang melakukan perbaikan fisik atau menyentuh panel mesin.',
      },
      {
        id: 'b',
        label: 'Tetap di luar zona bahaya, kumpulkan fakta gejala & linimasa henti, lalu koordinasikan ke personel berwenang',
        feedback: 'Tepat! Ini batas aman dan kontribusi paling bernilai seorang intern PE.',
      },
      {
        id: 'c',
        label: 'Mengganti pengaturan tekanan FRL tanpa mencatat angka awal',
        feedback: 'Kurang tepat. Mengubah parameter mesin tanpa wewenang dapat menimbulkan cacat atau bahaya.',
      },
      {
        id: 'd',
        label: 'Menghapus log alarm agar layar HMI terlihat bersih',
        feedback: 'Kurang tepat. Menghapus log alarm menghilangkan petunjuk penting untuk diagnosa teknisi.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Intern PE mendukung troubleshooting lewat pengamatan aman, pencatatan kronologi yang akurat, dan komunikasi efektif ke leader/teknisi berwenang — bukan perbaikan fisik tanpa izin.',
  },
  {
    id: 'q-l4-08-04',
    lessonId: 'l4-08',
    kind: 'Pemahaman Konsep',
    prompt:
      'Setelah perbaikan breakdown selesai dan mesin kembali menyala, mengapa pemeriksaan unit pertama (first-piece check) oleh QC tetap wajib dilakukan?',
    options: [
      {
        id: 'a',
        label: 'Untuk memastikan perbaikan tidak menggeser setelan proses sehingga unit yang dihasilkan tetap memenuhi standar mutu',
        feedback: 'Tepat! Mesin menyala normal belum menjamin dimensi atau fungsi produk sudah bebas cacat.',
      },
      {
        id: 'b',
        label: 'Hanya untuk menambah waktu henti mesin di laporan shift',
        feedback: 'Kurang tepat. Verifikasi singkat justru mencegah produksi massal unit cacat.',
      },
      {
        id: 'c',
        label: 'Karena prosedur LOTO mewajibkan membuang minimal 50 unit produk',
        feedback: 'Kurang tepat. Pemeriksaan dilakukan pada sampel awal sesuai standar mutu, bukan membuang 50 unit.',
      },
      {
        id: 'd',
        label: 'Tidak diperlukan bila penggantian komponen memakan waktu kurang dari 30 menit',
        feedback: 'Kurang tepat. Lama perbaikan tidak menjamin ketepatan posisi/kalibrasi komponen baru.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Verifikasi uji jalan dan first-piece check memastikan mesin kembali aman sekaligus menghasilkan produk sesuai spesifikasi sebelum berjalan pada kecepatan penuh.',
  },

  // ===================== l4-09 — Work Order Management (3) =====================
  {
    id: 'q-m04-12',
    lessonId: 'l4-09',
    kind: 'Skenario PE',
    prompt:
      'Saat merekap 18 Work Order terbuka, terdapat 5 WO berstatus "Waiting Part" dan 2 di antaranya menyangkut mesin bottleneck. Bagaimana Anda menyusun laporan ke pembimbing?',
    options: [
      {
        id: 'a',
        label: 'Menempatkan 2 WO bottleneck di urutan teratas lengkap dengan lama penundaan (aging) dan potensi dampaknya ke output',
        feedback: 'Tepat! Menyoroti risiko tertinggi membantu tim memprioritaskan tindakan pembelian/perbaikan.',
      },
      {
        id: 'b',
        label: 'Mengurutkan secara acak tanpa keterangan prioritas',
        feedback: 'Kurang tepat. Tiket kritis dapat tenggelam di antara tiket minor.',
      },
      {
        id: 'c',
        label: 'Menutup kedua WO tersebut agar daftar backlog tampak kecil',
        feedback: 'Kurang tepat. Menutup tiket yang belum tuntas menyembunyikan risiko breakdown nyata.',
      },
      {
        id: 'd',
        label: 'Menunggu hingga mesin benar-benar berhenti total baru melapor',
        feedback: 'Kurang tepat. Laporan dini memungkinkan tindakan pencegahan sebelum breakdown terjadi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Pengelolaan aging backlog berbasis risiko (keselamatan, kualitas, bottleneck) membantu pimpinan maintenance & pembelian memfokuskan tindakan pada dampak terbesar.',
  },
  {
    id: 'q-l4-09-02',
    lessonId: 'l4-09',
    kind: 'Skenario PE',
    prompt:
      'Empat Work Order masuk bersamaan: (A) interlock pintu pengaman press tidak memutus mesin, (B) cat luar panel terkelupas, (C) bearing conveyor utama mulai berdengung, (D) lampu lorong gudang redup. Mana yang wajib menjadi prioritas P1 (Darurat)?',
    options: [
      {
        id: 'a',
        label: 'WO (A) — interlock pintu pengaman press tidak memutus mesin',
        feedback: 'Tepat! Risiko keselamatan manusia langsung selalu menempati prioritas tertinggi (P1).',
      },
      {
        id: 'b',
        label: 'WO (B) — cat luar panel terkelupas',
        feedback: 'Kurang tepat. Itu hanya isu kosmetik/umum (P4) tanpa risiko keselamatan langsung.',
      },
      {
        id: 'c',
        label: 'WO (C) — bearing conveyor utama mulai berdengung',
        feedback: 'Kurang tepat. Ini prioritas tinggi (P2), namun masih di bawah isu keselamatan langsung (P1).',
      },
      {
        id: 'd',
        label: 'WO (D) — lampu lorong gudang redup',
        feedback: 'Kurang tepat. Masuk prioritas sedang (P3) dibanding bahaya mekanis langsung pada mesin press.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Prioritas Work Order mengikuti risiko: Keselamatan (P1) > Mesin Kritis/Bottleneck (P2) > Dampak Kualitas/Minor (P3) > Kosmetik/Umum (P4).',
  },
  {
    id: 'q-l4-09-03',
    lessonId: 'l4-09',
    kind: 'Diagnosis Masalah',
    prompt:
      'Mengapa deskripsi Work Order "Conveyor Line A: sensor keluaran gagal baca 3x pada jam 10:00, minor stop ±30 mnt" jauh lebih baik dibanding "mesin error"?',
    options: [
      {
        id: 'a',
        label: 'Membantu teknisi mengenali lokasi, gejala, dan waktu kejadian sehingga dapat menyiapkan alat/part yang relevan sejak awal',
        feedback: 'Tepat! Informasi spesifik memangkas waktu bolak-balik dan mempercepat diagnosis.',
      },
      {
        id: 'b',
        label: 'Karena sistem CMMS menolak kalimat di bawah lima kata secara otomatis',
        feedback: 'Kurang tepat. Bukan soal syarat sistem, melainkan efektivitas komunikasi teknis di lapangan.',
      },
      {
        id: 'c',
        label: 'Agar laporan terlihat formal meski teknisi tidak membacanya',
        feedback: 'Kurang tepat. Justru deskripsi ini dipakai langsung teknisi sebelum menuju mesin.',
      },
      {
        id: 'd',
        label: 'Karena dapat menggantikan prosedur LOTO di lapangan',
        feedback: 'Kurang tepat. Deskripsi tiket tidak pernah menggantikan isolasi energi fisik.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Deskripsi gejala yang ringkas dan spesifik (asset, gejala, waktu, dampak) mengurangi waktu diagnosa awal dan mempercepat pemulihan mesin.',
  },

  // ===================== l4-10 — Maintenance KPIs (3) =====================
  {
    id: 'q-m04-05',
    lessonId: 'l4-10',
    kind: 'Interpretasi Data',
    prompt:
      'Dalam satu bulan, mesin memiliki Planned Time 200 jam, terjadi 4 kali breakdown dengan total waktu perbaikan 8 jam. Berapa nilai MTBF dan MTTR mesin tersebut?',
    termNote: 'Operating Time = Planned Time − Downtime. MTBF = Operating Time / Kegagalan. MTTR = Repair Time / Kegagalan.',
    options: [
      {
        id: 'a',
        label: 'MTBF = 50 jam; MTTR = 4 jam',
        feedback: 'Kurang tepat. MTBF memakai Operating Time (192 jam), bukan Planned Time (200 jam), dan MTTR = 8 ÷ 4 = 2 jam.',
      },
      {
        id: 'b',
        label: 'MTBF = 48 jam; MTTR = 2 jam',
        feedback: 'Tepat! Operating Time = 200 − 8 = 192 jam → MTBF = 192 ÷ 4 = 48 jam; MTTR = 8 ÷ 4 = 2 jam.',
      },
      {
        id: 'c',
        label: 'MTBF = 4 jam; MTTR = 48 jam',
        feedback: 'Kurang tepat. Nilai MTBF dan MTTR tertukar.',
      },
      {
        id: 'd',
        label: 'MTBF = 192 jam; MTTR = 8 jam',
        feedback: 'Kurang tepat. Angka tersebut masih total durasi sebelum dibagi 4 kejadian kegagalan.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Operating Time = 200 − 8 = 192 jam. Maka MTBF = 192 ÷ 4 = 48 jam per kegagalan, dan MTTR = 8 ÷ 4 = 2 jam per kegagalan (Downtime Rate = 4,0%).',
  },
  {
    id: 'q-l4-10-02',
    lessonId: 'l4-10',
    kind: 'Perhitungan',
    prompt:
      'Dari data Planned Time 200 jam, total Unplanned Downtime 8 jam, serta 17 dari 20 tugas PM selesai tepat waktu, berapa Downtime Rate dan PM Compliance?',
    options: [
      {
        id: 'a',
        label: 'Downtime Rate = 4,0%; PM Compliance = 85,0%',
        feedback: 'Tepat! Downtime Rate = (8 ÷ 200) × 100% = 4,0% dan PM Compliance = (17 ÷ 20) × 100% = 85,0%.',
      },
      {
        id: 'b',
        label: 'Downtime Rate = 4,2%; PM Compliance = 85,0%',
        feedback: 'Kurang tepat. Downtime Rate dibagi Planned Time (200 jam), bukan Operating Time (192 jam).',
      },
      {
        id: 'c',
        label: 'Downtime Rate = 96,0%; PM Compliance = 15,0%',
        feedback: 'Kurang tepat. 96,0% adalah Availability, dan 15,0% adalah porsi PM yang terlambat.',
      },
      {
        id: 'd',
        label: 'Downtime Rate = 8,0%; PM Compliance = 17,0%',
        feedback: 'Kurang tepat. Keduanya perlu dihitung sebagai rasio persen terhadap total penyebutnya.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Downtime Rate = (8 ÷ 200) × 100% = 4,0% (Availability = 96,0%). PM Compliance = (17 ÷ 20) × 100% = 85,0%.',
  },
  {
    id: 'q-l4-10-03',
    lessonId: 'l4-10',
    kind: 'Diagnosis Masalah',
    prompt:
      'Mesin B mencatat MTBF rendah (20 jam — sering rusak) tetapi MTTR sangat singkat (0,5 jam). Strategi perbaikan mana yang paling tepat?',
    options: [
      {
        id: 'a',
        label: 'Melakukan Root Cause Analysis (RCA) dan meninjau kualitas PM untuk menaikkan keandalan (MTBF)',
        feedback: 'Tepat! Pemulihannya sudah cepat; masalah utamanya adalah frekuensi kegagalan yang terlalu tinggi.',
      },
      {
        id: 'b',
        label: 'Menekan teknisi agar memperbaiki dalam 5 menit saja',
        feedback: 'Kurang tepat. Memotong menit perbaikan tidak menghentikan mesin dari sering rusak.',
      },
      {
        id: 'c',
        label: 'Membiarkan saja karena angka MTTR sudah terlihat sangat bagus',
        feedback: 'Kurang tepat. Gangguan berulang tetap menurunkan output, kualitas, dan menguras energi tim.',
      },
      {
        id: 'd',
        label: 'Menghapus catatan breakdown di bawah 1 jam',
        feedback: 'Kurang tepat. Menghilangkan data membuat MTBF tampak tinggi secara semu.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Baca MTBF dan MTTR berpasangan: MTBF rendah menunjuk ke masalah keandalan (butuh RCA & PM kuat), sedangkan MTTR tinggi menunjuk ke masalah diagnosa/akses/stok suku cadang.',
  },

  // ===================== l4-11 — Maintenance Follow-up (3) =====================
  {
    id: 'q-m04-13',
    lessonId: 'l4-11',
    kind: 'Skenario PE',
    prompt:
      'Apa keuntungan jangka panjang menuliskan catatan Machine History Log yang spesifik (waktu eksak, kode mesin, gejala, tindakan, rencana follow-up) dibanding hanya menulis "sudah dibetulkan"?',
    options: [
      {
        id: 'a',
        label: 'Memungkinkan analisis MTTR akurat, mendeteksi komponen yang berulang rusak, serta menjaga ingatan teknis lintas shift dan waktu',
        feedback: 'Tepat! Data 5W1H mengubah perbaikan insidental menjadi bahan peningkatan keandalan jangka panjang.',
      },
      {
        id: 'b',
        label: 'Membuat kapasitas gudang menjadi dua kali lipat',
        feedback: 'Kurang tepat. Manfaatnya ada pada akurasi analisis riwayat dan pencegahan gangguan berulang.',
      },
      {
        id: 'c',
        label: 'Menghilangkan kebutuhan prosedur keselamatan LOTO',
        feedback: 'Kurang tepat. LOTO tetap wajib untuk setiap aktivitas perawatan berisiko energi.',
      },
      {
        id: 'd',
        label: 'Memastikan mesin tidak pernah lagi membutuhkan pelumasan',
        feedback: 'Kurang tepat. Pelumasan tetap dibutuhkan sesuai jadwal PM.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Dokumentasi faktual 5W1H mengubah perbaikan insidental menjadi data berharga untuk evaluasi keandalan, pembaruan PM, dan pencegahan gangguan berulang.',
  },
  {
    id: 'q-l4-11-02',
    lessonId: 'l4-11',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa tujuan utama melakukan verifikasi follow-up H+7 setelah perbaikan besar pada sebuah mesin selesai dilakukan?',
    options: [
      {
        id: 'a',
        label: 'Memastikan secara objektif bahwa gejala, alarm, dan downtime tidak kambuh selama operasi normal',
        feedback: 'Tepat! Perbaikan baru benar-benar tuntas jika terbukti stabil setelah beberapa hari operasi.',
      },
      {
        id: 'b',
        label: 'Menunda pembayaran biaya perbaikan kepada pemasok',
        feedback: 'Kurang tepat. Ini verifikasi teknis keandalan di lantai produksi.',
      },
      {
        id: 'c',
        label: 'Menggantikan seluruh jadwal PM tahunan mesin tersebut',
        feedback: 'Kurang tepat. Follow-up H+7 melengkapi siklus perbaikan, bukan menggantikan PM.',
      },
      {
        id: 'd',
        label: 'Agar teknisi wajib membongkar ulang mesin setiap 7 hari',
        feedback: 'Kurang tepat. Follow-up dilakukan lewat pemeriksaan log alarm/data operasi, bukan bongkar ulang tanpa alasan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Verifikasi pasca perbaikan (H+7) menutup lingkaran pemeliharaan sehingga perbaikan sementara tidak dianggap selesai permanen.',
  },
  {
    id: 'q-l4-11-03',
    lessonId: 'l4-11',
    kind: 'Skenario PE',
    prompt:
      'Mengapa catatan serah terima (handover log) perawatan lintas shift wajib menyebut mesin yang sedang dalam pemantauan khusus?',
    options: [
      {
        id: 'a',
        label: 'Agar shift berikutnya mengetahui risiko/gejala yang harus diawasi sehingga masalah tidak membesar karena miskomunikasi',
        feedback: 'Tepat! Handover rapi menjaga kesinambungan informasi antar tim shift.',
      },
      {
        id: 'b',
        label: 'Supaya shift berikutnya dapat langsung mengubah parameter PLC tanpa izin',
        feedback: 'Kurang tepat. Perubahan parameter tetap mengikuti wewenang dan prosedur resmi.',
      },
      {
        id: 'c',
        label: 'Hanya sebagai hiasan papan briefing pagi',
        feedback: 'Kurang tepat. Ini informasi operasional penting untuk mencegah breakdown berulang.',
      },
      {
        id: 'd',
        label: 'Agar jumlah WO di laporan mingguan otomatis berkurang',
        feedback: 'Kurang tepat. Handover menjaga kejelasan status, bukan menyembunyikan jumlah WO.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Handover log yang baik mencegah hilangnya konteks teknis saat pergantian shift.',
  },

  // ===================== l4-12 — Safety and LOTO (3) =====================
  {
    id: 'q-m04-06',
    lessonId: 'l4-12',
    kind: 'Skenario PE',
    prompt:
      'Saat mengobservasi perawatan conveyor, terpasang gembok dan label LOTO merah pada sakelar utama, sementara target shift hampir berakhir. Mengapa menekan tombol E-Stop tidak cukup dan apa sikap benar intern?',
    options: [
      {
        id: 'a',
        label: 'Intern boleh melepas gembok agar produksi cepat lanjut mengejar target',
        feedback: 'Kurang tepat. Sangat berbahaya dan melanggar aturan: hanya pemilik gembok resmi yang boleh melepas LOTO.',
      },
      {
        id: 'b',
        label: 'E-Stop hanya memutus sinyal kontrol sementara energi berbahaya belum terisolasi fisik; intern wajib menunggu personel berwenang & tetap di zona aman',
        feedback: 'Tepat! Keselamatan selalu nomor satu dan intern berstatus Affected yang wajib mematuhi batas aman.',
      },
      {
        id: 'c',
        label: 'LOTO hanya diperlukan untuk mesin listrik tegangan tinggi, bukan conveyor',
        feedback: 'Kurang tepat. Conveyor tetap memiliki bahaya listrik, mekanis, dan energi tersimpan lain.',
      },
      {
        id: 'd',
        label: 'Gembok LOTO boleh dibuka oleh siapa saja yang berada paling dekat',
        feedback: 'Kurang tepat. Aturan dasar LOTO: satu orang satu gembok pribadi.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Sesuai konsep OSHA 29 CFR 1910.147, E-Stop tidak menggantikan isolasi fisik energi berbahaya (listrik, pneumatik, hidrolik, mekanis, termal, kimia). Hanya pemilik gembok / personel berwenang yang boleh melepas LOTO.',
  },
  {
    id: 'q-l4-12-02',
    lessonId: 'l4-12',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Jika saklar utama listrik sebuah mesin press sudah dimatikan dan digembok, mengapa bagian ram atas mesin tetap berpotensi membahayakan teknisi di bawahnya?',
    options: [
      {
        id: 'a',
        label: 'Karena energi mekanis/gravitasi dan sisa tekanan hidrolik masih dapat tersimpan meski listrik sudah OFF',
        feedback: 'Tepat! Selain listrik, energi tersimpan lain seperti gravitasi, hidrolik, pneumatik, termal, dan kimia tetap berbahaya.',
      },
      {
        id: 'b',
        label: 'Tidak ada bahaya sama sekali begitu listrik diputus',
        feedback: 'Kurang tepat. Banyak kecelakaan terjadi akibat energi tersimpan non-listrik.',
      },
      {
        id: 'c',
        label: 'Karena tombol Emergency Stop otomatis menaikkan tekanan oli',
        feedback: 'Kurang tepat. E-Stop tidak menaikkan tekanan, tetapi tidak selalu membuang sisa energi tersimpan.',
      },
      {
        id: 'd',
        label: 'Karena warna gembok memengaruhi beban mesin',
        feedback: 'Kurang tepat. Bahayanya bersumber dari energi fisik gravitasi dan fluida bertekanan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Konsep OSHA 1910.147 mengidentifikasi enam sumber energi berbahaya: listrik, pneumatik, hidrolik, mekanis/gravitasi, termal, dan kimia.',
  },
  {
    id: 'q-l4-12-03',
    lessonId: 'l4-12',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam konsep OSHA 29 CFR 1910.147, apa perbedaan antara Authorized Employee dan Affected Employee serta di mana posisi PE Intern?',
    options: [
      {
        id: 'a',
        label: 'Authorized = personel terlatih/berizin memasang & melepas LOTO; Affected = pekerja di sekitar area yang wajib mematuhi tanda LOTO (posisi PE Intern)',
        feedback: 'Tepat! PE Intern selalu berada pada peran Affected dan tidak pernah melakukan LOTO mandiri.',
      },
      {
        id: 'b',
        label: 'PE Intern otomatis berstatus Authorized begitu membaca modul teori LOTO',
        feedback: 'Kurang tepat. Edukasi konseptual di web BUKAN pelatihan sertifikasi maupun izin kerja LOTO.',
      },
      {
        id: 'c',
        label: 'Affected Employee boleh melepas gembok bila sudah diizinkan lewat pesan singkat',
        feedback: 'Kurang tepat. Satu gembok pribadi hanya boleh dilepas oleh pemilik berwenang sesuai prosedur resmi.',
      },
      {
        id: 'd',
        label: 'Tidak ada perbedaan tanggung jawab antara keduanya',
        feedback: 'Kurang tepat. Kewenangan mengisolasi dan melepas kunci berbeda tegas demi keselamatan.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Materi LOTO pada platform ini bersifat konseptual semata. Pelaksanaan fisik LOTO di pabrik hanya boleh dilakukan oleh Authorized Personnel sesuai pelatihan dan SOP K3 resmi setempat.',
  },
];

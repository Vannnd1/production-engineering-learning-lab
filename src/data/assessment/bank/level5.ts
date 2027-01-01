import type { KnowledgeQuestion } from '../types';

export const LEVEL_5_QUESTIONS: KnowledgeQuestion[] = [
  // ===================== l5-01: Production Control Dashboard Simulation =====================
  {
    id: 'q-l5-01-1',
    lessonId: 'l5-01',
    kind: 'Perhitungan',
    prompt:
      'Pada Skenario A Shift A (Target 500, Actual 420, Defect 18), berapakah Good Output dan selisih efektif unit baik terhadap target?',
    options: [
      {
        id: 'a',
        label: 'Good Output 402 unit (−98 unit baik terhadap target)',
        feedback:
          'Tepat! Good Output = 420 − 18 = 402 unit, sehingga selisih efektif terhadap 500 adalah −98 unit.',
      },
      {
        id: 'b',
        label: 'Good Output 420 unit (−80 unit terhadap target)',
        feedback:
          'Keliru. Angka 420 masih mencakup 18 unit produk cacat yang tidak layak kirim.',
      },
      {
        id: 'c',
        label: 'Good Output 438 unit (−62 unit terhadap target)',
        feedback:
          'Salah operasi: Defect harus dikurangkan dari Actual, bukan ditambahkan.',
      },
      {
        id: 'd',
        label: 'Good Output 482 unit (−18 unit terhadap target)',
        feedback:
          'Salah basis: Defect dikurangkan dari Actual (420), bukan dari Target (500).',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Good Output selalu dihitung dari Actual − Defect (420 − 18 = 402), sehingga kekurangan unit layak kirim adalah 500 − 402 = 98 unit.',
  },
  {
    id: 'q-l5-01-2',
    lessonId: 'l5-01',
    kind: 'Interpretasi Data',
    prompt:
      'Mengapa OEE belum boleh dihitung pasti pada tampilan awal Skenario A Shift A?',
    options: [
      {
        id: 'a',
        label: 'Karena Defect Rate melebihi 4%.',
        feedback:
          'Tidak benar. Defect Rate tinggi tetap bisa masuk dalam perhitungan Quality OEE selama data lengkap.',
      },
      {
        id: 'b',
        label: 'Karena Planned Production Time dan Ideal Cycle Time belum tersedia.',
        feedback:
          'Tepat! Tanpa Planned Production Time dan Ideal Cycle Time, Availability dan Performance tidak boleh ditebak.',
      },
      {
        id: 'c',
        label: 'Karena Achievement Rate di bawah 90%.',
        feedback:
          'Achievement rendah tidak menghalangi perhitungan OEE selama parameter inputnya lengkap.',
      },
      {
        id: 'd',
        label: 'Karena OEE selalu sama persis dengan Achievement Rate (84%).',
        feedback:
          'Keliru! Achievement Rate dan OEE adalah dua metrik dengan rumus berbeda.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Aturan disiplin data: jangan menebak angka OEE bila Planned Production Time dan Ideal Cycle Time belum dilampirkan.',
  },
  {
    id: 'q-l5-01-3',
    lessonId: 'l5-01',
    kind: 'Diagnosis Masalah',
    prompt:
      'Pada Skenario C (Target 500, Actual 476, Defect 41, Downtime 18 mnt), prioritas penelusuran paling tepat adalah?',
    options: [
      {
        id: 'a',
        label: 'Menyatakan shift sangat berhasil karena Achievement sudah 95,2%.',
        feedback:
          'Menyesatkan karena Good Output hanya 435 unit (−65 unit layak kirim).',
      },
      {
        id: 'b',
        label: 'Menaikkan kecepatan conveyor agar Actual melewati 500 unit.',
        feedback:
          'Justru berisiko memperburuk cacat kualitas dan keamanan kerja.',
      },
      {
        id: 'c',
        label: 'Memetakan Pareto defect (dominan celah gasket miring 22 unit) dan melacak titik waktu lonjakan (pukul 11:00 setelah ganti batch) bersama QC.',
        feedback:
          'Tepat! Fokus perbaikan harus diarahkan ke kerugian terbesar (Quality) berdasarkan bukti waktu dan batch.',
      },
      {
        id: 'd',
        label: 'Menghapus kategori defect kecil agar persentase tampak lebih rendah.',
        feedback:
          'Tidak etis dan merusak keandalan data analisis kualitas.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Skenario C menunjukkan Quality adalah penggerus utama efektivitas shift, sehingga Pareto defect dan pelacakan batch wajib didahulukan.',
  },

  // ===================== l5-02: System Maintenance Simulation =====================
  {
    id: 'q-l5-02-1',
    lessonId: 'l5-02',
    kind: 'Diagnosis Masalah',
    prompt:
      'Dalam daftar simulasi Work Order, tiket manakah yang merupakan Breakdown Maintenance (BM) berprioritas High dan berstatus OVERDUE?',
    options: [
      {
        id: 'a',
        label: 'WO-SIM-005 (Air Compressor Main Unit, PM, Completed)',
        feedback:
          'WO-SIM-005 adalah perawatan berkala (PM) yang sudah selesai tepat waktu.',
      },
      {
        id: 'b',
        label: 'WO-SIM-002 (Vacuum Forming #2, PM, Open)',
        feedback:
          'WO-SIM-002 bertipe PM berprioritas Medium dan belum melewati tenggat.',
      },
      {
        id: 'c',
        label: 'WO-SIM-001 (Conveyor Line A, BM, High)',
        feedback:
          'Tepat! WO-SIM-001 bertipe BM prioritas High, status In Progress, dan melewati due date 2026-12-29.',
      },
      {
        id: 'd',
        label: 'WO-SIM-006 (Assembly Equipment #4, PM, Low)',
        feedback:
          'WO-SIM-006 adalah jadwal kalibrasi PM berprioritas Low yang masih terbuka.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'WO-SIM-001 adalah tiket BM kritis yang sudah overdue dan perlu dipantau progres serta hambatannya segera.',
  },
  {
    id: 'q-l5-02-2',
    lessonId: 'l5-02',
    kind: 'Skenario PE',
    prompt:
      'Tindakan follow-up PE Intern yang paling profesional terhadap Work Order berstatus OVERDUE adalah?',
    options: [
      {
        id: 'a',
        label: 'Mengubah status tiket menjadi Completed agar daftar overdue terlihat kosong.',
        feedback:
          'Tidak etis dan berbahaya karena menyembunyikan gangguan mesin yang belum terverifikasi.',
      },
      {
        id: 'b',
        label: 'Memerintahkan teknisi mengganti komponen tertentu tanpa hasil diagnosa.',
        feedback:
          'Melampaui batas wewenang PE Intern.',
      },
      {
        id: 'c',
        label: 'Membiarkan tiket tanpa pembaruan sampai mesin berhenti total.',
        feedback:
          'Mengabaikan WO overdue meningkatkan risiko breakdown lebih besar.',
      },
      {
        id: 'd',
        label: 'Memeriksa riwayat & keterlambatan, mengonfirmasi progres serta hambatan ke PIC terkait, mencatat update, dan melapor ke pembimbing.',
        feedback:
          'Tepat! Transparan, berbasis fakta, dan tetap menghormati batas kewenangan intern.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'Peran intern dalam manajemen WO berfokus pada transparansi status, konfirmasi hambatan, dokumentasi, dan eskalasi sopan.',
  },
  {
    id: 'q-l5-02-3',
    lessonId: 'l5-02',
    kind: 'Pemahaman Konsep',
    prompt:
      'Apa makna status "Verification" pada tiket WO-SIM-004 (Hydraulic Press #3) setelah penggantian seal dengan LOTO?',
    options: [
      {
        id: 'a',
        label: 'Perbaikan fisik selesai oleh teknisi berwenang, tetapi hasil masih dipantau lewat uji jalan dan mutu sebelum ditutup permanen.',
        feedback:
          'Tepat! Pemantauan uji jalan memastikan tidak ada tetesan ulang dan kualitas panel tetap standar.',
      },
      {
        id: 'b',
        label: 'Tiket ditolak dan tidak akan pernah dikerjakan.',
        feedback:
          'Keliru. Seal justru sudah diganti dan sekarang masuk tahap pembuktian efektivitas.',
      },
      {
        id: 'c',
        label: 'PE Intern diminta membuka pengaman mesin untuk mengecek seal sendiri.',
        feedback:
          'Berbahaya dan melanggar aturan keselamatan kerja.',
      },
      {
        id: 'd',
        label: 'Laporan masih menunggu persetujuan awal sebelum masuk jadwal teknisi.',
        feedback:
          'Tahap itu adalah Initial Review, bukan Verification.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Status Verification dalam siklus 8 tahap Work Order memastikan perbaikan benar-benar tuntas dan stabil sebelum Completion.',
  },

  // ===================== l5-03: Factory Observation Simulation =====================
  {
    id: 'q-l5-03-1',
    lessonId: 'l5-03',
    kind: 'Perhitungan',
    prompt:
      'Pada OBS-03, Cycle Time satu stasiun naik dari 50 menjadi 64 detik/unit (+14 detik). Dalam shift 500 unit, berapa total kehilangan waktu produktif?',
    options: [
      {
        id: 'a',
        label: 'Sekitar 14 menit',
        feedback:
          'Terlalu kecil: 14 detik terjadi berulang pada setiap unit dari 500 unit.',
      },
      {
        id: 'b',
        label: 'Sekitar 116 menit (7.000 detik)',
        feedback:
          'Tepat! 14 detik × 500 unit = 7.000 detik ≈ 116,7 menit waktu produktif hilang.',
      },
      {
        id: 'c',
        label: 'Sekitar 50 menit',
        feedback:
          'Keliru menghitung hasil perkalian 14 × 500 detik lalu dibagi 60.',
      },
      {
        id: 'd',
        label: 'Tidak ada kerugian karena mesin tidak menampilkan alarm merah.',
        feedback:
          'Sangat keliru: perlambatan tanpa alarm tetap menggerus kapasitas hampir 2 jam per shift.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Akumulasi 14 detik × 500 unit = 7.000 detik (~116 menit), menunjukkan mengapa kenaikan Cycle Time kecil wajib diamati.',
  },
  {
    id: 'q-l5-03-2',
    lessonId: 'l5-03',
    kind: 'Diagnosis Masalah',
    prompt:
      'Pada OBS-02 terlihat 14 unit kabinet mengantre sebelum Workstation 3 sementara area hilir hampir kosong. Data paling tepat untuk dikumpulkan adalah?',
    options: [
      {
        id: 'a',
        label: 'Pendapat pribadi apakah operator stasiun 3 terlihat lelah.',
        feedback:
          'Subjektif dan tidak membantu menguji indikasi bottleneck secara objektif.',
      },
      {
        id: 'b',
        label: 'Tidak perlu data karena tidak ada alarm kerusakan mesin.',
        feedback:
          'Bottleneck sering tidak memicu alarm tetapi menahan output seluruh lini.',
      },
      {
        id: 'c',
        label: 'Jumlah WIP dari jam ke jam dan Cycle Time aktual Workstation 2, 3, dan 4 untuk membedakan bottleneck dari gangguan sementara.',
        feedback:
          'Tepat! Perbandingan jumlah antrean dan Cycle Time lintas stasiun memberi bukti akurat.',
      },
      {
        id: 'd',
        label: 'Catatan seberapa cepat stasiun 1 dapat dipercepat lagi.',
        feedback:
          'Mempercepat stasiun hulu justru memperparah tumpukan WIP di depan Workstation 3.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Mengukur WIP dan Cycle Time stasiun sekitar dari jalur aman memvalidasi apakah Workstation 3 benar menjadi bottleneck.',
  },
  {
    id: 'q-l5-03-3',
    lessonId: 'l5-03',
    kind: 'Skenario PE',
    prompt:
      'Pada OBS-04, tiga unit berturut-turut mengalami gores halus di sisi kanan panel pintu yang sama persis. Pendekatan observasi terbaik adalah?',
    options: [
      {
        id: 'a',
        label: 'Menutupi goresan agar unit segera lolos ke gudang.',
        feedback:
          'Tidak etis dan menurunkan kepercayaan pelanggan.',
      },
      {
        id: 'b',
        label: 'Menyalahkan operator baru tanpa memeriksa titik kontak fisik di jalur proses.',
        feedback:
          'Menyalahkan orang tanpa menelusuri proses melanggar prinsip objektif PE.',
      },
      {
        id: 'c',
        label: 'Menunggu hingga akhir minggu agar sampel lebih banyak sebelum melapor.',
        feedback:
          'Penundaan membuat cacat berulang menumpuk dan memperbesar kerugian.',
      },
      {
        id: 'd',
        label: 'Mencatat pola lokasi/batch/frekuensi dan menelusuri ke hulu (tracing hulu) bersama leader/QC untuk mencari titik kontak fisik.',
        feedback:
          'Tepat! Lokasi cacat yang konsisten umumnya menunjuk ke satu titik kontak meja, rel, atau alat di hulu.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'Tracing hulu bersama tim QC mempercepat penemuan sumber kontak fisik sebelum menyalahkan faktor manusia.',
  },

  // ===================== l5-04: Daily Work Simulation =====================
  {
    id: 'q-l5-04-1',
    lessonId: 'l5-04',
    kind: 'Skenario PE',
    prompt:
      'Pada TASK-01, pembimbing meminta ringkasan output kemarin (500 vs 420) sebelum makan siang. Struktur penyampaian mana yang paling membantu?',
    options: [
      {
        id: 'a',
        label: 'Menyalin seluruh angka mentah tanpa ringkasan deviasi maupun konteks.',
        feedback:
          'Kurang membantu karena pembimbing tetap harus mencari pola masalah sendiri.',
      },
      {
        id: 'b',
        label: 'Fakta KPI (84%, −80/−98 unit baik, 18 defect, 65 mnt downtime), daftar data tambahan yang kurang, dan usulan titik konfirmasi.',
        feedback:
          'Tepat! Ringkas, akurat, jujur soal keterbatasan data, dan siap ditindaklanjuti.',
      },
      {
        id: 'c',
        label: 'Mengarang estimasi OEE sendiri supaya laporan terlihat lengkap.',
        feedback:
          'Berbahaya! Jangan pernah mengarang data yang belum tersedia.',
      },
      {
        id: 'd',
        label: 'Mengirim kesimpulan panjang menyalahkan satu mesin tanpa lampiran angka.',
        feedback:
          'Berisiko memicu salah arah investigasi tanpa bukti data.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Ringkasan 1 halaman berbasis KPI faktual dan daftar kekurangan data membantu pembimbing mengambil keputusan cepat.',
  },
  {
    id: 'q-l5-04-2',
    lessonId: 'l5-04',
    kind: 'Skenario PE',
    prompt:
      'Pada TASK-02, rekap mingguan WO (tenggat minggu depan) datang bersamaan dengan WO overdue prioritas tinggi Conveyor Line A. Langkah paling tepat adalah?',
    options: [
      {
        id: 'a',
        label: 'Mengerjakan rekap mingguan terlebih dahulu karena formatnya lebih mudah.',
        feedback:
          'Menunda masalah prioritas tinggi yang berdampak langsung pada lini produksi.',
      },
      {
        id: 'b',
        label: 'Menolak salah satu tugas secara sepihak tanpa berdiskusi.',
        feedback:
          'Kurang kolaboratif; sampaikan risiko dan diskusikan prioritas dengan santun.',
      },
      {
        id: 'c',
        label: 'Mengonfirmasi prioritas kepada pembimbing sambil menyoroti status overdue & dampak lini Conveyor Line A.',
        feedback:
          'Tepat! Komunikasi proaktif berbasis risiko mencegah pekerjaan kritis tertunda.',
      },
      {
        id: 'd',
        label: 'Mengerjakan semuanya diam-diam tanpa kabar walau berisiko terlambat.',
        feedback:
          'Meningkatkan risiko miskomunikasi bila tenggat akhirnya meleset.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Di lantai pabrik, isu berdampak keselamatan/kualitas/output bottleneck diprioritaskan melalui komunikasi terbuka.',
  },
  {
    id: 'q-l5-04-3',
    lessonId: 'l5-04',
    kind: 'Pemahaman Konsep',
    prompt:
      'Dalam timeline 8 langkah harian PE Intern, elemen wajib agar Daily Handover (15:45–16:00) berguna keesokan harinya adalah?',
    options: [
      {
        id: 'a',
        label: 'Menuliskan semua tugas selesai agar terlihat rapi.',
        feedback:
          'Salah bila masih ada isu menunggu balasan PIC atau area observasi yang tersisa.',
      },
      {
        id: 'b',
        label: 'Pulang tanpa catatan selama Anda yakin masih mengingatnya besok.',
        feedback:
          'Detail jam, angka, dan PIC mudah hilang atau tidak terbaca bila terjadi pergantian shift.',
      },
      {
        id: 'c',
        label: 'Mengirim daftar panjang tanpa membedakan status selesai dan tertunda.',
        feedback:
          'Menyembunyikan isu kritis yang perlu perhatian pertama di pagi berikutnya.',
      },
      {
        id: 'd',
        label: 'Memisahkan jelas tugas selesai vs menunggu konfirmasi, lengkap dengan PIC terakhir, jam follow-up, dan rencana besok.',
        feedback:
          'Tepat! Handover transparan menjaga kesinambungan kerja dan kepercayaan tim.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'Serah terima yang baik memuat status faktual, pemilik tindak lanjut, waktu pembaruan terakhir, dan langkah pertama besok.',
  },

  // ===================== l5-05: Reporting Practice =====================
  {
    id: 'q-l5-05-1',
    lessonId: 'l5-05',
    kind: 'Pemahaman Konsep',
    prompt:
      'Template manakah yang paling tepat untuk mendokumentasikan temuan hasil observasi aman di lantai produksi (lokasi, proses, waktu, data, temuan, dan verifikasi)?',
    options: [
      {
        id: 'a',
        label: 'TPL-A (Daily Activity Report)',
        feedback:
          'TPL-A adalah ringkasan seluruh aktivitas harian untuk briefing/handover.',
      },
      {
        id: 'b',
        label: 'TPL-B (Production Observation Report)',
        feedback:
          'Tepat! TPL-B dirancang khusus untuk mencatat kondisi aktual dan temuan observasi lapangan.',
      },
      {
        id: 'c',
        label: 'TPL-C (Maintenance Follow-up Report)',
        feedback:
          'TPL-C berfokus pada pelacakan status Work Order maintenance.',
      },
      {
        id: 'd',
        label: 'TPL-D (Production Performance Summary)',
        feedback:
          'TPL-D fokus pada ringkasan KPI produksi per shift (target, actual, defect, downtime).',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Pemilihan template tepat guna memudahkan pembaca menemukan informasi: observasi area memakai TPL-B.',
  },
  {
    id: 'q-l5-05-2',
    lessonId: 'l5-05',
    kind: 'Pemahaman Konsep',
    prompt:
      'Saat diminta melaporkan pembaruan status tiket WO-SIM-001 (OVERDUE) beserta jadwal cek ulang pukul 09:00, template mana yang sesuai?',
    options: [
      {
        id: 'a',
        label: 'TPL-A',
        feedback:
          'TPL-A untuk rekap harian umum, tidak memiliki kolom khusus WO Ref dan Last Update.',
      },
      {
        id: 'b',
        label: 'TPL-B',
        feedback:
          'TPL-B untuk dokumentasi observasi fisik proses.',
      },
      {
        id: 'c',
        label: 'TPL-C (Maintenance Follow-up Report)',
        feedback:
          'Tepat! TPL-C memiliki field WO Ref, Equipment, Issue, Status, Last Update, Notes, dan Next Action.',
      },
      {
        id: 'd',
        label: 'TPL-D',
        feedback:
          'TPL-D adalah ringkasan KPI shift, bukan pelacak tindak lanjut Work Order.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'TPL-C memudahkan serah terima status tiket maintenance antar hari maupun antar shift.',
  },
  {
    id: 'q-l5-05-3',
    lessonId: 'l5-05',
    kind: 'Skenario PE',
    prompt:
      'Kalimat kolom "Further Verification" pada TPL-B manakah yang paling menghormati batas kewenangan PE Intern?',
    options: [
      {
        id: 'a',
        label: 'Perlu verifikasi teknis posisi/kebersihan sensor oleh teknisi berwenang di bawah arahan pembimbing.',
        feedback:
          'Tepat! Objektif, sopan, dan menyerahkan eksekusi teknis kepada pihak berwenang.',
      },
      {
        id: 'b',
        label: 'Teknisi wajib mengganti sensor baru dalam 30 menit sekarang juga.',
        feedback:
          'Melampaui wewenang karena memberi perintah teknis tanpa hasil diagnosa resmi.',
      },
      {
        id: 'c',
        label: 'Intern akan menggeser sendiri bracket sensor saat jeda makan siang.',
        feedback:
          'Berbahaya dan melanggar larangan menyentuh mesin/sensor tanpa LOTO.',
      },
      {
        id: 'd',
        label: 'Tidak perlu verifikasi karena sudah pasti kerusakan permanen.',
        feedback:
          'Kesimpulan prematur tanpa pemeriksaan teknisi.',
      },
    ],
    correctOptionId: 'a',
    explanation:
      'Laporan teknik PE Intern selalu mengusulkan verifikasi kepada pihak berwenang, bukan memerintah atau mengeksekusi sendiri.',
  },

  // ===================== l5-06: PE Improvement Simulator =====================
  {
    id: 'q-l5-06-1',
    lessonId: 'l5-06',
    kind: 'Diagnosis Masalah',
    prompt:
      'Pada SIM-IMP-01 (S1=42, S2=58, S3=40, S4=44, S5=36 dtk; Takt Time 54 dtk), pernyataan diagnosis yang benar adalah?',
    options: [
      {
        id: 'a',
        label: 'Tidak ada masalah karena rata-rata waktu kelima stasiun hanya 44 detik.',
        feedback:
          'Rata-rata menyembunyikan bottleneck nyata yang menahan output seluruh lini.',
      },
      {
        id: 'b',
        label: 'Stasiun 5 terlalu cepat sehingga harus diperlambat agar setara S2.',
        feedback:
          'Memperlambat stasiun cepat tidak menambah kapasitas lini.',
      },
      {
        id: 'c',
        label: 'Stasiun 2 (58 dtk) melampaui Takt Time 54 dtk dan menjadi bottleneck yang membatasi output lini.',
        feedback:
          'Tepat! Output maksimum lini ditentukan oleh stasiun paling lambat (S2).',
      },
      {
        id: 'd',
        label: 'Solusi terbaik adalah mempercepat Stasiun 1 menjadi 25 detik.',
        feedback:
          'Mempercepat non-bottleneck di hulu justru memperparah tumpukan WIP di depan S2.',
      },
    ],
    correctOptionId: 'c',
    explanation:
      'Selalu bandingkan stasiun paling lambat terhadap Takt Time — jangan tertipu nilai rata-rata.',
  },
  {
    id: 'q-l5-06-2',
    lessonId: 'l5-06',
    kind: 'Analisis Sebab–Akibat',
    prompt:
      'Pada SIM-IMP-02 (16 jam downtime, PM Compliance 70%), apa dampak trade-off jika jadwal PM dihapus agar jam kerja terlihat penuh?',
    options: [
      {
        id: 'a',
        label: 'MTBF otomatis naik drastis selamanya tanpa biaya perawatan.',
        feedback:
          'Salah besar. Mengabaikan perawatan justru mempercepat keausan dan kegagalan.',
      },
      {
        id: 'b',
        label: 'Terlihat hemat sementara, tetapi berisiko memicu lonjakan breakdown tak terduga dan bahaya keselamatan.',
        feedback:
          'Tepat! Menunda PM demi target jangka pendek menghasilkan trade-off negatif yang jauh lebih mahal.',
      },
      {
        id: 'c',
        label: 'Defect saat restart akan langsung turun menjadi nol.',
        feedback:
          'Tidak benar; keausan komponen justru memperburuk kestabilan mutu.',
      },
      {
        id: 'd',
        label: 'Tidak ada perubahan apa pun terhadap keandalan mesin.',
        feedback:
          'Menghapus PM jelas menurunkan ketahanan dan keselamatan operasi mesin.',
      },
    ],
    correctOptionId: 'b',
    explanation:
      'Melindungi jendela PM dan menata stok suku cadang kritis adalah strategi seimbang untuk menaikkan Availability.',
  },
  {
    id: 'q-l5-06-3',
    lessonId: 'l5-06',
    kind: 'Interpretasi Data',
    prompt:
      'Pada SIM-IMP-04 (WIP awal 72 unit, Throughput 18 unit/jam, Lead Time 4,0 jam), mengapa memotong WIP hingga di bawah 12 unit dianggap berlebihan?',
    options: [
      {
        id: 'a',
        label: 'Karena Lead Time hanya bisa turun jika WIP dinaikkan.',
        feedback:
          'Terbalik. Menurut Little’s Law (Lead Time = WIP ÷ Throughput), menurunkan WIP menurunkan Lead Time.',
      },
      {
        id: 'b',
        label: 'Karena Little’s Law melarang WIP lebih kecil dari 50 unit.',
        feedback:
          'Tidak ada aturan angka 50; batas aman bergantung pada kestabilan suplai antar stasiun.',
      },
      {
        id: 'c',
        label: 'Karena seluruh mesin wajib berhenti otomatis ketika WIP kurang dari 12.',
        feedback:
          'Mesin tidak berhenti otomatis karena aturan angka 12, melainkan kekurangan pasokan material.',
      },
      {
        id: 'd',
        label: 'Karena buffer yang terlalu tipis memicu starvation sehingga throughput stasiun hilir anjlok.',
        feedback:
          'Tepat! Target seimbang (mis. 32 unit) memangkas Lead Time tanpa memutus aliran produksi.',
      },
    ],
    correctOptionId: 'd',
    explanation:
      'Optimasi WIP membutuhkan titik keseimbangan: memangkas waktu tunggu tanpa mengorbankan kelancaran suplai hilir.',
  },
];

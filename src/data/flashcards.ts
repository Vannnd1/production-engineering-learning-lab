export type FlashcardCategoryId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
export type FlashcardDifficulty = 'Dasar' | 'Menengah' | 'Lanjut';

export interface FlashcardItem {
  id: string;
  category: FlashcardCategoryId;
  categoryLabel: string;
  term: string;
  difficulty: FlashcardDifficulty;
  definition: string;
  example: string;
}

export const FLASHCARD_CATEGORIES: { id: FlashcardCategoryId; label: string }[] = [
  { id: 'A', label: 'Refrigerator Manufacturing' },
  { id: 'B', label: 'Industrial Machines' },
  { id: 'C', label: 'Industrial Automation' },
  { id: 'D', label: 'Production Engineering' },
  { id: 'E', label: 'Production Control & Maintenance' },
  { id: 'F', label: 'Quality & Continuous Improvement' },
];

export const FLASHCARDS: FlashcardItem[] = [
  // Category A — Refrigerator Manufacturing (10)
  { id: 'fc-a01', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Inner Liner', difficulty: 'Dasar', definition: 'Lapisan plastik bagian dalam ruang kulkas yang menopang rak dan menahan lembap.', example: 'Dibentuk dari lembaran HIPS atau ABS melalui vacuum forming.' },
  { id: 'fc-a02', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Vacuum Forming', difficulty: 'Dasar', definition: 'Proses memanaskan lembaran plastik lalu mengisapnya dengan tekanan vakum ke cetakan (mold).', example: 'Menghasilkan kontur dinding dalam kulkas yang presisi.' },
  { id: 'fc-a03', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Urethane Foaming', difficulty: 'Menengah', definition: 'Penyuntikan bahan cair polyurethane yang mengembang mengisi rongga dinding sebagai insulasi panas.', example: 'Mencegah panas luar masuk ke kabinet dan menguatkan bodi.' },
  { id: 'fc-a04', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Cabinet', difficulty: 'Dasar', definition: 'Struktur utama bodi kulkas hasil penggabungan outer cabinet logam dan inner liner plastik.', example: 'Rongga di antaranya diisi busa PU sebelum perakitan akhir.' },
  { id: 'fc-a05', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Door Assembly', difficulty: 'Dasar', definition: 'Perakitan panel pintu luar, inner door, insulasi busa, engsel, dan door gasket.', example: 'Kesejajaran pintu menentukan kerapatan segel suhu.' },
  { id: 'fc-a06', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Compressor', difficulty: 'Dasar', definition: 'Jantung sistem pendingin yang memampatkan dan memompa refrigeran bersirkulasi.', example: 'Bekerja makin berat bila insulasi bocor atau gasket renggang.' },
  { id: 'fc-a07', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Condenser', difficulty: 'Menengah', definition: 'Penukar panas yang membuang panas refrigeran ke udara luar agar kembali mengembun.', example: 'Menjaga suhu bagian dalam tetap dingin stabil.' },
  { id: 'fc-a08', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Evaporator', difficulty: 'Menengah', definition: 'Komponen penyerap panas dari ruang dalam kulkas melalui penguapan refrigeran.', example: 'Lokasi utama pembentukan bunga es bila udara lembap masuk.' },
  { id: 'fc-a09', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Refrigerant', difficulty: 'Dasar', definition: 'Fluida kerja pendingin yang menyerap panas di evaporator dan melepasnya di condenser.', example: 'Mengalir dalam sistem pipa tertutup tahan bocor.' },
  { id: 'fc-a10', category: 'A', categoryLabel: 'Refrigerator Manufacturing', term: 'Leak Test', difficulty: 'Menengah', definition: 'Uji deteksi kebocoran pada sambungan pipa refrigeran sebelum pengisian penuh atau pengiriman.', example: 'Mencegah kulkas kehilangan daya dingin di tangan pelanggan.' },

  // Category B — Industrial Machines (10)
  { id: 'fc-b01', category: 'B', categoryLabel: 'Industrial Machines', term: 'Hydraulic Press', difficulty: 'Menengah', definition: 'Mesin penekan yang memanfaatkan oli bertekanan (hukum Pascal) untuk gaya sangat besar.', example: 'Umum dipakai membentuk pelat logam kabinet/pintu.' },
  { id: 'fc-b02', category: 'B', categoryLabel: 'Industrial Machines', term: 'Mechanical Press', difficulty: 'Menengah', definition: 'Mesin press yang mengubah gerak putar motor menjadi tekan naik–turun melalui roda gila & poros.', example: 'Cepat dan konsisten untuk pemotongan/piercing pelat.' },
  { id: 'fc-b03', category: 'B', categoryLabel: 'Industrial Machines', term: 'Pneumatic Cylinder', difficulty: 'Dasar', definition: 'Aktuator linier yang digerakkan udara bertekanan untuk mendorong, menarik, atau menjepit.', example: 'Dipakai pada stopper atau mekanisme pemindah ringan.' },
  { id: 'fc-b04', category: 'B', categoryLabel: 'Industrial Machines', term: 'Hydraulic Cylinder', difficulty: 'Menengah', definition: 'Aktuator linier bertenaga oli bertekanan untuk mendorong beban berat dengan stabil.', example: 'Mampu menjaga posisi tekan lebih kaku dari pneumatik.' },
  { id: 'fc-b05', category: 'B', categoryLabel: 'Industrial Machines', term: 'Gearbox', difficulty: 'Dasar', definition: 'Unit roda gigi untuk menurunkan kecepatan putar motor dan menaikkan torsi kerja.', example: 'Menggerakkan drum conveyor beban berat secara stabil.' },
  { id: 'fc-b06', category: 'B', categoryLabel: 'Industrial Machines', term: 'Conveyor', difficulty: 'Dasar', definition: 'Sistem pemindah material berkelanjutan (sabuk/roller) antar stasiun kerja produksi.', example: 'Menjaga aliran unit tetap rapi dan ritmis.' },
  { id: 'fc-b07', category: 'B', categoryLabel: 'Industrial Machines', term: 'Electric Motor', difficulty: 'Dasar', definition: 'Penggerak utama yang mengubah energi listrik menjadi gerak putar mekanis.', example: 'Dilindungi relay overload dari lonjakan arus akibat macet.' },
  { id: 'fc-b08', category: 'B', categoryLabel: 'Industrial Machines', term: 'Proximity Sensor', difficulty: 'Menengah', definition: 'Sensor tanpa sentuh yang mendeteksi keberadaan objek (tipe induktif khusus logam).', example: 'Mengecek apakah panel logam sudah sampai di stopper.' },
  { id: 'fc-b09', category: 'B', categoryLabel: 'Industrial Machines', term: 'Photoelectric Sensor', difficulty: 'Menengah', definition: 'Sensor optik berbasis pancaran cahaya untuk mendeteksi objek logam maupun non-logam.', example: 'Dipakai mendeteksi posisi komponen plastik atau kardus.' },
  { id: 'fc-b10', category: 'B', categoryLabel: 'Industrial Machines', term: 'Actuator', difficulty: 'Dasar', definition: 'Perangkat keluaran yang mengubah sinyal energi menjadi gerakan fisik (lurus atau putar).', example: 'Silinder pneumatik, motor listrik, dan solenoid valve.' },

  // Category C — Industrial Automation (10)
  { id: 'fc-c01', category: 'C', categoryLabel: 'Industrial Automation', term: 'PLC', difficulty: 'Dasar', definition: 'Programmable Logic Controller: komputer industri pembaca sensor & pengendali aktuator otomatis.', example: 'Menjalankan siklus scan Baca Input → Logika → Output.' },
  { id: 'fc-c02', category: 'C', categoryLabel: 'Industrial Automation', term: 'HMI', difficulty: 'Dasar', definition: 'Human Machine Interface: layar sentuh pemantau status mesin, angka output, dan pesan alarm.', example: 'Membantu operator dan PE membaca kode peringatan.' },
  { id: 'fc-c03', category: 'C', categoryLabel: 'Industrial Automation', term: 'SCADA', difficulty: 'Lanjut', definition: 'Supervisory Control and Data Acquisition: pemantauan dan pengumpulan data lintas banyak mesin/lini.', example: 'Menampilkan tren historis pabrik di tingkat ruang kontrol.' },
  { id: 'fc-c04', category: 'C', categoryLabel: 'Industrial Automation', term: 'Input', difficulty: 'Dasar', definition: 'Sinyal masuk ke pengendali PLC dari tombol tekan, switch, maupun sensor lapangan.', example: 'I0.0 Tombol Start atau I0.3 Sensor Proximity.' },
  { id: 'fc-c05', category: 'C', categoryLabel: 'Industrial Automation', term: 'Output', difficulty: 'Dasar', definition: 'Sinyal keluar dari PLC untuk mengaktifkan motor, katup solenoid, buzzer, atau lampu.', example: 'Q0.0 Motor Conveyor atau Q0.2 Lampu Alarm.' },
  { id: 'fc-c06', category: 'C', categoryLabel: 'Industrial Automation', term: 'Ladder Logic', difficulty: 'Menengah', definition: 'Bahasa pemrograman grafis standar IEC 61131-3 berbentuk anak tangga rangkaian listrik.', example: 'Mudah dibaca untuk melacak kontak yang menahan mesin.' },
  { id: 'fc-c07', category: 'C', categoryLabel: 'Industrial Automation', term: 'Interlock', difficulty: 'Menengah', definition: 'Logika pengaman yang mencegah mesin berjalan sebelum seluruh syarat aman terpenuhi.', example: 'Mesin berhenti otomatis saat pintu pengaman dibuka.' },
  { id: 'fc-c08', category: 'C', categoryLabel: 'Industrial Automation', term: 'Emergency Stop', difficulty: 'Dasar', definition: 'Tombol merah darurat untuk menghentikan operasi segera — TIDAK menggantikan isolasi LOTO.', example: 'Digunakan saat muncul bahaya langsung bagi manusia.' },
  { id: 'fc-c09', category: 'C', categoryLabel: 'Industrial Automation', term: 'Normally Open', difficulty: 'Menengah', definition: 'Kontak (NO) yang terbuka saat normal dan menutup/menghubungkan sinyal ketika ditekan atau aktif.', example: 'Tombol Start biasanya menggunakan kontak NO.' },
  { id: 'fc-c10', category: 'C', categoryLabel: 'Industrial Automation', term: 'Normally Closed', difficulty: 'Menengah', definition: 'Kontak (NC) yang menutup saat normal dan terputus ketika ditekan atau kabel putus (fail-safe).', example: 'Tombol Stop dan E-Stop wajib menggunakan prinsip NC.' },

  // Category D — Production Engineering (10)
  { id: 'fc-d01', category: 'D', categoryLabel: 'Production Engineering', term: 'Cycle Time', difficulty: 'Dasar', definition: 'Waktu aktual yang dibutuhkan suatu proses/stasiun untuk menyelesaikan satu unit.', example: '420 unit selesai dalam 420 menit → CT = 1 mnt/unit.' },
  { id: 'fc-d02', category: 'D', categoryLabel: 'Production Engineering', term: 'Takt Time', difficulty: 'Menengah', definition: 'Ritme waktu produksi yang dibutuhkan untuk memenuhi permintaan pelanggan (Available Time / Demand).', example: '450 mnt / 300 unit = 1,5 mnt/unit (90 dtk/unit).' },
  { id: 'fc-d03', category: 'D', categoryLabel: 'Production Engineering', term: 'Lead Time', difficulty: 'Dasar', definition: 'Total waktu dari awal masuk proses hingga produk selesai keluar, termasuk seluruh waktu tunggu.', example: 'Lead Time ≈ WIP / Throughput (Little’s Law).' },
  { id: 'fc-d04', category: 'D', categoryLabel: 'Production Engineering', term: 'Throughput', difficulty: 'Dasar', definition: 'Jumlah unit baik yang keluar dari suatu lini atau sistem per satuan waktu.', example: 'Lini menghasilkan 60 unit per jam.' },
  { id: 'fc-d05', category: 'D', categoryLabel: 'Production Engineering', term: 'Bottleneck', difficulty: 'Dasar', definition: 'Stasiun paling lambat atau berkapasitas terendah yang membatasi output seluruh lini.', example: 'Mempercepat stasiun non-bottleneck hanya menumpuk WIP.' },
  { id: 'fc-d06', category: 'D', categoryLabel: 'Production Engineering', term: 'WIP', difficulty: 'Dasar', definition: 'Work-in-Process: unit setengah jadi yang sedang diproses atau mengantre di lantai lini.', example: 'WIP menumpuk tinggi di depan stasiun bottleneck.' },
  { id: 'fc-d07', category: 'D', categoryLabel: 'Production Engineering', term: 'Line Balancing', difficulty: 'Menengah', definition: 'Penyeimbangan beban kerja antar workstation agar Cycle Time merata dan idle time minimal.', example: 'Dievaluasi memakai metrik Line Efficiency (%).' },
  { id: 'fc-d08', category: 'D', categoryLabel: 'Production Engineering', term: 'Productivity', difficulty: 'Dasar', definition: 'Rasio keluaran terhadap sumber daya masukan yang dipakai (Output / Input).', example: 'Unit dihasilkan per jam-orang atau per shift.' },
  { id: 'fc-d09', category: 'D', categoryLabel: 'Production Engineering', term: 'Efficiency', difficulty: 'Menengah', definition: 'Seberapa dekat hasil aktual dibandingkan target atau standar baku yang ditetapkan (%).', example: 'Berbeda dari Productivity yang membandingkan Output / Input.' },
  { id: 'fc-d10', category: 'D', categoryLabel: 'Production Engineering', term: 'Capacity Utilization', difficulty: 'Lanjut', definition: 'Persentase pemanfaatan kapasitas aktual terhadap kapasitas teoritis maksimum lini.', example: 'Menyisakan ruang kecil diperlukan untuk PM & changeover.' },

  // Category E — Production Control & Maintenance (10)
  { id: 'fc-e01', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Preventive Maintenance', difficulty: 'Dasar', definition: 'Perawatan terjadwal (TBM/CBM) sebelum mesin rusak untuk mencegah breakdown.', example: 'Pembersihan sensor, pelumasan, & penggantian filter berkala.' },
  { id: 'fc-e02', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Corrective Maintenance', difficulty: 'Menengah', definition: 'Perbaikan terencana setelah ditemukan gejala/anomali awal sebelum mesin berhenti total.', example: 'Mengganti seal merembes saat jeda pergantian shift.' },
  { id: 'fc-e03', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Breakdown Maintenance', difficulty: 'Dasar', definition: 'Perbaikan reaktif mendesak ketika mesin tiba-tiba berhenti saat produksi berjalan.', example: 'Menimbulkan unplanned downtime paling merugikan.' },
  { id: 'fc-e04', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Work Order', difficulty: 'Dasar', definition: 'Dokumen perintah kerja resmi perawatan yang mencatat gejala, prioritas, status, dan bukti selesai.', example: 'Memudahkan pelacakan aging backlog & suku cadang.' },
  { id: 'fc-e05', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Downtime', difficulty: 'Dasar', definition: 'Total waktu mesin/lini berhenti beroperasi dari jadwal produksi (terencana maupun tak terencana).', example: '65 menit unplanned downtime menurunkan Availability.' },
  { id: 'fc-e06', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'MTBF', difficulty: 'Lanjut', definition: 'Mean Time Between Failures: rata-rata waktu operasi antar dua kegagalan. Makin tinggi makin andal.', example: '192 jam operasi / 4 gagal = 48 jam per kegagalan.' },
  { id: 'fc-e07', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'MTTR', difficulty: 'Lanjut', definition: 'Mean Time To Repair: rata-rata waktu memulihkan mesin dari gagal. Makin rendah makin baik.', example: '8 jam total perbaikan / 4 gagal = 2 jam per kegagalan.' },
  { id: 'fc-e08', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'PM Compliance', difficulty: 'Menengah', definition: 'Persentase tugas Preventive Maintenance terjadwal yang selesai tepat waktu.', example: '17 selesai tepat waktu / 20 jadwal = 85%.' },
  { id: 'fc-e09', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Production Target', difficulty: 'Dasar', definition: 'Jumlah unit rencana yang diharapkan selesai pada suatu jam atau shift produksi.', example: 'Misalnya target Shift A = 500 unit.' },
  { id: 'fc-e10', category: 'E', categoryLabel: 'Production Control & Maintenance', term: 'Production Achievement', difficulty: 'Dasar', definition: 'Persentase aktual dibandingkan target produksi (Actual / Target × 100%).', example: '420 / 500 = 84% (bukan sama dengan OEE).' },

  // Category F — Quality & Continuous Improvement (10)
  { id: 'fc-f01', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Defect', difficulty: 'Dasar', definition: 'Unit produk yang tidak memenuhi spesifikasi kualitas sehingga tidak boleh langsung dikirim.', example: 'Gores pintu atau celah gasket miring.' },
  { id: 'fc-f02', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Rework', difficulty: 'Dasar', definition: 'Pengerjaan ulang pada unit cacat ringan agar kembali memenuhi standar kualitas.', example: 'Tetap dihitung sebagai kehilangan efektivitas di Quality OEE.' },
  { id: 'fc-f03', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Scrap', difficulty: 'Dasar', definition: 'Unit cacat berat yang tidak dapat diperbaiki dan harus dibuang/didaur ulang.', example: 'Menimbulkan kerugian material sekaligus waktu mesin.' },
  { id: 'fc-f04', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'First Pass Yield', difficulty: 'Menengah', definition: 'Persentase unit yang lolos standar kualitas benar pada percobaan pertama tanpa rework.', example: 'Menunjukkan kesehatan stabilitas proses sebenarnya.' },
  { id: 'fc-f05', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Pareto Analysis', difficulty: 'Menengah', definition: 'Grafik pengurutan masalah dari terbesar ke terkecil untuk memfokuskan 20% sebab dengan 80% dampak.', example: '2 jenis cacat teratas menyumbang 80% total defect.' },
  { id: 'fc-f06', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Fishbone Diagram', difficulty: 'Menengah', definition: 'Diagram Ishikawa pengelompok penyebab ke kategori 4M/6M (Man, Machine, Material, Method).', example: 'Menjaga diskusi analisis tetap terstruktur tanpa menyalahkan.' },
  { id: 'fc-f07', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: '5 Whys', difficulty: 'Dasar', definition: 'Teknik bertanya "mengapa" berulang berbasis fakta untuk menelusuri akar penyebab utama.', example: 'Berhenti bukan di "lupa reset", melainkan di "celah checklist PM".' },
  { id: 'fc-f08', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Root Cause Analysis', difficulty: 'Menengah', definition: 'Investigasi sistematis mencari penyebab paling dasar agar masalah tidak terus berulang.', example: 'Menggabungkan Pareto, Fishbone, dan 5 Whys.' },
  { id: 'fc-f09', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'CAPA', difficulty: 'Lanjut', definition: 'Corrective and Preventive Action: tindakan memulihkan masalah & mencegah kemunculannya lagi.', example: 'Wajib diverifikasi efektivitasnya setelah diterapkan.' },
  { id: 'fc-f10', category: 'F', categoryLabel: 'Quality & Continuous Improvement', term: 'Kaizen', difficulty: 'Dasar', definition: 'Budaya perbaikan kecil berkelanjutan yang melibatkan tim lapangan melalui siklus PDCA.', example: 'Menata ulang posisi alat agar menghemat 3 detik jangkauan.' },
];

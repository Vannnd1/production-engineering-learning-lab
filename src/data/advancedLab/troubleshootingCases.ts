import type { TroubleshootingCase } from '../../types/advancedLab';

export const TROUBLESHOOTING_CASES: TroubleshootingCase[] = [
  {
    id: 'case-01',
    code: 'CASE 01',
    title: 'Conveyor Stops Repeatedly',
    method: '5 Whys',
    methodSummary:
      'Menelusuri rantai sebab–akibat berulang berbasis bukti (bukan tebakan) hingga menemukan akar masalah yang dapat dicegah.',
    methodExample: [
      'Why 1: Mengapa conveyor berhenti? → Sensor keluaran gagal membaca posisi unit sesaat.',
      'Why 2: Mengapa gagal membaca? → Lensa sensor tertutup debu halus dan sedikit bergeser.',
      'Why 3: Mengapa debu menumpuk? → Pembersihan sensor belum tercantum tegas di checklist PM.',
      'Why 4: Mengapa posisi bergeser? → Getaran ringan belum diperiksa secara berkala.',
      'Arah perbaikan (untuk diverifikasi tim teknis): perbarui item checklist PM & jadwal cek bracket.',
    ],
    caseDescription:
      'Conveyor Line A (simulasi) berhenti singkat 2–4 menit sebanyak 9 kali dalam satu shift tanpa kerusakan motor utama.',
    initialSymptoms: [
      'Alarm peringatan deteksi terlambat muncul berulang di HMI.',
      'Operator mereset mesin agar jalan kembali tanpa mencatat jam kejadian.',
      'Total kehilangan waktu mencapai ±28 menit dalam satu shift.',
    ],
    availableData: [
      { key: 'freq', label: 'Frekuensi henti per shift', value: '9 kali (2–4 mnt/kejadian)', isKeyClue: true },
      { key: 'alarm', label: 'Kode peringatan HMI', value: 'Sensor timeout di titik keluaran', isKeyClue: true },
      { key: 'pm', label: 'Status checklist PM terakhir', value: 'Pembersihan lensa sensor belum tercantum', isKeyClue: true },
      { key: 'paint', label: 'Warna bodi unit', value: 'Putih & perak (bercampur normal)', isKeyClue: false },
    ],
    productionContext: 'Lini transfer perakitan kulkas fiktif sebelum area inspeksi akhir.',
    additionalInformation: [
      'Log menunjukkan henti makin sering terjadi pada jam 13:00–16:00 saat area kerja lebih berdebu.',
      'Teknisi sebelumnya mencatat belum ada verifikasi rutin kekencangan bracket sensor.',
    ],
    investigationSteps: [
      'Kumpulkan frekuensi, waktu, dan kode alarm tiap henti dari HMI/checksheet.',
      'Konfirmasi dari jalur aman apakah henti selalu terjadi di titik sensor yang sama.',
      'Periksa riwayat Work Order & cakupan checklist PM terkini.',
      'Susun 5 Whys berbasis fakta bersama pembimbing & leader maintenance.',
    ],
    causeOptions: [
      {
        id: 'c1',
        label: 'Kombinasi penumpukan debu/ketidakstabilan deteksi sensor & celah cakupan PM (perlu verifikasi teknisi).',
        isBest: true,
        feedback: 'Tepat! Pola alarm timeout, jam kejadian, dan celah checklist PM saling mendukung tanpa melompat ke kesimpulan tunggal prematur.',
        points: 50,
      },
      {
        id: 'c2',
        label: 'Motor listrik conveyor sudah terbakar permanen.',
        isBest: false,
        feedback: 'Tidak didukung bukti — conveyor masih bisa langsung berjalan kembali setelah reset.',
        points: 10,
      },
      {
        id: 'c3',
        label: 'Warna bodi kulkas memicu error motor.',
        isBest: false,
        feedback: 'Data menunjukkan warna bercampur normal dan tidak berkorelasi dengan alarm timeout.',
        points: 5,
      },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'Laporkan rangkuman linimasa & 5 Whys ke pembimbing agar tim Maintenance memverifikasi sensor dan mempertimbangkan pembaruan PM.',
        isBest: true,
        feedback: 'Tepat! Solusi berbasis bukti sekaligus tetap mematuhi batas kewenangan intern.',
        points: 50,
      },
      {
        id: 'a2',
        label: 'Bongkar dan setel ulang sensor sendiri saat mesin berhenti.',
        isBest: false,
        feedback: 'Berbahaya dan melampaui kewenangan tanpa LOTO maupun izin resmi.',
        points: 0,
      },
    ],
    analysisSummary: 'Masalah minor stop berulang kerap berakar pada kelemahan perawatan preventif ringan, bukan selalu kerusakan berat.',
    recommendedFollowUp: [
      'Pantau log alarm 7 hari setelah verifikasi teknisi.',
      'Pastikan operator mencatat kode alarm sebelum melakukan reset.',
    ],
    finalExplanation: 'Jangan pernah hanya mengandalkan reset berulang; ubah gejala menjadi linimasa terukur agar metode 5 Whys bisa mengarahkan tindakan pencegahan permanen.',
    relatedLessonLinks: [
      { label: '02.07 Sensor & Aktuator', to: '/modules/industrial-machines-and-automation/m02-l07' },
      { label: '04.07 Preventive Maintenance', to: '/modules/production-control-and-maintenance/m04-l07' },
    ],
  },
  {
    id: 'case-02',
    code: 'CASE 02',
    title: 'Production Output Below Target',
    method: 'Basic Data Comparison',
    methodSummary:
      'Membandingkan metrik antar-shift dan antar-jam (Target vs Actual, Good Output, Downtime, Defect) untuk mengisolasi lokasi kerugian terbesar.',
    methodExample: [
      'Shift A: 420 / 500 unit (84%), Defect 18, Downtime 65 mnt.',
      'Shift B: 452 / 480 unit (94,2%), Defect 9, Downtime 28 mnt.',
      'Selisih performa terbesar Shift A terletak pada tambahan 37 mnt downtime & 9 unit defect.',
    ],
    caseDescription:
      'Shift A hanya mencetak 420 dari 500 unit (84%), padahal Shift B di lini yang sama berhasil mencapai 94,2%.',
    initialSymptoms: [
      'Achievement Shift A turun 10,2 poin persen dibanding Shift B.',
      'Output anjlok tajam di jam 10:00 (38/65) dan jam 13:00 (46/65).',
    ],
    availableData: [
      { key: 'cmp', label: 'Perbandingan Achievement', value: 'Shift A 84,0% vs Shift B 94,2%', isKeyClue: true },
      { key: 'dt', label: 'Perbandingan Downtime', value: 'Shift A 65 mnt vs Shift B 28 mnt', isKeyClue: true },
      { key: 'ng', label: 'Perbandingan Defect', value: 'Shift A 18 unit vs Shift B 9 unit', isKeyClue: true },
      { key: 'oee', label: 'Data Planned Time & Ideal CT Shift A', value: 'Belum tersedia di layar awal', isKeyClue: true },
    ],
    productionContext: 'Dua shift pada lini perakitan yang sama dengan model produk serupa.',
    additionalInformation: [
      'Di jam 10:00 terjadi stop conveyor 30 mnt; di jam 13:00 antrean area foaming menahan 20 mnt.',
    ],
    investigationSteps: [
      'Bandingkan Target, Actual, Good Output, Downtime, dan Defect antara Shift A dan Shift B.',
      'Pecah output per jam untuk mengidentifikasi jam kerugian terbesar.',
      'Minta Planned Production Time & Ideal Cycle Time sebelum menghitung OEE.',
    ],
    causeOptions: [
      {
        id: 'c1',
        label: 'Kombinasi kehilangan waktu di jam 10:00 & 13:00 serta kenaikan defect dibanding Shift B — perlu data tambahan untuk porsi Performance.',
        isBest: true,
        feedback: 'Tepat! Perbandingan langsung memperlihatkan gap terbesar tanpa menebak nilai OEE.',
        points: 50,
      },
      {
        id: 'c2',
        label: 'Target Shift A sengaja dibuat tidak mungkin tercapai.',
        isBest: false,
        feedback: 'Shift B memiliki ritme target serupa per jam dan tetap mencapai 94,2%.',
        points: 10,
      },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'Susun tabel perbandingan Shift A vs B, cantumkan daftar data OEE yang kurang, dan konfirmasi kejadian jam 10:00 & 13:00 ke leader.',
        isBest: true,
        feedback: 'Tepat! Laporan komparatif berbasis bukti sangat membantu pembimbing menentukan fokus.',
        points: 50,
      },
      {
        id: 'a2',
        label: 'Laporkan Achievement 84% sebagai nilai OEE Shift A.',
        isBest: false,
        feedback: 'Salah secara teknis — Achievement tidak sama dengan OEE.',
        points: 5,
      },
    ],
    analysisSummary: 'Membandingkan dua shift mengungkap apakah masalah bersifat struktural (selalu terjadi) atau situasional (jam/shift tertentu).',
    recommendedFollowUp: [
      'Lengkapi Planned Production Time & Ideal CT dari PPIC/leader.',
      'Tindak lanjuti WO terkait gangguan jam 10:00.',
    ],
    finalExplanation: 'Basic Data Comparison yang jujur terhadap kekurangan data jauh lebih kuat daripada langsung menebak angka OEE atau menyalahkan satu faktor.',
    relatedLessonLinks: [
      { label: '03.09 OEE', to: '/modules/production-engineering-fundamentals/m03-l09' },
      { label: '04.04 Production Control Dashboard', to: '/modules/production-control-and-maintenance/m04-l04' },
    ],
  },
  {
    id: 'case-03',
    code: 'CASE 03',
    title: 'High Defect Rate',
    method: 'Pareto Analysis',
    methodSummary:
      'Mengurutkan jenis cacat dari frekuensi tertinggi untuk memusatkan analisis pada sedikit kategori dominan (prinsip 80/20).',
    methodExample: [
      '1. Celah Gasket Miring: 22 unit (53,7%)',
      '2. Gores Pintu: 11 unit (26,8%) → Kumulatif 80,5%',
      '3. Noda Busa PU: 8 unit (19,5%) → Kumulatif 100%',
    ],
    caseDescription: 'Defect Rate melonjak dari 2% ke 8,6% (41/476 unit) pada shift pagi.',
    initialSymptoms: [
      'Good Output turun tajam meski mesin hampir tidak pernah breakdown.',
      'Lonjakan cacat mulai terasa pukul 11:00 setelah pergantian batch pintu.',
    ],
    availableData: [
      { key: 'pareto', label: 'Porsi cacat terbesar', value: 'Celah Gasket Miring (22 / 41 = 53,7%)', isKeyClue: true },
      { key: 'time', label: 'Waktu mulai lonjakan', value: 'Setelah ganti batch pukul 11:00', isKeyClue: true },
      { key: 'dt', label: 'Total Downtime', value: '18 menit (relatif rendah)', isKeyClue: false },
    ],
    productionContext: 'Stasiun perakitan pintu & inspeksi kerapatan gasket kulkas.',
    additionalInformation: [
      'Dua kategori cacat teratas sudah menyumbang lebih dari 80% total defect.',
    ],
    investigationSteps: [
      'Urutkan seluruh jenis defect dari terbesar ke terkecil dan hitung persen kumulatif.',
      'Tandai waktu/batch awal lonjakan.',
      'Koordinasikan pemeriksaan sampel batch dengan tim QC.',
    ],
    causeOptions: [
      {
        id: 'c1',
        label: 'Fokus awal pada "Celah Gasket Miring" (53,7%) & korelasinya dengan pergantian batch jam 11:00 — butuh verifikasi fisik QC.',
        isBest: true,
        feedback: 'Tepat! Pareto dan penanda waktu mengarahkan investigasi ke dampak terbesar.',
        points: 50,
      },
      {
        id: 'c2',
        label: 'Menangani "Noda Busa PU" lebih dulu karena mudah dibersihkan.',
        isBest: false,
        feedback: 'Kurang berdampak karena porsinya paling kecil (19,5%).',
        points: 20,
      },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'Sampaikan grafik Pareto & linimasa batch ke tim QC dan pembimbing untuk verifikasi komponen/jig.',
        isBest: true,
        feedback: 'Tepat! Prioritas berbasis Pareto menghemat waktu tim.',
        points: 50,
      },
      {
        id: 'a2',
        label: 'Longgarkan standar cek gasket agar Defect Rate turun.',
        isBest: false,
        feedback: 'Berbahaya bagi fungsi pendinginan produk dan kepuasan pelanggan.',
        points: 0,
      },
    ],
    analysisSummary: 'Pareto Analysis mencegah tim membuang energi pada masalah kecil sebelum menyelesaikan penyumbang 80% kerugian.',
    recommendedFollowUp: [
      'Pantau Defect Rate per batch selama 3 hari berikutnya.',
      'Verifikasi hasil kalibrasi alat bantu pemasangan engsel.',
    ],
    finalExplanation: 'Ketika kualitas turun, pisahkan masalah menurut kategori & waktu terjadinya — jangan mencampur semua defect dalam satu angka rata-rata.',
    relatedLessonLinks: [
      { label: '03.11 Root Cause Analysis', to: '/modules/production-engineering-fundamentals/m03-l11' },
      { label: '01.09 Door Assembly', to: '/modules/refrigerator-manufacturing-process/m01-l09' },
    ],
  },
  {
    id: 'case-04',
    code: 'CASE 04',
    title: 'Cycle Time Variation',
    method: 'Cause and Effect',
    methodSummary:
      'Memetakan hubungan kondisi masukan → dampak waktu siklus → cara deteksi agar faktor variasi terukur jelas.',
    methodExample: [
      'Kondisi: Jarak rak material berubah + torsi alat bantu melambat.',
      'Efek: Cycle Time berfluktuasi 48–68 dtk (target 50 dtk).',
      'Deteksi: Sampel stopwatch 10 siklus & catatan tekanan udara.',
    ],
    caseDescription: 'Waktu proses di Workstation 3 sangat bervariasi antara 48 hingga 68 detik/unit padahal standar 50 detik.',
    initialSymptoms: [
      'Antrean WIP sesekali menumpuk lalu kosong kembali.',
      'Target per jam tidak konsisten meskipun tidak ada breakdown.',
    ],
    availableData: [
      { key: 'range', label: 'Rentang Cycle Time terukur', value: '48 – 68 detik/unit (standar 50 dtk)', isKeyClue: true },
      { key: 'wip', label: 'Pola WIP di depan stasiun', value: 'Naik–turun mengikuti fluktuasi waktu', isKeyClue: true },
      { key: 'air', label: 'Catatan tekanan udara FRL', value: 'Kadang turun saat beban puncak', isKeyClue: true },
    ],
    productionContext: 'Stasiun perakitan akhir dengan alat bantu pneumatik dan suplai rak material.',
    additionalInformation: [
      'Operator menyampaikan beberapa komponen dari rak samping kadang memerlukan penyesuaian posisi ulang.',
    ],
    investigationSteps: [
      'Ambil 10 sampel waktu siklus aktual per elemen kerja.',
      'Petakan sebab–akibat antara metode, tata letak rak, dan kestabilan utilitas udara.',
      'Diskusikan variasi terbesar dengan leader & pembimbing.',
    ],
    causeOptions: [
      {
        id: 'c1',
        label: 'Kemungkinan kombinasi variasi metode/tata letak rak dan fluktuasi tekanan udara — perlu konfirmasi data lebih lanjut.',
        isBest: true,
        feedback: 'Tepat! Mengakui adanya kemungkinan multi-faktor sesuai bukti adalah sikap analisis yang matang.',
        points: 50,
      },
      {
        id: 'c2',
        label: 'Pasti murni kesalahan operator yang tidak fokus.',
        isBest: false,
        feedback: 'Mengabaikan faktor alat/utilitas udara dan tata letak kerja.',
        points: 10,
      },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'Dokumentasikan sebaran 10 sampel waktu & fluktuasi tekanan untuk dibahas bersama pembimbing dan tim teknis.',
        isBest: true,
        feedback: 'Tepat! Data berpasangan memperjelas korelasi tanpa menyalahkan operator.',
        points: 50,
      },
      {
        id: 'a2',
        label: 'Putar regulator udara sendiri untuk menaikkan tekanan.',
        isBest: false,
        feedback: 'Melanggar batas kewenangan dan keselamatan kerja.',
        points: 0,
      },
    ],
    analysisSummary: 'Rata-rata Cycle Time sering menyembunyikan masalah variasi ekstrem; rentang min–maks memberi petunjuk yang jauh lebih tajam.',
    recommendedFollowUp: [
      'Bandingkan Cycle Time per model produk.',
      'Cek jadwal PM unit utilitas udara.',
    ],
    finalExplanation: 'Stabilitas waktu siklus sama pentingnya dengan kecepatannya — fluktuasi tinggi menciptakan bottleneck sementara yang mengacaukan ritme lini.',
    relatedLessonLinks: [
      { label: '03.04 Cycle & Takt Time', to: '/modules/production-engineering-fundamentals/m03-l04' },
      { label: '03.08 Line Balancing', to: '/modules/production-engineering-fundamentals/m03-l08' },
    ],
  },
  {
    id: 'case-05',
    code: 'CASE 05',
    title: 'Machine Downtime Increase',
    method: 'Fishbone Diagram',
    methodSummary:
      'Mengelompokkan potensi penyebab secara sistematis menggunakan kerangka 4M (Man, Machine, Material, Method) agar tidak ada sudut pandang terlewat.',
    methodExample: [
      'Machine: Seal aus, jadwal PM tertunda 2 minggu.',
      'Material: Stok suku cadang kritis kosong di gudang lokal.',
      'Method: Waktu tunggu eskalasi tidak terdokumentasi.',
      'Man: Belum ada serah terima catatan gejala antar shift.',
    ],
    caseDescription: 'Downtime bulanan satu mesin kritis naik dari 4 jam menjadi 11 jam dalam 2 bulan terakhir.',
    initialSymptoms: [
      'MTBF menurun dan MTTR ikut naik drastis.',
      'Dua kejadian breakdown memakan waktu tunggu suku cadang lebih dari 45 menit.',
    ],
    availableData: [
      { key: 'mtbf', label: 'Tren MTBF', value: 'Turun dari 48 jam → 22 jam', isKeyClue: true },
      { key: 'mttr', label: 'Tren MTTR', value: 'Naik dari 1,2 jam → 2,8 jam', isKeyClue: true },
      { key: 'pm', label: 'PM Compliance', value: 'Turun dari 95% → 72%', isKeyClue: true },
    ],
    productionContext: 'Evaluasi keandalan bulanan antara Production Engineering dan Maintenance.',
    additionalInformation: [
      'Catatan riwayat menunjukkan 2 kali penundaan PM demi mengejar target pengiriman bulan lalu.',
    ],
    investigationSteps: [
      'Hitung dan tampilkan tren MTBF, MTTR, serta PM Compliance.',
      'Petakan faktor ke kategori Fishbone 4M (Man, Machine, Material, Method).',
      'Pisahkan faktor frekuensi rusak (MTBF) dan waktu tunggu pemulihan (MTTR).',
    ],
    causeOptions: [
      {
        id: 'c1',
        label: 'Kombinasi penurunan disiplin PM (menekan MTBF) dan hambatan ketersediaan suku cadang/handover (menaikkan MTTR).',
        isBest: true,
        feedback: 'Tepat! Fishbone 4M membantu menangkap kedua sisi kerugian (frekuensi & durasi) secara utuh.',
        points: 50,
      },
      {
        id: 'c2',
        label: 'Hanya butuh teknisi bekerja lembur lebih lama.',
        isBest: false,
        feedback: 'Lembur tidak memperbaiki akar penyebab penundaan PM atau stok part.',
        points: 10,
      },
    ],
    actionOptions: [
      {
        id: 'a1',
        label: 'Presentasikan diagram 4M dan korelasi PM Compliance vs Downtime kepada pembimbing & pimpinan maintenance.',
        isBest: true,
        feedback: 'Tepat! Visualisasi objektif membantu menyusun kebijakan pencegahan bersama.',
        points: 50,
      },
      {
        id: 'a2',
        label: 'Menyembunyikan angka penundaan PM dari laporan bulanan.',
        isBest: false,
        feedback: 'Menghilangkan fakta menghambat perbaikan keandalan pabrik.',
        points: 0,
      },
    ],
    analysisSummary: 'Kenaikan downtime total biasanya merupakan hasil perkalian dua masalah berbeda: mesin makin sering gagal dan pemulihannya makin lambat.',
    recommendedFollowUp: [
      'Lindungi jendela waktu PM dalam jadwal produksi berikutnya.',
      'Tinjau ulang daftar minimum stok suku cadang kritis.',
    ],
    finalExplanation: 'Fishbone 4M menjaga pikiran PE tetap terstruktur agar diskusi tidak berhenti pada "siapa yang salah", melainkan "sistem mana yang perlu diperkuat".',
    relatedLessonLinks: [
      { label: '04.10 Maintenance KPI', to: '/modules/production-control-and-maintenance/m04-l10' },
      { label: '04.11 Documentation & Follow-up', to: '/modules/production-control-and-maintenance/m04-l11' },
    ],
  },
];

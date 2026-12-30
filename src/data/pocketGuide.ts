export interface PocketFormula {
  id: string;
  name: string;
  formula: string;
  unitNote: string;
  example: string;
}

export const POCKET_PRODUCTION_KPIS: PocketFormula[] = [
  { id: 'kpi-ct', name: 'Cycle Time (CT)', formula: 'Waktu Aktual Proses / Jumlah Unit', unitNote: 'detik atau menit per unit', example: '420 mnt / 420 unit = 1,0 mnt/unit (60 dtk/unit)' },
  { id: 'kpi-tt', name: 'Takt Time (TT)', formula: 'Available Production Time / Customer Demand', unitNote: 'samakan satuan waktu', example: '450 mnt / 300 unit = 1,5 mnt/unit (90 dtk/unit)' },
  { id: 'kpi-lt', name: 'Lead Time (LT)', formula: 'WIP / Throughput (Little’s Law)', unitNote: 'jam atau hari', example: '60 unit / 20 unit/jam = 3,0 jam' },
  { id: 'kpi-prod', name: 'Productivity', formula: 'Output / Input', unitNote: 'unit per jam-orang / shift', example: '420 unit / 14 operator = 30 unit/operator' },
  { id: 'kpi-eff', name: 'Efficiency', formula: '(Actual Output / Standard Target) × 100%', unitNote: '%', example: '420 / 500 × 100% = 84,0%' },
  { id: 'kpi-util', name: 'Capacity Utilization', formula: '(Actual Output / Theoretical Capacity) × 100%', unitNote: '%', example: '420 / 540 × 100% = 77,8%' },
  { id: 'kpi-ach', name: 'Production Achievement', formula: '(Actual Production / Production Target) × 100%', unitNote: '% (≠ OEE)', example: '420 / 500 × 100% = 84,0%' },
  { id: 'kpi-dr', name: 'Defect Rate', formula: '(Defect Count / Actual Production) × 100%', unitNote: '%', example: '18 / 420 × 100% = 4,29%' },
  { id: 'kpi-a', name: 'Availability (A)', formula: '(Operating Time / Planned Production Time) × 100%', unitNote: 'Operating = Planned − Downtime', example: '(450 − 65) / 450 = 85,6%' },
  { id: 'kpi-p', name: 'Performance (P)', formula: '(Ideal CT × Total Count) / Operating Time × 100%', unitNote: 'samakan dtk/mnt', example: '(50 × 420) / (385 × 60) = 90,9%' },
  { id: 'kpi-q', name: 'Quality (Q)', formula: '(Good Output / Total Count) × 100%', unitNote: 'Good = Actual − Defect', example: '402 / 420 × 100% = 95,7%' },
  { id: 'kpi-oee', name: 'OEE', formula: 'Availability × Performance × Quality', unitNote: 'kalikan dalam desimal', example: '0,856 × 0,909 × 0,957 = 74,4%' },
];

export const POCKET_MAINTENANCE_KPIS: PocketFormula[] = [
  { id: 'mk-mtbf', name: 'MTBF', formula: 'Total Operating Time / Jumlah Kegagalan', unitNote: 'makin tinggi makin andal', example: '192 jam / 4 gagal = 48,0 jam' },
  { id: 'mk-mttr', name: 'MTTR', formula: 'Total Repair Time / Jumlah Kegagalan', unitNote: 'makin rendah makin cepat pulih', example: '8 jam / 4 gagal = 2,0 jam' },
  { id: 'mk-dtr', name: 'Downtime Rate', formula: '(Unplanned Downtime / Planned Time) × 100%', unitNote: '%', example: '8 jam / 200 jam = 4,0%' },
  { id: 'mk-pmc', name: 'PM Compliance', formula: '(PM Tepat Waktu / PM Terjadwal) × 100%', unitNote: '%', example: '17 / 20 × 100% = 85,0%' },
];

export const POCKET_OBSERVATION_CHECKLIST = {
  before: [
    { id: 'obs-b1', label: 'Meminta izin ke pembimbing / pengawas area' },
    { id: 'obs-b2', label: 'Mengikuti safety briefing singkat' },
    { id: 'obs-b3', label: 'Menggunakan PPE lengkap sesuai aturan area' },
    { id: 'obs-b4', label: 'Memahami batas jalur aman & area terlarang' },
    { id: 'obs-b5', label: 'Mengetahui siapa PIC / leader lini' },
  ],
  during: [
    { id: 'obs-d1', label: 'Mengamati aliran proses hulu ke hilir' },
    { id: 'obs-d2', label: 'Mencatat Cycle Time aktual bila diizinkan' },
    { id: 'obs-d3', label: 'Mengamati frekuensi & alasan downtime' },
    { id: 'obs-d4', label: 'Menghitung antrean WIP antar stasiun' },
    { id: 'obs-d5', label: 'Mencatat pola lokasi & jenis defect' },
    { id: 'obs-d6', label: 'Mengamati kondisi umum mesin dari luar garis aman' },
    { id: 'obs-d7', label: 'Mengidentifikasi indikasi bottleneck' },
  ],
  after: [
    { id: 'obs-a1', label: 'Merapikan catatan & memeriksa konsistensi satuan' },
    { id: 'obs-a2', label: 'Memisahkan fakta terukur dari dugaan/asumsi' },
    { id: 'obs-a3', label: 'Mengonfirmasi temuan dengan leader / QC / PIC' },
    { id: 'obs-a4', label: 'Melaporkan ringkasan kepada pembimbing' },
    { id: 'obs-a5', label: 'Menyusun rekomendasi tindak lanjut berbasis bukti' },
  ],
};

export const POCKET_DAILY_CHECKLIST = [
  { id: 'dw-1', label: 'Morning briefing & catatan keselamatan' },
  { id: 'dw-2', label: 'Review daftar pekerjaan kemarin & isu terbuka' },
  { id: 'dw-3', label: 'Konfirmasi prioritas tugas hari ini ke pembimbing' },
  { id: 'dw-4', label: 'Observasi & pengumpulan data di area yang diizinkan' },
  { id: 'dw-5', label: 'Diskusi/konfirmasi status WO dengan PIC terkait' },
  { id: 'dw-6', label: 'Dokumentasi rapi & validasi angka' },
  { id: 'dw-7', label: 'Reporting ringkas kepada pembimbing' },
  { id: 'dw-8', label: 'Daily handover isu tertunda untuk besok' },
];

export const POCKET_AUTOMATION_TERMS = [
  { term: 'PLC', desc: 'Pengendali logika terprogram untuk membaca input sensor dan mengatur output aktuator.' },
  { term: 'HMI', desc: 'Antarmuka layar bagi operator untuk memantau status, angka output, dan alarm.' },
  { term: 'Sensor', desc: 'Pendeteksi kondisi fisik (proximity untuk logam, photoelectric untuk umum).' },
  { term: 'Actuator', desc: 'Pengubah sinyal energi menjadi gerak fisik (silinder, motor, solenoid).' },
  { term: 'Conveyor', desc: 'Pemindah material berkelanjutan antar stasiun kerja produksi.' },
  { term: 'Motor', desc: 'Penggerak listrik berputar yang dilindungi proteksi overload.' },
  { term: 'Pneumatic', desc: 'Sistem udara bertekanan untuk gerakan cepat dan gaya ringan–menengah.' },
  { term: 'Hydraulic', desc: 'Sistem oli bertekanan untuk gaya tekan besar dan posisi stabil.' },
  { term: 'Interlock', desc: 'Pengaman otomatis yang menghentikan mesin jika syarat aman belum terpenuhi.' },
  { term: 'Emergency Stop', desc: 'Tombol berhenti darurat (NC) — tidak pernah menggantikan isolasi fisik LOTO.' },
];

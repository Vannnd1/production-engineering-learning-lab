export interface CapstoneChoice {
  id: string;
  label: string;
  isOptimal: boolean;
  score: number;
  feedback: string;
}

export interface CapstoneStepMeta {
  step: number;
  id: string;
  title: string;
  weight: number;
  weightLabel: string;
  prompt: string;
  options: CapstoneChoice[];
  recommendOnMiss: string;
}

export const CAPSTONE_STEPS: CapstoneStepMeta[] = [
  {
    step: 1,
    id: 'm1-monitoring',
    title: 'MISSION 01 — Production Monitoring',
    weight: 20,
    weightLabel: 'Problem Identification (20%)',
    prompt:
      'Dari dashboard simulasi (Target 500, Actual 420, Defect 18, Downtime 65 mnt), kombinasi pernyataan mana yang paling akurat menggambarkan anomali utama?',
    options: [
      {
        id: 'A',
        label: 'Shift baik-baik saja karena Output masih di atas 400 unit.',
        isOptimal: false,
        score: 20,
        feedback: 'Kurang tepat. Kekurangan efektif unit layak kirim mencapai −98 unit.',
      },
      {
        id: 'B',
        label:
          'Achievement 84,0% (−80 total / −98 Good Output), Defect Rate 4,29%, dan Downtime 65 mnt perlu diinvestigasi lebih lanjut.',
        isOptimal: true,
        score: 100,
        feedback: 'Tepat! Seluruh indikator abnormal teridentifikasi akurat dan berimbang.',
      },
      {
        id: 'C',
        label: 'OEE sudah pasti 84,0% dan masalah utamanya adalah mesin tua.',
        isOptimal: false,
        score: 15,
        feedback: 'Salah! Achievement tidak sama dengan OEE dan belum ada bukti soal umur mesin.',
      },
    ],
    recommendOnMiss: 'Tinjau ulang Modul 04.04 (Production Control Dashboard) & 03.09 (OEE).',
  },
  {
    step: 2,
    id: 'm2-investigation',
    title: 'MISSION 02 — Data Investigation',
    weight: 20,
    weightLabel: 'Data Collection (20%)',
    prompt:
      'Informasi awal belum mencantumkan Planned Production Time dan Ideal Cycle Time. Sikap investigasi data paling tepat adalah?',
    options: [
      {
        id: 'A',
        label:
          'Minta Planned Production Time, Ideal Cycle Time, rincian kode 65 mnt downtime, dan jenis 18 defect sebelum menyimpulkan OEE maupun root cause.',
        isOptimal: true,
        score: 100,
        feedback: 'Tepat! Jujur terhadap data yang kurang menjaga validitas analisis PE.',
      },
      {
        id: 'B',
        label: 'Mengisi angka tebakan sendiri untuk Planned Time agar laporan segera penuh.',
        isOptimal: false,
        score: 10,
        feedback: 'Tidak boleh! Data tebakan menyesatkan keputusan pembimbing.',
      },
      {
        id: 'C',
        label: 'Hanya meminta nama operator shift pagi tanpa mengecek rincian downtime.',
        isOptimal: false,
        score: 25,
        feedback: 'Berfokus pada orang, bukan bukti proses.',
      },
    ],
    recommendOnMiss: 'Tinjau ulang Modul 04.05 (Data Collection & Reporting).',
  },
  {
    step: 3,
    id: 'm3-maintenance',
    title: 'MISSION 03 — Maintenance Follow-up',
    weight: 15,
    weightLabel: 'Maintenance Follow-up (15%)',
    prompt:
      'Anda menemukan WO-SIM-001 (Conveyor Line A) berstatus "In Progress" dan sudah melewati due date (OVERDUE). Apa yang wajib Anda lakukan?',
    options: [
      {
        id: 'A',
        label: 'Ubah status menjadi Completed supaya tidak ada WO merah.',
        isOptimal: false,
        score: 0,
        feedback: 'Sangat keliru dan melanggar integritas dokumentasi.',
      },
      {
        id: 'B',
        label:
          'Konfirmasi progres aktual, cek apakah ada kendala suku cadang/jadwal aman, catat hasil follow-up, dan laporkan status overdue kepada pembimbing.',
        isOptimal: true,
        score: 100,
        feedback: 'Tepat! Transparan, membantu koordinasi, dan mematuhi batas kewenangan.',
      },
      {
        id: 'C',
        label: 'Beri instruksi teknis langsung kepada teknisi untuk mengganti sensor hari ini.',
        isOptimal: false,
        score: 20,
        feedback: 'Melampaui kewenangan seorang PE Intern.',
      },
    ],
    recommendOnMiss: 'Tinjau ulang Modul 04.09 (Work Orders) & PE Work Simulation Modul B.',
  },
  {
    step: 4,
    id: 'm4-observation',
    title: 'MISSION 04 — Factory Observation',
    weight: 10,
    weightLabel: 'Factory Observation (10%)',
    prompt:
      'Di lapangan tampak antrean 12 unit kabinet sebelum area foaming dan conveyor sesekali berhenti singkat di sensor keluaran. Apa prinsip observasi aman yang benar?',
    options: [
      {
        id: 'A',
        label:
          'Amati dari jalur aman, catat jumlah WIP, sampel Cycle Time, frekuensi & jam henti singkat, lalu konfirmasi ke leader lini.',
        isOptimal: true,
        score: 100,
        feedback: 'Tepat! Menggabungkan keselamatan kerja dan ketelitian pengumpulan bukti.',
      },
      {
        id: 'B',
        label: 'Masuk ke garis pembatas mesin untuk mendorong unit yang menumpuk.',
        isOptimal: false,
        score: 0,
        feedback: 'Sangat berbahaya! Dilarang berada di zona gerak mesin tanpa prosedur resmi.',
      },
    ],
    recommendOnMiss: 'Tinjau ulang Modul 04.12 (LOTO & Keselamatan) & Modul C Observasi.',
  },
  {
    step: 5,
    id: 'm5-analysis',
    title: 'MISSION 05 — Analysis',
    weight: 20,
    weightLabel: 'Analysis (20%)',
    prompt:
      'Dari bukti gabungan (stop conveyor 30 mnt, antrean foaming 20 mnt, ganti label 15 mnt, 18 defect), rumusan analisis paling tepat adalah?',
    options: [
      {
        id: 'A',
        label: 'Semua masalah 100% disebabkan hanya oleh satu sensor rusak.',
        isOptimal: false,
        score: 30,
        feedback: 'Terlalu menyederhanakan! Masih ada antrean foaming 20 mnt & 18 unit defect.',
      },
      {
        id: 'B',
        label:
          'Deviasi berasal dari kombinasi multi-faktor (stop conveyor, antrean foaming, minor stop label, serta defect kualitas) — masing-masing memerlukan verifikasi tim terkait sebelum menetapkan tindakan permanen.',
        isOptimal: true,
        score: 100,
        feedback: 'Tepat! Analisis seimbang menghindari kesimpulan prematur satu penyebab.',
      },
    ],
    recommendOnMiss: 'Tinjau ulang LAB-07 Troubleshooting & Modul 03.11 (RCA).',
  },
];

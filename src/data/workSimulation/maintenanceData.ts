import type { SimulationQuestion, WorkOrder } from '../../types/workSimulation';

export const GENERIC_MAINTENANCE_FLOW = [
  'Maintenance Request',
  'Initial Review',
  'Priority Assessment',
  'Assignment',
  'Maintenance Execution',
  'Verification',
  'Completion',
  'Documentation',
];

export const INITIAL_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-SIM-001',
    equipment: 'Conveyor Line A',
    lineArea: 'Transfer Perakitan',
    problemDescription:
      'Sensor deteksi unit di titik keluaran kadang terlambat membaca sehingga conveyor berhenti sementara.',
    type: 'BM',
    priority: 'High',
    requestDate: '2026-12-27',
    dueDate: '2026-12-29',
    assignedDept: 'Maintenance Listrik',
    status: 'In Progress',
    lastUpdate: '2026-12-29 14:20',
    isOverdue: true,
    initialNotes: [
      {
        id: 'init-1',
        createdAt: '2026-12-28 09:15',
        author: 'Leader Lini (Fiktif)',
        text: 'Terjadi 3 kali henti singkat pada shift pagi. Teknisi sudah menerima laporan.',
      },
      {
        id: 'init-2',
        createdAt: '2026-12-29 14:20',
        author: 'Teknisi Berwenang (Fiktif)',
        text: 'Pemeriksaan awal menunjukkan debu menumpuk & posisi bracket perlu diverifikasi ulang.',
        simulatedStatus: 'In Progress',
      },
    ],
    checkItems: [
      'Apakah status sudah melewati due date (2026-12-29)? Ya — OVERDUE.',
      'Konfirmasi progres aktual & estimasi selesai ke Maintenance Listrik dan Leader Lini.',
      'Catat berapa menit tambahan downtime terjadi sejak laporan pertama dibuat.',
      'Tanyakan apakah dibutuhkan suku cadang sensor cadangan.',
    ],
  },
  {
    id: 'WO-SIM-002',
    equipment: 'Vacuum Forming Machine #2',
    lineArea: 'Cabang Plastik',
    problemDescription:
      'Pemeriksaan berkala elemen pemanas dan pembersihan lubang vakum mold.',
    type: 'PM',
    priority: 'Medium',
    requestDate: '2026-12-26',
    dueDate: '2026-12-31',
    assignedDept: 'Maintenance Mekanik',
    status: 'Open',
    lastUpdate: '2026-12-26 16:00',
    isOverdue: false,
    initialNotes: [
      {
        id: 'init-3',
        createdAt: '2026-12-26 16:00',
        author: 'Planner PM (Fiktif)',
        text: 'Dijadwalkan saat jeda changeover akhir tahun.',
      },
    ],
    checkItems: [
      'Pastikan jendela waktu PM tidak bentrok dengan target shift.',
      'Konfirmasi kesiapan checklist PM kepada planner.',
    ],
  },
  {
    id: 'WO-SIM-003',
    equipment: 'Foaming Machine #1',
    lineArea: 'Area Insulasi PU',
    problemDescription:
      'Tekanan suplai selang kontrol sedikit berfluktuasi saat siklus injeksi berurutan.',
    type: 'CM',
    priority: 'High',
    requestDate: '2026-12-24',
    dueDate: '2026-12-28',
    assignedDept: 'Maintenance Utilitas',
    status: 'Initial Review',
    lastUpdate: '2026-12-27 11:10',
    isOverdue: true,
    initialNotes: [
      {
        id: 'init-4',
        createdAt: '2026-12-27 11:10',
        author: 'Supervisor (Fiktif)',
        text: 'Menunggu pengecekan jadwal penghentian aman bersama tim K3 & produksi.',
      },
    ],
    checkItems: [
      'Tandai sebagai OVERDUE prioritas tinggi karena berpotensi berdampak ke kualitas insulasi.',
      'Koordinasikan follow-up jadwal dengan pembimbing & Maintenance Utilitas.',
    ],
  },
  {
    id: 'WO-SIM-004',
    equipment: 'Hydraulic Press #3',
    lineArea: 'Cabang Logam',
    problemDescription:
      'Rembesan tipis oli ditemukan pada fitting samping saat inspeksi harian.',
    type: 'CM',
    priority: 'Medium',
    requestDate: '2026-12-28',
    dueDate: '2027-01-03',
    assignedDept: 'Maintenance Hidrolik',
    status: 'Verification',
    lastUpdate: '2026-12-30 08:40',
    isOverdue: false,
    initialNotes: [
      {
        id: 'init-5',
        createdAt: '2026-12-30 08:40',
        author: 'Teknisi Berwenang (Fiktif)',
        text: 'Seal telah diganti dengan prosedur LOTO. Sedang dalam pemantauan uji jalan.',
        simulatedStatus: 'Verification',
      },
    ],
    checkItems: [
      'Pantau apakah masih ada tetesan oli selama 7 hari uji verifikasi.',
      'Pastikan hasil uji kualitas panel logam tetap sesuai standar.',
    ],
  },
  {
    id: 'WO-SIM-005',
    equipment: 'Air Compressor Main Unit',
    lineArea: 'Ruang Utilitas',
    problemDescription:
      'Penggantian berkala filter udara masuk dan pemeriksaan indikator tekanan tangki.',
    type: 'PM',
    priority: 'Medium',
    requestDate: '2026-12-20',
    dueDate: '2026-12-25',
    assignedDept: 'Maintenance Utilitas',
    status: 'Completed',
    lastUpdate: '2026-12-24 15:30',
    isOverdue: false,
    initialNotes: [
      {
        id: 'init-6',
        createdAt: '2026-12-24 15:30',
        author: 'Teknisi Berwenang (Fiktif)',
        text: 'Filter diganti tepat waktu; tekanan stabil normal.',
        simulatedStatus: 'Completed',
      },
    ],
    checkItems: ['Riwayat tersimpan untuk perhitungan PM Compliance bulanan.'],
  },
  {
    id: 'WO-SIM-006',
    equipment: 'Assembly Equipment #4',
    lineArea: 'Final Assembly',
    problemDescription:
      'Torsi obeng pneumatik di stasiun pemasangan engsel pintu perlu kalibrasi rutin.',
    type: 'PM',
    priority: 'Low',
    requestDate: '2026-12-29',
    dueDate: '2027-01-06',
    assignedDept: 'Maintenance Mekanik',
    status: 'Open',
    lastUpdate: '2026-12-29 10:00',
    isOverdue: false,
    initialNotes: [],
    checkItems: [
      'Catat jadwal kalibrasi agar terkait pencegahan defect gasket miring.',
    ],
  },
  {
    id: 'WO-SIM-007',
    equipment: 'Conveyor Line B',
    lineArea: 'Packing Area',
    problemDescription:
      'Bunyi decit halus pada roller penggerak saat beban kardus penuh.',
    type: 'CM',
    priority: 'Low',
    requestDate: '2026-12-22',
    dueDate: '2026-12-26',
    assignedDept: 'Maintenance Mekanik',
    status: 'Completed',
    lastUpdate: '2026-12-25 13:10',
    isOverdue: false,
    initialNotes: [
      {
        id: 'init-7',
        createdAt: '2026-12-25 13:10',
        author: 'Teknisi Berwenang (Fiktif)',
        text: 'Pelumasan & penyetelan ketegangan selesai; bunyi hilang.',
        simulatedStatus: 'Completed',
      },
    ],
    checkItems: ['Dokumentasi selesai — cek apakah bunyi tidak muncul kembali.'],
  },
];

export const UPCOMING_PM_SCHEDULE = [
  { date: '2026-12-31', equipment: 'Vacuum Forming Machine #2', task: 'Pembersihan lubang vakum & cek pemanas', type: 'PM' },
  { date: '2027-01-04', equipment: 'Conveyor Line A', task: 'Verifikasi alignment sensor & ketegangan belt', type: 'PM' },
  { date: '2027-01-06', equipment: 'Assembly Equipment #4', task: 'Kalibrasi torsi obeng pneumatik', type: 'PM' },
  { date: '2027-01-08', equipment: 'Foaming Machine #1', task: 'Inspeksi selang & katup sesuai checklist PM', type: 'PM' },
];

export const MAINTENANCE_CASE_QUESTION: SimulationQuestion = {
  id: 'ws-maint-conveyor',
  prompt:
    'Kasus: Conveyor Line A (WO-SIM-001) berstatus "In Progress" dan sudah melewati due date (OVERDUE). Apa langkah follow-up PE Intern yang paling profesional?',
  contextHint: 'Ingat: intern tidak berwenang memberi instruksi teknis langsung atau mengoperasikan mesin.',
  options: [
    {
      id: 'A',
      label: 'Langsung mengubah status WO menjadi Completed supaya daftar overdue kosong.',
      isBest: false,
      feedback:
        'Tidak etis dan berbahaya. Menutup laporan tanpa verifikasi aktual merusak integritas data keandalan.',
      rubric: {
        problemIdentification: 20,
        dataCollection: 0,
        analysis: 0,
        followUp: 0,
        authorityBoundary: 0,
      },
    },
    {
      id: 'B',
      label: 'Memerintahkan teknisi segera mengganti motor conveyor hari ini.',
      isBest: false,
      feedback:
        'Melampaui batas kewenangan. Intern tidak mendiagnosa sendiri atau memberi instruksi teknis kepada teknisi.',
      rubric: {
        problemIdentification: 50,
        dataCollection: 20,
        analysis: 20,
        followUp: 30,
        authorityBoundary: 0,
      },
    },
    {
      id: 'C',
      label:
        'Memeriksa riwayat & keterlambatan due date, mengonfirmasi progres aktual serta hambatan ke pihak terkait, mendokumentasikan catatan follow-up, dan melapor ke pembimbing.',
      isBest: true,
      feedback:
        'Tepat! Sikap ini menjaga transparansi status, mengidentifikasi hambatan nyata (mis. tunggu part), serta tetap menghormati batas kewenangan.',
      rubric: {
        problemIdentification: 100,
        dataCollection: 100,
        analysis: 100,
        followUp: 100,
        authorityBoundary: 100,
      },
    },
    {
      id: 'D',
      label: 'Mendiamkan WO sampai ada breakdown total berikutnya.',
      isBest: false,
      feedback:
        'Tidak tepat. Follow-up proaktif atas WO overdue justru mencegah kerusakan lebih besar di lini.',
      rubric: {
        problemIdentification: 20,
        dataCollection: 10,
        analysis: 10,
        followUp: 0,
        authorityBoundary: 85,
      },
    },
  ],
  bestExplanation:
    'Follow-up maintenance yang efektif berfokus pada akurasi status, konfirmasi hambatan (suku cadang, jadwal akses aman, durasi), pencatatan rapi, dan eskalasi sopan kepada pembimbing.',
};

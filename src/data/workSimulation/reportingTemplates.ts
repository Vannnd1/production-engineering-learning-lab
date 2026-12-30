import type { ReportTemplate } from '../../types/workSimulation';

export const REPORT_TEMPLATES: ReportTemplate[] = [
  {
    key: 'daily-activity',
    code: 'TPL-A',
    title: 'Daily Activity Report',
    description: 'Ringkasan aktivitas harian PE Intern untuk briefing dan handover sore.',
    fields: [
      { key: 'date', label: 'Date (Tanggal)', placeholder: '2026-12-30', required: true, sampleValue: '2026-12-30' },
      { key: 'activity', label: 'Activity (Aktivitas)', placeholder: 'Mis. Follow-up Dashboard Produksi & rekap WO', required: true, sampleValue: 'Pemeriksaan data output shift pagi (simulasi) & follow-up status WO-SIM-001 Conveyor Line A' },
      { key: 'objective', label: 'Objective (Tujuan)', placeholder: 'Tujuan kegiatan hari ini', multiline: true, required: true, sampleValue: 'Mengidentifikasi deviasi target vs aktual serta status WO overdue untuk bahan diskusi pembimbing.' },
      { key: 'result', label: 'Result (Hasil)', placeholder: 'Temuan & angka faktual', multiline: true, required: true, sampleValue: 'Achievement 84,0% (420/500 unit), Good Output 402 (−98 unit baik), Defect 18 (4,29%), Downtime 65 mnt.' },
      { key: 'issue', label: 'Issue (Kendala)', placeholder: 'Data kurang atau kendala lapangan', multiline: true, sampleValue: 'Planned Production Time dan Ideal Cycle Time belum tersedia di layar ringkas; WO-SIM-001 melewati due date.' },
      { key: 'followup', label: 'Follow-up (Tindak Lanjut)', placeholder: 'Langkah berikutnya & PIC', multiline: true, required: true, sampleValue: 'Konfirmasi kelengkapan data OEE ke leader/PPIC dan pantau pembaruan WO-SIM-001 bersama Maintenance Listrik.' },
    ],
  },
  {
    key: 'production-observation',
    code: 'TPL-B',
    title: 'Production Observation Report',
    description: 'Format dokumentasi temuan hasil observasi aman di lantai produksi.',
    fields: [
      { key: 'location', label: 'Observation Location', placeholder: 'Mis. Area Transfer Perakitan', required: true, sampleValue: 'Zona A — Transfer Perakitan (Simulasi)' },
      { key: 'process', label: 'Process Observed', placeholder: 'Proses yang diamati', required: true, sampleValue: 'Aliran unit melalui Conveyor Line A menuju stasiun berikutnya' },
      { key: 'time', label: 'Observation Time', placeholder: 'Mis. 09:30 – 10:15', required: true, sampleValue: '09:30 – 10:15 WIB' },
      { key: 'condition', label: 'Actual Condition', placeholder: 'Kondisi nyata yang terlihat dari jalur aman', multiline: true, required: true, sampleValue: 'Conveyor berhenti singkat beberapa kali (±30 mnt kumulatif) di sekitar sensor keluaran.' },
      { key: 'data', label: 'Data Collected', placeholder: 'Angka, waktu, frekuensi, kode alarm', multiline: true, required: true, sampleValue: '3 kejadian henti singkat pada jam 10:00 dengan peringatan deteksi terlambat pada HMI (data sintetis).' },
      { key: 'findings', label: 'Findings (Temuan Awal)', placeholder: 'Pisahkan fakta vs dugaan awal', multiline: true, required: true, sampleValue: 'Pola henti berulang bertepatan dengan penurunan output jam 10:00 (38 dari target 65 unit).' },
      { key: 'verification', label: 'Further Verification', placeholder: 'Siapa yang perlu memverifikasi', multiline: true, required: true, sampleValue: 'Perlu verifikasi teknis posisi/kebersihan sensor oleh teknisi berwenang di bawah arahan pembimbing.' },
    ],
  },
  {
    key: 'maintenance-followup',
    code: 'TPL-C',
    title: 'Maintenance Follow-up Report',
    description: 'Laporan pemantauan status Work Order dan komunikasi tindak lanjut.',
    fields: [
      { key: 'woRef', label: 'WO Reference', placeholder: 'Mis. WO-SIM-001', required: true, sampleValue: 'WO-SIM-001' },
      { key: 'equipment', label: 'Equipment', placeholder: 'Nama mesin/peralatan fiktif', required: true, sampleValue: 'Conveyor Line A' },
      { key: 'issue', label: 'Maintenance Issue', placeholder: 'Ringkasan masalah', multiline: true, required: true, sampleValue: 'Sensor deteksi unit di titik keluaran terlambat membaca sehingga memicu minor stop.' },
      { key: 'status', label: 'Current Status', placeholder: 'Mis. In Progress (OVERDUE)', required: true, sampleValue: 'In Progress — Melewati Due Date (2026-12-29)' },
      { key: 'lastUpdate', label: 'Last Update', placeholder: 'Tanggal & jam pembaruan terakhir', required: true, sampleValue: '2026-12-29 14:20' },
      { key: 'notes', label: 'Follow-up Notes', placeholder: 'Catatan konfirmasi & hambatan', multiline: true, required: true, sampleValue: 'Sudah dikonfirmasi ke PIC bahwa pengecekan lanjutan menunggu ketersediaan jendela waktu aman.' },
      { key: 'nextAction', label: 'Next Action', placeholder: 'Rencana tindak lanjut & waktu cek ulang', multiline: true, required: true, sampleValue: 'Laporkan status overdue ke pembimbing & cek ulang progres besok pagi pukul 09:00.' },
    ],
  },
  {
    key: 'performance-summary',
    code: 'TPL-D',
    title: 'Production Performance Summary',
    description: 'Ringkasan KPI produksi per shift lengkap dengan analisis & rekomendasi awal.',
    fields: [
      { key: 'target', label: 'Production Target', placeholder: 'Mis. 500 unit', required: true, sampleValue: '500 unit' },
      { key: 'actual', label: 'Actual Output', placeholder: 'Mis. 420 unit', required: true, sampleValue: '420 unit (Good Output: 402 unit)' },
      { key: 'achievement', label: 'Achievement', placeholder: 'Mis. 84,0%', required: true, sampleValue: '84,0%' },
      { key: 'variance', label: 'Variance', placeholder: 'Mis. −80 unit', required: true, sampleValue: '−80 unit total (−98 unit baik terhadap target)' },
      { key: 'defect', label: 'Defect', placeholder: 'Mis. 18 unit (4,29%)', required: true, sampleValue: '18 unit (Defect Rate 4,29% dari Actual)' },
      { key: 'downtime', label: 'Downtime', placeholder: 'Mis. 65 menit', required: true, sampleValue: '65 menit (30 mnt conveyor, 20 mnt antrean foaming, 15 mnt label)' },
      { key: 'analysis', label: 'Analysis', placeholder: 'Interpretasi awal & keterbatasan data', multiline: true, required: true, sampleValue: 'Penurunan output didorong kombinasi downtime & 18 unit defect. OEE belum dihitung pasti karena Planned Time & Ideal CT belum tersedia.' },
      { key: 'recommendation', label: 'Recommendation', placeholder: 'Saran follow-up berbasis bukti', multiline: true, required: true, sampleValue: 'Lengkapi data OEE bersama leader/PPIC, follow-up WO-SIM-001 Conveyor Line A, dan evaluasi Pareto 18 defect bersama QC.' },
    ],
  },
];

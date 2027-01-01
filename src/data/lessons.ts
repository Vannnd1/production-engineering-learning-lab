import type { Lesson, LevelId } from '../types/learning';
import { getLevelById } from './learningPath';

export const LESSONS: Lesson[] = [
  // ===================== LEVEL 0 — Getting Started (4) =====================
  {
    id: 'l0-01',
    levelId: 'level-0',
    order: 1,
    code: '0.1',
    title: 'Introduction to Production Engineering',
    summary:
      'Mengenal peran nyata Production Engineer di lantai pabrik menggunakan kerangka SQCD (Safety, Quality, Cost, Delivery).',
    lessonType: 'conceptual',
    estimatedMinutes: 6,
    prerequisiteIds: [],
    keyConcepts: ['Peran PE', 'Kerangka SQCD', 'Fakta vs asumsi'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l0-02',
    levelId: 'level-0',
    order: 2,
    code: '0.2',
    title: 'Manufacturing Environment',
    summary:
      'Gambaran ekosistem pabrik manufaktur kulkas, lima tahap aliran produksi paralel, serta pemisahan fakta historis dan teori umum.',
    lessonType: 'conceptual',
    estimatedMinutes: 6,
    prerequisiteIds: ['l0-01'],
    keyConcepts: ['Ekosistem pabrik', '5 tahap manufaktur kulkas', 'Alur paralel'],
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  },
  {
    id: 'l0-03',
    levelId: 'level-0',
    order: 3,
    code: '0.3',
    title: 'Learning Lab Orientation',
    summary:
      'Cara memakai platform ini secara efektif: struktur 10 langkah lesson, syarat lulus, Practice Lab, Assessment, dan Pocket Guide.',
    lessonType: 'conceptual',
    estimatedMinutes: 4,
    prerequisiteIds: [],
    keyConcepts: ['Template 10 langkah', 'Status progres', 'Ambang 70%'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l0-04',
    levelId: 'level-0',
    order: 4,
    code: '0.4',
    title: 'Learning Roadmap',
    summary:
      'Peta perjalanan belajar 6 level dari fondasi konsep hingga simulasi kerja Production Engineering Intern.',
    lessonType: 'conceptual',
    estimatedMinutes: 5,
    prerequisiteIds: ['l0-01'],
    keyConcepts: ['Roadmap 6 level', 'Prasyarat materi', 'Target kompetensi'],
    sourceLabels: ['General Manufacturing Theory'],
  },

  // ===================== LEVEL 1 — Refrigerator Manufacturing (11) =====================
  {
    id: 'l1-01',
    levelId: 'level-1',
    order: 1,
    code: '1.1',
    title: 'Refrigerator Components',
    summary:
      'Fungsi setiap komponen utama kulkas dan bagaimana siklus refrigerasi kompresi uap memindahkan panas dari dalam ke luar.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l0-02'],
    keyConcepts: ['Kompresor & kondensor', 'Evaporator & ekspansi', 'Siklus refrigerasi'],
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-02',
    levelId: 'level-1',
    order: 2,
    code: '1.2',
    title: 'Raw Materials',
    summary:
      'Kelompok bahan baku utama pembuatan kulkas: lembaran baja, lembaran plastik HIPS/ABS, sistem kimia busa PU, dan pipa pendingin.',
    lessonType: 'conceptual',
    estimatedMinutes: 5,
    prerequisiteIds: ['l1-01'],
    keyConcepts: ['Baja lembaran / PCM', 'Plastik HIPS / ABS', 'PU & pipa Cu/Al'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-03',
    levelId: 'level-1',
    order: 3,
    code: '1.3',
    title: 'Sheet Metal Processing',
    summary:
      'Mengubah lembaran baja datar menjadi panel bodi dan pintu lewat cutting, piercing, bending, dan stamping.',
    lessonType: 'process',
    estimatedMinutes: 7,
    prerequisiteIds: ['l1-02'],
    keyConcepts: ['Shearing & piercing', 'Bending & stamping', 'Simulator siklus mesin'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-04',
    levelId: 'level-1',
    order: 4,
    code: '1.4',
    title: 'Vacuum Forming',
    summary:
      'Membentuk lembaran plastik datar menjadi Inner Liner dan Inner Door dengan pemanasan, isapan vakum, dan cetakan (mold).',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l1-02'],
    keyConcepts: ['Thermoforming', 'Isapan vakum', 'Distribusi ketebalan'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-05',
    levelId: 'level-1',
    order: 5,
    code: '1.5',
    title: 'Inner Liner Assembly',
    summary:
      'Tahap pemotongan tepi (trimming), pemasangan sekat (mullion), bracket, dan saluran udara pada ruang dalam plastik.',
    lessonType: 'process',
    estimatedMinutes: 5,
    prerequisiteIds: ['l1-04'],
    keyConcepts: ['Trimming & punching', 'Mullion & duct', 'Kerapian dudukan'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-06',
    levelId: 'level-1',
    order: 6,
    code: '1.6',
    title: 'Cabinet Forming and Assembly',
    summary:
      'Menggabungkan bodi luar baja dengan Inner Liner untuk membentuk rongga dinding kabinet yang siap diisi insulasi.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l1-03', 'l1-05'],
    keyConcepts: ['Outer cabinet', 'Mating inner–outer', 'Kesejajaran & celah'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-07',
    levelId: 'level-1',
    order: 7,
    code: '1.7',
    title: 'Urethane Foaming',
    summary:
      'Menyuntikkan busa polyurethane ke dalam jig penahan kabinet agar insulasi padat, rata, dan mencegah kebocoran dingin.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l1-06'],
    keyConcepts: ['Reaksi polyol + MDI', 'Jig foaming', 'Cacat void / blister'],
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-08',
    levelId: 'level-1',
    order: 8,
    code: '1.8',
    title: 'Door Manufacturing',
    summary:
      'Susunan panel pintu luar, insulasi busa pintu, karet magnet (gasket), dan engsel agar pintu menutup rapat tanpa celah udara.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l1-03', 'l1-04'],
    keyConcepts: ['Panel & foam pintu', 'Door gasket', 'Kesejajaran engsel'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-09',
    levelId: 'level-1',
    order: 9,
    code: '1.9',
    title: 'Final Assembly',
    summary:
      'Pemasangan kompresor, kondensor, pipa refrigeran, kabel kontrol, pintu, serta aksesori interior hingga unit siap diuji.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l1-07', 'l1-08'],
    keyConcepts: ['Kompresor & brazing', 'Pengisian refrigeran', 'Wiring harness'],
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-10',
    levelId: 'level-1',
    order: 10,
    code: '1.10',
    title: 'Quality Control and Testing',
    summary:
      'Inspeksi lini, uji kebocoran dan kelistrikan, serta 5 uji keandalan resmi Panasonic Global sebelum kulkas dinyatakan lulus.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l1-09'],
    keyConcepts: ['5 Uji Panasonic Global', 'Uji bocor & listrik', 'Kriteria pass/fail'],
    sourceLabels: ['PMI Documentation', 'Panasonic Global', 'General Manufacturing Theory'],
  },
  {
    id: 'l1-11',
    levelId: 'level-1',
    order: 11,
    code: '1.11',
    title: 'Packaging and Warehouse',
    summary:
      'Pelabelan nomor seri untuk keterlacakan, pengemasan pelindung benturan, dan manajemen gudang barang jadi dengan prinsip FIFO.',
    lessonType: 'process',
    estimatedMinutes: 5,
    prerequisiteIds: ['l1-10'],
    keyConcepts: ['Serial number & trace', 'Packing anti-bentur', 'Alur gudang FIFO'],
    sourceLabels: ['PMI Documentation', 'General Manufacturing Theory'],
  },

  // ===================== LEVEL 2 — Industrial Machines & Automation (11) =====================
  {
    id: 'l2-01',
    levelId: 'level-2',
    order: 1,
    code: '2.1',
    title: 'Industrial Machine Fundamentals',
    summary:
      'Lima blok utama pada setiap mesin pabrik dan cara membedakan mesin khusus (dedicated) dari mesin serbaguna (flexible).',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l0-02'],
    keyConcepts: ['5 blok mesin', 'Dedicated vs fleksibel', 'Observasi awal PE'],
    sourceLabels: ['General Manufacturing Theory', 'Technical Documentation'],
  },
  {
    id: 'l2-02',
    levelId: 'level-2',
    order: 2,
    code: '2.2',
    title: 'Power Transmission',
    summary:
      'Menyalurkan dan mengubah kecepatan putar (RPM) menjadi torsi melalui gearbox, belt, pulley, rantai, kopling, dan bearing.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-01'],
    keyConcepts: ['RPM vs Torsi', 'Belt, chain & gear', 'Bearing & pelumasan'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-03',
    levelId: 'level-2',
    order: 3,
    code: '2.3',
    title: 'Electric Motors',
    summary:
      'Cara kerja motor induksi AC 3 fasa sebagai penggerak utama pabrik dan pengaturan kecepatannya dengan inverter (VFD).',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-01'],
    keyConcepts: ['Motor AC 3 fasa', 'Inverter / VFD', 'Arus & overload'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-04',
    levelId: 'level-2',
    order: 4,
    code: '2.4',
    title: 'Pneumatic Systems',
    summary:
      'Memanfaatkan udara bertekanan untuk gerakan cepat dan ringan: kompresor, unit FRL, katup 5/2, dan silinder pneumatik.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-01'],
    keyConcepts: ['Unit FRL', 'Katup 5/2', 'Kebocoran udara'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-05',
    levelId: 'level-2',
    order: 5,
    code: '2.5',
    title: 'Hydraulic Systems',
    summary:
      'Memanfaatkan oli bertekanan tinggi untuk menghasilkan gaya besar dan presisi seperti pada mesin press berat berbasis prinsip Pascal.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-04'],
    keyConcepts: ['Prinsip Pascal', 'Pneumatik vs hidrolik', 'Kebersihan oli'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-06',
    levelId: 'level-2',
    order: 6,
    code: '2.6',
    title: 'Sensors and Actuators',
    summary:
      'Bagaimana mesin mendeteksi benda lewat proximity, photoelectric, dan limit switch lalu menggerakkan aktuator sesuai perintah.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-03', 'l2-04'],
    keyConcepts: ['Proximity & photoelectric', 'Limit switch', 'Rantai Input → Output'],
    practiceIds: ['conveyor-plc'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-07',
    levelId: 'level-2',
    order: 7,
    code: '2.7',
    title: 'PLC Fundamentals',
    summary:
      'Otak otomasi industri dijelaskan lewat siklus baca input → eksekusi logika Ladder → kirim output secara berulang.',
    lessonType: 'technical',
    estimatedMinutes: 7,
    prerequisiteIds: ['l2-06'],
    keyConcepts: ['PLC Scan Cycle', 'IEC 61131-3', 'Ladder Logic dasar'],
    practiceIds: ['conveyor-plc'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-08',
    levelId: 'level-2',
    order: 8,
    code: '2.8',
    title: 'HMI Fundamentals',
    summary:
      'Peran layar antarmuka operator (HMI) untuk memantau status lini, membaca kode alarm, dan mencatat parameter operasi secara aman.',
    lessonType: 'technical',
    estimatedMinutes: 5,
    prerequisiteIds: ['l2-07'],
    keyConcepts: ['Layar HMI', 'Alarm & acknowledge', 'Hak akses operator'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-09',
    levelId: 'level-2',
    order: 9,
    code: '2.9',
    title: 'Industrial Automation',
    summary:
      'Perbedaan kendali open-loop vs closed-loop serta arsitektur lapisan otomasi dari sensor lantai produksi hingga sistem informasi.',
    lessonType: 'conceptual',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-07', 'l2-08'],
    keyConcepts: ['Open vs closed-loop', 'Piramida otomasi', 'Integrasi data'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-10',
    levelId: 'level-2',
    order: 10,
    code: '2.10',
    title: 'Machine Safety',
    summary:
      'Sistem pengaman mesin (guard, light curtain, interlock, E-Stop) yang wajib menghentikan bahaya secara otomatis — prinsip zero bypass.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-06'],
    keyConcepts: ['ISO 12100', 'Safety interlock', 'Zero bypass'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l2-11',
    levelId: 'level-2',
    order: 11,
    code: '2.11',
    title: 'Troubleshooting Fundamentals',
    summary:
      'Cara sistematis mengamati gejala mesin, membedakan gangguan mekanis vs elektrik vs sinyal, dan mendokumentasikan bukti awal.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-07', 'l2-10'],
    keyConcepts: ['Gejala vs akar masalah', 'Urutan observasi aman', 'Eskalasi teknisi'],
    practiceIds: ['troubleshooting-lab'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },

  // ===================== LEVEL 3 — Production Engineering Fundamentals (11) =====================
  {
    id: 'l3-01',
    levelId: 'level-3',
    order: 1,
    code: '3.1',
    title: 'Production Systems',
    summary:
      'Memahami bagaimana material mengalir dalam sistem produksi, peran buffer/WIP, dan hubungan WIP terhadap kelincahan lini.',
    lessonType: 'conceptual',
    estimatedMinutes: 5,
    prerequisiteIds: ['l0-01', 'l0-02'],
    keyConcepts: ['Input–Proses–Output', 'WIP & buffer', 'Aliran push vs pull'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-02',
    levelId: 'level-3',
    order: 2,
    code: '3.2',
    title: 'Productivity and Efficiency',
    summary:
      'Menghitung dan membedakan dua metrik yang sering tertukar: Productivity (Output/Input) dan Efficiency (Aktual vs Target).',
    lessonType: 'calculation',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-01'],
    keyConcepts: ['Productivity', 'Efficiency (%)', 'Salah tafsir umum'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-03',
    levelId: 'level-3',
    order: 3,
    code: '3.3',
    title: 'Cycle Time, Takt Time, Lead Time',
    summary:
      'Tiga angka waktu inti dalam PE: kecepatan stasiun (CT), irama permintaan pelanggan (TT), dan total waktu tunggu produksi (LT).',
    lessonType: 'calculation',
    estimatedMinutes: 7,
    prerequisiteIds: ['l3-01'],
    keyConcepts: ['Cycle Time (CT)', 'Takt Time (TT)', 'Lead Time & Little’s Law'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-04',
    levelId: 'level-3',
    order: 4,
    code: '3.4',
    title: 'Capacity and Utilization',
    summary:
      'Menghitung kapasitas teoretis dan efektif suatu lini, serta menilai seberapa optimal sumber daya dipakai lewat Capacity Utilization.',
    lessonType: 'calculation',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-02', 'l3-03'],
    keyConcepts: ['Kapasitas teoretis', 'Utilization (%)', 'Risiko overload'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-05',
    levelId: 'level-3',
    order: 5,
    code: '3.5',
    title: 'Downtime Analysis',
    summary:
      'Mengelompokkan planned vs unplanned downtime dan menghitung Availability agar sumber hilangnya waktu produksi terlihat jelas.',
    lessonType: 'calculation',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-03'],
    keyConcepts: ['Planned vs unplanned', 'Minor stoppages', 'Availability (%)'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-06',
    levelId: 'level-3',
    order: 6,
    code: '3.6',
    title: 'Bottleneck Analysis',
    summary:
      'Menemukan stasiun paling lambat yang membatasi output seluruh lini serta membaca tanda-tandanya (antrean di hulu, kosong di hilir).',
    lessonType: 'conceptual',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-03'],
    keyConcepts: ['Identifikasi bottleneck', 'Starving vs blocking', 'Dampak output'],
    practiceIds: ['improvement-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-07',
    levelId: 'level-3',
    order: 7,
    code: '3.7',
    title: 'Line Balancing',
    summary:
      'Meratakan beban kerja antar stasiun terhadap Takt Time serta menghitung Line Efficiency dan Balance Delay (Idle Time).',
    lessonType: 'calculation',
    estimatedMinutes: 7,
    prerequisiteIds: ['l3-03', 'l3-06'],
    keyConcepts: ['Line Efficiency', 'Balance Delay', 'Redistribusi elemen kerja'],
    practiceIds: ['line-balancing'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-08',
    levelId: 'level-3',
    order: 8,
    code: '3.8',
    title: 'OEE',
    summary:
      'Menggabungkan Availability, Performance, dan Quality menjadi skor Overall Equipment Effectiveness lengkap dengan contoh hitungan 74,4%.',
    lessonType: 'calculation',
    estimatedMinutes: 7,
    prerequisiteIds: ['l3-03', 'l3-05'],
    keyConcepts: ['OEE = A × P × Q', 'Six Big Losses', 'OEE ≠ Achievement'],
    practiceIds: ['oee-calculator'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-09',
    levelId: 'level-3',
    order: 9,
    code: '3.9',
    title: 'Production KPIs',
    summary:
      'Membaca metrik produksi secara berpasangan (Achievement, Defect Rate, OEE, WIP) supaya tidak terjebak mengejar satu angka saja.',
    lessonType: 'conceptual',
    estimatedMinutes: 5,
    prerequisiteIds: ['l3-02', 'l3-08'],
    keyConcepts: ['Achievement vs OEE', 'Defect Rate', 'KPI berpasangan'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-10',
    levelId: 'level-3',
    order: 10,
    code: '3.10',
    title: 'Root Cause Analysis',
    summary:
      'Memprioritaskan masalah terbesar dengan Diagram Pareto, memetakan penyebab 4M1E lewat Fishbone, dan menggali akar dengan 5 Whys.',
    lessonType: 'conceptual',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-05', 'l3-09'],
    keyConcepts: ['Pareto 80/20', 'Fishbone 4M1E', '5 Whys berbasis fakta'],
    practiceIds: ['troubleshooting-lab'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l3-11',
    levelId: 'level-3',
    order: 11,
    code: '3.11',
    title: 'Kaizen and Continuous Improvement',
    summary:
      'Mengubah temuan akar masalah menjadi perbaikan kecil yang terukur dan terjaga standarnya melalui siklus Plan–Do–Check–Act.',
    lessonType: 'conceptual',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-10'],
    keyConcepts: ['Filosofi Kaizen', 'Siklus PDCA', 'Standarisasi hasil'],
    practiceIds: ['improvement-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },

  // ===================== LEVEL 4 — Production Control & Maintenance (12) =====================
  {
    id: 'l4-01',
    levelId: 'level-4',
    order: 1,
    code: '4.1',
    title: 'Production Planning and Scheduling',
    summary:
      'Menurunkan rencana bulanan (MPS) dan kebutuhan material (MRP) menjadi jadwal harian menggunakan Gantt chart serta kesiapan 4M.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-03', 'l3-04'],
    keyConcepts: ['MPS & MRP', 'Changeover & Gantt', 'Kesiapan 4M'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-02',
    levelId: 'level-4',
    order: 2,
    code: '4.2',
    title: 'Production Monitoring',
    summary:
      'Memantau output per jam (hour-by-hour board) dan sinyal visual Andon agar selisih target terdeteksi sebelum akhir shift.',
    lessonType: 'process',
    estimatedMinutes: 5,
    prerequisiteIds: ['l4-01'],
    keyConcepts: ['Hour-by-hour board', 'Andon', 'Tindakan cepat shift'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-03',
    levelId: 'level-4',
    order: 3,
    code: '4.3',
    title: 'Production Control Dashboard',
    summary:
      'Membaca dashboard pengendalian produksi (kasus Target 500 vs Aktual 420) untuk menghubungkan deviasi output, defect, dan downtime.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l3-08', 'l3-09', 'l4-02'],
    keyConcepts: ['Variance analysis', 'Kasus 500 vs 420', 'Prioritas investigasi'],
    practiceIds: ['production-control-sim', 'data-sandbox'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-04',
    levelId: 'level-4',
    order: 4,
    code: '4.4',
    title: 'Production Data Collection',
    summary:
      'Menjaga kualitas data lantai pabrik mulai dari pencatatan operator, verifikasi logsheet, hingga rekonsiliasi Good + Defect = Actual.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l4-02'],
    keyConcepts: ['Logsheet akurat', 'Validasi konsistensi', 'Integritas data'],
    practiceIds: ['data-sandbox'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-05',
    levelId: 'level-4',
    order: 5,
    code: '4.5',
    title: 'Reporting and Documentation',
    summary:
      'Menyusun laporan shift, laporan anomali, dan ringkasan rekomendasi (TPL-A sampai TPL-D) yang objektif dan siap ditindaklanjuti.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l4-04'],
    keyConcepts: ['Struktur 5W1H', 'Template TPL-A..D', 'Handover antar shift'],
    practiceIds: ['reporting-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-06',
    levelId: 'level-4',
    order: 6,
    code: '4.6',
    title: 'Maintenance Fundamentals',
    summary:
      'Peran Industrial Maintenance menjaga keandalan mesin dan membandingkan pendekatan reaktif, terjadwal, dan berbasis kondisi.',
    lessonType: 'conceptual',
    estimatedMinutes: 5,
    prerequisiteIds: ['l2-01', 'l3-05'],
    keyConcepts: ['Peran maintenance', 'Biaya kerusakan', 'Hierarki strategi'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l4-07',
    levelId: 'level-4',
    order: 7,
    code: '4.7',
    title: 'Preventive Maintenance',
    summary:
      'Merawat mesin sebelum rusak lewat jadwal Time-Based (TBM) dan inspeksi Condition-Based (CBM) agar unplanned downtime turun.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l4-06'],
    keyConcepts: ['TBM vs CBM', 'Checklist PM', 'Deteksi dini keausan'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l4-08',
    levelId: 'level-4',
    order: 8,
    code: '4.8',
    title: 'Corrective Maintenance',
    summary:
      'Alur penanganan gangguan mesin secara terencana (CM) maupun darurat saat berhenti (BM) sampai mesin kembali beroperasi normal.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-11', 'l4-06'],
    keyConcepts: ['CM vs Breakdown', 'Pemulihan aman', 'Verifikasi uji jalan'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },
  {
    id: 'l4-09',
    levelId: 'level-4',
    order: 9,
    code: '4.9',
    title: 'Work Order Management',
    summary:
      'Mengelola siklus hidup tiket perbaikan mesin (Work Order) di CMMS mulai dari pelaporan, penjadwalan, eksekusi, hingga penutupan.',
    lessonType: 'process',
    estimatedMinutes: 6,
    prerequisiteIds: ['l4-07', 'l4-08'],
    keyConcepts: ['Siklus Work Order', 'Prioritas & overdue', 'CMMS dasar'],
    practiceIds: ['maintenance-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-10',
    levelId: 'level-4',
    order: 10,
    code: '4.10',
    title: 'Maintenance KPIs',
    summary:
      'Menghitung keandalan mesin (MTBF), kecepatan perbaikan (MTTR), Downtime Rate, dan kepatuhan jadwal PM (PM Compliance).',
    lessonType: 'calculation',
    estimatedMinutes: 6,
    prerequisiteIds: ['l4-06', 'l4-09'],
    keyConcepts: ['MTBF = 48 jam', 'MTTR = 2 jam', 'PM Compliance'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-11',
    levelId: 'level-4',
    order: 11,
    code: '4.11',
    title: 'Maintenance Follow-up',
    summary:
      'Menjaga perbaikan tidak terulang lewat history log 5W1H, handover shift yang lengkap, serta verifikasi efektifitas H+7.',
    lessonType: 'process',
    estimatedMinutes: 5,
    prerequisiteIds: ['l4-09', 'l4-10'],
    keyConcepts: ['History log 5W1H', 'Handover shift', 'Follow-up H+7'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l4-12',
    levelId: 'level-4',
    order: 12,
    code: '4.12',
    title: 'Safety and LOTO',
    summary:
      'Memahami 6 sumber energi berbahaya, konsep Lockout/Tagout (OSHA 1910.147), dan batas kewenangan keselamatan PE Intern.',
    lessonType: 'technical',
    estimatedMinutes: 6,
    prerequisiteIds: ['l2-10', 'l4-06'],
    keyConcepts: ['6 energi berbahaya', 'Konsep LOTO', 'Batas kewenangan intern'],
    sourceLabels: ['Technical Documentation', 'General Manufacturing Theory'],
  },

  // ===================== LEVEL 5 — Workplace Application & Case Studies (6) =====================
  {
    id: 'l5-01',
    levelId: 'level-5',
    order: 1,
    code: '5.1',
    title: 'Production Control Dashboard Simulation',
    summary:
      'Simulasi analisis dashboard produksi shift: hitung achievement, defect rate, downtime, dan susun rekomendasi prioritas.',
    lessonType: 'workplace',
    estimatedMinutes: 12,
    prerequisiteIds: ['l3-08', 'l4-03'],
    keyConcepts: ['Kasus 500 vs 420', 'Analisis deviasi', 'Prioritas tindak lanjut'],
    practiceIds: ['production-control-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l5-02',
    levelId: 'level-5',
    order: 2,
    code: '5.2',
    title: 'System Maintenance Simulation',
    summary:
      'Simulasi pengelolaan Work Order harian: membedakan PM/CM/BM, menindaklanjuti tiket overdue, dan menjaga batas aman.',
    lessonType: 'workplace',
    estimatedMinutes: 12,
    prerequisiteIds: ['l4-09', 'l4-12'],
    keyConcepts: ['Triage Work Order', 'Overdue PM', 'Batas wewenang intern'],
    practiceIds: ['maintenance-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l5-03',
    levelId: 'level-5',
    order: 3,
    code: '5.3',
    title: 'Factory Observation Simulation',
    summary:
      'Latihan melakukan gemba/observasi lini secara aman: mengenali penumpukan WIP, potensi bottleneck, dan gangguan tanpa menyentuh mesin.',
    lessonType: 'workplace',
    estimatedMinutes: 10,
    prerequisiteIds: ['l3-01', 'l3-06'],
    keyConcepts: ['Observasi aman', 'Identifikasi WIP', 'Temuan objektif'],
    practiceIds: ['observation-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l5-04',
    levelId: 'level-5',
    order: 4,
    code: '5.4',
    title: 'Daily Work Simulation',
    summary:
      'Menjalani ritme harian PE Intern 8 langkah mulai dari briefing pagi, validasi angka, koordinasi masalah, hingga handover akhir shift.',
    lessonType: 'workplace',
    estimatedMinutes: 10,
    prerequisiteIds: ['l4-02', 'l4-06'],
    keyConcepts: ['Timeline 8 langkah', 'Prioritas tugas', 'Etika koordinasi'],
    practiceIds: ['daily-work-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l5-05',
    levelId: 'level-5',
    order: 5,
    code: '5.5',
    title: 'Reporting Practice',
    summary:
      'Praktik menyusun laporan menggunakan template TPL-A hingga TPL-D agar ringkas, akurat, dan memisahkan fakta dari opini.',
    lessonType: 'workplace',
    estimatedMinutes: 12,
    prerequisiteIds: ['l4-04', 'l4-05'],
    keyConcepts: ['TPL-A sampai TPL-D', 'Komunikasi teknis', 'Fakta vs asumsi'],
    practiceIds: ['reporting-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
  {
    id: 'l5-06',
    levelId: 'level-5',
    order: 6,
    code: '5.6',
    title: 'PE Improvement Simulator',
    summary:
      'Simulasi 5 skenario peningkatan proses: bandingkan kondisi before/after dan evaluasi dampak keputusan terhadap metrik lini.',
    lessonType: 'workplace',
    estimatedMinutes: 15,
    prerequisiteIds: ['l3-07', 'l3-10', 'l3-11'],
    keyConcepts: ['Before vs After', 'Trade-off metrik', 'Rekomendasi Kaizen'],
    practiceIds: ['improvement-sim'],
    sourceLabels: ['General Manufacturing Theory'],
  },
];

const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]));

/**
 * Legacy redirect map covering both the 26-lesson IDs and out-of-range 48-lesson IDs.
 */
export const LEGACY_LESSON_REDIRECTS: Record<string, string> = {
  // 26-lesson canonical IDs -> new 55-lesson IDs
  'm01-l01': 'l1-01',
  'm01-l02': 'l1-04',
  'm01-l03': 'l1-03',
  'm01-l04': 'l1-06',
  'm01-l05': 'l1-08',
  'm01-l06': 'l1-09',
  'm01-l07': 'l1-10',
  'm02-l01': 'l2-01',
  'm02-l02': 'l2-02',
  'm02-l03': 'l2-04',
  'm02-l04': 'l2-06',
  'm02-l05': 'l2-07',
  'm02-l06': 'l2-08',
  'm02-l07': 'l2-10',
  'm03-l01': 'l3-01',
  'm03-l02': 'l3-02',
  'm03-l03': 'l3-03',
  'm03-l04': 'l3-06',
  'm03-l05': 'l3-08',
  'm03-l06': 'l3-10',
  'm04-l01': 'l4-01',
  'm04-l02': 'l4-02',
  'm04-l03': 'l4-06',
  'm04-l04': 'l4-09',
  'm04-l05': 'l4-10',
  'm04-l06': 'l4-12',
  // Out-of-range 48-lesson IDs -> new 55-lesson IDs
  'm01-l08': 'l1-07',
  'm01-l09': 'l1-08',
  'm01-l10': 'l1-09',
  'm01-l11': 'l1-10',
  'm01-l12': 'l1-11',
  'm02-l08': 'l2-07',
  'm02-l09': 'l2-08',
  'm02-l10': 'l2-09',
  'm02-l11': 'l2-10',
  'm02-l12': 'l2-11',
  'm03-l07': 'l3-06',
  'm03-l08': 'l3-07',
  'm03-l09': 'l3-08',
  'm03-l10': 'l3-09',
  'm03-l11': 'l3-10',
  'm03-l12': 'l3-11',
  'm04-l07': 'l4-07',
  'm04-l08': 'l4-08',
  'm04-l09': 'l4-09',
  'm04-l10': 'l4-10',
  'm04-l11': 'l4-11',
  'm04-l12': 'l4-12',
};

export const LEGACY_MODULE_SLUG_REDIRECTS: Record<string, string> = {
  'refrigerator-manufacturing-process': '/learn/refrigerator-manufacturing',
  'industrial-machines-and-automation': '/learn/industrial-machines-automation',
  'production-engineering-fundamentals': '/learn/production-engineering-fundamentals',
  'production-control-and-maintenance': '/learn/production-control-maintenance',
};

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSON_BY_ID.get(lessonId);
}

export function getLessonsByLevel(levelId: LevelId): Lesson[] {
  return LESSONS.filter((lesson) => lesson.levelId === levelId).sort(
    (a, b) => a.order - b.order,
  );
}

export function getLessonRoute(lessonId: string): string {
  const lesson = LESSON_BY_ID.get(lessonId);
  if (!lesson) return '/learn';
  const level = getLevelById(lesson.levelId);
  return level ? `/learn/${level.slug}/${lesson.id}` : '/learn';
}

export function getNextLessonInPath(lessonId: string): Lesson | undefined {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  if (idx === -1 || idx >= LESSONS.length - 1) return undefined;
  return LESSONS[idx + 1];
}

export function getPreviousLessonInPath(lessonId: string): Lesson | undefined {
  const idx = LESSONS.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return LESSONS[idx - 1];
}

export function resolveLegacyLessonRoute(oldId: string): string {
  if (LESSON_BY_ID.has(oldId)) {
    return getLessonRoute(oldId);
  }
  const mapped = LEGACY_LESSON_REDIRECTS[oldId];
  if (mapped && LESSON_BY_ID.has(mapped)) {
    return getLessonRoute(mapped);
  }
  return '/learn';
}

export function getLessonEstimatedTotalMinutes(levelId?: LevelId): number {
  const subset = levelId ? getLessonsByLevel(levelId) : LESSONS;
  return subset.reduce((sum, l) => sum + l.estimatedMinutes, 0);
}

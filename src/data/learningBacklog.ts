import type { BacklogItem } from '../types/learning';

export const LEARNING_BACKLOG: BacklogItem[] = [
  {
    id: 'bl-raw-materials-spec',
    levelId: 'level-1',
    lessonId: 'l1-02',
    priority: 'P0',
    title: 'Spesifikasi Grade & Standar Uji Bahan Baku Internal',
    description:
      'Detail ketebalan baja PCM/galvanis, formulasi rasio polyol–isocyanate, serta kode pemasok plastik HIPS/ABS aktual di lini produksi.',
    reason:
      'Tidak tersedia pada sumber publik maupun dokumentasi historis PMI; dilarang mengarang parameter proprietary pabrik.',
  },
  {
    id: 'bl-raw-materials-visual',
    levelId: 'level-1',
    lessonId: 'l1-02',
    priority: 'P1',
    title: 'Ilustrasi Realistis & Sampel Visual Bahan Baku',
    description:
      'Diagram potongan dan foto industri bahan baku terpisah (coil baja, pelet/lembar HIPS, drum polyol/MDI, pipa tembaga/aluminium).',
    reason:
      'Saat ini Lesson 1.2 menggunakan ulang referensi penampang kabinet agar tidak menampilkan ilustrasi mesin/material yang menyesatkan.',
  },
  {
    id: 'bl-pu-cycle-params',
    levelId: 'level-1',
    lessonId: 'l1-07',
    priority: 'P1',
    title: 'Parameter Curing Time & Suhu Mold PU Foaming Terverifikasi',
    description:
      'Data rentang tekanan injeksi, rasio blowing agent, dan curing time aktual sesuai lini produksi modern.',
    reason:
      'Memerlukan datasheet pemasok bahan kimia atau SOP terverifikasi agar angka teknis tidak bersifat perkiraan generik.',
  },
  {
    id: 'bl-loto-site-sop',
    levelId: 'level-4',
    lessonId: 'l4-12',
    priority: 'P1',
    title: 'Prosedur LOTO Spesifik Area & Matriks Otorisasi',
    description:
      'Daftar titik isolasi energi per mesin spesifik pabrik serta contoh izin kerja (PTW) sesuai kebijakan K3 lokal.',
    reason:
      'Materi saat ini hanya mengacu pada konsep umum OSHA 1910.147 dan standar keselamatan mesin umum; SOP lokal wajib mengikuti panduan perusahaan saat magang.',
  },
  {
    id: 'bl-reporting-visual',
    levelId: 'level-4',
    lessonId: 'l4-05',
    priority: 'P2',
    title: 'Diagram Alur Khusus Pelaporan & Eskalasi Shift',
    description:
      'Visual khusus yang memetakan alur TPL-A sampai TPL-D dari operator, PE Intern, supervisor produksi, hingga tim maintenance.',
    reason:
      'Saat ini masih menggunakan ulang diagram alur pengumpulan data untuk menghindari dekorasi visual duplikat.',
  },
  {
    id: 'bl-pmi-current-line',
    levelId: 'level-0',
    lessonId: 'l0-02',
    priority: 'P2',
    title: 'Pembaruan Tata Letak Lini Produksi Terkini',
    description:
      'Pembandingan alur historis 2018/2019 (Hedi Nata) dengan automasi lini kulkas terbaru jika tersedia sumber publik resmi.',
    reason:
      'Sumber akademik historis tidak mencerminkan modifikasi mesin atau automasi setelah tahun publikasi.',
  },
  {
    id: 'bl-live-plc-ladder',
    levelId: 'level-2',
    lessonId: 'l2-07',
    priority: 'P2',
    title: 'Editor Ladder Logic Interaktif Multi-Rung',
    description:
      'Perluasan Simulator Konveyor & PLC dengan mode penambahan timer (TON), counter (CTU), dan simulasi fault sensor.',
    reason:
      'Simulator existing sudah memadai untuk konsep dasar input–logika–output; fitur timer/counter dicatat untuk pengembangan versi berikutnya.',
  },
];

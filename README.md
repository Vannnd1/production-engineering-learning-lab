# Production Engineering Learning Lab (v1.0)

Platform pembelajaran interaktif berbahasa Indonesia untuk mempersiapkan mahasiswa/lulusan Informatika menghadapi **Production Engineering Internship** di industri manufaktur kulkas (konteks pembelajaran umum; data simulasi bersifat sintetis/fiktif dan bukan sistem maupun SOP internal PT Panasonic Manufacturing Indonesia).

## Tech Stack
- **React 19** + **TypeScript** (`strict`)
- **Vite 6** (code splitting per route & per bagian materi)
- **Tailwind CSS v4** (mode Terang, Gelap, dan Sistem)
- **React Router 7**
- **Lucide React**
- **Recharts 2**
- **Vitest 5** (automated unit testing)

## Fitur Utama
- **4 Modul Pembelajaran Lengkap (48 Materi):**
  - Modul 01 — Proses Manufaktur Kulkas (12 materi + 12 diagram)
  - Modul 02 — Mesin Industri & Otomasi (12 materi + 7 visualisasi interaktif)
  - Modul 03 — Dasar Production Engineering (12 materi + rumus terverifikasi)
  - Modul 04 — Pengendalian Produksi & Maintenance (12 materi + 3 diagram SVG khusus + konsep LOTO)
- **7 Laboratorium Interaktif (`/lab`):** Simulasi Proses Kulkas 10 Tahap, Kalkulator OEE, Simulator Line Balancing, `LAB-05` Production Data Sandbox (manual + CSV), `LAB-06` Conveyor & PLC Simulator, `LAB-07` Troubleshooting Lab (5 kasus), dan `LAB-08` Guided Capstone Mission (7 tahap berbobot).
- **PE Work Simulation (`/work-simulation`):** 5 modul simulasi kerja PE Intern (Production Control Dashboard, System Maintenance Work Order, Factory Observation, Daily Work, dan Reporting `TPL-A`–`TPL-D` copy & print-friendly).
- **Evaluasi & Penguatan Belajar:** Uji Pengetahuan terpadu (**49 soal** mencakup seluruh 48 materi), Review Jawaban Salah (`/knowledge-check/review`), **60 Industrial Flashcards** (`/flashcards`), Learning Assessment Dashboard (`/assessment`), Ringkasan Pencapaian cetak (`/achievement-summary`), dan **PE Intern Pocket Guide** (`/pocket-guide`).
- **Global Search (`Ctrl+K` / `Cmd+K`):** Pencarian instan lintas 48 materi, 60 flashcards, rumus KPI, lab, simulasi kerja, dan referensi.
- **Backup & Restore Lokal JSON (`/settings`):** Ekspor/impor selektif dengan validasi `appId`, versi, dan struktur data secara *backward-compatible*.

## Struktur Folder
```text
src/
  components/
    common/           # ProgressBar, StatusBadge, SourceBadge, EmptyState
    diagrams/         # Diagram proses, otomasi, & maintenance SVG
    layout/           # AppLayout, AppSidebar, AppHeader, GlobalSearchModal
    learning/         # LessonContentView, ModuleCard, ModuleSchematic
    settings/         # BackupRestorePanel
    simulation/       # Komponen simulasi proses kulkas
    work-simulation/  # WorkSimSubnav, ScenarioDecisionCard
  data/
    module01..04/     # 48 materi terpecah dalam chunk lazy-load
    workSimulation/   # Data sintetis Modul A–E
    advancedLab/      # Preset CSV, kasus troubleshooting, Capstone
    flashcards.ts     # 60 flashcards (6 kategori × 10)
    pocketGuide.ts    # Rumus KPI, checklist, dan istilah otomasi
    quizBank.ts       # 49 soal penalaran
    references.ts     # Pustaka sumber terverifikasi
  pages/              # Route pages (lazy-loaded)
  types/              # Tipe TypeScript
  utils/              # calculations.ts (SSOT), storage, backupRestore, search
    __tests__/        # Unit test Vitest
docs/                 # Dokumentasi arsitektur, konten, pengujian, rilis
```

## Instalasi & Menjalankan
```bash
npm install
npm run dev       # Jalankan dev server di http://localhost:5173
npm test          # Jalankan seluruh unit test Vitest
npm run build     # Type-check TypeScript + production build
npm run verify    # Jalankan npm test diikuti npm run build
```

## Arsitektur `localStorage` (9 Kunci Terpisah)
| Kunci | Fungsi |
|---|---|
| `pe-lab:preferences:v1` | Tema, status sidebar, mode tampilan modul |
| `pe-lab:progress:v1` | Materi selesai (skema v2) & posisi terakhir |
| `pe-lab:simulation-fridge:v1` | Eksplorasi simulasi 10 tahap kulkas |
| `pe-lab:quiz-history:v1` | Riwayat percobaan Uji Pengetahuan |
| `pe-lab:work-simulation:v1` | Progres Modul A–E, rubrik, catatan WO, draf laporan |
| `pe-lab:advanced-lab:v1` | Progres LAB-05–LAB-08 & Capstone Mission |
| `pe-lab:flashcards:v1` | Status review 60 flashcards & streak nyata |
| `pe-lab:wrong-review:v1` | Riwayat sesi pengulangan jawaban salah |
| `pe-lab:pocket-guide:v1` | Bookmark & status checklist Pocket Guide |

## Keterbatasan yang Diketahui
- Seluruh data disimpan lokal di browser (`localStorage`), tanpa backend maupun autentikasi.
- Seluruh data simulasi pabrik, Work Order, dan angka kasus (`Target 500` vs `Actual 420`) bersifat sintetis/fiktif untuk pembelajaran.
- Materi LOTO bersifat konseptual semata dan bukan instruksi pelaksanaan mandiri.

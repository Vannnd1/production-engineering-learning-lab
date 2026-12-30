# Release Notes — Production Engineering Learning Lab v1.0

## Ringkasan Rilis v1.0 (Stage 10)
- **Single Source of Truth Perhitungan:** `ProductionDataSandboxPage`, `OeeCalculatorPage`, dan `LineBalancingPage` kini seluruhnya menggunakan helper teruji di `src/utils/calculations.ts`.
- **Global Search (`Ctrl+K` / `Cmd+K`):** Pencarian cepat dengan navigasi keyboard (`↑`/`↓`/`Enter`/`Esc`), highlighting, dan pemuatan malas data flashcards/Pocket Guide.
- **Ringkasan Pencapaian Pembelajaran (`/achievement-summary`):** Laporan satu halaman ramah cetak (*Print / Save as PDF*) yang hanya menggunakan data aktual `localStorage` dengan disclaimer bukan sertifikat resmi.
- **Suite Pengujian & Skrip Verifikasi:** Menambah helper test v1.0 (Productivity, Efficiency, Capacity Utilization, Maintenance KPI, Global Search) dan script `npm run verify`.
- **Dokumentasi Lengkap:** `README.md`, `docs/PROJECT_ARCHITECTURE.md`, `docs/LEARNING_CONTENT.md`, `docs/TESTING_GUIDE.md`, dan `docs/RELEASE_NOTES.md`.

## Riwayat Tahap Sebelumnya
- Stage 1: Fondasi UI industrial, routing, tema, dan sidebar.
- Stage 2: Modul 01 (12 materi + referensi PMI/Panasonic Global).
- Stage 3: Simulasi Interaktif Proses Manufaktur Kulkas (10 tahap).
- Stage 4: Modul 02 (12 materi + 7 visualisasi otomasi interaktif).
- Stage 5: Modul 03 (12 materi + `LAB-03` Line Balancing + `LAB-04` Kalkulator OEE).
- Stage 6: Modul 04 (12 materi + diagram SVG khusus) & Uji Pengetahuan terpadu (49 soal).
- Stage 7: PE Work Simulation (5 modul simulasi kerja + `TPL-A`–`TPL-D`).
- Stage 8: Advanced Interactive Lab (`LAB-05`–`LAB-08`) & Backup/Restore JSON.
- Stage 9: 60 Flashcards, Wrong Answer Review, Assessment Dashboard, Pocket Guide, & Vitest.

# Arsitektur Proyek — Production Engineering Learning Lab v1.0

## Pola Utama
- **Client-side SPA** berbasis React 19 + TypeScript strict + Vite 6 + React Router 7.
- **Lazy loading agresif:** seluruh halaman di `src/App.tsx` dimuat via `React.lazy()` + `Suspense`; materi `module01`–`module04` dipecah menjadi 4 chunk per modul (`mod01-part1`..`mod04-part4`) dan dimuat dinamis lewat `src/data/lessonContentLoader.ts`.
- **Single Source of Truth untuk perhitungan:** seluruh kalkulator (`OeeCalculatorPage`, `LineBalancingPage`, `ProductionDataSandboxPage`) memanggil fungsi murni di `src/utils/calculations.ts`.
- **Global Search (`Ctrl+K`):** indeks dasar dibangun dari metadata materi, lab, simulasi, dan referensi; data flashcards & pocket guide dimuat malas (*lazy*) saat modal pertama kali dibuka.
- **Persistensi terisolasi:** 9 kunci `localStorage` independen dengan validasi versi, fallback aman untuk data corrupt, serta cadangan sementara pra-restore di `sessionStorage`.

## Daftar Route Lengkap
- `/` — Beranda / Dashboard
- `/modules`, `/modules/:slug`, `/modules/:slug/:lessonId` — Modul & Materi 01–04
- `/panasonic` — Ringkasan Konteks Manufaktur Panasonic
- `/references` — Pustaka Referensi Terverifikasi
- `/lab` — Hub Lab Interaktif
- `/interactive-lab/refrigerator-process` — SIM-01 Simulasi 10 Tahap Kulkas
- `/interactive-lab/oee-calculator` — LAB-04 Kalkulator OEE
- `/interactive-lab/line-balancing` — LAB-03 Simulator Line Balancing
- `/interactive-lab/production-data-sandbox` — LAB-05 Data Sandbox & CSV Import
- `/interactive-lab/conveyor-plc` — LAB-06 Conveyor & PLC Simulator
- `/interactive-lab/troubleshooting` — LAB-07 Troubleshooting Lab (5 kasus)
- `/interactive-lab/capstone-mission` — LAB-08 Guided Capstone Mission
- `/work-simulation`, `/dashboard`, `/maintenance`, `/factory-observation`, `/daily-work`, `/reporting` — PE Work Simulation (Stage 7)
- `/knowledge-check`, `/knowledge-check/review` — Uji Pengetahuan & Review Salah
- `/flashcards` — 60 Industrial Flashcards
- `/assessment` — Learning Assessment Dashboard
- `/achievement-summary` — Ringkasan Pencapaian (Print/PDF)
- `/pocket-guide` — PE Intern Pocket Guide
- `/progress` — Progres Belajar
- `/settings` — Pengaturan & Backup/Restore JSON

# Panduan Pengujian — v1.0

## Unit Test Otomatis (Vitest)
Jalankan seluruh test sekali jalan:
```bash
npm test
```
Mode watch selama pengembangan:
```bash
npm run test:watch
```
Verifikasi menyeluruh (unit test + TypeScript check + production build):
```bash
npm run verify
```

## Cakupan File Test (`src/utils/__tests__/`)
1. `calculations.test.ts` — KPI/OEE (`500/420/18/65`), gating missing data, peringatan `Performance > 100%`, Line Balancing, validasi CSV (7 skenario), serta deduplikasi `wrongQuestionIds`.
2. `backupRestore.test.ts` — validasi Stage 9 & kompatibilitas mundur Stage 8, penolakan JSON corrupt/`appId` salah/versi salah/kunci asing/struktur salah, serta restore selektif tanpa menimpa data lain.
3. `flashcardsAndReview.test.ts` — kelengkapan 60 kartu (10×6), empty state tanpa streak palsu, kartu dibuka saja tetap `new`, dan pelacakan status ulasan.
4. `v1Release.test.ts` — helper Productivity/Efficiency/Capacity Utilization, helper Maintenance KPI (`MTBF`, `MTTR`, `Downtime Rate`, `PM Compliance`, zero-denominator guard), dan indeks Global Search (`48` materi, `60` flashcards, `7` lab, `6` simulasi).

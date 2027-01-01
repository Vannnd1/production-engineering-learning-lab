# Learning Path Restructure — 6 Level, Template Lesson & Progres Berbasis Pemahaman

**Tanggal:** 2027-01-01 · **Status:** Disetujui (opsi A) · **Audit pendukung:** `phase1-audit-mapping.md` (artifact percakapan)
**Catatan repo:** Pengembangan lokal saja — **tidak ada commit/push**. Baseline working tree di-backup ke zip + diff di folder scratch percakapan.

## 1. Intent

Website saat ini adalah kumpulan materi teknis (26 lesson padat di 4 modul) dengan progres berupa tombol manual. Tujuannya: platform belajar bertahap untuk **pemula calon PE Intern** — jalur 6 level yang jelas, setiap lesson memakai template yang sama, praktik terhubung ke teori, dan status selesai mencerminkan pemahaman (bukan sekadar "sudah dibuka").

**Prinsip:** pedagogi > tampilan. Urutan, prasyarat, latihan terbimbing, dan umpan balik lebih penting daripada dekorasi.

### Goals
- Learning Path 6 level / 55 lesson dengan urutan, prasyarat, outcome, estimasi, status, progres per level, dan rekomendasi berikutnya.
- Template lesson 10 bagian dengan varian per tipe (conceptual, technical, calculation, process, workplace), progressive disclosure.
- Navigasi 6 menu: Dashboard, Learning Path, Practice Lab, Assessment, Pocket Guide, Resources.
- Progres 4 status (Not Started, In Progress, Completed, Needs Review) dengan kriteria selesai yang eksplisit.
- Assessment 3 tingkat: Lesson Knowledge Check, Module (Level) Assessment, Final Competency Assessment.

### Non-goals
- Tidak mengganti stack (React 19, TS strict, Vite 6, Tailwind v4, React Router 7, Recharts, Vitest). Tidak menambah dependensi npm.
- Tidak menulis ulang simulasi/lab; hanya membungkus (briefing, debrief, tautan progres).
- Tidak memigrasikan progres lama (data uji) — key lama diabaikan/dibersihkan.
- Tidak commit/push.

### Anti-goals (gagal walau "jalan")
- Lesson berubah jadi artikel panjang tanpa visual di dekatnya.
- Konten generik/karangan untuk mengisi kekosongan (mis. SOP internal PMI, parameter mesin fiktif). Materi tanpa sumber → backlog.
- Soal kuis yang tidak bisa dijawab dari isi lesson-nya sendiri.
- Persentase progres sebagai satu-satunya indikator penguasaan.
- Visual mesin yang menyesatkan secara teknis.

## 2. Approaches yang dipertimbangkan

1. **Pecah 26 lesson (bahasa ringan) menjadi 45 lesson Level 1–4, lengkapi detail dari 48 lesson asli di `main` (DIPILIH).** Memakai teks yang sudah anti-burnout, memulihkan granularitas yang diminta, tanpa kehilangan visual.
2. Pulihkan 48 lesson asli dari `main` lalu format ulang — granularitas cocok, tapi teksnya versi "dinding teks" yang memicu burnout.
3. Pertahankan 26 lesson, tampilkan 45 topik sebagai sub-bagian — tidak memenuhi permintaan (lesson terpisah dengan status sendiri).

**Kuis (opsi A, dipilih pengguna):** tulis soal baru hanya dari isi lesson masing-masing, minimal 3 soal/lesson, tiap opsi punya feedback. Lesson tanpa sumber konten → soalnya ikut backlog.

## 3. Struktur Learning Path

| Level | Slug | Judul | Lesson |
|---|---|---|---|
| 0 | `getting-started` | Getting Started | `l0-01`..`l0-04` |
| 1 | `refrigerator-manufacturing` | Refrigerator Manufacturing Fundamentals | `l1-01`..`l1-11` |
| 2 | `industrial-machines-automation` | Industrial Machines & Automation | `l2-01`..`l2-11` |
| 3 | `production-engineering-fundamentals` | Production Engineering Fundamentals | `l3-01`..`l3-11` |
| 4 | `production-control-maintenance` | Production Control & Maintenance | `l4-01`..`l4-12` |
| 5 | `workplace-application` | Workplace Application & Case Studies | `l5-01`..`l5-06` |

Urutan dan judul lesson persis mengikuti permintaan pengguna (lihat tabel Content Mapping di audit untuk sumber tiap lesson). Judul ditampilkan dalam Bahasa Indonesia dengan istilah teknis Inggris dipertahankan (mis. "Urethane Foaming", "Takt Time").

**Prasyarat:** per lesson (`prerequisiteIds`) dan per level (`prerequisiteLevelIds`). Bersifat **rekomendasi dengan peringatan** — lesson tidak dikunci; lesson dengan prasyarat belum selesai menampilkan banner "Disarankan selesaikan dulu: …" dengan tautan.
- Level 0 → prasyarat Level 1–5. Level 1 dan 2 paralel setelah Level 0. Level 3 ← Level 0. Level 4 ← 3.3, 3.5, 3.8, 3.9 (+2.10 untuk 4.12). Level 5: per simulasi (5.1 ← 4.2, 4.3, 3.8; 5.2 ← 4.6–4.11; 5.3 ← 3.1, 3.6; 5.4 ← 4.2, 4.6; 5.5 ← 4.4, 4.5; 5.6 ← 3.6, 3.7, 3.10, 3.11).

**Rekomendasi berikutnya:** lesson pertama (urutan path) yang berstatus Needs Review; jika tidak ada, lesson pertama yang In Progress; jika tidak ada, lesson Not Started pertama yang semua prasyaratnya Completed; fallback lesson Not Started pertama.

## 4. Template Lesson (10 bagian)

Lesson tetap ditampilkan sebagai **deck langkah** (memakai ulang mekanik slide yang ada: progress segmen, panah keyboard, outline). Setiap langkah = satu bagian template; bagian kosong dilewati.

| # | Bagian | Sumber data | Catatan |
|---|---|---|---|
| 1 | Learning Objectives | `objectives` + prasyarat + estimasi | Singkat, 3–4 poin |
| 2 | Visual Introduction | `visualGallery[0]`, `tldr`, `analogy` | Visual di atas, inti 30 detik di bawahnya |
| 3 | Understand the Concept | `introduction`, `glossary`, `technicalExplanation` (bisa >1 langkah, tiap blok berpasangan dengan visual berikutnya) | Progressive disclosure: detail di `<details>` |
| 4 | How It Works | technical/process: `workflow`, `machines`; calculation: `formulas`, `workedExample`; conceptual: dilewati bila kosong | Input → proses → output + quality checkpoint untuk process |
| 5 | Industrial Application | `industrialApplication` (baru) + `panasonicContext` + `defects` | Pemisahan sumber PMI / Panasonic Global / teori umum tetap |
| 6 | PE Perspective | `productionEngineering.summary`, `causeEffectAnalysis`, `scenario` | |
| 7 | Guided Practice | `guidedPractice` (baru) | Wajib dicoba untuk selesai |
| 8 | Knowledge Check | bank soal (data assessment) | Dinilai, feedback per opsi |
| 9 | Lesson Summary | `takeaways` + hasil kuis | |
| 10 | Next Learning Step | dihitung dari Learning Path | Lesson berikut, praktik terkait (`relatedLab`), atau ulang |

**Varian per tipe (`lessonType`)**
- `conceptual`: 3 ringkas, 4 dilewati bila tidak ada workflow, practice berupa klasifikasi/pilihan skenario.
- `technical`: 4 menonjolkan mesin/komponen + visual hotspot.
- `calculation`: 4 = rumus + worked example langkah demi langkah + tautan kalkulator/lab; practice berupa input angka dengan toleransi.
- `process`: 4 = alur tahapan dengan input/output + quality checkpoint.
- `workplace` (Level 5): 1 = briefing misi, 4 = cara menjalankan simulasi (tombol buka simulasi), 7 = konfirmasi hasil simulasi + pertanyaan debrief, 8 = kuis debrief.

### Guided Practice (skema)
`guidedPractice: { title, context, steps: PracticeStep[] }`, `PracticeStep` = `choice` (prompt, options, correctOptionId, feedback per opsi) | `numeric` (prompt, answer, tolerance, unit, solution steps) | `confirm` (khusus workplace: "Saya sudah menjalankan simulasi X dan mencatat …"). Practice dianggap **selesai** bila semua langkah sudah dijawab (benar atau salah — tujuannya latihan, feedback menjelaskan). Jawaban salah tetap menampilkan solusi.

## 5. Progres

**Penyimpanan baru** (`pe-lab:learning-progress:v4`); key `pe-lab:progress:v1`/v2/v3 diabaikan dan dihapus saat reset.

Per lesson: `{ openedAt, practiceCompletedAt, checkAttempts, lastCheckScore, bestCheckScore, completedAt, updatedAt }`. Status **diturunkan** (tidak disimpan):
- **Not Started** — tidak ada record.
- **In Progress** — sudah dibuka / practice sebagian / belum pernah mencoba kuis.
- **Completed** — practice selesai **dan** percobaan kuis terakhir ≥ 70%.
- **Needs Review** — percobaan kuis terakhir < 70% (termasuk yang sebelumnya Completed lalu gagal di percobaan ulang).

Membuka lesson **tidak** pernah menandai selesai. Tombol "Tandai Selesai" manual dihapus.

**Level completion:** semua lesson Completed **dan** (Level 1–4) Module Assessment lulus ≥ 70%. Level 0 dan 5: semua lesson Completed. Status level: Not Started / In Progress / Completed / Needs Review (ada lesson Needs Review atau assessment gagal).

**Indikator penguasaan** ditampilkan berdampingan dengan persentase: jumlah lesson per status, rata-rata skor kuis terakhir per level, daftar "Perlu diulang" dan "Belum dipelajari".

**Aktivitas terakhir:** log 20 event terakhir (`opened`, `practice_completed`, `check_attempted`, `lesson_completed`, `assessment_attempted`).

Backup/restore JSON tetap berfungsi dan menyertakan key progres baru.

## 6. Assessment

- **Lesson Knowledge Check** — ≥3 soal PG per lesson (Level 0–5), diambil dari bank soal per lesson, feedback per opsi + penjelasan. Ambang 70%.
- **Module Assessment** (Level 1–4) — 10 soal acak dari bank level tsb + soal integrasi lintas-lesson bila tersedia; ambang 70%; hasil tersimpan; dapat diulang.
- **Final Competency Assessment** — 20 soal campuran Level 1–4 (dengan bobot soal Skenario PE/Interpretasi Data) + Capstone Mission sebagai bagian praktik; ambang 70% untuk bagian kuis. Disarankan setelah Level 1–4 selesai (peringatan, tidak dikunci).
- Flashcards dan Review Jawaban Salah tetap ada sebagai alat latihan di bawah Assessment.
- 49 soal lama di-remap ke lesson baru dan dipakai ulang.

## 7. Navigasi & Halaman

| Menu | Route | Isi |
|---|---|---|
| Dashboard | `/` | Continue Learning, posisi di roadmap (level aktif), progres ringkas + indikator status, rekomendasi lesson, praktik berikutnya yang relevan, aktivitas terakhir |
| Learning Path | `/learn`, `/learn/:levelSlug`, `/learn/:levelSlug/:lessonId` | Roadmap visual 6 level (vertikal di mobile), halaman level (outcome, estimasi, prasyarat, daftar lesson + status, assessment level), lesson viewer |
| Practice Lab | `/practice` | Hub tunggal: Production Data Sandbox, Conveyor & PLC, Troubleshooting Lab, Production Control Dashboard, System Maintenance, PE Improvement Simulator (+ bagian "Alat": Refrigerator Process Lab, OEE Calculator, Line Balancing; + Factory Observation, Daily Work, Reporting) |
| Assessment | `/assessment`, `/assessment/level/:levelSlug`, `/assessment/final` | 3 tingkat + alat (flashcards, review) |
| Pocket Guide | `/pocket-guide` | Tetap; ditambah tautan ke lesson sumber tiap rumus |
| Resources | `/resources` | Pustaka referensi, konteks Panasonic, glosarium, pengaturan & backup |

Route simulasi/lab existing **tidak berubah**. Redirect: `/modules` → `/learn`; `/modules/:slug` → level terkait; `/modules/:slug/:lessonId` (ID 26-lesson lama) → lesson baru hasil pemetaan; `/lab`, `/work-simulation` → `/practice`; `/knowledge-check` → `/assessment`; `/progress`, `/achievement-summary` → `/` (isi digabung ke Dashboard/Assessment). `/knowledge-check/review`, `/flashcards`, `/references`, `/panasonic`, `/settings` tetap bisa diakses langsung.

Satu lesson hanya punya satu sumber konten; diakses dari Learning Path, Dashboard, Global Search, dan navigasi lesson lewat route kanonik yang sama.

## 8. Pemisahan Data

| Data | Lokasi |
|---|---|
| Learning path (level, urutan, prasyarat, outcome, estimasi) | `src/data/learningPath.ts` |
| Lesson metadata (id, level, judul, tipe, ringkasan, menit, prasyarat) | `src/data/lessons.ts` |
| Lesson content (satu file per lesson, lazy) | `src/content/lessons/<lessonId>.ts` via `import.meta.glob` |
| Assessment (bank soal per lesson, konfigurasi module/final) | `src/data/assessment/` |
| Practice (katalog hub + pemetaan ke lesson) | `src/data/practiceCatalog.ts` |
| Progress (storage, derivasi status, rekomendasi) | `src/utils/learningProgress.ts`, `src/hooks/useProgress.tsx` |

## 9. Visual Design

Pertahankan token Modern Technical Studio, tipografi, dan seluruh komponen visual/aset 3D. Fokus: hierarki jelas, visual dekat teks terkait (blok penjelasan berpasangan dengan visualnya), label & caption di setiap diagram, lebar baca ≤68ch, komponen status konsisten (satu `LessonStatusBadge`), layout lesson nyaman di desktop dan 390px. Tidak ada visual baru yang berpotensi menyesatkan; lesson tanpa visual yang akurat (1.2, 4.5) memakai tabel/diagram alur sederhana, bukan ilustrasi mesin karangan.

## 10. Konten yang perlu ditulis

- 32 lesson hasil pemecahan: teks diambil dari 26 lesson WT, dilengkapi dari 48 lesson asli (`git show main:src/data/moduleXX/partY.ts`).
- Lesson baru berbasis sumber yang sudah ada di repo: 0.1 (dari m03-l01 asli), 0.2 (dari m01-l01 asli + `/panasonic`), 0.3 & 0.4 (konten platform faktual), 1.2 Raw Materials (dari penyebutan material di lesson yang ada + referensi di `references.ts`; bagian yang tidak bersumber → backlog), 4.5 Reporting (dari m04-l05 asli + template Reporting Simulation).
- Level 5: briefing/debrief dari data simulasi yang ada.
- Guided practice untuk setiap lesson; ≥3 soal per lesson.

## 11. Yang diserahkan ke builder

Nama komponen internal, pembagian file UI, detail layout roadmap, urutan acak soal, copywriting mikro, dan pilihan ikon — selama mengikuti dokumen ini dan token desain yang ada.

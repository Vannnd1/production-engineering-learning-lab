# Visual-First Redesign & Restrukturisasi Kurikulum 26 Materi

**Tanggal:** 2026-12-31  
**Status:** Disetujui secara arah oleh pemilik proyek

## 1. Masalah & Tujuan

Saat digunakan untuk belajar persiapan magang Production Engineering (PE Intern), versi v1.0 menimbulkan *burnout* karena:
1. **Dinding teks 11 bagian sekaligus** (~800–1.400 kata per materi) dengan lebar baca penuh layar dan ~20 kotak seragam penuh label ALL-CAPS mono.
2. **Visual terkubur di tengah materi** setelah dua blok teks panjang, padahal visual seharusnya membangun gambaran mental lebih dulu.
3. **Kurikulum terlalu gemuk (48 materi) dan saling tumpang tindih** — di dalam satu materi (poin diulang di pengantar, penjelasan, 3 pertanyaan inti, pilar, ringkasan) maupun antar modul (Inner Liner vs Vacuum Forming, Maintenance 02.12 vs Modul 04, Downtime vs OEE vs KPI).
4. **Bahasa terlalu formal/akademik** penuh jargon tanpa analogi dan diselingi kotak disclaimer di tengah bacaan.
5. **Tampilan generik template SaaS biru-abu** (`#f8fafc` + `#2563eb` + `Inter`).

**Tujuan:**
- Merampingkan kurikulum dari 48 materi menjadi **26 materi inti** (estimasi total ~2,5–3 jam belajar, 5–7 menit per materi) tanpa membuang satu pun dari 48 diagram/visual interaktif yang sudah dibuat.
- Mengubah pengalaman baca materi menjadi **Visual-First & Anti-Burnout** (Visual Stage di atas + Inti 30 Detik + Analogi + 4 Tab Fokus).
- Memperbarui tampilan visual ke arah **Modern Technical Studio** yang segar, modern, tenang di mata (light & dark), dan berkarakter industrial.
- Menulis ulang seluruh 26 materi dengan bahasa mentor yang ringan, jelas, konkret, dan minim pengulangan.

**Non-Tujuan:**
- Tidak mengubah tech stack (React 19, TypeScript strict, Vite 6, Tailwind CSS v4, React Router 7, Recharts, Vitest).
- Tidak menghapus fitur lab interaktif, PE Work Simulation, flashcards, kuis, atau backup/restore JSON.
- Tidak mengarang data internal atau SOP PT Panasonic Manufacturing Indonesia (pemisahan sumber tetap dipertahankan, namun dipindahkan ke catatan lipat yang tidak mengganggu alur baca).

## 2. Pendekatan yang Dipilih

### Opsi yang Dipertimbangkan
1. **Pertahankan 48 materi, ubah UI saja** — Cepat, tapi jalur belajar tetap terlalu panjang (~14 jam) dan tumpang tindih antar bab tetap membuat pengguna lelah.
2. **Rampingkan menjadi 26 materi inti + Redesign Visual-First & Modern Technical Studio (Dipilih)** — Menghilangkan tumpang tindih struktural, menyatukan visual terkait ke dalam *Visual Stage* bertab di atas materi, menjaga kompatibilitas progres/URL lama lewat peta migrasi ID, dan menulis ulang materi agar ringan dibaca.

## 3. Sistem Desain: Modern Technical Studio

- **Palet Warna (`src/index.css`):**
  - **Light:** App `#F6F7F5` (warm alabaster), Surface `#FFFFFF`, Muted `#ECEFE9`, Border subtle `#DFE3DC`, Border strong `#C8CFC4`, Heading `#14191F`, Body `#3B4450`, Muted text `#626D7A`.
  - **Dark:** App `#0E1217`, Surface `#151B23`, Muted `#1C2430`, Border subtle `#263140`, Border strong `#374559`, Heading `#F1F5F9`, Body `#C7D0DC`, Muted text `#8B98A9`.
  - **Aksen:** Primary **Precision Teal** (`#0F766E` / hover `#115E59`; dark `#2DD4BF` / `#14B8A6`), Secondary **Slate Steel** (`#1E293B`), Highlight/Warning **Signal Amber** (`#D97706`), Success **Emerald** (`#059669`).
- **Tipografi (`index.html`, `src/index.css`):**
  - Display & UI: `Plus Jakarta Sans` (500/600/700).
  - Body bacaan: `Inter` / `Plus Jakarta Sans`, `15px–16px`, `line-height: 1.7`, lebar baca terkunci `max-w-[68ch]`.
  - Mono: `JetBrains Mono` khusus untuk kode materi, angka KPI, dan rumus (bukan label ALL-CAPS di setiap kartu).
- **Navigasi & Dashboard (`AppSidebar`, `AppHeader`, `WelcomeSection`, `DashboardPage`):**
  - Sidebar dikelompokkan ke 3 bagian: **Belajar**, **Praktik & Lab**, **Evaluasi & Referensi**, tanpa banjir badge "Aktif"/"Baru".
  - Dashboard menampilkan 1 kartu hero "Lanjut Belajar" yang bersih dengan progres 26 materi + 4 kartu modul inti.
- **Animasi (`ui-animation`):**
  - Transisi tab & panel hanya menganimasikan `opacity` dan `transform` (`180ms cubic-bezier(0.22, 1, 0.36, 1)`), tidak pernah `transition: all`.
  - Penuh dukungan `prefers-reduced-motion` (menjaga perubahan warna/opacity, menghentikan gerak spasial & animasi loop).
  - Menonaktifkan transisi saat pergantian tema (`data-theme-switching`) agar perpindahan Light↔Dark instan dan bersih.

## 4. Pengalaman Baca Materi (`LessonContentView`)

1. **Header Ringkas:** Kode materi, estimasi durasi (5–7 mnt), judul, 1 kalimat ringkas, dan tombol *Tandai Selesai*.
2. **Hero Visual Stage (Paling Atas):** Menampilkan visual interaktif utama langsung di atas lipatan. Bila materi menggabungkan beberapa diagram, pengguna memilihnya lewat *pill switcher* di atas visual stage (tanpa scroll panjang).
3. **Inti Cepat (30 Detik) & Analogi:** 3 poin TL;DR singkat + 1 kotak analogi sehari-hari tepat di bawah visual stage.
4. **4 Tab Fokus (Progressive Disclosure):**
   - `Pahami Konsep`: Penjelasan singkat (`max-w-[68ch]`), poin terstruktur/tabel bila perlu, dan **Istilah Kunci Interaktif** (chip yang menampilkan definisi + contoh saat diklik).
   - `Proses & Mesin`: Hanya ditampilkan bila materi memang memiliki alur proses fisik atau mesin (tidak dipaksakan pada materi konsep murni).
   - `Masalah & Kasus PE`: Cacat/risiko inti + 1 skenario lapangan ringkas (menghapus blok pengulangan 3 pertanyaan inti & 4 pilar).
   - `Cek Paham`: 3 poin ringkasan + pertanyaan latihan interaktif + kartu tautan langsung ke Lab Interaktif terkait (jika ada).
5. **Sumber & Batasan (Collapsible Footer):** Konteks PMI/Panasonic Global/Teori Umum + daftar referensi dilipat rapi di bawah agar transparansi sumber tetap 100% terjaga tanpa mengganggu bacaan.

## 5. Pemetaan Kurikulum 48 → 26 Materi Inti

Seluruh 48 diagram interaktif tetap dipertahankan melalui `visualGallery` (zero visual terbuang).

### Modul 01 — Proses Manufaktur Kulkas (7 Materi)
| ID Baru | Kode | Judul Baru | Menggabungkan ID Lama | Visual Gallery Keys |
|---|---|---|---|---|
| `m01-l01` | 01.01 | Anatomi Kulkas & Peta Besar Pabrik | `m01-l01`, `m01-l02` | `fridge-components`, `pmi-flow`, `refrigeration-cycle` |
| `m01-l02` | 01.02 | Jalur Plastik: Vacuum Forming & Inner Liner | `m01-l03`, `m01-l04`, `m01-l05` | `vacuum-forming`, `inner-liner-thermoforming`, `liner-assembly` |
| `m01-l03` | 01.03 | Jalur Logam: Pemrosesan Sheet Metal | `m01-l06` | `sheet-metal` |
| `m01-l04` | 01.04 | Perakitan Kabinet & Insulasi PU Foaming | `m01-l07`, `m01-l08` | `pu-foaming`, `cabinet-cross-section` |
| `m01-l05` | 01.05 | Pembuatan & Perakitan Pintu | `m01-l09` | `door-assembly` |
| `m01-l06` | 01.06 | Final Assembly: Pendingin & Kelistrikan | `m01-l10` | `final-assembly` |
| `m01-l07` | 01.07 | Uji Kualitas & Pengemasan Akhir | `m01-l11`, `m01-l12` | `quality-testing`, `packing-flow` |

### Modul 02 — Mesin Industri & Otomasi (7 Materi)
| ID Baru | Kode | Judul Baru | Menggabungkan ID Lama | Visual Gallery Keys |
|---|---|---|---|---|
| `m02-l01` | 02.01 | Anatomi & Klasifikasi Mesin Industri | `m02-l01`, `m02-l02` | `machine-anatomy`, `machine-classification` |
| `m02-l02` | 02.02 | Motor Listrik & Transmisi Daya Mekanis | `m02-l03`, `m02-l04` | `electric-motor`, `power-transmission` |
| `m02-l03` | 02.03 | Pneumatik vs Hidrolik | `m02-l05`, `m02-l06` | `pneumatic-system`, `hydraulic-system` |
| `m02-l04` | 02.04 | Sensor & Aktuator Industri | `m02-l07` | `sensors-actuators` |
| `m02-l05` | 02.05 | Dasar PLC & Ladder Logic | `m02-l08` | `plc-scan-cycle` |
| `m02-l06` | 02.06 | HMI & Arsitektur Otomasi Pabrik | `m02-l09`, `m02-l10` | `hmi-monitoring`, `automation-layers` |
| `m02-l07` | 02.07 | Keselamatan Mesin & Interlocking | `m02-l11` (`m02-l12` → `m04-l03`) | `machine-safety` |

### Modul 03 — Dasar Production Engineering (6 Materi)
| ID Baru | Kode | Judul Baru | Menggabungkan ID Lama | Visual Gallery Keys |
|---|---|---|---|---|
| `m03-l01` | 03.01 | Peran PE, Pilar SQCD & Aliran WIP | `m03-l01`, `m03-l02` | `pe-sqcd`, `production-flow-wip` |
| `m03-l02` | 03.02 | Produktivitas, Efisiensi & Kapasitas | `m03-l03`, `m03-l05` | `productivity-efficiency`, `capacity-utilization` |
| `m03-l03` | 03.03 | Cycle Time, Takt Time & Lead Time | `m03-l04` | `cycle-takt-lead` |
| `m03-l04` | 03.04 | Bottleneck & Line Balancing | `m03-l07`, `m03-l08` | `bottleneck-conveyor`, `line-balancing-visual` |
| `m03-l05` | 03.05 | Downtime, OEE & KPI Produksi | `m03-l06`, `m03-l09`, `m03-l10` | `oee-dashboard`, `downtime-timeline`, `kpi-map` |
| `m03-l06` | 03.06 | Root Cause Analysis & Kaizen PDCA | `m03-l11`, `m03-l12` | `fishbone-pareto`, `kaizen-pdca` |

### Modul 04 — Pengendalian Produksi & Maintenance (6 Materi)
| ID Baru | Kode | Judul Baru | Menggabungkan ID Lama | Visual Gallery Keys |
|---|---|---|---|---|
| `m04-l01` | 04.01 | Perencanaan & Penjadwalan Produksi | `m04-l01`, `m04-l02` | `production-gantt`, `production-control-cycle` |
| `m04-l02` | 04.02 | Monitoring Lini, Dashboard & Validasi Data | `m04-l03`, `m04-l04`, `m04-l05` | `production-control-dashboard`, `production-monitoring-board`, `data-collection-flow` |
| `m04-l03` | 04.03 | Strategi Maintenance: PM vs CM vs Breakdown | `m04-l06`, `m04-l07`, `m04-l08`, `m02-l12` | `maintenance-strategy`, `preventive-maintenance-map`, `corrective-maintenance-flow`, `troubleshooting-compare` |
| `m04-l04` | 04.04 | Work Order, CMMS & Dokumentasi Shift | `m04-l09`, `m04-l11` | `maintenance-schedule-wo`, `maintenance-documentation-flow` |
| `m04-l05` | 04.05 | KPI Maintenance: MTBF, MTTR & PM Compliance | `m04-l10` | `mtbf-mttr-timeline` |
| `m04-l06` | 04.06 | Keselamatan Maintenance & Konsep LOTO | `m04-l12` | `loto-concept` |

## 6. Kompatibilitas & Migrasi Data

- `LEGACY_LESSON_ID_MAP` memetakan semua 48 ID lama (termasuk yang tidak berubah) ke 26 ID baru yang sah.
- `readProgress()` otomatis menormalkan `completedLessonIds` dan `lastAccessedLessonId` melalui peta migrasi agar progres lama pengguna tetap utuh.
- `ModuleDetailPage` otomatis mengarahkan URL dengan ID lama (mis. `/modules/refrigerator-manufacturing-process/m01-l08`) ke ID baru yang sesuai (`m01-l04`).
- Seluruh referensi di `quizBank.ts`, `references.ts`, `improvementScenarios.ts`, halaman Lab, dan Global Search ikut diselaraskan ke 26 ID baru.

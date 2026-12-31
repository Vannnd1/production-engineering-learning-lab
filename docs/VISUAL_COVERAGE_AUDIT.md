# Visual Coverage & Realism Audit — Stage 10

Audit ini mencatat hasil peningkatan visual **Stage 10 — Realistic Industrial Visual Enhancement** untuk **48 lesson** (Modul 01–04), **Interactive Lab**, **Work Simulation**, dan **5 skenario PE Improvement Simulator**.

> **Standar Penilaian Kejujuran:**
> - **Basic:** Diagram geometris/skematik sederhana.
> - **Intermediate:** Diagram teknis berdetail dengan material/alur/interaksi dasar.
> - **Advanced:** Ilustrasi 3D-shaded atau cutaway teknis detail dengan kontrol interaktif (zoom/pan/label/animasi).
> - **Complete:** Aset 3D studio / cutaway fotorealistis lokal (Web/JPG tanpa teks AI) + pin hotspot interaktif + zoom/pan/label toggle/fullscreen + panel 7 poin atau tautan referensi produsen resmi.

- **Total aset 3D studio & cutaway lokal terverifikasi (`public/assets/industrial/`):** **9 aset** (~4.1 MB total, lazy-loaded, zero external hotlink)
- **Lesson dengan aset 3D fotorealistis (`Complete`):** **6 lesson utama** (`01.02`, `02.01`, `02.04`, `02.06`, `02.08`, `02.12`) + `04.07` (7 lesson total memakai aset 3D fotorealistis dengan hotspot interaktif)
- **Lesson dengan referensi visual fisik sekunder:** `01.10`, `02.07`, `04.08`, `LAB-06`, `Refrigerator Process Lab`, `Factory Observation Sim`
- **Status kuota AI image generator:** 9 aset pertama berhasil dibuat dan lolos inspeksi visual. Generasi aset tambahan (`vacuum-forming-machine`, `sheet-metal-press`, `sheet-metal-brake`, `pu-foaming-cutaway`, `fridge-door-exploded`, `fridge-final-assembly`, `pneumatic-system-3d`) dihentikan akibat batas kuota layanan (`RESOURCE_EXHAUSTED` HTTP 429) — digantikan sementara oleh **ilustrasi teknis 3D-shaded cutaway/isometrik SVG** berdetail dengan `IndustrialSvgDefs` dan `InteractiveVisualViewport`.

## Modul 01 — Proses Manufaktur Kulkas

| Lesson | Existing Visual (Stage 9) | Improvement (Stage 10) | New Asset | Realism Level | Technical Accuracy | QA Status |
| --- | --- | --- | --- | --- | --- | --- |
| 01.01 Pengantar Manufaktur Kulkas | Process Flow + Cycle SVG | Dipertahankan (alur 5 tahap historis PMI akurat) | — | Basic | Akurat | Pending |
| 01.02 Komponen Kulkas dan Fungsinya | Flat SVG kotak 5 view | 3D Front/Rear/Side Cutaway/Exploded + turntable + zoom/pan/fullscreen + cutaway kompresor & ref Panasonic Global | `fridge-front.jpg`, `fridge-rear.jpg`, `fridge-cutaway.jpg`, `fridge-exploded.jpg`, `compressor-cutaway.jpg` | Complete | Akurat | Verified (Desktop, Dark, Mobile, re-verified post-fix) |
| 01.03 Manufaktur Inner Liner & Inner Door | Process Flow SVG | Dipertahankan | — | Basic | Akurat | Pending |
| 01.04 Proses Vacuum Forming | Flat dashed frame SVG | Upgrade 3D-shaded machine anatomy (7 clickable parts + viewport zoom/pan) + 6-stage animation | `vf3d` SVG 3D-shaded + `IndustrialSvgDefs` | Advanced | Akurat | Verified (Desktop) |
| 01.05 Perakitan Inner Liner | Flat diagram proses | Dipertahankan | — | Intermediate | Akurat | Pending |
| 01.06 Pemrosesan Sheet Metal | Flat lines/rects | 5 mesin industri 3D-shaded (Mechanical Press, Hydraulic Press, Shearing, Press Brake, Stamping Die) + label bagian + Before/After 3D blank | `sm-*` SVG 3D-shaded + `IndustrialSvgDefs` | Advanced | Akurat | Verified (Desktop) |
| 01.07 Pembentukan & Perakitan Kabinet | Flat rects normal vs celah | Upgrade cutaway baja, jig clamp brass, seal, liner glossy, normal vs leak | `cab-*` SVG cutaway | Intermediate | Akurat | Pending |
| 01.08 Proses Urethane Foaming | Amber rect sederhana | Heavy steel jig bolted cutaway, mix head + braided hose, micro-cellular PU foam pattern, thermal bridge void comparison + ref `fridge-cutaway.jpg` | `puf-*` SVG cutaway + pattern | Advanced | Akurat | Verified (Desktop) |
| 01.09 Manufaktur & Perakitan Pintu | Flat rects horizontal | 3D isometric extruded slabs (6 layers: handle, panel, PU foam, liner rak botol, gasket, cap/hinge) + zoom/pan + explode toggle | `dr-*` SVG isometrik 3D | Advanced | Akurat | Pending |
| 01.10 Final Assembly | 6 kotak berwarna | Stasiun kerja konveyor roller, overhead torque driver, posisi logis kompresor/evap/fan/kondensor/wiring/pintu + ref `fridge-cutaway.jpg` | `fa-*` SVG workstation + ref 3D | Advanced | Akurat | Pending |
| 01.11 Inspeksi & Pengujian Kualitas | Animasi 5 tahap + matriks | Ditambah tautan resmi 5 uji lab Panasonic Global | — | Intermediate | Akurat | Pending |
| 01.12 Packing & Gudang | Process Flow | Dipertahankan | — | Basic | Akurat | Pending |

## Modul 02 — Mesin Industri & Otomasi

| Lesson | Existing Visual (Stage 9) | Improvement (Stage 10) | New Asset | Realism Level | Technical Accuracy | QA Status |
| --- | --- | --- | --- | --- | --- | --- |
| 02.01 Pengantar Mesin Industri | 5 kotak abstrak | Overlay 5 blok interaktif di atas render 3D conveyor industri nyata | `industrial-conveyor-3d.jpg` | Complete | Akurat | Pending |
| 02.02 Klasifikasi Mesin Manufaktur | Matriks HTML | Dipertahankan | — | Basic | Akurat | Pending |
| 02.03 Transmisi Daya Mekanis | Flat circles/rects | Baseplate baja, AC motor bersirip, coupling, pillow-block bearing, gearbox cutaway, V-belt/pulley, roller chain animasi | `pt-*` SVG 3D-shaded cutaway | Advanced | Akurat | Pending |
| 02.04 Motor Listrik & Kendali Dasar | Flat cutaway rects | Cutaway 3D studio motor induksi 3-fase + 8 hotspot (housing, fan, bearing, stator, rotor, terminal, shaft) + rantai kendali + ref ABB | `electric-motor-cutaway.jpg` | Complete | Akurat | Verified (Desktop, Dark, Mobile) |
| 02.05 Sistem Pneumatik | Flat boxes & straight lines | Tangki receiver + kompresor, FRL polikarbonat + gauge, solenoid 5/2 + muffler kuningan, tubing biru animasi, ISO cylinder cutaway + ref Festo & SMC | `pn-*` SVG 3D-shaded cutaway | Advanced | Akurat | Pending |
| 02.06 Sistem Hidrolik | Flat boxes & circles | Render 3D HPU & silinder nyata + 8 hotspot + animasi aliran oli (Extend/Retract/Overload Relief) + ref Bosch Rexroth | `hydraulic-system-3d.jpg` | Complete | Akurat | Verified (Desktop, re-fix overlap) |
| 02.07 Sensor & Aktuator Industri | SVG ikon tipis | Upgrade grafis fisik 3D-shaded 8 perangkat + thumbnail motor cutaway & ref ABB/Festo/SMC | `sa-*` SVG + ref 3D | Advanced | Akurat | Pending |
| 02.08 Dasar PLC | 5 kotak slate datar | Render 3D panel PLC modular DIN-rail + 7 hotspot (PSU, CPU, DI, DO, Analog, wire duct, terminals) + ref Siemens & Rockwell + scan cycle | `plc-panel-3d.jpg` | Complete | Akurat | Verified (Desktop, re-fix overlap) |
| 02.09 HMI & Monitoring Industri | Kotak layar datar | Frame bezel panel PC industri + tombol fisik Start/Reset/E-Stop | Mockup HMI bezel | Intermediate | Akurat | Pending |
| 02.10 Otomasi & Sistem Kendali | Diagram 3 lapisan + loop | Dipertahankan | — | Intermediate | Akurat | Pending |
| 02.11 Keselamatan Mesin & Interlocking | Diagram rangkaian seri | Dipertahankan | — | Intermediate | Akurat | Pending |
| 02.12 Troubleshooting & Maintenance Dasar | Conveyor kotak sederhana | Render 3D conveyor industri + 8 hotspot inspeksi (roller, frame, belt, E-stop, panel, sensor, motor, gearbox) + Before/After shaded | `industrial-conveyor-3d.jpg` | Complete | Akurat | Verified (Desktop) |

## Modul 03 — Dasar Production Engineering

| Lesson | Existing Visual (Stage 9) | Improvement (Stage 10) | New Asset | Realism Level | Technical Accuracy | QA Status |
| --- | --- | --- | --- | --- | --- | --- |
| 03.01 Pengantar Production Engineering | Kartu pilar SQCD | Dipertahankan | — | Basic | Akurat | Pending |
| 03.02 Sistem Produksi & Aliran Manufaktur | Process Flow teks | Tambah visual layout lantai pabrik, jalur aman kuning, conveyor belt PVC, workstation paralel, unit kabinet bergerak | `fl-*` SVG layout pabrik | Intermediate | Akurat | Pending |
| 03.03 Produktivitas & Efisiensi Produksi | Slider KPI | Dipertahankan | — | Intermediate | Akurat | Pending |
| 03.04 Cycle Time, Takt Time & Lead Time | Timeline animasi | Dipertahankan | — | Intermediate | Akurat | Pending |
| 03.05 Kapasitas Produksi & Utilisasi | Gauge bar interaktif | Dipertahankan | — | Intermediate | Akurat | Pending |
| 03.06 Downtime & Machine Availability | Timeline 4 tahap | Upgrade 5 status mesin (Normal, Stop, Breakdown, Maintenance, Restart Verifikasi) + tower lampu Andon | `dt-*` SVG Andon + timeline | Intermediate | Akurat | Pending |
| 03.07 Analisis Bottleneck | Kotak & belt abu-abu | Upgrade sabuk PVC hijau, workstation booth, kabinet metalik, tumpukan WIP fisik sebelum bottleneck + status starvation + viewport | `bn-*` SVG conveyor interaktif | Advanced | Akurat | Verified (Desktop) |
| 03.08 Dasar Line Balancing | Bar chart sederhana | Tambah animasi pita conveyor kecepatan aliran sebelum vs sesudah | `lb-*` SVG belt animasi | Intermediate | Akurat | Pending |
| 03.09 Overall Equipment Effectiveness | 4 kartu terang | Upgrade gaya dark-slate MES dashboard dengan indikator kondisi lini (Optimal / Perlu Perhatian / Loss Tinggi) | MES OEE UI | Intermediate | Akurat | Pending |
| 03.10 Indikator Kinerja Produksi (KPI) | Peta pasangan KPI | Dipertahankan | — | Basic | Akurat | Pending |
| 03.11 Root Cause Analysis | Fishbone + Pareto chart | Dipertahankan | — | Intermediate | Akurat | Pending |
| 03.12 Continuous Improvement & Kaizen | Before/After + PDCA | Dipertahankan | — | Intermediate | Akurat | Pending |

## Modul 04 — Pengendalian Produksi & Maintenance

| Lesson | Existing Visual (Stage 9) | Improvement (Stage 10) | New Asset | Realism Level | Technical Accuracy | QA Status |
| --- | --- | --- | --- | --- | --- | --- |
| 04.01 Pengantar Pengendalian Produksi | Siklus tertutup interaktif | Dipertahankan | — | Intermediate | Akurat | Pending |
| 04.02 Perencanaan & Penjadwalan | Gantt chart | Dipertahankan | — | Intermediate | Akurat | Pending |
| 04.03 Pemantauan & Pengendalian | Papan Hour-by-Hour | Dipertahankan | — | Intermediate | Akurat | Pending |
| 04.04 Production Control Dashboard | Dashboard gelap | Dipertahankan (sudah menyerupai MES monitoring) | — | Advanced | Akurat | Pending |
| 04.05 Pengumpulan Data & Pelaporan | Process Flow | Dipertahankan | — | Basic | Akurat | Pending |
| 04.06 Pengantar Industrial Maintenance | 3 kartu strategi | Dipertahankan | — | Basic | Akurat | Pending |
| 04.07 Preventive Maintenance (PM) | Siluet kotak mesin | Peta 5 titik inspeksi interaktif di atas render 3D conveyor industri + ref cutaway motor listrik | `industrial-conveyor-3d.jpg` + `electric-motor-cutaway.jpg` | Complete | Akurat | Verified (Desktop) |
| 04.08 Corrective & Breakdown Maintenance | Process Flow | Tambah panel konseptual aktivitas diagnosis aman teknisi berwenang dengan referensi panel PLC 3D | `plc-panel-3d.jpg` (referensi) | Intermediate | Akurat | Pending |
| 04.09 Penjadwalan Maintenance & WO | Kalender statis + lifecycle | Tambah tabel manajemen Work Order bergaya CMMS dengan filter (`Semua`/`PM`/`CM`/`Overdue`) | CMMS table UI | Advanced | Akurat | Verified (Desktop) |
| 04.10 Indikator Kinerja Maintenance | Timeline MTBF/MTTR | Dipertahankan | — | Intermediate | Akurat | Pending |
| 04.11 Dokumentasi & Follow-up | Process Flow | Dipertahankan | — | Basic | Akurat | Pending |
| 04.12 Keselamatan Mesin & LOTO | Blok datar merah/biru | Upgrade 3D-shaded disconnect switch OFF, lockout hasp, gembok merah, kartu Danger Tag + viewport zoom/pan | `loto-*` SVG 3D-shaded | Advanced | Akurat | Pending |

## Lab Interaktif, Work Simulation & PE Improvement Simulator

| Fitur | Peningkatan Stage 10 | QA Status |
| --- | --- | --- |
| `LAB-06` Conveyor & PLC Simulator | Belt PVC bertekstur, steel rollers + 2 kartu wujud fisik 3D (`industrial-conveyor-3d.jpg` & `plc-panel-3d.jpg`) | Verified (Desktop) |
| `Refrigerator Process Lab` | Pratinjau 3D produk kulkas (`fridge-exploded.jpg` & `fridge-cutaway.jpg`) | Built (Pending QA) |
| `Factory Observation Sim` | Sabuk PVC animasi, jalur pejalan kaki kuning, dan referensi conveyor 3D | Built (Pending QA) |
| `PE Improvement Simulator` (`SIM-IMP-01`) | Sabuk PVC hijau, rel aluminium, tumpukan WIP fisik sebelum bottleneck | Built (Pending QA) |

## Komponen Reusable Baru (`src/components/visuals/`)

- `InteractiveVisualViewport` (zoom in/out, pan, pinch-to-zoom, optional 3D tilt drag, toggle label, reset, fullscreen modal)
- `RealisticHotspotViewer` (lazy-loaded image + error fallback + clickable hotspot pins + optional animated SVG overlay)
- `IndustrialSvgDefs` (shared steel, cast iron, chrome, copper, brass, hydraulic oil, compressed air, PU micro-cellular foam, PVC belt, hazard stripes, drop shadow)
- `ComponentInfoPanel` (diperluas dengan `referenceImage` & `officialReference`)

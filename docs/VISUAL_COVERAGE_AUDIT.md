# Visual Coverage Audit — Production Engineering Learning Lab

Audit ini mencatat pemetaan **48 lesson** (Modul 01–04) dan **5 skenario PE Improvement Simulator** ke visual edukatif yang diimplementasikan.

- **Total lesson diaudit:** 48
- **Lesson dengan visual khusus (`Implemented`):** 48 / 48 (49 diagram lesson karena `01.01` memiliki visual utama + sekunder)
- **Visual skenario PE Improvement Simulator:** 5 / 5
- **Lesson tanpa visual (`TODO`):** 0
- **Status QA Browser:** 10 lesson representatif + 2 skenario simulator (`SIM-IMP-01`, `SIM-IMP-03`) diverifikasi langsung di desktop (`1280×800`), dark mode, dan mobile (`390×844`). Sisa 38 lesson sudah lolos `tsc -b`, `vite build`, dan unit test (`visualCoverage.test.ts`), dengan status QA visual browser individual masih `Pending`.

> Catatan akurasi: seluruh diagram bersifat **Ilustrasi Konseptual** dengan **data sintetis/demo** dan tidak mengklaim merek, spesifikasi, PLC, maupun SOP internal PT Panasonic Manufacturing Indonesia.

## Modul 01 — Proses Manufaktur Kulkas

| Lesson | Diagram Key | Visual | Jenis Visual | Status | QA Browser |
| --- | --- | --- | --- | --- | --- |
| 01.01 Pengantar Manufaktur Kulkas | `pmi-flow` + `refrigeration-cycle` | Alur 5 Tahap PMI + Siklus Refrigerasi | Process Flow + Cycle SVG | Implemented | Pending |
| 01.02 Komponen Kulkas dan Fungsinya | `fridge-components` | Anatomi Kulkas 5 View + 10 Hotspot Interaktif | Interactive SVG · Exploded · Cross-Section | Implemented | Verified (Desktop, Dark, Mobile) |
| 01.03 Manufaktur Inner Liner & Inner Door | `inner-liner-thermoforming` | Alur Thermoforming HIPS/ABS → Split | Process Flow | Implemented | Pending |
| 01.04 Proses Vacuum Forming | `vacuum-forming` | Simulasi 6 Tahap Mesin Vacuum Forming | Machine Animation | Implemented | Verified (Desktop) |
| 01.05 Perakitan Inner Liner | `liner-assembly` | Diagram Sub-Assembly Mullion & Seal | Technical Process Diagram | Implemented | Pending |
| 01.06 Pemrosesan Sheet Metal | `sheet-metal` | Cutting/Punching/Bending/Stamping/Press + Before/After | Before/After · Technical SVG | Implemented | Pending |
| 01.07 Pembentukan & Perakitan Kabinet | `cabinet-cross-section` | Cross-Section Kabinet Normal vs Celah | Cross-Section Diagram | Implemented | Pending |
| 01.08 Proses Urethane Foaming | `pu-foaming` | Animasi Foaming + Normal vs Void | Animation · Cross-Section Defect | Implemented | Verified (Desktop) |
| 01.09 Manufaktur & Perakitan Pintu | `door-assembly` | Exploded View Pintu 6 Komponen | Exploded View · Interactive SVG | Implemented | Verified (Desktop, re-verified post-fix) |
| 01.10 Final Assembly | `final-assembly` | Peta Posisi Perakitan 6 Zona | Interactive Placement Diagram | Implemented | Pending |
| 01.11 Inspeksi & Pengujian Kualitas | `quality-testing` | 5 Tahap Uji Lini + 5 Uji Panasonic Global | Process Animation · Reference Matrix | Implemented | Pending |
| 01.12 Packing & Gudang | `packing-flow` | Alur Packing, Label & Gudang FIFO | Process Flow Diagram | Implemented | Pending |

## Modul 02 — Mesin Industri & Otomasi

| Lesson | Diagram Key | Visual | Jenis Visual | Status | QA Browser |
| --- | --- | --- | --- | --- | --- |
| 02.01 Pengantar Mesin Industri | `machine-anatomy` | Anatomi 5 Blok Mesin Industri | Interactive Component Diagram | Implemented | Pending |
| 02.02 Klasifikasi Mesin Manufaktur | `machine-classification` | Matriks Fungsi × Fleksibilitas | Classification Matrix | Implemented | Pending |
| 02.03 Transmisi Daya Mekanis | `power-transmission` | Motor/Shaft/Bearing/Gear/Belt/Chain | Interactive Motion Diagram | Implemented | Pending |
| 02.04 Motor Listrik & Kendali Dasar | `electric-motor` | Cutaway Motor AC & Alur Kendali | Cutaway Illustration · Energy Flow | Implemented | Pending |
| 02.05 Sistem Pneumatik | `pneumatic-system` | Compressor → FRL → Valve → Cylinder | Interactive Fluid Flow | Implemented | Pending |
| 02.06 Sistem Hidrolik | `hydraulic-system` | Tank → Pump → Valve → Cylinder → Return | Interactive Hydraulic Flow | Implemented | Pending |
| 02.07 Sensor & Aktuator Industri | `sensors-actuators` | Katalog Interaktif 5 Sensor & 3 Aktuator | Interactive Component Demo | Implemented | Verified (Desktop) |
| 02.08 Dasar PLC | `plc-scan-cycle` | Arsitektur Rack PLC & Scan Cycle | Interactive Architecture · Animation | Implemented | Verified (Desktop) |
| 02.09 HMI & Monitoring Industri | `hmi-monitoring` | Simulasi Layar HMI Industri | Interactive HMI Mockup | Implemented | Pending |
| 02.10 Otomasi & Sistem Kendali | `automation-layers` | 3 Lapisan Otomasi & Open/Closed-Loop | System Architecture · Toggle | Implemented | Pending |
| 02.11 Keselamatan Mesin & Interlocking | `machine-safety` | Rangkaian Guard/Curtain/E-Stop/Relay | Interactive Safety Interlock | Implemented | Pending |
| 02.12 Troubleshooting & Maintenance Dasar | `troubleshooting-compare` | Mesin Normal vs Bermasalah | Before/After · Fault Diagnosis | Implemented | Pending |

## Modul 03 — Dasar Production Engineering

| Lesson | Diagram Key | Visual | Jenis Visual | Status | QA Browser |
| --- | --- | --- | --- | --- | --- |
| 03.01 Pengantar Production Engineering | `pe-sqcd` | Pilar SQCD & Posisi PE | Framework Diagram | Implemented | Pending |
| 03.02 Sistem Produksi & Aliran Manufaktur | `production-flow-wip` | Raw Material → WIP → Finished Goods | Material Flow Diagram | Implemented | Pending |
| 03.03 Produktivitas & Efisiensi Produksi | `productivity-efficiency` | Slider Productivity vs Efficiency | Interactive KPI Visual | Implemented | Pending |
| 03.04 Cycle Time, Takt Time & Lead Time | `cycle-takt-lead` | Timeline Animasi CT vs TT vs LT | Animated Timeline Diagram | Implemented | Pending |
| 03.05 Kapasitas Produksi & Utilisasi | `capacity-utilization` | Gauge Kapasitas Maks vs Aktual | Interactive Gauge Visual | Implemented | Pending |
| 03.06 Downtime & Machine Availability | `downtime-timeline` | Running → Breakdown → Maintenance → Running | Animated Machine Timeline | Implemented | Pending |
| 03.07 Analisis Bottleneck | `bottleneck-conveyor` | Conveyor Interaktif & Penumpukan WIP | Interactive Conveyor Simulation | Implemented | Pending |
| 03.08 Dasar Line Balancing | `line-balancing-visual` | Line Balancing Before vs After | Before/After Balancing Chart | Implemented | Pending |
| 03.09 Overall Equipment Effectiveness | `oee-dashboard` | Dashboard Interaktif A × P × Q = OEE | Interactive KPI Dashboard | Implemented | Pending |
| 03.10 Indikator Kinerja Produksi (KPI) | `kpi-map` | Peta KPI Berpasangan | KPI Relationship Map | Implemented | Pending |
| 03.11 Root Cause Analysis | `fishbone-pareto` | Fishbone 6M + Pareto Chart | Interactive Fishbone · Pareto Chart | Implemented | Verified (Desktop, Dark) |
| 03.12 Continuous Improvement & Kaizen | `kaizen-pdca` | Kaizen Before/After + Siklus PDCA | Before/After · PDCA Cycle | Implemented | Pending |

## Modul 04 — Pengendalian Produksi & Maintenance

| Lesson | Diagram Key | Visual | Jenis Visual | Status | QA Browser |
| --- | --- | --- | --- | --- | --- |
| 04.01 Pengantar Pengendalian Produksi | `production-control-cycle` | Siklus Tertutup Production Control | Interactive Cycle Diagram | Implemented | Pending |
| 04.02 Perencanaan & Penjadwalan | `production-gantt` | Gantt Chart Jadwal Produksi & PM | Gantt Chart Schedule | Implemented | Verified (Desktop) |
| 04.03 Pemantauan & Pengendalian | `production-monitoring-board` | Papan Hour-by-Hour & Andon | Monitoring Board · Andon | Implemented | Pending |
| 04.04 Production Control Dashboard | `production-control-dashboard` | Dashboard Kasus Target 500 / Aktual 420 | Interactive KPI Dashboard | Implemented | Verified (Desktop, Mobile re-verified post-fix) |
| 04.05 Pengumpulan Data & Pelaporan | `data-collection-flow` | Alur Capture → Validate → Reconcile → Report | Data Pipeline Flow | Implemented | Pending |
| 04.06 Pengantar Industrial Maintenance | `maintenance-strategy` | Perbandingan PM vs CM vs BM | Strategy Comparison Diagram | Implemented | Pending |
| 04.07 Preventive Maintenance (PM) | `preventive-maintenance-map` | Peta Titik Inspeksi PM Mesin | Interactive Inspection Map | Implemented | Pending |
| 04.08 Corrective & Breakdown Maintenance | `corrective-maintenance-flow` | Problem → WO → Diagnosis → Repair → Verify → Close | Process Flow Diagram | Implemented | Pending |
| 04.09 Penjadwalan Maintenance & WO | `maintenance-schedule-wo` | Kalender Maintenance + Siklus Hidup WO | Schedule Calendar · Lifecycle | Implemented | Pending |
| 04.10 Indikator Kinerja Maintenance | `mtbf-mttr-timeline` | Timeline Interaktif MTBF & MTTR | Interactive Reliability Timeline | Implemented | Pending |
| 04.11 Dokumentasi & Follow-up | `maintenance-documentation-flow` | Alur 5W1H, Handover & Follow-up H+7 | Process Flow Diagram | Implemented | Pending |
| 04.12 Keselamatan Mesin & LOTO | `loto-concept` | Sumber Energi, Isolation Point, Padlock & Tag | Safety Conceptual Illustration | Implemented | Verified (Desktop) |

## PE Improvement Simulator (`/improvement-simulator`)

| Skenario | Visual | Status | QA Browser |
| --- | --- | --- | --- |
| SIM-IMP-01 Bottleneck Reduction | Conveyor multi-workstation + penumpukan WIP Before/After | Implemented | Verified (Desktop, Mobile Step 1 & 6) |
| SIM-IMP-02 Downtime Reduction | Timeline mesin Before/After | Implemented | Pending |
| SIM-IMP-03 Defect Reduction | Visual OK/NG + Pareto Chart (24 / 12 / 6) | Implemented | Verified (Desktop re-verified post-fix) |
| SIM-IMP-04 WIP & Lead Time Reduction | Aliran barang & indikator starvation Before/After | Implemented | Pending |
| SIM-IMP-05 Production Achievement | Mini-dashboard KPI Before/After | Implemented | Pending |

## Komponen Reusable (`src/components/visuals/`)

- `VisualFrame`
- `VisualLegend`
- `ComponentInfoPanel` (7 poin detail standar)
- `InteractiveComponentDiagram`
- `ExplodedView`
- `CrossSectionDiagram`
- `ProcessFlowDiagram`
- `MachineAnimation`
- `BeforeAfterComparison`

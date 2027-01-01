/**
 * Registry aset visual industri realistis yang tersimpan & terverifikasi lokal
 * di `public/assets/industrial/`.
 *
 * Seluruh gambar 3D/cutaway adalah ilustrasi teknis edukatif tanpa teks tertanam;
 * label teknis akurat disajikan terpisah melalui komponen UI interaktif.
 * Tidak ada URL eksternal panas (hotlink) yang tidak stabil — referensi produsen
 * resmi ditautkan sebagai halaman dokumentasi & katalog fisik terpisah.
 */

export const INDUSTRIAL_ASSETS = {
  // Module 01 — Refrigerator Manufacturing (10 aset lokal terverifikasi)
  fridgeFront: '/assets/industrial/fridge-front.jpg',
  fridgeRear: '/assets/industrial/fridge-rear.jpg',
  fridgeCutaway: '/assets/industrial/fridge-cutaway.jpg',
  fridgeExploded: '/assets/industrial/fridge-exploded.jpg',
  compressorCutaway: '/assets/industrial/compressor-cutaway.jpg',
  mechanicalPress3d: '/assets/industrial/mechanical-press-3d.jpg',
  hydraulicPress3d: '/assets/industrial/hydraulic-press-3d.jpg',
  guillotineShear3d: '/assets/industrial/guillotine-shear-3d.jpg',
  cncPressBrake3d: '/assets/industrial/cnc-press-brake-3d.jpg',
  stampingDieSet3d: '/assets/industrial/stamping-die-set-3d.jpg',
  finalAssemblyStation3d: '/assets/industrial/final-assembly-station-3d.jpg',
  doorExploded3d: '/assets/industrial/door-exploded-3d.jpg',
  doorAssemblyStation3d: '/assets/industrial/door-assembly-station-3d.jpg',
  sheetBeforeFlat: '/assets/industrial/sheet-before-flat.jpg',
  sheetAfterCutting: '/assets/industrial/sheet-after-cutting.jpg',

  // Module 02 — Industrial Machines & Automation (4 aset lokal terverifikasi)
  electricMotorCutaway: '/assets/industrial/electric-motor-cutaway.jpg',
  hydraulicSystem3d: '/assets/industrial/hydraulic-system-3d.jpg',
  plcPanel3d: '/assets/industrial/plc-panel-3d.jpg',
  industrialConveyor3d: '/assets/industrial/industrial-conveyor-3d.jpg',
} as const;

export interface OfficialManufacturerRef {
  label: string;
  org: string;
  url: string;
  note: string;
}

export const MANUFACTURER_REFS: Record<string, OfficialManufacturerRef> = {
  panasonicFridge: {
    label: 'Panasonic Quality — Refrigerator Manufacturing Overview',
    org: 'Panasonic Global',
    url: 'https://www.panasonic.com/global/consumer/jq/fridge.html',
    note: 'Dokumentasi publik resmi struktur & kualitas kulkas Panasonic (bukan SOP internal PMI).',
  },
  panasonicTest: {
    label: 'Panasonic Refrigerator Quality Tests (5 Lab Tests)',
    org: 'Panasonic Global',
    url: 'https://www.panasonic.com/global/consumer/jq/fridge/test.html',
    note: 'Referensi uji suhu, benturan, kebisingan, stabilitas kemiringan, dan ketahanan pipa tembaga.',
  },
  siemensPlc: {
    label: 'SIMATIC S7-1200 System Manual & Hardware Overview',
    org: 'Siemens Industry Online Support',
    url: 'https://support.industry.siemens.com/cs/document/109977302',
    note: 'Contoh referensi PLC industri bermerek Siemens (bukan klaim penggunaan merek di PMI).',
  },
  rockwellPlc: {
    label: 'CompactLogix 5380 Controllers & Compact 5000 I/O',
    org: 'Rockwell Automation',
    url: 'https://www.rockwellautomation.com/en-us/products/hardware/allen-bradley/programmable-controllers/compactlogix/5380-controllers.html',
    note: 'Contoh referensi arsitektur PLC/PAC modular Allen-Bradley (bukan klaim merek di PMI).',
  },
  festoPneumatic: {
    label: 'Katalog Teknis Silinder, Valve VUVS/VUVG & Unit FRL',
    org: 'Festo',
    url: 'https://www.festo.com/catalogue/',
    note: 'Referensi foto fisik dan datasheet komponen pneumatik industri standar.',
  },
  smcPneumatic: {
    label: 'Katalog Teknis Silinder MB & Air Combination AC (FRL)',
    org: 'SMC Pneumatics',
    url: 'https://www.smcworld.com',
    note: 'Referensi katalog resmi dimensi, konstruksi, dan komponen pneumatik industri.',
  },
  abbMotor: {
    label: 'ABB Library — Low Voltage IEC Induction Motors & Cutaways',
    org: 'ABB',
    url: 'https://library.abb.com/',
    note: 'Referensi manual dan potongan struktural motor induksi sangkar tupai industri.',
  },
  boschHydraulic: {
    label: 'Industrial Hydraulic Cylinders & Power Units (HPU)',
    org: 'Bosch Rexroth',
    url: 'https://www.boschrexroth.com',
    note: 'Referensi katalog resmi tangki hidrolik, pompa, katup arah, dan silinder industri.',
  },
};

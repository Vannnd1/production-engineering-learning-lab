import type { ComponentSpec } from '../../components/visuals';
import { INDUSTRIAL_ASSETS, MANUFACTURER_REFS } from './industrialAssets';

export const MACHINE_ANATOMY_SPECS: ComponentSpec[] = [
  {
    id: 'frame',
    name: 'Rangka & Struktur (Frame)',
    shortLabel: 'Rangka',
    tone: 'gray',
    shapeAndLocation: 'Kerangka baja las/baut tempat seluruh penggerak, meja kerja, dan pelindung bertumpu.',
    function: 'Menjaga kekakuan mekanis, keselarasan poros, dan meredam getaran selama operasi.',
    howItWorks: 'Menahan gaya statis (berat mesin) maupun dinamis (gaya tekan, tarik, tumbukan).',
    relationships: 'Menjadi dudukan fisik bagi Penggerak, Tooling, Panel Kendali, dan Safety Guard.',
    potentialIssues: 'Baut fondasi kendur, misalignment, atau retak las akibat getaran jangka panjang.',
    peRelevance: 'Getaran rangka berlebih sering memicu variasi dimensi produk dan keausan dini bearing.',
  },
  {
    id: 'drive',
    name: 'Sistem Penggerak (Drive & Actuator)',
    shortLabel: 'Penggerak',
    tone: 'blue',
    shapeAndLocation: 'Motor listrik, gearbox, silinder pneumatik/hidrolik, beserta belt, rantai, atau poros.',
    function: 'Mengubah energi listrik/fluida menjadi gerakan putar atau gerak lurus untuk melakukan kerja.',
    howItWorks: 'Energi dikendalikan lewat contactor/VFD/valve menuju aktuator yang menggerakkan beban.',
    relationships: 'Menerima perintah dari Sistem Kendali dan meneruskan tenaga ke Tooling/Conveyor.',
    potentialIssues: 'Belt selip, motor overheat, kebocoran udara/oli, atau suara abnormal.',
    peRelevance: 'Gangguan penggerak langsung menaikkan downtime dan cycle time lini.',
  },
  {
    id: 'tooling',
    name: 'Tooling / Die / End-Effector',
    shortLabel: 'Tooling',
    tone: 'amber',
    shapeAndLocation: 'Bagian yang bersentuhan langsung dengan benda kerja: mold, die, pisau, jig, atau gripper.',
    function: 'Membentuk, memotong, menahan, atau memindahkan material sesuai spesifikasi produk.',
    howItWorks: 'Menerapkan tekanan, panas, atau geometri presisi pada benda kerja selama siklus mesin.',
    relationships: 'Digerakkan oleh Drive System dan posisi kerjanya dibaca oleh sensor.',
    potentialIssues: 'Aus, retak, baret, atau kotoran menempel yang menyebabkan defect berulang.',
    peRelevance: 'Kondisi tooling menentukan kualitas produk (Quality dalam OEE) dan jadwal perawatan.',
  },
  {
    id: 'control',
    name: 'Sistem Kendali (Control & Sensor)',
    shortLabel: 'Kendali',
    tone: 'blue',
    shapeAndLocation: 'Panel listrik berisi PLC/relay, HMI, kabel sinyal, serta sensor di area kerja mesin.',
    function: 'Mengatur urutan logika otomatis, membaca kondisi proses, dan menampilkan status/alarm.',
    howItWorks: 'Sensor mengirim input ke PLC → program dieksekusi → output mengaktifkan aktuator.',
    relationships: 'Menerima informasi posisi/tekanan/suhu dari mesin dan memberi sinyal aman ke Drive.',
    potentialIssues: 'Sensor kotor/geser, kabel longgar, atau pembacaan tidak stabil (false trigger).',
    peRelevance: 'Sumber utama data alarm, cycle time, dan counter yang dianalisis Production Engineering.',
  },
  {
    id: 'safety',
    name: 'Sistem Pengaman (Safety & Interlock)',
    shortLabel: 'Pengaman',
    tone: 'red',
    shapeAndLocation: 'Pagar pelindung (guard), pintu interlock, light curtain, E-Stop, dan safety relay.',
    function: 'Melindungi operator dan teknisi dari titik jepit, gerak berbahaya, atau energi tak terduga.',
    howItWorks: 'Jika guard dibuka atau E-Stop ditekan, rangkaian safety langsung memutus energi gerak berbahaya.',
    relationships: 'Memiliki prioritas tertinggi di atas perintah jalan normal pada Drive & Kendali.',
    potentialIssues: 'Guard longgar, interlock rusak, atau tindakan tidak aman seperti bypass pengaman.',
    peRelevance: 'Produktivitas tidak boleh mengorbankan keselamatan; intern wajib melaporkan kondisi guard tidak aman.',
  },
];

export interface DeviceCatalogSpec {
  id: string;
  group: 'Sensor (Input)' | 'Aktuator (Output)';
  name: string;
  shortLabel: string;
  symbolText: string;
  principle: string;
  exampleUse: string;
  peCheck: string;
  referenceImage?: string;
  officialReference?: { label: string; org: string; url: string; note: string };
}

export const SENSOR_ACTUATOR_DEVICES: DeviceCatalogSpec[] = [
  {
    id: 'proximity',
    group: 'Sensor (Input)',
    name: 'Proximity Sensor (Induktif)',
    shortLabel: 'Proximity',
    symbolText: 'Medan Magnet',
    principle: 'Mendeteksi keberadaan benda logam tanpa sentuhan fisik melalui perubahan medan elektromagnetik.',
    exampleUse: 'Memastikan pelat kabinet atau pin jig sudah berada di posisi tekan.',
    peCheck: 'Cek jarak deteksi, kebersihan ujung sensor, dan kekencangan bracket.',
  },
  {
    id: 'photoelectric',
    group: 'Sensor (Input)',
    name: 'Photoelectric Sensor',
    shortLabel: 'Photoelectric',
    symbolText: 'Sinar Cahaya',
    principle: 'Memancarkan berkas cahaya ke penerima/reflektor; objek yang melintas memutus atau memantulkan cahaya.',
    exampleUse: 'Menghitung unit kulkas di conveyor (production counter) atau deteksi unit masuk stasiun.',
    peCheck: 'Debu/pantulan cahaya dapat memicu salah hitung (ghost count).',
  },
  {
    id: 'limit-switch',
    group: 'Sensor (Input)',
    name: 'Limit Switch (Mekanis)',
    shortLabel: 'Limit Switch',
    symbolText: 'Tuas / Kontak',
    principle: 'Sakelar mekanis yang berubah status (NO/NC) saat tuas/roller tertekan secara fisik oleh benda bergerak.',
    exampleUse: 'Konfirmasi pintu safety guard tertutup atau ujung langkah stopper.',
    peCheck: 'Amati keausan tuas atau baut longgar yang membuat kontak tidak konsisten.',
  },
  {
    id: 'pressure',
    group: 'Sensor (Input)',
    name: 'Pressure Sensor',
    shortLabel: 'Pressure',
    symbolText: 'Tekanan Bar',
    principle: 'Mengubah tekanan udara/oli menjadi sinyal listrik (digital threshold atau analog 4–20 mA / 0–10 V).',
    exampleUse: 'Memantau kecukupan tekanan udara pneumatik sebelum silinder menjepit.',
    peCheck: 'Penurunan tekanan sesaat sering menjadi penyebab gerakan aktuator melambat.',
  },
  {
    id: 'temperature',
    group: 'Sensor (Input)',
    name: 'Temperature Sensor (Termistor/RTD)',
    shortLabel: 'Temperature',
    symbolText: 'Suhu °C',
    principle: 'Perubahan suhu mengubah tegangan atau resistansi elemen sensor yang dibaca modul kontrol.',
    exampleUse: 'Pemantauan suhu heater pada vacuum forming atau uji distribusi suhu ruang kulkas.',
    peCheck: 'Pastikan sensor tidak bergeser dari titik ukur agar grafik tren akurat.',
  },
  {
    id: 'cylinder',
    group: 'Aktuator (Output)',
    name: 'Pneumatic / Hydraulic Cylinder',
    shortLabel: 'Cylinder',
    symbolText: 'Gerak Linear',
    principle: 'Fluida bertekanan mendorong piston maju atau mundur di dalam tabung silinder.',
    exampleUse: 'Mendorong stopper conveyor, menjepit panel di jig, atau mengangkat meja kecil.',
    peCheck: 'Cek keseragaman waktu langkah dan indikasi kebocoran udara/oli.',
    referenceImage: INDUSTRIAL_ASSETS.hydraulicSystem3d,
    officialReference: MANUFACTURER_REFS.festoPneumatic,
  },
  {
    id: 'motor',
    group: 'Aktuator (Output)',
    name: 'Electric Motor',
    shortLabel: 'Motor',
    symbolText: 'Gerak Putar',
    principle: 'Energi listrik menghasilkan medan magnet putar yang memutar rotor dan poros beban.',
    exampleUse: 'Menggerakkan belt conveyor perakitan, kipas sirkulasi, dan pompa hidrolik.',
    peCheck: 'Amati bunyi bearing, panas bodi motor, dan kestabilan kecepatan conveyor.',
    referenceImage: INDUSTRIAL_ASSETS.electricMotorCutaway,
    officialReference: MANUFACTURER_REFS.abbMotor,
  },
  {
    id: 'solenoid',
    group: 'Aktuator (Output)',
    name: 'Solenoid Valve',
    shortLabel: 'Solenoid Valve',
    symbolText: 'Kumparan → Katup',
    principle: 'Kumparan listrik (coil) menggeser spool katup untuk mengarahkan aliran udara/oli ke port kerja.',
    exampleUse: 'Mengaktifkan perpanjangan/penarikan silinder berdasarkan sinyal output PLC.',
    peCheck: 'Periksa lampu indikator coil & suara klik katup saat troubleshooting bersama teknisi.',
    referenceImage: INDUSTRIAL_ASSETS.hydraulicSystem3d,
    officialReference: MANUFACTURER_REFS.smcPneumatic,
  },
];

import type { SandboxPreset } from '../../types/advancedLab';

export const SAMPLE_CSV_CONTENT = [
  'shift,target,actual,good_output,defect,downtime_min,planned_time_min,ideal_cycle_time_sec',
  'Shift A,500,485,478,7,20,450,50',
  'Shift B,500,420,402,18,65,450,50',
  'Shift C,480,380,348,32,95,450,50',
].join('\n');

export const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'normal',
    title: 'Normal Production',
    badge: 'Stabil · OEE ~83,5%',
    description:
      'Operasi sintetis normal dengan downtime ringan dan tingkat cacat terkendali.',
    data: {
      label: 'Normal Production (Simulasi)',
      shift: 'Shift A',
      target: 500,
      actual: 485,
      goodOutput: 478,
      defect: 7,
      downtimeMin: 20,
      plannedProductionTimeMin: 450,
      idealCycleTimeSec: 50,
      totalProductionTimeMin: 480,
      downtimeDetails: [
        { name: 'Minor Stop', value: 12 },
        { name: 'Ganti Label', value: 8 },
      ],
      defectDetails: [
        { name: 'Gores Halus', value: 4 },
        { name: 'Noda Ringan', value: 3 },
      ],
      trend: [
        { period: 'Sen', target: 500, actual: 490 },
        { period: 'Sel', target: 500, actual: 488 },
        { period: 'Rab', target: 500, actual: 492 },
        { period: 'Kam', target: 500, actual: 485 },
      ],
    },
  },
  {
    id: 'below-target',
    title: 'Production Below Target',
    badge: '500 vs 420 · 84,0%',
    description:
      'Kasus output di bawah target dengan 18 defect dan 65 mnt downtime (contoh analisis PE).',
    data: {
      label: 'Production Below Target (Simulasi)',
      shift: 'Shift A',
      target: 500,
      actual: 420,
      goodOutput: 402,
      defect: 18,
      downtimeMin: 65,
      plannedProductionTimeMin: 450,
      idealCycleTimeSec: 50,
      totalProductionTimeMin: 480,
      downtimeDetails: [
        { name: 'Stop Sensor Conveyor', value: 30 },
        { name: 'Antrean Foaming', value: 20 },
        { name: 'Ganti Label', value: 15 },
      ],
      defectDetails: [
        { name: 'Gores Pintu', value: 8 },
        { name: 'Gasket Miring', value: 6 },
        { name: 'Noda Busa PU', value: 4 },
      ],
      trend: [
        { period: 'Sen', target: 500, actual: 482 },
        { period: 'Sel', target: 500, actual: 468 },
        { period: 'Rab', target: 500, actual: 440 },
        { period: 'Kam', target: 500, actual: 420 },
      ],
    },
  },
  {
    id: 'high-loss',
    title: 'High Downtime and Defects',
    badge: 'Kritis · 95 mnt / 32 NG',
    description:
      'Skenario ganda: henti mesin panjang disertai lonjakan produk cacat.',
    data: {
      label: 'High Downtime & Defects (Simulasi)',
      shift: 'Shift B',
      target: 480,
      actual: 380,
      goodOutput: 348,
      defect: 32,
      downtimeMin: 95,
      plannedProductionTimeMin: 450,
      idealCycleTimeSec: 50,
      totalProductionTimeMin: 480,
      downtimeDetails: [
        { name: 'Breakdown Conveyor', value: 48 },
        { name: 'Tunggu Suku Cadang', value: 29 },
        { name: 'Set-up Ulang', value: 18 },
      ],
      defectDetails: [
        { name: 'Gasket Miring', value: 15 },
        { name: 'Gores Pintu', value: 10 },
        { name: 'Insulasi Kurang', value: 7 },
      ],
      trend: [
        { period: 'Sen', target: 480, actual: 455 },
        { period: 'Sel', target: 480, actual: 430 },
        { period: 'Rab', target: 480, actual: 405 },
        { period: 'Kam', target: 480, actual: 380 },
      ],
    },
  },
];

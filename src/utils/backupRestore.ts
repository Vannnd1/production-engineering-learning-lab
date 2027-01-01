export const BACKUP_APP_ID = 'production-engineering-learning-lab';
export const BACKUP_VERSION = 1;
export const BACKUP_FILENAME = 'production-engineering-learning-lab-backup.json';

export type BackupCategoryKey =
  | 'progress'
  | 'preferences'
  | 'fridgeSimulation'
  | 'quizHistory'
  | 'workSimulation'
  | 'advancedLab'
  | 'flashcards'
  | 'wrongReview'
  | 'pocketGuide'
  | 'improvementSim';

export interface BackupCategoryMeta {
  key: BackupCategoryKey;
  storageKey: string;
  label: string;
  description: string;
}

export const BACKUP_CATEGORIES: BackupCategoryMeta[] = [
  {
    key: 'progress',
    storageKey: 'pe-lab:learning-progress:v4',
    label: 'Progres Pembelajaran (Level 0–5)',
    description: 'Status lesson, hasil Latihan Terbimbing, skor kuis, Module/Final Assessment, dan aktivitas terakhir.',
  },
  {
    key: 'preferences',
    storageKey: 'pe-lab:preferences:v1',
    label: 'Preferensi Tampilan',
    description: 'Tema terang/gelap, status sidebar, dan mode tampilan daftar modul.',
  },
  {
    key: 'fridgeSimulation',
    storageKey: 'pe-lab:simulation-fridge:v1',
    label: 'Simulasi Proses Kulkas (Stage 3)',
    description: 'Tahap proses manufaktur kulkas yang sudah dieksplorasi.',
  },
  {
    key: 'quizHistory',
    storageKey: 'pe-lab:quiz-history:v1',
    label: 'Riwayat Uji Pengetahuan',
    description: 'Catatan skor dan percobaan kuis lintas Modul 01–04.',
  },
  {
    key: 'workSimulation',
    storageKey: 'pe-lab:work-simulation:v1',
    label: 'PE Work Simulation (Stage 7)',
    description: 'Progres Modul A–E, skor rubrik, catatan WO, dan draf laporan.',
  },
  {
    key: 'advancedLab',
    storageKey: 'pe-lab:advanced-lab:v1',
    label: 'Lab Interaktif (LAB-02, LAB-05–LAB-07)',
    description: 'Progres Simulator PLC, Data Sandbox, 5 kasus diagnosis masalah, dan Misi Capstone.',
  },
  {
    key: 'flashcards',
    storageKey: 'pe-lab:flashcards:v1',
    label: 'Industrial Flashcards (Stage 9)',
    description: 'Status hafalan kartu, jumlah ulasan, dan riwayat tanggal belajar.',
  },
  {
    key: 'wrongReview',
    storageKey: 'pe-lab:wrong-review:v1',
    label: 'Wrong Answer Review (Stage 9)',
    description: 'Riwayat sesi pengulangan soal yang sebelumnya dijawab salah.',
  },
  {
    key: 'pocketGuide',
    storageKey: 'pe-lab:pocket-guide:v1',
    label: 'PE Intern Pocket Guide (Stage 9)',
    description: 'Bookmark bagian dan status checklist observasi/harian.',
  },
  {
    key: 'improvementSim',
    storageKey: 'pe-lab:improvement-simulator:v1',
    label: 'PE Improvement Simulator',
    description: 'Riwayat skenario, langkah terakhir, dan skor terbaik improvement.',
  },
];

export interface BackupPayload {
  appId: string;
  backupVersion: number;
  exportedAt: string;
  dataKeys: string[];
  data: Partial<Record<BackupCategoryKey, unknown>>;
}

function isValidCategoryData(key: BackupCategoryKey, value: unknown): boolean {
  if (key === 'quizHistory') {
    return Array.isArray(value);
  }
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function buildBackupPayload(selectedKeys: BackupCategoryKey[]): BackupPayload {
  const data: Partial<Record<BackupCategoryKey, unknown>> = {};
  const dataKeys: string[] = [];

  for (const cat of BACKUP_CATEGORIES) {
    if (!selectedKeys.includes(cat.key)) continue;
    try {
      const raw = window.localStorage.getItem(cat.storageKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isValidCategoryData(cat.key, parsed)) {
          data[cat.key] = parsed;
          dataKeys.push(cat.storageKey);
        }
      }
    } catch {
      // Abaikan kunci rusak saat ekspor
    }
  }

  return {
    appId: BACKUP_APP_ID,
    backupVersion: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    dataKeys,
    data,
  };
}

export function downloadBackupFile(payload: BackupPayload): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = BACKUP_FILENAME;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function validateBackupJson(rawText: string): {
  ok: boolean;
  error?: string;
  payload?: BackupPayload;
  availableCategories?: BackupCategoryKey[];
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'File JSON tidak valid atau rusak (corrupt).' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Struktur backup tidak sesuai format objek JSON.' };
  }

  const obj = parsed as Partial<BackupPayload>;
  if (obj.appId !== BACKUP_APP_ID) {
    return {
      ok: false,
      error: `Identitas aplikasi tidak cocok. Pastikan file berasal dari Production Engineering Learning Lab.`,
    };
  }

  if (obj.backupVersion !== BACKUP_VERSION) {
    return {
      ok: false,
      error: `Versi backup (${String(obj.backupVersion)}) tidak didukung. Versi yang didukung: ${BACKUP_VERSION}.`,
    };
  }

  if (!obj.data || typeof obj.data !== 'object' || Array.isArray(obj.data)) {
    return { ok: false, error: 'Payload data backup kosong atau tidak valid.' };
  }

  const knownKeys = new Set<string>(BACKUP_CATEGORIES.map((c) => c.key));
  for (const rawKey of Object.keys(obj.data)) {
    if (!knownKeys.has(rawKey)) {
      return {
        ok: false,
        error: `Ditemukan kategori tidak dikenal di file backup: "${rawKey}".`,
      };
    }
  }

  const availableCategories: BackupCategoryKey[] = [];
  for (const cat of BACKUP_CATEGORIES) {
    const entry = obj.data[cat.key];
    if (entry !== undefined) {
      if (!isValidCategoryData(cat.key, entry)) {
        return {
          ok: false,
          error: `Data pada kategori "${cat.label}" tidak valid secara struktur.`,
        };
      }
      availableCategories.push(cat.key);
    }
  }

  if (availableCategories.length === 0) {
    return {
      ok: false,
      error: 'File backup tidak berisi kategori data yang dapat dipulihkan.',
    };
  }

  return {
    ok: true,
    payload: obj as BackupPayload,
    availableCategories,
  };
}

export function restoreBackupCategories(
  payload: BackupPayload,
  selectedKeys: BackupCategoryKey[],
): { restoredCount: number; snapshotSaved: boolean } {
  let snapshotSaved = false;
  try {
    const snapshot = buildBackupPayload(BACKUP_CATEGORIES.map((c) => c.key));
    window.sessionStorage.setItem(
      'pe-lab:pre-restore-snapshot:v1',
      JSON.stringify(snapshot),
    );
    snapshotSaved = true;
  } catch {
    snapshotSaved = false;
  }

  let restoredCount = 0;
  for (const cat of BACKUP_CATEGORIES) {
    if (!selectedKeys.includes(cat.key)) continue;
    const value = payload.data[cat.key];
    if (value !== undefined && isValidCategoryData(cat.key, value)) {
      window.localStorage.setItem(cat.storageKey, JSON.stringify(value));
      restoredCount += 1;
    }
  }
  return { restoredCount, snapshotSaved };
}

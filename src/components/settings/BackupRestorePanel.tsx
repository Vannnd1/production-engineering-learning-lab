import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Download,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  BACKUP_CATEGORIES,
  buildBackupPayload,
  downloadBackupFile,
  restoreBackupCategories,
  validateBackupJson,
  type BackupCategoryKey,
  type BackupPayload,
} from '../../utils/backupRestore';

export function BackupRestorePanel() {
  const [exportSelected, setExportSelected] = useState<BackupCategoryKey[]>(
    BACKUP_CATEGORIES.map((c) => c.key),
  );
  const [exportDone, setExportDone] = useState(false);

  const [importError, setImportError] = useState<string | null>(null);
  const [pendingPayload, setPendingPayload] = useState<BackupPayload | null>(null);
  const [availableKeys, setAvailableKeys] = useState<BackupCategoryKey[]>([]);
  const [restoreSelected, setRestoreSelected] = useState<BackupCategoryKey[]>([]);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);
  const [restoreMessage, setRestoreMessage] = useState<string | null>(null);

  const toggleExportKey = (key: BackupCategoryKey) => {
    setExportSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const toggleRestoreKey = (key: BackupCategoryKey) => {
    setRestoreSelected((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const handleExport = (keys: BackupCategoryKey[]) => {
    if (keys.length === 0) return;
    const payload = buildBackupPayload(keys);
    downloadBackupFile(payload);
    setExportDone(true);
    window.setTimeout(() => setExportDone(false), 2600);
  };

  const handleFileChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    const file = ev.target.files?.[0];
    if (!file) return;
    setImportError(null);
    setRestoreMessage(null);
    setConfirmOverwrite(false);

    const reader = new FileReader();
    reader.onload = () => {
      const result = validateBackupJson(String(reader.result ?? ''));
      if (!result.ok || !result.payload || !result.availableCategories) {
        setPendingPayload(null);
        setAvailableKeys([]);
        setRestoreSelected([]);
        setImportError(result.error ?? 'File backup tidak valid.');
        return;
      }
      setPendingPayload(result.payload);
      setAvailableKeys(result.availableCategories);
      setRestoreSelected(result.availableCategories);
    };
    reader.readAsText(file);
    ev.target.value = '';
  };

  const handleConfirmRestore = () => {
    if (!pendingPayload || restoreSelected.length === 0) return;
    const { restoredCount, snapshotSaved } = restoreBackupCategories(
      pendingPayload,
      restoreSelected,
    );
    setConfirmOverwrite(false);
    setPendingPayload(null);
    setRestoreMessage(
      `Berhasil memulihkan ${restoredCount} kategori data${snapshotSaved ? ' (snapshot cadangan pra-restore disimpan sementara)' : ''}. Muat ulang halaman agar seluruh layar menyinkronkan data terbaru.`,
    );
  };

  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-5">
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="mt-0.5 h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
        <div>
          <h3 className="text-base font-semibold text-heading">
            Backup &amp; Restore Data Lokal (JSON)
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-body">
            Ekspor dan pulihkan progres Production Engineering Learning Lab saja. Tidak
            pernah menjalankan kode dari JSON, memvalidasi versi backup, dan tidak
            menyentuh data aplikasi lain di browser Anda.
          </p>
        </div>
      </div>

      {/* Export */}
      <div className="rounded-lg border border-border-subtle bg-surface-muted/35 p-4 space-y-3">
        <p className="text-xs font-semibold text-heading">1. Export Backup</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {BACKUP_CATEGORIES.map((cat) => (
            <label
              key={cat.key}
              className="flex cursor-pointer items-start gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs"
            >
              <input
                type="checkbox"
                checked={exportSelected.includes(cat.key)}
                onChange={() => toggleExportKey(cat.key)}
                className="mt-0.5"
              />
              <div>
                <p className="font-medium text-heading">{cat.label}</p>
                <p className="font-mono text-[10px] text-muted">{cat.storageKey}</p>
              </div>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleExport(BACKUP_CATEGORIES.map((c) => c.key))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export All</span>
          </button>
          <button
            type="button"
            disabled={exportSelected.length === 0}
            onClick={() => handleExport(exportSelected)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading hover:bg-surface-hover disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Selected ({exportSelected.length})</span>
          </button>
          {exportDone && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              File JSON diunduh
            </span>
          )}
        </div>
      </div>

      {/* Import */}
      <div className="rounded-lg border border-border-subtle bg-surface-muted/35 p-4 space-y-3">
        <p className="text-xs font-semibold text-heading">2. Import &amp; Restore Backup</p>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading hover:bg-surface-hover">
          <Upload className="h-3.5 w-3.5" />
          <span>Pilih File Backup (.json)</span>
          <input
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {importError && (
          <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{importError}</span>
          </div>
        )}

        {pendingPayload && (
          <div className="space-y-3 rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 dark:border-blue-900/60 dark:bg-blue-950/25">
            <p className="text-xs text-heading">
              <strong>File tervalidasi:</strong> versi {pendingPayload.backupVersion} · diekspor{' '}
              <span className="font-mono">{pendingPayload.exportedAt}</span>
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {BACKUP_CATEGORIES.filter((c) => availableKeys.includes(c.key)).map((cat) => (
                <label
                  key={cat.key}
                  className="flex cursor-pointer items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs"
                >
                  <input
                    type="checkbox"
                    checked={restoreSelected.includes(cat.key)}
                    onChange={() => toggleRestoreKey(cat.key)}
                  />
                  <span className="font-medium text-heading">{cat.label}</span>
                </label>
              ))}
            </div>

            {!confirmOverwrite ? (
              <button
                type="button"
                disabled={restoreSelected.length === 0}
                onClick={() => setConfirmOverwrite(true)}
                className="rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8] disabled:opacity-50"
              >
                Restore Kategori Terpilih ({restoreSelected.length})
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-amber-800 dark:text-amber-300">
                  Konfirmasi timpa data lokal yang dipilih?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmRestore}
                  className="rounded-lg bg-amber-700 px-3 py-1.5 font-medium text-white hover:bg-amber-800"
                >
                  Ya, Pulihkan Data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmOverwrite(false)}
                  className="rounded-lg border border-border-subtle bg-surface px-3 py-1.5"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        )}

        {restoreMessage && (
          <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300">
            {restoreMessage}
          </p>
        )}
      </div>
    </section>
  );
}

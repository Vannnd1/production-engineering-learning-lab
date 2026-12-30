import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  MessageSquarePlus,
  ShieldAlert,
} from 'lucide-react';
import { ScenarioDecisionCard } from '../../components/work-simulation/ScenarioDecisionCard';
import { WorkSimSubnav } from '../../components/work-simulation/WorkSimSubnav';
import {
  GENERIC_MAINTENANCE_FLOW,
  INITIAL_WORK_ORDERS,
  MAINTENANCE_CASE_QUESTION,
  UPCOMING_PM_SCHEDULE,
} from '../../data/workSimulation/maintenanceData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type {
  DecisionOption,
  MaintenanceStatus,
  MaintenanceType,
} from '../../types/workSimulation';
import { useWorkSimulationState } from '../../utils/workSimulationStorage';

const STATUS_OPTIONS: ('All' | MaintenanceStatus)[] = [
  'All',
  'Open',
  'Initial Review',
  'In Progress',
  'Verification',
  'Completed',
];

const STATUS_BADGE: Record<MaintenanceStatus, string> = {
  Open: 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
  'Initial Review':
    'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300',
  'In Progress':
    'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300',
  Verification:
    'border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300',
  Completed:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300',
};

export function MaintenanceSimPage() {
  useDocumentTitle('System Maintenance Simulation · PE Work Simulation');
  const { state, markVisited, addWorkOrderNote, recordAnswer } = useWorkSimulationState();

  const [statusFilter, setStatusFilter] = useState<'All' | MaintenanceStatus>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | MaintenanceType>('All');
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [selectedWoId, setSelectedWoId] = useState<string>('WO-SIM-001');
  const [activeTab, setActiveTab] = useState<'wo' | 'upcoming' | 'history'>('wo');

  const [noteInput, setNoteInput] = useState('');
  const [nextSimStatus, setNextSimStatus] = useState<'' | MaintenanceStatus>('');
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {
    markVisited('maintenance');
  }, [markVisited]);

  const enrichedOrders = useMemo(() => {
    return INITIAL_WORK_ORDERS.map((wo) => {
      const ov = state.workOrderOverrides[wo.id];
      const currentStatus = ov?.status ?? wo.status;
      return {
        ...wo,
        status: currentStatus,
        lastUpdate: ov?.lastUpdate ?? wo.lastUpdate,
        isOverdue: wo.isOverdue && currentStatus !== 'Completed',
        allNotes: [...(ov?.notes ?? []), ...wo.initialNotes],
      };
    });
  }, [state.workOrderOverrides]);

  const filteredOrders = useMemo(() => {
    return enrichedOrders.filter((wo) => {
      if (statusFilter !== 'All' && wo.status !== statusFilter) return false;
      if (typeFilter !== 'All' && wo.type !== typeFilter) return false;
      if (overdueOnly && !wo.isOverdue) return false;
      return true;
    });
  }, [enrichedOrders, statusFilter, typeFilter, overdueOnly]);

  const selectedWo =
    enrichedOrders.find((wo) => wo.id === selectedWoId) ?? enrichedOrders[0];

  const stats = {
    total: enrichedOrders.length,
    open: enrichedOrders.filter((w) => w.status === 'Open' || w.status === 'Initial Review').length,
    inProgress: enrichedOrders.filter((w) => w.status === 'In Progress' || w.status === 'Verification').length,
    completed: enrichedOrders.filter((w) => w.status === 'Completed').length,
    overdue: enrichedOrders.filter((w) => w.isOverdue).length,
    upcomingPm: UPCOMING_PM_SCHEDULE.length,
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    addWorkOrderNote(
      selectedWo.id,
      trimmed,
      nextSimStatus === '' ? undefined : nextSimStatus,
    );
    setNoteInput('');
    setNextSimStatus('');
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 2400);
  };

  const handleCaseDecision = (opt: DecisionOption) => {
    recordAnswer(
      MAINTENANCE_CASE_QUESTION.id,
      opt.id,
      opt.isBest,
      opt.rubric,
      'maintenance',
    );
  };

  return (
    <div className="space-y-6">
      <WorkSimSubnav />

      {/* Header & KPI strip */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
          Modul B · System Maintenance Simulation
        </span>
        <h2 className="mt-1 text-xl font-bold text-heading">
          Pemantauan Work Order &amp; Follow-up Maintenance
        </h2>
        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-body">
          Seluruh kode WO dan nama peralatan di bawah ini bersifat fiktif untuk latihan
          dokumentasi serta tindak lanjut. Intern tidak mengubah status pekerjaan nyata
          maupun memberi instruksi teknis kepada teknisi tanpa otorisasi.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Total Requests', val: stats.total },
            { label: 'Open / Review', val: stats.open },
            { label: 'In Progress', val: stats.inProgress },
            { label: 'Completed', val: stats.completed },
            { label: 'Overdue', val: stats.overdue, warn: stats.overdue > 0 },
            { label: 'Upcoming PM', val: stats.upcomingPm },
          ].map((k) => (
            <div
              key={k.label}
              className={`rounded-lg border p-3 ${
                k.warn
                  ? 'border-red-300 bg-red-50/70 dark:border-red-900/70 dark:bg-red-950/30'
                  : 'border-border-subtle bg-surface-muted/40'
              }`}
            >
              <p className="text-[11px] text-muted">{k.label}</p>
              <p className="mt-0.5 font-mono text-xl font-bold text-heading tabular-nums">
                {k.val}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Generic 8-step Flow */}
      <section className="rounded-xl border border-border-subtle bg-surface p-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
          Contoh Alur Generik Industri (Bukan SOP PMI)
        </p>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {GENERIC_MAINTENANCE_FLOW.map((step, idx) => (
            <div key={step} className="flex shrink-0 items-center gap-1.5">
              <span className="rounded-md border border-border-subtle bg-surface-muted/60 px-2.5 py-1.5 text-[11px] font-medium text-heading whitespace-nowrap">
                {idx + 1}. {step}
              </span>
              {idx < GENERIC_MAINTENANCE_FLOW.length - 1 && (
                <span className="text-xs text-muted">→</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'wo' as const, label: 'Daftar Work Order', icon: ClipboardList },
          { id: 'upcoming' as const, label: 'Upcoming PM', icon: Calendar },
          { id: 'history' as const, label: 'Riwayat Selesai', icon: CheckCircle2 },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'wo' && (
        <div className="space-y-5">
          {/* Filters & Table */}
          <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter status work order"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'All' | MaintenanceStatus)}
                  className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-heading"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      Status: {s === 'All' ? 'Semua' : s}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter jenis maintenance"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as 'All' | MaintenanceType)}
                  className="rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-heading"
                >
                  <option value="All">Tipe: Semua (PM/CM/BM)</option>
                  <option value="PM">PM — Preventive</option>
                  <option value="CM">CM — Corrective</option>
                  <option value="BM">BM — Breakdown</option>
                </select>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs text-body">
                  <input
                    type="checkbox"
                    checked={overdueOnly}
                    onChange={(e) => setOverdueOnly(e.target.checked)}
                    className="rounded border-border-subtle"
                  />
                  Hanya Overdue
                </label>
              </div>
              <p className="font-mono text-[11px] text-muted">
                {filteredOrders.length} WO tampil · Klik baris untuk detail
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-left text-xs">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface-muted/50 font-medium text-muted">
                    <th className="px-4 py-3">WO ID</th>
                    <th className="px-4 py-3">Machine / Equipment</th>
                    <th className="px-4 py-3">Problem Description</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Request Date</th>
                    <th className="px-4 py-3">Due Date</th>
                    <th className="px-4 py-3">Assigned Dept</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Last Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {filteredOrders.map((wo) => {
                    const active = wo.id === selectedWo.id;
                    return (
                      <tr
                        key={wo.id}
                        onClick={() => setSelectedWoId(wo.id)}
                        className={`cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#2563EB]/10 dark:bg-[#2563EB]/15'
                            : 'hover:bg-surface-muted/40'
                        }`}
                      >
                        <td className="px-4 py-3 font-mono font-semibold text-[#2563EB] dark:text-blue-400 whitespace-nowrap">
                          {wo.id}
                        </td>
                        <td className="px-4 py-3 font-medium text-heading whitespace-nowrap">
                          {wo.equipment}
                        </td>
                        <td className="max-w-[220px] truncate px-4 py-3 text-body">
                          {wo.problemDescription}
                        </td>
                        <td className="px-4 py-3 font-mono text-heading">{wo.type}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`font-medium ${
                              wo.priority === 'High'
                                ? 'text-red-600 dark:text-red-400'
                                : wo.priority === 'Medium'
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-muted'
                            }`}
                          >
                            {wo.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-muted whitespace-nowrap">
                          {wo.requestDate}
                        </td>
                        <td className="px-4 py-3 font-mono whitespace-nowrap">
                          <span className={wo.isOverdue ? 'font-semibold text-red-600 dark:text-red-400' : 'text-muted'}>
                            {wo.dueDate} {wo.isOverdue ? '(OVERDUE)' : ''}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-body whitespace-nowrap">
                          {wo.assignedDept}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${STATUS_BADGE[wo.status]}`}
                          >
                            {wo.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-muted whitespace-nowrap">
                          {wo.lastUpdate}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={10} className="px-4 py-8 text-center text-muted">
                        Tidak ada Work Order yang sesuai filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Detail & Follow-up panel */}
          <section className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
            <div className="rounded-xl border border-border-subtle bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-[#2563EB] dark:text-blue-400">
                    {selectedWo.id}
                  </span>
                  <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${STATUS_BADGE[selectedWo.status]}`}>
                    {selectedWo.status}
                  </span>
                  {selectedWo.isOverdue && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-red-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-red-700 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-300">
                      <AlertTriangle className="h-3 w-3" />
                      OVERDUE
                    </span>
                  )}
                </div>
                <span className="font-mono text-[11px] text-muted">
                  Tipe: {selectedWo.type} · {selectedWo.assignedDept}
                </span>
              </div>

              <h3 className="mt-2 text-lg font-semibold text-heading">
                {selectedWo.equipment} ({selectedWo.lineArea})
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">
                {selectedWo.problemDescription}
              </p>

              <div className="mt-4 rounded-lg border border-border-subtle bg-surface-muted/40 p-3.5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Checklist Follow-up PE Intern
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-body">
                  {selectedWo.checkItems.map((c) => (
                    <li key={c} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06B6D4]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Riwayat Catatan ({selectedWo.allNotes.length})
                </p>
                <div className="mt-2 space-y-2">
                  {selectedWo.allNotes.length === 0 ? (
                    <p className="text-xs text-muted">Belum ada catatan follow-up.</p>
                  ) : (
                    selectedWo.allNotes.map((n) => (
                      <div
                        key={n.id}
                        className="rounded-lg border border-border-subtle bg-surface-muted/30 p-3 text-xs"
                      >
                        <div className="flex flex-wrap justify-between gap-1 text-[10px] text-muted">
                          <span className="font-semibold text-heading">{n.author}</span>
                          <span className="font-mono">{n.createdAt}</span>
                        </div>
                        <p className="mt-1 leading-relaxed text-body">{n.text}</p>
                        {n.simulatedStatus && (
                          <p className="mt-1 font-mono text-[10px] text-[#2563EB] dark:text-blue-400">
                            Status simulasi → {n.simulatedStatus}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSaveNote}
              className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MessageSquarePlus className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
                  <h3 className="text-sm font-semibold text-heading">
                    Tambah Catatan Follow-up (Simulasi)
                  </h3>
                </div>

                <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-[11px] text-amber-900 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Perubahan status di bawah ini hanya berlaku dalam{' '}
                    <strong>simulasi lokal browser</strong> untuk latihan dokumentasi.
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="wo-note-text"
                    className="block text-xs font-medium text-heading"
                  >
                    Catatan Konfirmasi Follow-up
                  </label>
                  <textarea
                    id="wo-note-text"
                    rows={4}
                    required
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Contoh: Sudah dikonfirmasi ke PIC Maintenance Listrik pukul 10:00 — menunggu jadwal penghentian aman."
                    className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-heading placeholder:text-muted focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wo-sim-status"
                    className="block text-xs font-medium text-heading"
                  >
                    Perbarui Status Simulasi (Opsional)
                  </label>
                  <select
                    id="wo-sim-status"
                    value={nextSimStatus}
                    onChange={(e) => setNextSimStatus(e.target.value as '' | MaintenanceStatus)}
                    className="mt-1.5 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-heading"
                  >
                    <option value="">Biarkan status tetap ({selectedWo.status})</option>
                    <option value="Initial Review">Initial Review</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Verification">Verification</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
                >
                  Simpan Catatan Follow-up
                </button>
                {noteSaved && (
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    Catatan tersimpan lokal
                  </span>
                )}
              </div>
            </form>
          </section>
        </div>
      )}

      {activeTab === 'upcoming' && (
        <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
          <div className="border-b border-border-subtle px-5 py-4">
            <h3 className="text-sm font-semibold text-heading">
              Jadwal Upcoming Preventive Maintenance (Fiktif)
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead>
                <tr className="border-b border-border-subtle bg-surface-muted/50 text-muted">
                  <th className="px-5 py-3">Tanggal</th>
                  <th className="px-5 py-3">Equipment</th>
                  <th className="px-5 py-3">Tugas PM</th>
                  <th className="px-5 py-3">Tipe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {UPCOMING_PM_SCHEDULE.map((item) => (
                  <tr key={`${item.date}-${item.equipment}`}>
                    <td className="px-5 py-3 font-mono text-heading">{item.date}</td>
                    <td className="px-5 py-3 font-medium text-heading">{item.equipment}</td>
                    <td className="px-5 py-3 text-body">{item.task}</td>
                    <td className="px-5 py-3 font-mono text-[#2563EB] dark:text-blue-400">
                      {item.type}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {activeTab === 'history' && (
        <section className="overflow-hidden rounded-xl border border-border-subtle bg-surface">
          <div className="border-b border-border-subtle px-5 py-4">
            <h3 className="text-sm font-semibold text-heading">
              Riwayat Maintenance Selesai (Completed)
            </h3>
          </div>
          <div className="divide-y divide-border-subtle">
            {enrichedOrders
              .filter((w) => w.status === 'Completed')
              .map((w) => (
                <div key={w.id} className="px-5 py-4 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                      {w.id}
                    </span>
                    <span className="font-semibold text-heading">{w.equipment}</span>
                    <span className="font-mono text-muted">· {w.type}</span>
                    <span className="ml-auto font-mono text-muted">{w.lastUpdate}</span>
                  </div>
                  <p className="mt-1 text-body">{w.problemDescription}</p>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Conveyor Line A Decision Case */}
      <ScenarioDecisionCard
        question={MAINTENANCE_CASE_QUESTION}
        savedOptionId={state.answeredQuestions[MAINTENANCE_CASE_QUESTION.id]?.optionId}
        onSelect={handleCaseDecision}
      />
    </div>
  );
}

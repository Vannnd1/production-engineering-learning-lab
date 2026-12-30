import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { TROUBLESHOOTING_CASES } from '../../data/advancedLab/troubleshootingCases';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useAdvancedLabState } from '../../utils/advancedLabStorage';

export function TroubleshootingLabPage() {
  useDocumentTitle('LAB-07 · Production Troubleshooting Lab');
  const {
    state,
    markLabVisited,
    updateTroubleshootingCase,
    resetTroubleshootingCase,
  } = useAdvancedLabState();

  const [caseId, setCaseId] = useState<string>(TROUBLESHOOTING_CASES[0].id);
  const [extraOpen, setExtraOpen] = useState(false);

  useEffect(() => {
    markLabVisited('lab07');
  }, [markLabVisited]);

  const current =
    TROUBLESHOOTING_CASES.find((c) => c.id === caseId) ?? TROUBLESHOOTING_CASES[0];

  const progress = state.troubleshooting[current.id] ?? {
    selectedIndicators: [],
    revealedExtra: false,
    selectedCauseId: null,
    selectedActionId: null,
    completed: false,
    score: 0,
  };

  const toggleIndicator = (key: string) => {
    const next = progress.selectedIndicators.includes(key)
      ? progress.selectedIndicators.filter((k) => k !== key)
      : [...progress.selectedIndicators, key];
    updateTroubleshootingCase(current.id, { selectedIndicators: next });
  };

  const chosenCause = current.causeOptions.find((o) => o.id === progress.selectedCauseId);
  const chosenAction = current.actionOptions.find((o) => o.id === progress.selectedActionId);

  const selectCause = (id: string) => {
    const opt = current.causeOptions.find((o) => o.id === id);
    if (!opt) return;
    const actionPts = chosenAction?.points ?? 0;
    const done = Boolean(progress.selectedActionId);
    updateTroubleshootingCase(current.id, {
      selectedCauseId: id,
      completed: done,
      score: opt.points + actionPts,
    });
  };

  const selectAction = (id: string) => {
    const opt = current.actionOptions.find((o) => o.id === id);
    if (!opt) return;
    const causePts = chosenCause?.points ?? 0;
    const done = Boolean(progress.selectedCauseId);
    updateTroubleshootingCase(current.id, {
      selectedActionId: id,
      completed: done,
      score: causePts + opt.points,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/lab"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Lab Interaktif
        </Link>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
          LAB-07 · Stage 8
        </span>
      </div>

      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Production Troubleshooting Lab
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-body">
          Latih diagnosis berbasis bukti lewat 5 kasus manufaktur menggunakan 5 metode
          analisis inti: 5 Whys, Basic Data Comparison, Pareto Analysis, Cause and
          Effect, dan Fishbone Diagram.
        </p>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {TROUBLESHOOTING_CASES.map((c) => {
            const active = c.id === caseId;
            const done = state.troubleshooting[c.id]?.completed;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCaseId(c.id);
                  setExtraOpen(false);
                }}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                    : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                    {c.code}
                  </span>
                  {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                </div>
                <p className="mt-1 text-xs font-semibold text-heading">{c.title}</p>
                <p className="mt-0.5 text-[10px] text-muted">{c.method}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Case Overview & Method */}
      <section className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4 rounded-xl border border-border-subtle bg-surface p-5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-heading">
              {current.code} — {current.title}
            </h3>
            <button
              type="button"
              onClick={() => resetTroubleshootingCase(current.id)}
              className="inline-flex items-center gap-1 rounded-lg border border-border-subtle px-2.5 py-1 text-[11px] text-muted hover:text-heading"
            >
              <RotateCcw className="h-3 w-3" /> Restart Kasus
            </button>
          </div>
          <p className="leading-relaxed text-body">{current.caseDescription}</p>
          <p className="text-muted">
            <strong className="text-heading">Konteks:</strong> {current.productionContext}
          </p>
          <div>
            <p className="font-semibold text-heading">Gejala Awal:</p>
            <ul className="mt-1.5 space-y-1 text-body">
              {current.initialSymptoms.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5 text-xs">
          <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-900 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-200">
            Metode: {current.method}
          </span>
          <p className="mt-2 leading-relaxed text-body">{current.methodSummary}</p>
          <ul className="mt-3 space-y-1.5 rounded-lg bg-surface-muted/50 p-3 text-body">
            {current.methodExample.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Step 2 & 3: Data selection + Extra Info */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Step 2 — Pilih Indikator yang Ingin Diperiksa
          </h3>
          <div className="mt-3 space-y-2">
            {current.availableData.map((d) => {
              const checked = progress.selectedIndicators.includes(d.key);
              return (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => toggleIndicator(d.key)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                    checked
                      ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                      : 'border-border-subtle bg-surface-muted/30 hover:bg-surface-hover'
                  }`}
                >
                  <div>
                    <p className="font-semibold text-heading">{d.label}</p>
                    <p className="text-muted">{checked ? d.value : 'Klik untuk periksa data'}</p>
                  </div>
                  <span className="font-mono text-[10px] text-muted">
                    {checked ? (d.isKeyClue ? 'RELEVAN' : 'INFO') : 'CEK'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <button
            type="button"
            onClick={() => {
              setExtraOpen((v) => !v);
              updateTroubleshootingCase(current.id, { revealedExtra: true });
            }}
            className="flex w-full items-center justify-between text-left"
          >
            <h3 className="text-sm font-semibold text-heading">
              Step 3 — Minta Informasi Tambahan
            </h3>
            {extraOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {extraOpen || progress.revealedExtra ? (
            <ul className="mt-3 space-y-2 text-xs text-body">
              {current.additionalInformation.map((info) => (
                <li
                  key={info}
                  className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3"
                >
                  {info}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-xs text-muted">
              Klik untuk membuka catatan investigasi tambahan sebelum memilih dugaan penyebab.
            </p>
          )}
        </div>
      </section>

      {/* Step 4 & 5: Cause & Action */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Step 4 — Pilih Kemungkinan Penyebab
          </h3>
          <div className="mt-3 space-y-2">
            {current.causeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectCause(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${
                  progress.selectedCauseId === opt.id
                    ? opt.isBest
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-red-400 bg-red-50 dark:bg-red-950/40'
                    : 'border-border-subtle bg-surface hover:bg-surface-hover'
                }`}
              >
                <p className="font-medium text-heading">{opt.label}</p>
                {progress.selectedCauseId === opt.id && (
                  <p className="mt-1.5 text-muted">{opt.feedback}</p>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <h3 className="text-sm font-semibold text-heading">
            Step 5 — Pilih Tindakan Follow-up
          </h3>
          <div className="mt-3 space-y-2">
            {current.actionOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectAction(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs transition-colors ${
                  progress.selectedActionId === opt.id
                    ? opt.isBest
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-red-400 bg-red-50 dark:bg-red-950/40'
                    : 'border-border-subtle bg-surface hover:bg-surface-hover'
                }`}
              >
                <p className="font-medium text-heading">{opt.label}</p>
                {progress.selectedActionId === opt.id && (
                  <p className="mt-1.5 text-muted">{opt.feedback}</p>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Step 6: Final Feedback & Related Lessons */}
      {progress.completed && (
        <section className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/25 text-xs space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-heading">
              Step 6 — Pembahasan Akhir &amp; Skor Kasus
            </h3>
            <span className="rounded-full bg-emerald-600 px-3 py-0.5 font-mono text-xs font-semibold text-white">
              Skor: {progress.score} / 100
            </span>
          </div>
          <p className="leading-relaxed text-body">{current.finalExplanation}</p>
          <div className="flex flex-wrap gap-3 pt-1">
            {current.relatedLessonLinks.map((lnk) => (
              <Link
                key={lnk.to}
                to={lnk.to}
                className="font-medium text-[#2563EB] hover:underline dark:text-blue-400"
              >
                {lnk.label} →
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

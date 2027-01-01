import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { CAPSTONE_STEPS } from '../../data/advancedLab/capstoneMissionData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useAdvancedLabState } from '../../utils/advancedLabStorage';

export function CapstoneMissionPage() {
  useDocumentTitle('LAB-07 · Misi Terpadu PE Intern');
  const {
    state,
    markLabVisited,
    saveCapstoneDecision,
    setCapstoneStep,
    saveCapstoneReport,
    restartCapstone,
  } = useAdvancedLabState();

  const [reportError, setReportError] = useState('');
  const capstone = state.capstone;

  useEffect(() => {
    markLabVisited('lab08');
  }, [markLabVisited]);

  const currentStep = capstone.currentStep;
  const stepMeta = CAPSTONE_STEPS.find((s) => s.step === currentStep);

  const handleChooseOption = (
    stepId: string,
    optionId: string,
    score: number,
    isOptimal: boolean,
    label: string,
    feedback: string,
    nextStep: number,
  ) => {
    saveCapstoneDecision(
      { stepId, selectedOptionId: optionId, score, maxScore: 100, isOptimal, label, feedback },
      nextStep,
    );
  };

  const handleFinishReport = () => {
    const f = capstone.reportFields;
    if (
      !f.problemStatement.trim() ||
      !f.evidence.trim() ||
      !f.possibleCauses.trim() ||
      !f.verification.trim() ||
      !f.followUp.trim()
    ) {
      setReportError('Harap lengkapi seluruh 5 bagian laporan sebelum menyelesaikan misi.');
      return;
    }
    setReportError('');
    saveCapstoneReport(f, true);
  };

  const fillSampleReport = () => {
    setReportError('');
    saveCapstoneReport(
      {
        problemStatement: 'Output Shift A mencapai 420 dari target 500 unit (84,0%), Good Output 402 (−98 unit baik), Defect 18 (4,29%), Downtime 65 mnt.',
        evidence: 'Stop conveyor 30 mnt, antrean foaming 20 mnt, ganti label 15 mnt, WO-SIM-001 Conveyor Line A overdue.',
        possibleCauses: 'Kombinasi gangguan sensor conveyor, antrean aliran area foaming, dan variasi kualitas (bukan satu penyebab tunggal).',
        verification: 'Perlu Planned Production Time & Ideal CT untuk OEE pasti serta verifikasi teknis sensor oleh teknisi berwenang.',
        followUp: 'Follow-up WO-SIM-001 ke PIC Maintenance Listrik, konfirmasi Pareto 18 defect ke QC, dan sampaikan laporan ke pembimbing.',
      },
      false,
    );
  };

  // Weighted final score
  const reportComplete =
    capstone.reportFields.problemStatement.trim().length > 0 &&
    capstone.reportFields.evidence.trim().length > 0 &&
    capstone.reportFields.possibleCauses.trim().length > 0 &&
    capstone.reportFields.verification.trim().length > 0 &&
    capstone.reportFields.followUp.trim().length > 0;
  const reportScore = reportComplete ? 100 : 0;

  const weightedRows = [
    ...CAPSTONE_STEPS.map((s) => {
      const raw = capstone.decisions[s.id]?.score ?? 0;
      return {
        label: s.weightLabel,
        weight: s.weight,
        raw,
        weighted: (raw * s.weight) / 100,
        isOptimal: capstone.decisions[s.id]?.isOptimal ?? false,
        recommend: s.recommendOnMiss,
      };
    }),
    {
      label: 'Reporting (15%)',
      weight: 15,
      raw: reportScore,
      weighted: (reportScore * 15) / 100,
      isOptimal: reportComplete,
      recommend: 'Tinjau ulang Modul E Reporting Stage 7.',
    },
  ];
  const totalWeightedScore = Math.round(
    weightedRows.reduce((acc, r) => acc + r.weighted, 0),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/practice"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-heading"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Lab Interaktif
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
            LAB-07 · Misi Akhir (7 Langkah)
          </span>
          <button
            type="button"
            onClick={restartCapstone}
            className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-medium text-body hover:bg-surface-hover"
          >
            <RotateCcw className="h-3 w-3" /> Ulangi Misi
          </button>
        </div>
      </div>

      {/* Mission Header */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6">
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Misi Terpadu PE Intern (Capstone)
        </h2>
        <p className="mt-1 text-xs font-medium text-brand">
          Dari pantau angka produksi → cari penyebab → cek perbaikan mesin → tulis laporan akhir.
        </p>
        <p className="reading-prose mt-2 text-sm text-body">
          Bayangkan hari kerja sungguhan sebagai intern: periksa laporan shift yang turun,
          minta data tambahan yang tepat, pantau tiket perbaikan mesin, amati lantai pabrik
          dengan aman, lalu susun laporan ringkas ke pembimbing.
        </p>

        {/* Gated 7-Step Stepper */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {[
            { num: 1, label: 'Monitoring' },
            { num: 2, label: 'Investigasi' },
            { num: 3, label: 'Maintenance' },
            { num: 4, label: 'Observasi' },
            { num: 5, label: 'Analisis' },
            { num: 6, label: 'Reporting' },
            { num: 7, label: 'Evaluasi' },
          ].map((st) => {
            const locked = st.num > capstone.unlockedStep;
            const active = st.num === currentStep;
            const done = st.num < capstone.unlockedStep;
            return (
              <button
                key={st.num}
                type="button"
                disabled={locked}
                onClick={() => setCapstoneStep(st.num)}
                className={`flex items-center justify-between gap-1 rounded-lg border px-2.5 py-2 text-left text-[11px] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  active
                    ? 'border-brand bg-brand-solid text-white'
                    : done
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-border-subtle bg-surface-muted/40 text-body'
                }`}
              >
                <span className="truncate">
                  {st.num}. {st.label}
                </span>
                {locked ? (
                  <Lock className="h-3 w-3 shrink-0" />
                ) : done ? (
                  <CheckCircle2 className="h-3 w-3 shrink-0" />
                ) : null}
              </button>
            );
          })}
        </div>
      </section>

      {/* Steps 1–5 */}
      {stepMeta && currentStep >= 1 && currentStep <= 5 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-heading">{stepMeta.title}</h3>
            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-900 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-200">
              Bobot: {stepMeta.weight}%
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-heading">{stepMeta.prompt}</p>

          <div className="mt-4 space-y-2.5">
            {stepMeta.options.map((opt) => {
              const saved = capstone.decisions[stepMeta.id];
              const isSelected = saved?.selectedOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    handleChooseOption(
                      stepMeta.id,
                      opt.id,
                      opt.score,
                      opt.isOptimal,
                      opt.label,
                      opt.feedback,
                      stepMeta.step + 1,
                    )
                  }
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? opt.isOptimal
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                        : 'border-amber-400 bg-amber-50 dark:bg-amber-950/40'
                      : 'border-border-subtle bg-surface hover:bg-surface-hover'
                  }`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-surface font-mono text-xs font-semibold text-heading">
                    {opt.id}
                  </span>
                  <div className="flex-1 text-xs leading-relaxed">
                    <p className="font-medium text-heading">{opt.label}</p>
                    {isSelected && (
                      <p className="mt-1 text-body">
                        {opt.feedback} (Skor tahap: {opt.score}/100)
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {capstone.decisions[stepMeta.id] && (
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setCapstoneStep(stepMeta.step + 1)}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-solid px-4 py-2 text-xs font-medium text-white hover:bg-brand-solid-hover"
              >
                <span>Lanjut ke Mission 0{stepMeta.step + 1}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Step 6: Reporting */}
      {currentStep === 6 && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-semibold text-heading">
                MISSION 06 — Reporting (TPL-D Ringkas)
              </h3>
              <p className="text-xs text-muted">
                Susun ringkasan akhir misi (Bobot 15%) sebelum melihat evaluasi akhir.
              </p>
            </div>
            <button
              type="button"
              onClick={fillSampleReport}
              className="rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-900 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-200"
            >
              Isi Contoh Ringkasan
            </button>
          </div>

          {reportError && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300">
              {reportError}
            </p>
          )}

          <div className="grid gap-3">
            {[
              { key: 'problemStatement' as const, label: 'Problem Statement' },
              { key: 'evidence' as const, label: 'Evidence (Fakta & Data)' },
              { key: 'possibleCauses' as const, label: 'Possible Causes' },
              { key: 'verification' as const, label: 'Additional Verification Needed' },
              { key: 'followUp' as const, label: 'Recommended Follow-up' },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-medium text-heading">{field.label}</label>
                <textarea
                  rows={2}
                  value={capstone.reportFields[field.key]}
                  onChange={(e) =>
                    saveCapstoneReport(
                      { ...capstone.reportFields, [field.key]: e.target.value },
                      false,
                    )
                  }
                  className="mt-1 w-full rounded-lg border border-border-subtle bg-surface px-3 py-2 text-xs text-heading"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              to="/work-simulation/reporting"
              className="text-xs font-medium text-brand hover:underline dark:text-blue-400"
            >
              Buka Template TPL-D Lengkap (Stage 7) →
            </Link>
            <button
              type="button"
              onClick={handleFinishReport}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-solid px-4 py-2 text-xs font-medium text-white hover:bg-brand-solid-hover"
            >
              <span>Selesaikan &amp; Lihat Evaluasi Akhir</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* Step 7: Final Evaluation */}
      {currentStep === 7 && (
        <section className="space-y-4 rounded-xl border border-border-subtle bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              <div>
                <h3 className="text-xl font-bold text-heading">
                  Evaluasi Akhir Misi Capstone
                </h3>
                <p className="text-xs text-muted">
                  Skor terbobot dari seluruh 6 komponen misi (tersimpan lokal).
                </p>
              </div>
            </div>
            <span className="rounded-full bg-brand-solid px-4 py-1.5 font-mono text-base font-bold text-white tabular-nums">
              {totalWeightedScore} / 100
            </span>
          </div>

          <div className="overflow-x-auto rounded-lg border border-border-subtle">
            <table className="w-full min-w-[540px] text-left text-xs">
              <thead className="bg-surface-muted/60 text-muted">
                <tr>
                  <th className="px-4 py-2.5">Komponen Penilaian</th>
                  <th className="px-4 py-2.5">Skor Tahap</th>
                  <th className="px-4 py-2.5">Kontribusi</th>
                  <th className="px-4 py-2.5">Status &amp; Rekomendasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {weightedRows.map((r) => (
                  <tr key={r.label}>
                    <td className="px-4 py-3 font-medium text-heading">{r.label}</td>
                    <td className="px-4 py-3 font-mono">{r.raw} / 100</td>
                    <td className="px-4 py-3 font-mono">{r.weighted.toFixed(1)}</td>
                    <td className="px-4 py-3 text-body">
                      {r.isOptimal ? (
                        <span className="font-medium text-emerald-600 dark:text-emerald-400">
                          Optimal
                        </span>
                      ) : (
                        <span className="text-amber-700 dark:text-amber-300">
                          {r.recommend}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCapstoneStep(1)}
              className="rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-medium text-heading hover:bg-surface-hover"
            >
              Review Keputusan Sebelumnya
            </button>
            <button
              type="button"
              onClick={restartCapstone}
              className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-200"
            >
              Restart Mission
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

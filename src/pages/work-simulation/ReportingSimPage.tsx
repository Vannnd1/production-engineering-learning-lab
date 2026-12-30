import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  Eye,
  Printer,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { WorkSimSubnav } from '../../components/work-simulation/WorkSimSubnav';
import { REPORT_TEMPLATES } from '../../data/workSimulation/reportingTemplates';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import type { ReportTemplateKey } from '../../types/workSimulation';
import { useWorkSimulationState } from '../../utils/workSimulationStorage';

export function ReportingSimPage() {
  useDocumentTitle('Reporting & Communication · PE Work Simulation');
  const { state, markVisited, saveReportDraft, markReportSubmitted } =
    useWorkSimulationState();

  const [templateKey, setTemplateKey] = useState<ReportTemplateKey>('daily-activity');
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    markVisited('reporting');
  }, [markVisited]);

  const template =
    REPORT_TEMPLATES.find((t) => t.key === templateKey) ?? REPORT_TEMPLATES[0];

  const currentValues: Record<string, string> = state.reportDrafts[template.key] ?? {};

  const updateField = (fieldKey: string, val: string) => {
    saveReportDraft(template.key, {
      ...currentValues,
      [fieldKey]: val,
    });
    if (validationErrors.includes(fieldKey)) {
      setValidationErrors((prev) => prev.filter((k) => k !== fieldKey));
    }
  };

  const handleFillSample = () => {
    const sample: Record<string, string> = {};
    for (const field of template.fields) {
      sample[field.key] = field.sampleValue;
    }
    saveReportDraft(template.key, sample);
    setValidationErrors([]);
  };

  const handleResetForm = () => {
    saveReportDraft(template.key, {});
    setValidationErrors([]);
    setMode('edit');
  };

  const handlePreview = () => {
    const missing = template.fields
      .filter((f) => f.required && !(currentValues[f.key] ?? '').trim())
      .map((f) => f.key);
    setValidationErrors(missing);
    if (missing.length > 0) return;
    markReportSubmitted(template.key);
    setMode('preview');
  };

  const buildPlainText = () => {
    const lines = [
      `=== ${template.title.toUpperCase()} ===`,
      `[Data Simulasi Pembelajaran — Bukan Dokumen Resmi PMI]`,
      '',
    ];
    for (const field of template.fields) {
      lines.push(`${field.label}:`);
      lines.push((currentValues[field.key] ?? '').trim() || '-');
      lines.push('');
    }
    return lines.join('\n').trim();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback textarea
      const area = document.createElement('textarea');
      area.value = buildPlainText();
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="space-y-6">
      <WorkSimSubnav />

      <section className="rounded-xl border border-border-subtle bg-surface p-5 print:hidden">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
          Modul E · Reporting &amp; Communication
        </span>
        <h2 className="mt-1 text-xl font-bold text-heading">
          Latihan Dokumentasi &amp; Pelaporan PE Intern
        </h2>
        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-body">
          Pilih salah satu template laporan di bawah ini. Draf tersimpan lokal di browser,
          dapat di-preview, disalin ke clipboard, maupun dicetak secara rapi.
        </p>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {REPORT_TEMPLATES.map((tpl) => {
            const active = tpl.key === templateKey;
            const done = state.submittedReportTemplates.includes(tpl.key);
            return (
              <button
                key={tpl.key}
                type="button"
                onClick={() => {
                  setTemplateKey(tpl.key);
                  setValidationErrors([]);
                  setMode('edit');
                }}
                className={`rounded-lg border p-3 text-left transition-colors ${
                  active
                    ? 'border-[#2563EB] bg-[#2563EB]/10 dark:bg-[#2563EB]/20'
                    : 'border-border-subtle bg-surface-muted/40 hover:bg-surface-hover'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-[#2563EB] dark:text-blue-400">
                    {tpl.code}
                  </span>
                  {done && (
                    <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Selesai
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-semibold text-heading">{tpl.title}</p>
                <p className="mt-0.5 text-[11px] text-muted">{tpl.description}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('edit')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
              mode === 'edit'
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit Laporan</span>
          </button>
          <button
            type="button"
            onClick={handlePreview}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
              mode === 'preview'
                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                : 'border-border-subtle bg-surface text-body hover:bg-surface-hover'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Validasi &amp; Preview</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleFillSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-medium text-cyan-900 hover:bg-cyan-100 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Isi Contoh Kasus</span>
          </button>
          <button
            type="button"
            onClick={handleResetForm}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-body hover:bg-surface-hover"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Form</span>
          </button>
        </div>
      </div>

      {/* Edit Mode */}
      {mode === 'edit' && (
        <section className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
          <h3 className="text-base font-semibold text-heading">
            {template.code} — {template.title}
          </h3>
          {validationErrors.length > 0 && (
            <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-300">
              Harap lengkapi {validationErrors.length} kolom wajib bertanda bintang (*)
              sebelum menampilkan preview.
            </p>
          )}

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {template.fields.map((field) => {
              const hasErr = validationErrors.includes(field.key);
              return (
                <div
                  key={field.key}
                  className={field.multiline ? 'md:col-span-2' : undefined}
                >
                  <label
                    htmlFor={`rpt-${field.key}`}
                    className="block text-xs font-medium text-heading"
                  >
                    {field.label}{' '}
                    {field.required && <span className="text-red-500">*</span>}
                  </label>
                  {field.multiline ? (
                    <textarea
                      id={`rpt-${field.key}`}
                      rows={3}
                      value={currentValues[field.key] ?? ''}
                      onChange={(e) => updateField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className={`mt-1.5 w-full rounded-lg border bg-surface px-3 py-2 text-xs text-heading placeholder:text-muted focus:border-[#2563EB] focus:outline-none ${
                        hasErr ? 'border-red-500' : 'border-border-subtle'
                      }`}
                    />
                  ) : (
                    <input
                      id={`rpt-${field.key}`}
                      type="text"
                      value={currentValues[field.key] ?? ''}
                      onChange={(e) => updateField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className={`mt-1.5 w-full rounded-lg border bg-surface px-3 py-2 text-xs text-heading placeholder:text-muted focus:border-[#2563EB] focus:outline-none ${
                        hasErr ? 'border-red-500' : 'border-border-subtle'
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePreview}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1D4ED8]"
            >
              <Eye className="h-4 w-4" />
              <span>Tampilkan Preview Laporan</span>
            </button>
          </div>
        </section>
      )}

      {/* Preview & Print-Friendly Mode */}
      {mode === 'preview' && (
        <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8 print:border-0 print:p-0">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                Production Engineering Learning Lab · {template.code}
              </p>
              <h3 className="mt-1 text-xl font-bold text-heading">{template.title}</h3>
              <p className="mt-1 text-xs text-muted">
                Data simulasi pembelajaran — bukan dokumen atau sistem resmi PMI.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 print:hidden">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-heading hover:bg-surface-hover"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Report</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8]"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Cetak / Print</span>
              </button>
            </div>
          </div>

          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {template.fields.map((field) => (
              <div
                key={field.key}
                className={`rounded-lg border border-border-subtle bg-surface-muted/30 p-3.5 print:bg-white ${
                  field.multiline ? 'sm:col-span-2' : ''
                }`}
              >
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                  {field.label}
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-heading">
                  {(currentValues[field.key] ?? '').trim() || '—'}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}

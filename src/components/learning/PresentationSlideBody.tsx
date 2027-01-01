import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Eye,
  ExternalLink,
  FlaskConical,
  Globe2,
  Info,
  Lightbulb,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type {
  LessonContent,
  ReferenceSource,
} from '../../types/learning';
import type { LessonSlide } from '../../utils/lessonSlides';
import { SourceBadge } from '../common/SourceBadge';
import { LessonDiagram } from '../diagrams/LessonDiagram';
import { InteractiveGlossaryStrip } from './InteractiveGlossaryStrip';

export interface PresentationSlideBodyProps {
  slide: LessonSlide;
  lessonId: string;
  lessonCode: string;
  isCompleted: boolean;
  onToggleComplete: () => void;
  sources: ReferenceSource[];
  sourceLabels: LessonContent['sourceLabels'];
  panasonicContext: LessonContent['panasonicContext'];
}

export function PresentationSlideBody({
  slide,
  lessonId,
  lessonCode,
  isCompleted,
  onToggleComplete,
  sources,
  sourceLabels,
  panasonicContext,
}: PresentationSlideBodyProps) {
  if (slide.kind === 'overview') {
    return (
      <div className="space-y-5">
        {/* Top Visual Stage */}
        <section
          aria-label="Visual utama materi"
          className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-3 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <Eye className="h-3.5 w-3.5 shrink-0" />
              <span>{slide.visual.label}</span>
            </span>
          </div>
          <LessonDiagram
            diagramKey={slide.visual.key}
            caption={slide.visual.caption}
          />
        </section>

        {/* Bottom Explanation Stage */}
        <section className="space-y-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-[30px]">
              {slide.title}
            </h2>
            <p className="reading-prose text-base leading-[1.75] text-body sm:text-[18px]">
              {slide.subtitle}
            </p>
          </div>

          {slide.quickPoints.length > 0 && (
            <div className="rounded-xl border border-border-subtle bg-surface-muted/45 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-brand">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Inti Utama (30 Detik)</span>
              </div>
              <ul className="mt-4 space-y-3.5">
                {slide.quickPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-base font-medium leading-[1.65] text-heading sm:text-[18px]"
                  >
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    );
  }

  if (slide.kind === 'concept') {
    const showTopAnalogyHero = !slide.visual && Boolean(slide.analogy);
    const hasBottomExplanation = Boolean(
      (slide.introduction && slide.introduction.length > 0) ||
        slide.block ||
        (slide.visual && slide.analogy) ||
        (slide.glossary && slide.glossary.length > 0),
    );

    return (
      <div className="space-y-5">
        {/* Top Visual Stage */}
        {slide.visual && (
          <section
            aria-label={slide.visual.label}
            className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-3 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {!hasBottomExplanation && slide.title === slide.visual.label
                    ? 'Visual Pendukung'
                    : slide.visual.label}
                </span>
              </span>
            </div>
            {!hasBottomExplanation && (
              <h2 className="px-1 text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
                {slide.title}
              </h2>
            )}
            <LessonDiagram
              diagramKey={slide.visual.key}
              caption={slide.visual.caption}
            />
          </section>
        )}

        {showTopAnalogyHero && slide.analogy && (
          <section
            aria-label="Analogi sederhana"
            className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-6 sm:p-7 dark:border-amber-900/50 dark:bg-amber-950/25"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 sm:text-sm dark:text-amber-300">
              <Lightbulb className="h-4.5 w-4.5 shrink-0" />
              <span>Bayangkan Seperti Ini</span>
            </div>
            <p className="mt-2 text-lg font-bold leading-snug text-heading sm:text-xl">
              {slide.analogy.title}
            </p>
            <p className="reading-prose mt-2.5 text-base leading-[1.75] text-body sm:text-[18px]">
              {slide.analogy.text}
            </p>
          </section>
        )}

        {/* Bottom Explanation Stage */}
        {(hasBottomExplanation || !slide.visual) && (
          <section className="space-y-6 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
              {slide.title}
            </h2>

            {slide.introduction && slide.introduction.length > 0 && (
              <div className="reading-prose space-y-3.5 text-base leading-[1.75] text-body sm:text-[18px]">
                {slide.introduction.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}

            {slide.block && (
              <div className="space-y-5">
                {slide.block.paragraphs.length > 0 && (
                  <div className="reading-prose space-y-3 text-base leading-[1.75] text-body sm:text-[18px]">
                    {slide.block.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}

                {slide.block.bullets && slide.block.bullets.length > 0 && (
                  <ul className="reading-prose space-y-2.5 text-base leading-[1.7] text-body sm:text-[18px]">
                    {slide.block.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span
                          className="mt-3 h-2 w-2 shrink-0 rounded-full bg-brand"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {slide.block.comparisonTable && (
                  <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
                    <table className="w-full min-w-[540px] text-left text-[15px] sm:text-base">
                      <thead>
                        <tr className="border-b border-border-subtle bg-surface-muted/65 font-semibold text-heading">
                          {slide.block.comparisonTable.headers.map((h) => (
                            <th key={h} className="px-4 py-3.5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-subtle">
                        {slide.block.comparisonTable.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-surface-muted/35">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3.5 align-top leading-relaxed ${
                                  cIdx === 0
                                    ? 'font-semibold text-heading'
                                    : 'text-body'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {slide.visual && slide.analogy && (
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/55 p-5 sm:p-6 dark:border-amber-900/50 dark:bg-amber-950/20">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-800 dark:text-amber-300">
                  <Lightbulb className="h-4 w-4 shrink-0" />
                  <span>Bayangkan Seperti Ini · {slide.analogy.title}</span>
                </div>
                <p className="reading-prose mt-2.5 text-base leading-relaxed text-body sm:text-[17px]">
                  {slide.analogy.text}
                </p>
              </div>
            )}

            {slide.glossary && slide.glossary.length > 0 && (
              <InteractiveGlossaryStrip
                lessonId={lessonId}
                items={slide.glossary}
              />
            )}
          </section>
        )}
      </div>
    );
  }

  if (slide.kind === 'process') {
    const stepGridClass =
      slide.workflow.length >= 3
        ? 'grid gap-4 @[860px]:grid-cols-2 @[1200px]:grid-cols-3'
        : 'grid gap-4 @[860px]:grid-cols-2';

    return (
      <div className="space-y-5">
        {/* Top Visual Stage: Workflow Pipeline */}
        {slide.workflow.length > 0 && (
          <section className="space-y-5 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Wrench className="h-4.5 w-4.5" />
              </span>
              <h2 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
                {slide.machines.length > 0 ? 'Urutan Langkah Kerja' : slide.title}
              </h2>
            </div>

            <ol className={stepGridClass}>
              {slide.workflow.map((w) => (
                <li
                  key={w.step}
                  className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-muted/35 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft font-mono text-sm font-bold text-brand">
                      {w.step}
                    </span>
                    <h3 className="text-base font-bold leading-snug text-heading sm:text-lg">
                      {w.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-body sm:text-base">
                    {w.process}
                  </p>
                  <div className="mt-auto space-y-1.5 border-t border-border-subtle pt-3 text-sm leading-relaxed text-body sm:text-[15px]">
                    <p>
                      <strong className="font-semibold text-heading">Masuk:</strong>{' '}
                      {w.input}
                    </p>
                    <p>
                      <strong className="font-semibold text-heading">Keluar:</strong>{' '}
                      {w.output}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Bottom Explanation Stage: Machines & Equipment */}
        {slide.machines.length > 0 && (
          <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <div>
              <h2 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
                Mesin &amp; Peralatan Utama
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted sm:text-[15px]">
                Gambaran umum lintas pabrik (tidak menyebut merek spesifik perusahaan).
              </p>
            </div>

            <div className="space-y-3">
              {slide.machines.map((m, idx) => (
                <details
                  key={m.name}
                  open={idx === 0}
                  className="group rounded-xl border border-border-subtle bg-surface"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-base font-bold text-heading sm:text-lg">
                    <span>{m.name}</span>
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="space-y-3.5 border-t border-border-subtle px-5 py-4 text-[15px] leading-relaxed text-body sm:text-base">
                    <p>
                      <strong className="font-semibold text-heading">Fungsi:</strong>{' '}
                      {m.function}
                    </p>
                    <p>
                      <strong className="font-semibold text-heading">Cara Kerja:</strong>{' '}
                      {m.principle}
                    </p>
                    {m.components.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-0.5">
                        {m.components.map((comp) => (
                          <span
                            key={comp}
                            className="rounded-lg border border-border-subtle bg-surface-muted px-3 py-1 text-sm font-medium text-heading"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="rounded-xl bg-surface-muted/65 px-4 py-3 text-sm leading-relaxed text-body sm:text-[15px]">
                      <strong className="font-semibold text-heading">Poin Penting:</strong>{' '}
                      {m.considerations}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (slide.kind === 'cases') {
    return (
      <div className="space-y-5">
        {/* Top Visual Stage: Defects & Cause-Effect */}
        {(slide.defects.length > 0 || slide.causeEffectAnalysis.length > 0) && (
          <section className="space-y-6 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            {slide.defects.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100/80 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    <AlertTriangle className="h-4.5 w-4.5" />
                  </span>
                  <h2 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
                    Masalah &amp; Cacat yang Sering Muncul
                  </h2>
                </div>

                <div className="grid gap-4 @[860px]:grid-cols-2">
                  {slide.defects.map((d) => (
                    <div
                      key={d.name}
                      className="rounded-xl border border-border-subtle bg-surface-muted/35 p-5"
                    >
                      <h3 className="text-base font-bold leading-snug text-heading sm:text-lg">
                        {d.name}
                      </h3>
                      <dl className="mt-3.5 space-y-3 text-[15px] leading-relaxed text-body sm:text-base">
                        <div>
                          <dt className="font-semibold text-heading">Gejala:</dt>
                          <dd className="mt-0.5">{d.appearance}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-heading">Penyebab Umum:</dt>
                          <dd className="mt-0.5">{d.causes}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-heading">Pencegahan:</dt>
                          <dd className="mt-0.5">{d.prevention}</dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {slide.causeEffectAnalysis.length > 0 && (
              <div className="space-y-3.5">
                <h3 className="text-lg font-bold leading-snug text-heading sm:text-xl">
                  Rantai Sebab–Akibat Cepat
                </h3>
                <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
                  <table className="w-full min-w-[560px] text-left text-[15px] sm:text-base">
                    <thead>
                      <tr className="border-b border-border-subtle bg-surface-muted/65 font-semibold text-heading">
                        <th className="px-4 py-3.5">Jika Terjadi…</th>
                        <th className="px-4 py-3.5">Dampaknya…</th>
                        <th className="px-4 py-3.5">Langkah PE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {slide.causeEffectAnalysis.map((row, idx) => (
                        <tr key={idx} className="hover:bg-surface-muted/30">
                          <td className="px-4 py-3.5 align-top font-semibold text-heading">
                            {row.condition}
                          </td>
                          <td className="px-4 py-3.5 align-top leading-relaxed text-body">
                            {row.effect}
                          </td>
                          <td className="px-4 py-3.5 align-top leading-relaxed text-body">
                            {row.peAnalysis}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Bottom Explanation Stage: PE Intern Scenario */}
        <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
          <div className="space-y-1.5">
            <span className="inline-flex items-center rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand">
              Simulasi Pikiran PE Intern
            </span>
            {slide.peSummary && (
              <p className="text-sm font-medium leading-relaxed text-brand sm:text-[15px]">
                {slide.peSummary}
              </p>
            )}
          </div>

          <h2 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
            {slide.scenario.title}
          </h2>
          <p className="reading-prose text-base leading-relaxed text-body sm:text-[17px]">
            {slide.scenario.situation}
          </p>

          <ol className="reading-prose space-y-3 pt-1 text-base leading-relaxed text-body sm:text-[17px]">
            {slide.scenario.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-soft font-mono text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    );
  }

  // Final slide: 'check' ("Cek Paham & Praktik")
  return (
    <div className="space-y-5">
      {/* Top Stage: Takeaways */}
      <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
        <h2 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
          Poin Wajib Diingat
        </h2>
        <ul className="reading-prose space-y-3.5">
          {slide.takeaways.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-base font-medium leading-[1.65] text-heading sm:text-[18px]"
            >
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick Knowledge Check */}
      {slide.knowledgePreview.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
          <h3 className="text-xl font-bold leading-snug tracking-tight text-heading sm:text-2xl">
            Tes Cepat (Klik untuk Lihat Petunjuk)
          </h3>
          <div className="space-y-3">
            {slide.knowledgePreview.map((item, idx) => (
              <details
                key={idx}
                className="group rounded-xl border border-border-subtle bg-surface-muted/35"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-base font-semibold text-heading sm:text-[17px]">
                  <span className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-sm font-bold text-brand">
                      Q{idx + 1}
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t border-border-subtle bg-surface px-5 py-4 text-[15px] leading-relaxed text-body sm:text-base">
                  <strong className="font-semibold text-heading">Petunjuk:</strong>{' '}
                  {item.hint}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Action Area: Lab CTA + Completion Banner + Sources Footer */}
      {slide.relatedLab && (
        <Link
          to={slide.relatedLab.to}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-brand/35 bg-brand-soft p-5 transition-colors hover:border-brand sm:p-6"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white dark:text-slate-950">
              <FlaskConical className="h-6 w-6" />
            </div>
            <div>
              <p className="text-base font-bold text-heading group-hover:text-brand sm:text-lg">
                Langsung Praktik: {slide.relatedLab.label}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-body sm:text-[15px]">
                {slide.relatedLab.description}
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-surface px-5 py-4 sm:px-6 sm:py-5">
        <p className="text-base font-medium leading-relaxed text-body">
          {isCompleted
            ? `Mantap! Materi ${lessonCode} sudah ditandai selesai.`
            : `Sudah kebayang inti materi ${lessonCode}? Tandai selesai untuk mencatat progres.`}
        </p>
        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors active:scale-[0.98] sm:text-base ${
            isCompleted
              ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
              : 'bg-brand text-white hover:bg-brand-hover dark:text-slate-950'
          }`}
        >
          <CheckCircle2 className="h-4.5 w-4.5" />
          <span>{isCompleted ? 'Batalkan Selesai' : 'Tandai Selesai'}</span>
        </button>
      </div>

      {/* Collapsible Verified Sources & Context Footer */}
      <details className="group rounded-xl border border-border-subtle bg-surface-muted/35">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm font-medium text-muted hover:text-heading">
          <span className="inline-flex items-center gap-2">
            <Info className="h-4 w-4 text-brand" />
            <span>
              Sumber &amp; Batasan Informasi ({sources.length} rujukan terverifikasi)
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className="space-y-3 border-t border-border-subtle px-5 py-4 text-sm leading-relaxed text-body">
          <div className="flex flex-wrap gap-2">
            {sourceLabels.map((label) => (
              <SourceBadge key={label} category={label} compact />
            ))}
          </div>
          {panasonicContext.pmiNote && (
            <p className="flex items-start gap-2">
              <Building2 className="mt-1 h-4 w-4 shrink-0 text-brand" />
              <span>
                <strong className="text-heading">Dokumentasi PMI (Historis):</strong>{' '}
                {panasonicContext.pmiNote}
              </span>
            </p>
          )}
          {panasonicContext.globalNote && (
            <p className="flex items-start gap-2">
              <Globe2 className="mt-1 h-4 w-4 shrink-0 text-cyan-accent" />
              <span>
                <strong className="text-heading">Panasonic Global:</strong>{' '}
                {panasonicContext.globalNote}
              </span>
            </p>
          )}
          <p>{panasonicContext.generalNote}</p>
          {panasonicContext.limitationNote && (
            <p className="text-amber-800 dark:text-amber-300">
              <strong>Batasan:</strong> {panasonicContext.limitationNote}
            </p>
          )}
          {sources.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {sources.map((src) =>
                src.url ? (
                  <a
                    key={src.id}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-heading hover:border-brand/50 sm:text-sm"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted" />
                  </a>
                ) : (
                  <span
                    key={src.id}
                    className="inline-flex items-center rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs text-muted sm:text-sm"
                  >
                    {src.title}
                  </span>
                ),
              )}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}

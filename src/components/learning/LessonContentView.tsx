import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Factory,
  Globe2,
  HelpCircle,
  Lightbulb,
  Target,
  Wrench,
} from 'lucide-react';
import { getReferencesByIds } from '../../data/references';
import type { Lesson, LessonContent, LearningModule } from '../../types/learning';
import { SourceBadge } from '../common/SourceBadge';
import { LessonDiagram } from '../diagrams/LessonDiagram';

interface LessonContentViewProps {
  module: LearningModule;
  lesson: Lesson;
  content: LessonContent;
  isCompleted: boolean;
  onToggleComplete: () => void;
  previousLesson: Lesson | null;
  nextLesson: Lesson | null;
}

export function LessonContentView({
  module,
  lesson,
  content,
  isCompleted,
  onToggleComplete,
  previousLesson,
  nextLesson,
}: LessonContentViewProps) {
  const sources = getReferencesByIds(content.sourceIds);
  const hasPmi = Boolean(content.panasonicContext.pmiNote);
  const hasGlobal = Boolean(content.panasonicContext.globalNote);
  const hasBothNotes = hasPmi && hasGlobal;
  const hasAnySpecialNote = hasPmi || hasGlobal;
  const hasGlossary = content.glossary.length > 0;
  const isMultiMachines = content.machines.length > 1;
  const isMultiDefects = content.defects.length > 1;
  const workflowGridClass =
    content.workflow.length >= 5
      ? 'grid gap-3 @[760px]:grid-cols-2 @[1120px]:grid-cols-3'
      : content.workflow.length === 4
        ? 'grid gap-3 @[760px]:grid-cols-2 @[1240px]:grid-cols-4'
        : content.workflow.length === 3
          ? 'grid gap-3 @[760px]:grid-cols-3'
          : 'grid gap-3 @[760px]:grid-cols-2';
  const pillarsGridClass =
    content.productionEngineering.pillars.length === 4
      ? 'grid gap-3 sm:grid-cols-2 @[1040px]:grid-cols-4'
      : 'grid gap-3 @[680px]:grid-cols-3';
  const knowledgeGridClass =
    content.knowledgePreview.length >= 3
      ? 'grid items-start gap-2.5 @[960px]:grid-cols-3'
      : content.knowledgePreview.length === 2
        ? 'grid items-start gap-2.5 @[820px]:grid-cols-2'
        : 'space-y-2.5';

  return (
    <article
      key={lesson.id}
      className="@container lesson-enter w-full space-y-7 pb-6"
    >
      {/* Lesson header */}
      <header className="space-y-3 border-b border-border-subtle pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#0F172A] px-2.5 py-0.5 font-mono text-xs font-semibold text-white dark:bg-[#2563EB]">
            {lesson.code}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            Est. {lesson.estimatedMinutes} mnt
          </span>
          {content.sourceLabels.map((label) => (
            <SourceBadge key={label} category={label} compact />
          ))}
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          {lesson.title}
        </h2>
        <p className="text-sm leading-relaxed text-body sm:text-base">
          {lesson.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              isCompleted
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {isCompleted ? 'Selesai Dipelajari (Klik untuk Batal)' : 'Tandai Materi Selesai'}
            </span>
          </button>
          <span className="text-xs text-muted">
            Materi tidak otomatis ditandai selesai hanya karena dibuka.
          </span>
        </div>
      </header>

      {/* 1. Learning Objectives */}
      <section aria-labelledby="sec-objectives" className="space-y-2.5">
        <div className="flex items-center gap-2">
          <Target className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
          <h3 id="sec-objectives" className="text-lg font-semibold text-heading">
            1. Tujuan Pembelajaran
          </h3>
        </div>
        <ul className="grid gap-x-6 gap-y-2.5 rounded-xl border border-border-subtle bg-surface p-4 @[640px]:grid-cols-2">
          {content.objectives.map((obj) => (
            <li key={obj} className="flex items-start gap-2.5 text-sm leading-relaxed text-body">
              <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-blue-400">
                <Check className="h-2.5 w-2.5" />
              </span>
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. Introduction + Glossary */}
      <section aria-labelledby="sec-intro" className="space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
          <h3 id="sec-intro" className="text-lg font-semibold text-heading">
            2. Pengantar
          </h3>
        </div>
        <div
          className={
            hasGlossary
              ? 'grid gap-5 @[900px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] @[900px]:items-start'
              : ''
          }
        >
          <div className="space-y-3 text-sm leading-7 text-body sm:text-[15px]">
            {content.introduction.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {hasGlossary && (
            <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                Istilah Penting (Glosarium)
              </p>
              <dl className="mt-2.5 divide-y divide-border-subtle">
                {content.glossary.map((g) => (
                  <div key={g.term} className="py-2 first:pt-0 last:pb-0">
                    <dt className="text-sm font-semibold text-heading">{g.term}</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-body">
                      {g.idMeaning}{' '}
                      <span className="text-muted">Contoh: {g.example}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </section>

      {/* Primary Visual Diagram */}
      <section aria-label="Diagram teknis utama" className="space-y-4">
        <LessonDiagram
          diagramKey={content.diagramKey}
          caption={content.diagramCaption}
        />
        {content.secondaryDiagramKey && (
          <LessonDiagram
            diagramKey={content.secondaryDiagramKey}
            caption={content.secondaryDiagramCaption}
          />
        )}
      </section>

      {/* 3. Technical Explanation */}
      <section aria-labelledby="sec-tech" className="space-y-5">
        <h3 id="sec-tech" className="text-lg font-semibold text-heading">
          3. Penjelasan Teknis
        </h3>
        {content.technicalExplanation.map((block) => (
          <div key={block.heading} className="space-y-2.5">
            <h4 className="text-base font-semibold text-heading">{block.heading}</h4>
            <div className="space-y-2.5 text-sm leading-7 text-body sm:text-[15px]">
              {block.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {block.bullets && (
              <ul className="space-y-1.5 pl-1 text-sm leading-relaxed text-body">
                {block.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {block.comparisonTable && (
              <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
                <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-border-subtle bg-surface-muted/60 text-xs font-semibold text-heading">
                      {block.comparisonTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {block.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-surface-muted/30">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0 ? 'font-medium text-heading' : 'text-body'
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
        ))}
      </section>

      {/* 4. Manufacturing Workflow */}
      <section aria-labelledby="sec-workflow" className="space-y-3">
        <h3 id="sec-workflow" className="text-lg font-semibold text-heading">
          4. Alur Proses Manufaktur (Input → Output)
        </h3>
        <ol className={workflowGridClass}>
          {content.workflow.map((w) => (
            <li
              key={w.step}
              className="flex flex-col gap-2.5 rounded-xl border border-border-subtle bg-surface p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface-muted font-mono text-xs font-semibold text-[#2563EB] dark:text-blue-400">
                  {w.step}
                </span>
                <h4 className="text-sm font-semibold leading-snug text-heading">
                  {w.title}
                </h4>
              </div>
              <p className="flex-1 text-xs leading-relaxed text-body sm:text-sm">
                {w.process}
              </p>
              <div className="space-y-1 border-t border-border-subtle pt-2.5 text-xs text-muted">
                <p>
                  <strong className="font-medium text-heading">Input:</strong> {w.input}
                </p>
                <p>
                  <strong className="font-medium text-heading">Output:</strong> {w.output}
                </p>
                {w.note && <p className="pt-0.5 italic">{w.note}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Machines & Equipment */}
      <section aria-labelledby="sec-machines" className="space-y-3">
        <div className="flex items-center gap-2">
          <Wrench className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
          <h3 id="sec-machines" className="text-lg font-semibold text-heading">
            5. Mesin dan Peralatan
          </h3>
        </div>
        <p className="text-xs text-muted">
          Deskripsi bersifat umum dan vendor-neutral — tidak menyebutkan merek atau model mesin spesifik PMI.
        </p>
        <div
          className={
            isMultiMachines
              ? 'grid items-start gap-3 @[760px]:grid-cols-2'
              : 'space-y-3'
          }
        >
          {content.machines.map((m, idx) => (
            <details
              key={m.name}
              open={idx === 0}
              className="group rounded-xl border border-border-subtle bg-surface"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-heading">
                <span>{m.name}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="space-y-2.5 border-t border-border-subtle px-4 py-3.5 text-sm leading-relaxed text-body">
                <p>
                  <strong className="font-medium text-heading">Fungsi:</strong> {m.function}
                </p>
                <p>
                  <strong className="font-medium text-heading">Prinsip Kerja:</strong> {m.principle}
                </p>
                <p>
                  <strong className="font-medium text-heading">Input / Output:</strong> {m.inputOutput}
                </p>
                <div>
                  <strong className="font-medium text-heading">Komponen Utama:</strong>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {m.components.map((comp) => (
                      <span
                        key={comp}
                        className="rounded border border-border-subtle bg-surface-muted px-2 py-0.5 text-xs text-body"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-muted">
                  <strong className="font-medium text-heading">Catatan Operasional:</strong>{' '}
                  {m.considerations}
                </p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* 6. Panasonic Manufacturing Context */}
      <section aria-labelledby="sec-context" className="space-y-3">
        <div className="flex items-center gap-2">
          <Factory className="h-4.5 w-4.5 text-[#06B6D4]" />
          <h3 id="sec-context" className="text-lg font-semibold text-heading">
            6. Konteks Manufaktur Panasonic &amp; Sumber Informasi
          </h3>
        </div>
        <div className={hasAnySpecialNote ? 'grid gap-3 md:grid-cols-2' : 'space-y-3'}>
          {content.panasonicContext.pmiNote && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/60 dark:bg-blue-950/30">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-800 dark:text-blue-300">
                <Building2 className="h-3.5 w-3.5" />
                Dokumentasi PMI (Historis)
              </div>
              <p className="mt-2 text-xs leading-relaxed text-body">
                {content.panasonicContext.pmiNote}
              </p>
            </div>
          )}

          {content.panasonicContext.globalNote && (
            <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-4 dark:border-cyan-900/60 dark:bg-cyan-950/30">
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-800 dark:text-cyan-300">
                <Globe2 className="h-3.5 w-3.5" />
                Referensi Panasonic Global
              </div>
              <p className="mt-2 text-xs leading-relaxed text-body">
                {content.panasonicContext.globalNote}
              </p>
            </div>
          )}

          <div
            className={`rounded-xl border border-border-subtle bg-surface-muted/50 p-4 ${
              hasBothNotes ? 'md:col-span-2' : ''
            }`}
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
              Teori Manufaktur Umum
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-body">
              {content.panasonicContext.generalNote}
            </p>
            {content.panasonicContext.limitationNote && (
              <p className="mt-2 border-t border-border-subtle pt-2 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                <strong>Batasan Informasi:</strong> {content.panasonicContext.limitationNote}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 7. Quality & Potential Defects */}
      <section aria-labelledby="sec-defects" className="space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4.5 w-4.5 text-amber-500" />
          <h3 id="sec-defects" className="text-lg font-semibold text-heading">
            7. Kualitas dan Potensi Cacat
          </h3>
        </div>
        <p className="text-xs text-muted">
          Daftar berikut menjelaskan potensi cacat umum untuk pembelajaran rekayasa — bukan klaim bahwa cacat tersebut terjadi di PMI.
        </p>
        <div
          className={
            isMultiDefects
              ? 'grid items-start gap-3 @[820px]:grid-cols-2'
              : 'space-y-3'
          }
        >
          {content.defects.map((d) => (
            <div
              key={d.name}
              className="rounded-xl border border-border-subtle bg-surface p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-heading">{d.name}</h4>
                <SourceBadge category={d.sourceLabel} compact />
              </div>
              <dl
                className={`mt-3 grid gap-3 text-xs leading-relaxed text-body sm:grid-cols-2 ${
                  isMultiDefects ? '' : '@[1020px]:grid-cols-4'
                }`}
              >
                <div>
                  <dt className="font-semibold text-heading">Ciri Visual / Gejala</dt>
                  <dd className="mt-0.5">{d.appearance}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-heading">Kemungkinan Penyebab</dt>
                  <dd className="mt-0.5">{d.causes}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-heading">Dampak Potensial</dt>
                  <dd className="mt-0.5">{d.impact}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-heading">Inspeksi &amp; Pencegahan</dt>
                  <dd className="mt-0.5">
                    {d.inspection} {d.prevention}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {content.causeEffectAnalysis && content.causeEffectAnalysis.length > 0 && (
          <div className="space-y-2.5 pt-2">
            <h4 className="text-sm font-semibold text-heading">
              Analisis Rantai Sebab–Akibat &amp; Deteksi
            </h4>
            <div className="overflow-x-auto rounded-xl border border-border-subtle bg-surface">
              <table className="w-full min-w-[640px] text-left text-xs">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface-muted/60 font-semibold text-heading">
                    <th className="px-4 py-3">Kondisi / Penyimpangan</th>
                    <th className="px-4 py-3">Dampak Fisik / Kualitas</th>
                    <th className="px-4 py-3">Cara Deteksi</th>
                    <th className="px-4 py-3">Analisis &amp; Pencegahan PE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {content.causeEffectAnalysis.map((row, idx) => (
                    <tr key={idx} className="hover:bg-surface-muted/30">
                      <td className="px-4 py-3 align-top font-medium text-heading">
                        {row.condition}
                      </td>
                      <td className="px-4 py-3 align-top leading-relaxed text-body">
                        {row.effect}
                      </td>
                      <td className="px-4 py-3 align-top leading-relaxed text-body">
                        {row.detection}
                      </td>
                      <td className="px-4 py-3 align-top leading-relaxed text-body">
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

      {/* 8. Production Engineering Perspective */}
      <section aria-labelledby="sec-pe" className="space-y-3.5">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-4.5 w-4.5 text-[#2563EB] dark:text-blue-400" />
          <h3 id="sec-pe" className="text-lg font-semibold text-heading">
            8. Mengapa Ini Penting bagi Production Engineering
          </h3>
        </div>
        <p className="text-sm leading-7 text-body sm:text-[15px]">
          {content.productionEngineering.summary}
        </p>

        {content.productionEngineering.coreQuestions && (
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 dark:border-blue-900/60 dark:bg-blue-950/25">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                1. Bagaimana Proses Bekerja?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-body">
                {content.productionEngineering.coreQuestions.howItWorks}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 dark:border-amber-900/60 dark:bg-amber-950/25">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                2. Apa Potensi Masalahnya?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-body">
                {content.productionEngineering.coreQuestions.potentialIssues}
              </p>
            </div>
            <div className="rounded-xl border border-cyan-200 bg-cyan-50/40 p-4 dark:border-cyan-900/60 dark:bg-cyan-950/25">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                3. Bagaimana PE Mengamati &amp; Mengevaluasi?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-body">
                {content.productionEngineering.coreQuestions.howPeEvaluates}
              </p>
            </div>
          </div>
        )}

        <div className={pillarsGridClass}>
          {content.productionEngineering.pillars.map((p) => (
            <div
              key={p.label}
              className="rounded-lg border border-border-subtle bg-surface p-4"
            >
              <p className="font-mono text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
                {p.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-body">{p.insight}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
            Contoh Pendekatan (Hipotetis · Non-Otorisasi Operasi Mesin)
          </p>
          <h4 className="mt-1 text-sm font-semibold text-heading">
            {content.productionEngineering.scenario.title}
          </h4>
          <p className="mt-1 text-xs text-body">
            {content.productionEngineering.scenario.situation}
          </p>
          <ol className="mt-3 space-y-1.5 text-xs leading-relaxed text-body">
            {content.productionEngineering.scenario.steps.map((step, i) => (
              <li key={i} className="flex gap-2">
                <span className="font-mono font-semibold text-heading">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Key Takeaways */}
      <section aria-labelledby="sec-takeaways" className="space-y-2.5">
        <h3 id="sec-takeaways" className="text-lg font-semibold text-heading">
          9. Ringkasan Utama
        </h3>
        <ul className="grid gap-x-6 gap-y-2 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 @[640px]:grid-cols-2 dark:border-emerald-900/60 dark:bg-emerald-950/25">
          {content.takeaways.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-body">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 10. Knowledge Check Preview */}
      <section aria-labelledby="sec-kc" className="space-y-2.5">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4.5 w-4.5 text-[#06B6D4]" />
          <h3 id="sec-kc" className="text-lg font-semibold text-heading">
            10. Pratinjau Uji Pengetahuan
          </h3>
        </div>
        <div className={knowledgeGridClass}>
          {content.knowledgePreview.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-xl border border-border-subtle bg-surface"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-sm font-medium text-heading">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#2563EB] dark:text-blue-400">
                    Q{idx + 1}
                  </span>
                  {item.kind && (
                    <span className="rounded border border-border-subtle bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted">
                      {item.kind}
                    </span>
                  )}
                  <span>{item.question}</span>
                </span>
                <ChevronDown className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-border-subtle bg-surface-muted/40 px-5 py-3 text-xs leading-relaxed text-body">
                <strong className="font-medium text-heading">Petunjuk Berpikir:</strong>{' '}
                {item.hint}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Source References Footer */}
      <section aria-labelledby="sec-refs" className="space-y-3 border-t border-border-subtle pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="sec-refs" className="text-sm font-semibold text-heading">
            Referensi Terkait Materi Ini
          </h3>
          <Link
            to="/references"
            className="text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
          >
            Buka Pustaka Referensi →
          </Link>
        </div>
        <div
          className={
            sources.length > 1 ? 'grid gap-2.5 @[760px]:grid-cols-2' : 'space-y-2'
          }
        >
          {sources.map((src) => (
            <div
              key={src.id}
              className="flex flex-col justify-between gap-2 rounded-lg border border-border-subtle bg-surface p-3.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <SourceBadge category={src.category} compact />
                  <span className="text-xs font-medium text-heading">{src.title}</span>
                </div>
                <p className="text-[11px] text-muted">
                  {src.author ? `${src.author} · ` : ''}
                  {src.publisher}
                  {src.year ? ` · ${src.year}` : ''}
                </p>
              </div>
              {src.url && (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border-subtle px-2.5 py-1.5 text-xs font-medium text-heading transition-colors hover:bg-surface-hover"
                >
                  <span>Buka Sumber</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Bottom completion + lesson nav */}
      <div className="flex flex-col gap-4 border-t border-border-subtle pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-muted/50 p-4">
          <div className="text-xs text-body">
            <strong className="font-semibold text-heading">Status Materi {lesson.code}:</strong>{' '}
            {isCompleted ? 'Sudah ditandai selesai dipelajari.' : 'Belum ditandai selesai.'}
          </div>
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              isCompleted
                ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{isCompleted ? 'Batalkan Tanda Selesai' : 'Tandai Selesai'}</span>
          </button>
        </div>

        <nav aria-label="Lesson navigation" className="grid gap-3 sm:grid-cols-2">
          {previousLesson ? (
            <Link
              to={`/modules/${module.slug}/${previousLesson.id}`}
              className="group flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-x-0.5 group-hover:text-heading" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Materi Sebelumnya · {previousLesson.code}
                </p>
                <p className="truncate text-sm font-semibold text-heading">
                  {previousLesson.title}
                </p>
              </div>
            </Link>
          ) : (
            <Link
              to={`/modules/${module.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-muted" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Ringkasan Modul
                </p>
                <p className="truncate text-sm font-semibold text-heading">
                  Ringkasan Modul {module.number}
                </p>
              </div>
            </Link>
          )}

          {nextLesson ? (
            <Link
              to={`/modules/${module.slug}/${nextLesson.id}`}
              className="group flex items-center justify-end gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-right transition-colors hover:border-border-strong"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Materi Berikutnya · {nextLesson.code}
                </p>
                <p className="truncate text-sm font-semibold text-heading">
                  {nextLesson.title}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-heading" />
            </Link>
          ) : (
            <Link
              to="/progress"
              className="group flex items-center justify-end gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-right transition-colors hover:border-border-strong"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Akhir Modul {module.number}
                </p>
                <p className="truncate text-sm font-semibold text-heading">
                  Lihat Progres Belajar
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

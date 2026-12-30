import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GitBranch,
  Layers,
  Wrench,
} from 'lucide-react';
import type { SimulationStage } from '../../types/simulation';
import { SourceBadge } from '../common/SourceBadge';
import { LessonDiagram } from '../diagrams/LessonDiagram';
import { ProcessStepViewer } from './ProcessStepViewer';
import { ProductionEngineeringInsight } from './ProductionEngineeringInsight';

interface ProcessStageDetailProps {
  stage: SimulationStage;
  allStages: SimulationStage[];
  stepIndex: number;
  onChangeStep: (nextIndex: number) => void;
  onSelectStage: (stageId: string) => void;
}

export function ProcessStageDetail({
  stage,
  allStages,
  stepIndex,
  onChangeStep,
  onSelectStage,
}: ProcessStageDetailProps) {
  const stageMap = new Map(allStages.map((s) => [s.id, s]));

  return (
    <article key={stage.id} className="lesson-enter space-y-5">
      {/* Stage header card */}
      <div className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#0F172A] px-2.5 py-0.5 font-mono text-xs font-semibold text-white dark:bg-[#2563EB]">
              {stage.code}
            </span>
            <span className="rounded-md border border-border-subtle bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-body">
              {stage.branchLabel}
            </span>
            {stage.sourceLabels.map((lbl) => (
              <SourceBadge key={lbl} category={lbl} compact />
            ))}
          </div>

          {stage.relatedLesson && (
            <Link
              to={stage.relatedLesson.path}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-300"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Baca Materi {stage.relatedLesson.code}</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          )}
        </div>

        <h3 className="mt-3 text-xl font-bold tracking-tight text-heading sm:text-2xl">
          Tahap {String(stage.order).padStart(2, '0')} — {stage.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-body">{stage.purpose}</p>
        <p className="mt-2 font-mono text-[11px] text-muted">
          Acuan Makro: {stage.pmiHistoricalStage}
        </p>

        {/* Upstream / Downstream chips */}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-3.5 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-medium text-muted">
              <GitBranch className="h-3.5 w-3.5 text-[#06B6D4]" />
              Hulu:
            </span>
            {stage.upstreamIds.length > 0 ? (
              stage.upstreamIds.map((id) => {
                const up = stageMap.get(id);
                if (!up) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectStage(id)}
                    className="rounded border border-cyan-200 bg-cyan-50 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-800 hover:bg-cyan-100 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-300"
                  >
                    {String(up.order).padStart(2, '0')} {up.shortTitle}
                  </button>
                );
              })
            ) : (
              <span className="text-muted">Titik awal lini</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 font-medium text-muted">
              <ArrowRight className="h-3.5 w-3.5 text-emerald-600" />
              Hilir:
            </span>
            {stage.downstreamIds.length > 0 ? (
              stage.downstreamIds.map((id) => {
                const down = stageMap.get(id);
                if (!down) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectStage(id)}
                    className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300"
                  >
                    {String(down.order).padStart(2, '0')} {down.shortTitle}
                  </button>
                );
              })
            ) : (
              <span className="text-muted">Akhir alur manufaktur</span>
            )}
          </div>
        </div>
      </div>

      {/* Step-by-step & material transformation */}
      <ProcessStepViewer
        stage={stage}
        stepIndex={stepIndex}
        onChangeStep={onChangeStep}
      />

      {/* Reusable technical diagram from Module 01 when applicable */}
      {stage.reusableDiagramKey && (
        <LessonDiagram
          diagramKey={stage.reusableDiagramKey}
          caption={stage.reusableDiagramCaption}
        />
      )}

      {/* Input / Output / Activities / Equipment */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <Layers className="h-4 w-4 text-[#2563EB] dark:text-blue-400" />
            <span>Input &amp; Output Tahap</span>
          </div>
          <div className="mt-3 space-y-3 text-xs leading-relaxed">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                Input Material
              </p>
              <ul className="mt-1 space-y-1 text-body">
                {stage.input.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-border-subtle pt-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                Output Tahap
              </p>
              <ul className="mt-1 space-y-1 text-body">
                {stage.output.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <Wrench className="h-4 w-4 text-[#06B6D4]" />
            <span>Aktivitas Utama &amp; Peralatan</span>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-body">
            {stage.mainActivities.map((act) => (
              <li key={act} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 space-y-2 border-t border-border-subtle pt-3">
            {stage.equipment.map((eq) => (
              <div
                key={eq.name}
                className="rounded-lg bg-surface-muted/60 px-3 py-2 text-xs"
              >
                <p className="font-semibold text-heading">{eq.name}</p>
                <p className="mt-0.5 text-muted">{eq.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quality Checkpoints & Potential Defects */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>Titik Periksa Kualitas</span>
          </div>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-body">
            {stage.qualityCheckpoints.map((qc) => (
              <li key={qc} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{qc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-heading">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            <span>Potensi Cacat (Teori Umum)</span>
          </div>
          <div className="mt-3 space-y-2">
            {stage.potentialDefects.map((def) => (
              <div
                key={def.name}
                className="rounded-lg border border-border-subtle bg-surface-muted/40 p-3 text-xs"
              >
                <p className="font-semibold text-heading">{def.name}</p>
                <p className="mt-0.5 text-body">{def.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PE Insight */}
      <ProductionEngineeringInsight insight={stage.peInsight} />
    </article>
  );
}

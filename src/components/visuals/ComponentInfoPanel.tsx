import { AlertTriangle, Cog, Layers, Link2, MapPin, Wrench } from 'lucide-react';

export interface ComponentSpec {
  id: string;
  name: string;
  shortLabel?: string;
  shapeAndLocation: string;
  function: string;
  howItWorks: string;
  relationships: string;
  potentialIssues: string;
  peRelevance: string;
  tone?: 'blue' | 'gray' | 'green' | 'amber' | 'red';
}

interface ComponentInfoPanelProps {
  component: ComponentSpec;
}

const BADGE_TONE: Record<NonNullable<ComponentSpec['tone']>, string> = {
  blue: 'bg-blue-600 text-white',
  gray: 'bg-slate-600 text-white',
  green: 'bg-emerald-600 text-white',
  amber: 'bg-amber-500 text-slate-950',
  red: 'bg-red-600 text-white',
};

export function ComponentInfoPanel({ component }: ComponentInfoPanelProps) {
  const tone = component.tone ?? 'blue';
  return (
    <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-4 text-xs">
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-2.5">
        <span
          className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${BADGE_TONE[tone]}`}
        >
          1. Komponen
        </span>
        <h5 className="text-sm font-semibold text-heading">{component.name}</h5>
      </div>

      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 font-semibold text-heading">
            <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            2. Bentuk &amp; Lokasi
          </dt>
          <dd className="leading-relaxed text-body">{component.shapeAndLocation}</dd>
        </div>

        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 font-semibold text-heading">
            <Layers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            3. Fungsi Utama
          </dt>
          <dd className="leading-relaxed text-body">{component.function}</dd>
        </div>

        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 font-semibold text-heading">
            <Cog className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            4. Cara Kerja
          </dt>
          <dd className="leading-relaxed text-body">{component.howItWorks}</dd>
        </div>

        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 font-semibold text-heading">
            <Link2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            5. Hubungan Antarkomponen
          </dt>
          <dd className="leading-relaxed text-body">{component.relationships}</dd>
        </div>

        <div className="space-y-0.5 rounded-lg border border-amber-200 bg-amber-50/50 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/25">
          <dt className="flex items-center gap-1.5 font-semibold text-amber-900 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            6. Potensi Masalah
          </dt>
          <dd className="leading-relaxed text-body">{component.potentialIssues}</dd>
        </div>

        <div className="space-y-0.5 rounded-lg border border-blue-200 bg-blue-50/50 p-2.5 dark:border-blue-900/60 dark:bg-blue-950/25">
          <dt className="flex items-center gap-1.5 font-semibold text-blue-900 dark:text-blue-300">
            <Wrench className="h-3.5 w-3.5" />
            7. Relevansi Production Engineering
          </dt>
          <dd className="leading-relaxed text-body">{component.peRelevance}</dd>
        </div>
      </dl>
    </div>
  );
}

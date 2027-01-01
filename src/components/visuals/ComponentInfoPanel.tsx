import { AlertTriangle, Cog, ExternalLink, Layers, Link2, MapPin, Wrench } from 'lucide-react';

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
  referenceImage?: {
    src: string;
    alt: string;
    caption?: string;
  };
  officialReference?: {
    label: string;
    org: string;
    url: string;
    note?: string;
  };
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
    <div className="rounded-xl border border-border-subtle bg-surface-muted/40 p-5 text-[15px] sm:text-base">
      <div className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-2.5">
        <span
          className={`rounded px-2 py-0.5 font-mono text-xs font-bold uppercase ${BADGE_TONE[tone]}`}
        >
          1. Komponen
        </span>
        <h5 className="text-base sm:text-lg font-bold text-heading">{component.name}</h5>
      </div>

      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-heading">
            <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            2. Bentuk &amp; Lokasi
          </dt>
          <dd className="leading-relaxed text-body">{component.shapeAndLocation}</dd>
        </div>

        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-heading">
            <Layers className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            3. Fungsi Utama
          </dt>
          <dd className="leading-relaxed text-body">{component.function}</dd>
        </div>

        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-heading">
            <Cog className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            4. Cara Kerja
          </dt>
          <dd className="leading-relaxed text-body">{component.howItWorks}</dd>
        </div>

        <div className="space-y-0.5">
          <dt className="flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-heading">
            <Link2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            5. Hubungan Antarkomponen
          </dt>
          <dd className="leading-relaxed text-body">{component.relationships}</dd>
        </div>

        <div className="space-y-0.5 rounded-lg border border-amber-200 bg-amber-50/50 p-2.5 dark:border-amber-900/60 dark:bg-amber-950/25">
          <dt className="flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-amber-900 dark:text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            6. Potensi Masalah
          </dt>
          <dd className="leading-relaxed text-body">{component.potentialIssues}</dd>
        </div>

        <div className="space-y-0.5 rounded-lg border border-blue-200 bg-blue-50/50 p-2.5 dark:border-blue-900/60 dark:bg-blue-950/25">
          <dt className="flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-blue-900 dark:text-blue-300">
            <Wrench className="h-3.5 w-3.5" />
            7. Relevansi Production Engineering
          </dt>
          <dd className="leading-relaxed text-body">{component.peRelevance}</dd>
        </div>
      </dl>

      {(component.referenceImage || component.officialReference) && (
        <div className="mt-3 grid gap-3 border-t border-border-subtle pt-3 sm:grid-cols-[auto_1fr] sm:items-center">
          {component.referenceImage && (
            <div className="flex items-center gap-3 rounded-lg border border-border-subtle bg-[#f4f6f9] p-2 dark:bg-slate-900">
              <img
                src={component.referenceImage.src}
                alt={component.referenceImage.alt}
                loading="lazy"
                decoding="async"
                className="h-20 w-24 rounded-md object-contain"
              />
              {component.referenceImage.caption && (
                <p className="max-w-[200px] text-sm leading-relaxed text-body">
                  {component.referenceImage.caption}
                </p>
              )}
            </div>
          )}
          {component.officialReference && (
            <a
              href={component.officialReference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-2 rounded-lg border border-border-subtle bg-surface px-3 py-2 text-sm transition-colors hover:border-blue-400 hover:bg-surface-hover"
            >
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  Referensi Fisik Resmi · {component.officialReference.org}
                </p>
                <p className="mt-0.5 font-semibold text-heading">
                  {component.officialReference.label}
                </p>
                {component.officialReference.note && (
                  <p className="mt-0.5 text-xs sm:text-sm text-muted">
                    {component.officialReference.note}
                  </p>
                )}
              </div>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

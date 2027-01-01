import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  Check,
  Copy,
  Printer,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  POCKET_AUTOMATION_TERMS,
  POCKET_DAILY_CHECKLIST,
  POCKET_MAINTENANCE_KPIS,
  POCKET_OBSERVATION_CHECKLIST,
  POCKET_PRODUCTION_KPIS,
} from '../data/pocketGuide';
import { REPORT_TEMPLATES } from '../data/workSimulation/reportingTemplates';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  readPocketGuideState,
  writePocketGuideState,
} from '../utils/stage9Storage';

const SECTIONS = [
  { id: 'A', label: 'A. Dasar PE' },
  { id: 'B', label: 'B. KPI Produksi' },
  { id: 'C', label: 'C. KPI Maintenance' },
  { id: 'D', label: 'D. Otomasi' },
  { id: 'E', label: 'E. Checklist Observasi' },
  { id: 'F', label: 'F. Safety & Kewenangan' },
  { id: 'G', label: 'G. Checklist Harian' },
  { id: 'H', label: 'H. Template Laporan' },
];

export function PocketGuidePage() {
  useDocumentTitle('PE Intern Pocket Guide');
  const [store, setStore] = useState(() => readPocketGuideState());
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleBookmark = (sectionId: string) => {
    setStore((prev) => {
      const next = {
        ...prev,
        updatedAt: new Date().toISOString(),
        bookmarks: prev.bookmarks.includes(sectionId)
          ? prev.bookmarks.filter((b) => b !== sectionId)
          : [...prev.bookmarks, sectionId],
      };
      writePocketGuideState(next);
      return next;
    });
  };

  const toggleCheck = (itemId: string) => {
    setStore((prev) => {
      const next = {
        ...prev,
        updatedAt: new Date().toISOString(),
        checkedItems: prev.checkedItems.includes(itemId)
          ? prev.checkedItems.filter((c) => c !== itemId)
          : [...prev.checkedItems, itemId],
      };
      writePocketGuideState(next);
      return next;
    });
  };

  const copyFormula = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const q = query.trim().toLowerCase();
  const filteredProdKpis = useMemo(
    () =>
      POCKET_PRODUCTION_KPIS.filter(
        (k) => !q || k.name.toLowerCase().includes(q) || k.formula.toLowerCase().includes(q),
      ),
    [q],
  );
  const filteredMaintKpis = useMemo(
    () =>
      POCKET_MAINTENANCE_KPIS.filter(
        (k) => !q || k.name.toLowerCase().includes(q) || k.formula.toLowerCase().includes(q),
      ),
    [q],
  );
  const filteredAuto = useMemo(
    () =>
      POCKET_AUTOMATION_TERMS.filter(
        (t) => !q || t.term.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q),
      ),
    [q],
  );

  const BookmarkBtn = ({ id }: { id: string }) => {
    const saved = store.bookmarks.includes(id);
    return (
      <button
        type="button"
        onClick={() => toggleBookmark(id)}
        aria-label={`Bookmark bagian ${id}`}
        className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] print:hidden ${
          saved
            ? 'border-brand bg-brand-soft text-brand'
            : 'border-border-subtle text-muted hover:text-heading'
        }`}
      >
        <Bookmark className="h-3 w-3" />
        <span>{saved ? 'Disimpan' : 'Bookmark'}</span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface p-6 print:border-0 print:p-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-900 dark:border-cyan-900/70 dark:bg-cyan-950/50 dark:text-cyan-200">
              Panduan Saku · Referensi Cepat (Bukan SOP Perusahaan)
            </span>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-heading">
              PE Intern Pocket Guide
            </h1>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-solid px-3.5 py-2 text-xs font-medium text-white hover:bg-brand-solid-hover print:hidden"
          >
            <Printer className="h-3.5 w-3.5" /> Cetak / Print
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 print:hidden">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari rumus KPI atau istilah otomasi…"
              className="w-full rounded-lg border border-border-subtle bg-surface pl-9 pr-3 py-2 text-xs text-heading"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#pg-${s.id}`}
                className="rounded-md border border-border-subtle bg-surface-muted/50 px-2 py-1 text-[11px] font-medium text-body hover:text-heading"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* A. PE Basics */}
      <section id="pg-A" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-2 text-xs">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">A. Production Engineering Basics</h3>
          <BookmarkBtn id="A" />
        </div>
        <p className="leading-relaxed text-body">
          Production Engineering menjembatani target produksi, kualitas produk, keandalan
          mesin, dan efisiensi metode kerja. Intern mendukung lewat observasi aman,
          pengumpulan data akurat, analisis awal, dokumentasi, serta koordinasi lintas
          Production, Quality, dan Maintenance — bukan menggantikan keputusan engineer
          atau teknisi berwenang.
        </p>
      </section>

      {/* B. Production KPI */}
      <section id="pg-B" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">B. 12 Rumus Production KPI</h3>
          <div className="flex items-center gap-2 print:hidden">
            <Link to="/learn/production-engineering-fundamentals/l3-08" className="text-xs font-semibold text-brand hover:underline">
              Pelajari di Level 3 →
            </Link>
            <BookmarkBtn id="B" />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProdKpis.map((kpi) => (
            <div key={kpi.id} className="rounded-lg border border-border-subtle bg-surface-muted/35 p-3 text-xs">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-heading">{kpi.name}</p>
                <button
                  type="button"
                  onClick={() => copyFormula(kpi.id, `${kpi.name}: ${kpi.formula}`)}
                  className="text-muted hover:text-heading print:hidden"
                  aria-label={`Salin rumus ${kpi.name}`}
                >
                  {copiedId === kpi.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <p className="mt-1 font-mono text-[11px] text-brand">
                {kpi.formula}
              </p>
              <p className="mt-1 text-[10px] text-muted">{kpi.unitNote}</p>
              <p className="mt-1 text-[11px] text-body">Contoh: {kpi.example}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C. Maintenance KPI */}
      <section id="pg-C" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">C. Maintenance KPI &amp; Strategi</h3>
          <div className="flex items-center gap-2 print:hidden">
            <Link to="/learn/production-control-maintenance/l4-10" className="text-xs font-semibold text-brand hover:underline">
              Pelajari Lesson 4.10 →
            </Link>
            <BookmarkBtn id="C" />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {filteredMaintKpis.map((kpi) => (
            <div key={kpi.id} className="rounded-lg border border-border-subtle bg-surface-muted/35 p-3 text-xs">
              <p className="font-semibold text-heading">{kpi.name}</p>
              <p className="mt-1 font-mono text-[11px] text-brand">
                {kpi.formula}
              </p>
              <p className="mt-1 text-[11px] text-body">{kpi.example}</p>
            </div>
          ))}
        </div>
      </section>

      {/* D. Automation */}
      <section id="pg-D" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">D. Istilah Industrial Automation</h3>
          <div className="flex items-center gap-2 print:hidden">
            <Link to="/learn/industrial-machines-automation" className="text-xs font-semibold text-brand hover:underline">
              Buka Level 2 →
            </Link>
            <BookmarkBtn id="D" />
          </div>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {filteredAuto.map((item) => (
            <div key={item.term} className="rounded-lg border border-border-subtle bg-surface-muted/30 p-3 text-xs">
              <strong className="font-mono text-heading">{item.term}</strong> —{' '}
              <span className="text-body">{item.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* E. Observation Checklist */}
      <section id="pg-E" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">E. Factory Observation Checklist</h3>
          <BookmarkBtn id="E" />
        </div>
        <div className="grid gap-4 md:grid-cols-3 text-xs">
          {[
            { title: 'Sebelum Observasi', items: POCKET_OBSERVATION_CHECKLIST.before },
            { title: 'Saat Observasi', items: POCKET_OBSERVATION_CHECKLIST.during },
            { title: 'Setelah Observasi', items: POCKET_OBSERVATION_CHECKLIST.after },
          ].map((group) => (
            <div key={group.title} className="space-y-2">
              <p className="font-semibold text-heading">{group.title}</p>
              {group.items.map((item) => (
                <label key={item.id} className="flex cursor-pointer items-start gap-2 text-body">
                  <input
                    type="checkbox"
                    checked={store.checkedItems.includes(item.id)}
                    onChange={() => toggleCheck(item.id)}
                    className="mt-0.5"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* F. Safety & Authority */}
      <section id="pg-F" className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 text-xs dark:border-amber-900/70 dark:bg-amber-950/30 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
            <ShieldAlert className="h-4.5 w-4.5" />
            <h3 className="text-base font-semibold text-heading">F. Safety &amp; Batas Kewenangan Intern</h3>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <Link to="/learn/production-control-maintenance/l4-12" className="text-xs font-semibold text-brand hover:underline">
              Lesson 4.12 (LOTO) →
            </Link>
            <BookmarkBtn id="F" />
          </div>
        </div>
        <p className="leading-relaxed text-body">
          Wajib mengenakan PPE, mematuhi machine guarding, menghormati tombol Emergency
          Stop dan gembok LOTO (konseptual), serta menjauhi bahaya listrik, mekanis, dan
          area terbatas. <strong>Dilarang keras</strong> mengubah parameter mesin atau
          melakukan troubleshooting fisik tanpa otorisasi resmi.
        </p>
      </section>

      {/* G. Daily Work Checklist */}
      <section id="pg-G" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">G. Daily Work Checklist</h3>
          <BookmarkBtn id="G" />
        </div>
        <div className="grid gap-2 sm:grid-cols-2 text-xs">
          {POCKET_DAILY_CHECKLIST.map((item) => (
            <label key={item.id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-border-subtle bg-surface-muted/30 px-3 py-2 text-body">
              <input
                type="checkbox"
                checked={store.checkedItems.includes(item.id)}
                onChange={() => toggleCheck(item.id)}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* H. Reporting Templates */}
      <section id="pg-H" className="rounded-xl border border-border-subtle bg-surface p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-heading">H. Template Laporan PE</h3>
          <BookmarkBtn id="H" />
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {REPORT_TEMPLATES.map((tpl) => (
            <Link
              key={tpl.key}
              to="/work-simulation/reporting"
              className="rounded-lg border border-border-subtle bg-surface-muted/35 p-3 hover:border-brand/50"
            >
              <span className="font-mono text-[10px] font-semibold text-brand">
                {tpl.code}
              </span>
              <p className="mt-1 font-semibold text-heading">{tpl.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

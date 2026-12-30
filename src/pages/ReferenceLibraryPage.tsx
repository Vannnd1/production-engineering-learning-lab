import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Search, SearchX, X } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { SOURCE_CATEGORY_LABELS, SourceBadge } from '../components/common/SourceBadge';
import { getLessonById } from '../data/lessons';
import { getModuleById } from '../data/modules';
import { REFERENCE_CATEGORIES, REFERENCE_SOURCES } from '../data/references';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { SourceCategory } from '../types/learning';

export function ReferenceLibraryPage() {
  useDocumentTitle('Pustaka Referensi');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | SourceCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCE_SOURCES.filter((ref) => {
      if (category !== 'All' && ref.category !== category) return false;
      if (!q) return true;
      return (
        ref.title.toLowerCase().includes(q) ||
        ref.publisher.toLowerCase().includes(q) ||
        (ref.author?.toLowerCase().includes(q) ?? false) ||
        ref.description.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-heading">
          Pustaka Referensi
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-body">
          Kumpulan sumber terverifikasi yang digunakan di Modul 01–04.
          Setiap sumber diberi label kategori dan batasan ruang lingkup agar jelas
          mana informasi historis PMI, Panasonic Global, dokumentasi teknis, atau teori manufaktur umum.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, penulis, atau penerbit…"
            aria-label="Cari referensi"
            className="h-9 w-full rounded-lg border border-border-subtle bg-surface-muted/50 pl-9 pr-8 text-sm text-heading placeholder:text-muted focus:border-[#2563EB] focus:bg-surface focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-heading"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-1 rounded-lg border border-border-subtle bg-surface-muted/60 p-1">
          {REFERENCE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-surface text-heading shadow-xs'
                  : 'text-muted hover:text-heading'
              }`}
            >
              {cat === 'All' ? 'Semua' : SOURCE_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((ref) => (
            <article
              key={ref.id}
              className="rounded-xl border border-border-subtle bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <SourceBadge category={ref.category} />
                    {ref.year && (
                      <span className="font-mono text-xs text-muted">{ref.year}</span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-heading">{ref.title}</h3>
                  <p className="text-xs text-muted">
                    {ref.author ? `${ref.author} · ` : ''}
                    {ref.publisher}
                  </p>
                </div>

                {ref.url && (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-heading transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                  >
                    <span>Kunjungi Sumber</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-body">
                {ref.description}
              </p>

              {ref.scopeNote && (
                <p className="mt-3 rounded-lg border border-border-subtle bg-surface-muted/60 px-3.5 py-2 text-xs leading-relaxed text-muted">
                  <strong className="font-medium text-heading">Ruang Lingkup:</strong>{' '}
                  {ref.scopeNote}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-3.5">
                <span className="mr-1 text-[11px] text-muted">Digunakan pada:</span>
                {ref.relatedLessonIds.map((lessonId) => {
                  const lesson = getLessonById(lessonId);
                  if (!lesson) return null;
                  const mod = getModuleById(lesson.moduleId);
                  if (!mod) return null;
                  return (
                    <Link
                      key={lessonId}
                      to={`/modules/${mod.slug}/${lesson.id}`}
                      className="rounded border border-border-subtle bg-surface-muted px-2 py-0.5 font-mono text-[10px] text-body transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:text-blue-400"
                    >
                      {lesson.code}
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="Referensi tidak ditemukan"
          description="Ubah kata kunci pencarian atau pilih kategori sumber lain."
          action={
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
            >
              Atur Ulang Filter
            </button>
          }
        />
      )}
    </div>
  );
}

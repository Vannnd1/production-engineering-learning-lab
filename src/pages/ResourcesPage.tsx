import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  Building2,
  ListTodo,
  Settings,
} from 'lucide-react';
import { LEARNING_BACKLOG } from '../data/learningBacklog';
import { getLevelById } from '../data/learningPath';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ResourcesPage() {
  useDocumentTitle('Resources · Referensi, Konteks & Backlog');

  return (
    <div className="space-y-8 pb-8">
      <header className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wide text-brand">
          <BookMarked className="h-3.5 w-3.5" />
          Resources
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold text-heading sm:text-3xl">
          Pustaka, Konteks Industri & Pengaturan
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-body">
          Akses sumber referensi resmi, penjelasan pemisahan fakta PT Panasonic Manufacturing Indonesia, pengaturan tema & backup JSON, serta backlog pengembangan materi yang belum memiliki sumber terverifikasi.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <Link
          to="/references"
          className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-brand/50"
        >
          <div className="space-y-2">
            <BookMarked className="h-6 w-6 text-brand" />
            <h2 className="font-display text-lg font-bold text-heading group-hover:text-brand">
              Pustaka Referensi
            </h2>
            <p className="text-xs leading-relaxed text-body sm:text-sm">
              Daftar sumber akademik, standar industri, dan dokumentasi Panasonic Global yang dipakai pada lesson.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand">
            Buka Pustaka <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          to="/panasonic"
          className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-brand/50"
        >
          <div className="space-y-2">
            <Building2 className="h-6 w-6 text-brand" />
            <h2 className="font-display text-lg font-bold text-heading group-hover:text-brand">
              Konteks Manufaktur Panasonic
            </h2>
            <p className="text-xs leading-relaxed text-body sm:text-sm">
              Pemisahan transparan antara dokumentasi historis PMI, standar uji Panasonic Global, dan teori manufaktur umum.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand">
            Lihat Konteks <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          to="/settings"
          className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-5 transition-colors hover:border-brand/50"
        >
          <div className="space-y-2">
            <Settings className="h-6 w-6 text-brand" />
            <h2 className="font-display text-lg font-bold text-heading group-hover:text-brand">
              Pengaturan & Backup Data
            </h2>
            <p className="text-xs leading-relaxed text-body sm:text-sm">
              Atur tema terang/gelap, ekspor & pulihkan backup JSON, atau reset data belajar lokal.
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand">
            Buka Pengaturan <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>

      {/* Transparent Content Backlog */}
      <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <ListTodo className="h-5 w-5 text-brand" />
          <h2 className="font-display text-lg font-bold text-heading">
            Backlog Pengembangan Konten
          </h2>
        </div>
        <p className="text-xs leading-relaxed text-body sm:text-sm">
          Item di bawah ini sengaja dicatat sebagai backlog agar platform tidak mengisi kekosongan dengan data fiktif atau parameter pabrik karangan.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border-subtle">
                <th className="py-2 pr-3 font-semibold text-heading">Prioritas</th>
                <th className="py-2 pr-3 font-semibold text-heading">Level</th>
                <th className="py-2 pr-3 font-semibold text-heading">Item</th>
                <th className="py-2 font-semibold text-heading">Alasan / Batasan Sumber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle/70">
              {LEARNING_BACKLOG.map((item) => {
                const lvl = getLevelById(item.levelId);
                return (
                  <tr key={item.id}>
                    <td className="py-2.5 pr-3 align-top">
                      <span
                        className={`inline-block rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                          item.priority === 'P0'
                            ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                            : 'bg-surface-muted text-heading'
                        }`}
                      >
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 align-top font-mono text-xs text-muted">
                      {lvl ? `Level ${lvl.number}` : item.levelId}
                      {item.lessonId ? ` · ${item.lessonId}` : ''}
                    </td>
                    <td className="py-2.5 pr-3 align-top">
                      <p className="font-semibold text-heading">{item.title}</p>
                      <p className="mt-0.5 text-xs text-body">{item.description}</p>
                    </td>
                    <td className="py-2.5 align-top text-xs text-muted">{item.reason}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

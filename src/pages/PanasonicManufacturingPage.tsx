import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  ExternalLink,
  Globe2,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { SourceBadge } from '../components/common/SourceBadge';
import { LessonDiagram } from '../components/diagrams/LessonDiagram';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function PanasonicManufacturingPage() {
  useDocumentTitle('Manufaktur Panasonic');

  return (
    <div className="space-y-6">
      {/* Intro */}
      <section className="rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <SourceBadge category="PMI Documentation" />
          <SourceBadge category="Panasonic Global" />
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-heading">
          Pengetahuan Manufaktur Panasonic
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body sm:text-base">
          Halaman ini memisahkan secara tegas antara informasi historis publik
          mengenai <strong>PT Panasonic Manufacturing Indonesia (PMI)</strong>, referensi
          resmi <strong>Panasonic Global</strong> (termasuk pabrik induk di Kusatsu,
          Jepang), dan prinsip manufaktur umum. Tidak ada merek mesin, model PLC,
          parameter kimia, atau SOP internal yang dikarang.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/modules/refrigerator-manufacturing-process/m01-l01"
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <span>Mulai Modul 01</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/references"
            className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-heading transition-colors hover:bg-surface-hover"
          >
            <span>Lihat Pustaka Referensi</span>
          </Link>
        </div>
      </section>

      {/* PMI Historical 5-stage flow */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#2563EB] dark:text-blue-400" />
            <h3 className="text-lg font-semibold text-heading">
              Lima Tahap Besar Historis PMI
            </h3>
          </div>
          <SourceBadge category="PMI Documentation" compact />
        </div>

        <LessonDiagram
          diagramKey="pmi-flow"
          caption="Sumber historis: Hedi Nata, 'Mempelajari Perencanaan Produksi Produk Refrigerator PT Panasonic Manufacturing Indonesia', Universitas Gunadarma, 2018 (record dipublikasikan April 2019). Bukan prosedur operasi terkini."
        />

        <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <strong>Catatan Akurasi:</strong> Penelitian akademik tersebut mencatat alur
            historis perencanaan produksi tahun 2018/2019. Tata letak pabrik, detail
            urutan stasiun, serta prosedur kerja PMI saat ini wajib diverifikasi
            langsung selama onboarding resmi.
          </span>
        </div>
      </section>

      {/* Global Quality Tests */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#06B6D4]" />
            <h3 className="text-lg font-semibold text-heading">
              Standar Pengujian Kualitas Kulkas Panasonic Global
            </h3>
          </div>
          <SourceBadge category="Panasonic Global" compact />
        </div>

        <LessonDiagram
          diagramKey="quality-testing"
          caption="Dirangkum dari dokumentasi resmi Panasonic Global: panasonic.com/global/consumer/jq/fridge/test.html."
        />

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-heading">
              <Globe2 className="h-4 w-4 text-[#06B6D4]" />
              <span>Konteks Pabrik Kusatsu (Jepang)</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Liputan Mynavi News (NewsInsight 301) memperkenalkan pabrik induk (mother
              factory) kulkas Panasonic di Kusatsu, Shiga, Jepang. Artikel tersebut
              menyoroti fokus efisiensi lini produksi dan pengembangan lapisan insulasi
              urethane tipis. Perlu diingat: Kusatsu adalah pabrik di Jepang, sehingga
              mesin, otomasi, dan parameter prosesnya <strong>tidak diasumsikan</strong>{' '}
              identik dengan PMI.
            </p>
            <a
              href="https://news.mynavi.jp/article/newsinsight-301/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
            >
              <span>Baca liputan Mynavi News</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-heading">
              <PlayCircle className="h-4 w-4 text-[#2563EB] dark:text-blue-400" />
              <span>Video Pengujian Publik Panasonic Indonesia</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-body">
              Sebagai pelengkap visual bagi Materi 11 (Inspeksi &amp; Pengujian Kualitas),
              video publik Panasonic Indonesia menampilkan gambaran pengujian kualitas
              kulkas sebelum digunakan konsumen. Gunakan sebagai referensi visual umum,
              bukan pengganti SOP laboratorium resmi.
            </p>
            <a
              href="https://www.youtube.com/watch?v=q8HgplhcSt4"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] hover:underline dark:text-blue-400"
            >
              <span>Tonton di YouTube</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

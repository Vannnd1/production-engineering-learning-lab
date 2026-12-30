import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked, Building2, Compass, ShieldCheck } from 'lucide-react';
import { LearningOverview } from '../components/dashboard/LearningOverview';
import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { LEARNING_MODULES } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';

export function DashboardPage() {
  useDocumentTitle('Beranda');
  const { snapshot } = useProgress();

  return (
    <div className="space-y-8">
      <WelcomeSection
        continueTarget={snapshot.continueTarget}
        continueHref={snapshot.continueHref}
        continueLessonTitle={snapshot.continueLessonTitle}
        completedStage2Lessons={snapshot.completedStage2Lessons}
        totalStage2Lessons={snapshot.totalStage2Lessons}
        completedModules={snapshot.completedModules}
        totalModules={snapshot.totalModules}
        introducedTopics={snapshot.introducedTopics}
        totalTopics={snapshot.totalTopics}
        inProgressModules={snapshot.inProgressModules}
        notStartedModules={snapshot.notStartedModules}
        totalEstimatedMinutes={snapshot.totalEstimatedMinutes}
      />

      {/* Akses cepat halaman referensi & konteks Panasonic */}
      <section className="flex flex-wrap gap-2">
        {[
          { to: '/knowledge-check/review', label: 'Review Jawaban Salah' },
          { to: '/flashcards', label: 'Study Flashcards (60)' },
          { to: '/assessment', label: 'View Assessment' },
          { to: '/pocket-guide', label: 'Open Pocket Guide' },
        ].map((lnk) => (
          <Link
            key={lnk.to}
            to={lnk.to}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-heading transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:hover:text-blue-400"
          >
            <span>{lnk.label}</span>
            <ArrowRight className="h-3.5 w-3.5 text-muted" />
          </Link>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Link
          to="/panasonic"
          className="group flex items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-[#2563EB]/50"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-[#2563EB] dark:border-blue-900/60 dark:bg-blue-950/50 dark:text-blue-400">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-heading group-hover:text-[#2563EB] dark:group-hover:text-blue-400">
                Manufaktur Panasonic
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-body">
                Ringkasan lima tahap historis PMI, lima pengujian kualitas Panasonic
                Global, serta konteks pabrik induk Kusatsu (Jepang).
              </p>
            </div>
          </div>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-[#2563EB]" />
        </Link>

        <Link
          to="/references"
          className="group flex items-start justify-between gap-4 rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-[#06B6D4]/60"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-900/60 dark:bg-cyan-950/50 dark:text-cyan-300">
              <BookMarked className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-heading group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
                Pustaka Referensi
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-body">
                Telusuri seluruh sumber terverifikasi dengan pemisahan label Dokumentasi
                PMI, Panasonic Global, dan Teori Manufaktur Umum.
              </p>
            </div>
          </div>
          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-600" />
        </Link>
      </section>

      <LearningOverview modules={LEARNING_MODULES} />

      {/* Catatan metode belajar & hierarki sumber */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-[#2563EB] dark:text-blue-400">
            <Compass className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-heading">
              Pelacakan Progres Jujur (Local Storage)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-body">
              Pada Modul 01–04, status selesai hanya berubah ketika Anda menekan tombol{' '}
              <strong>Tandai Materi Selesai</strong>. Membuka halaman materi saja tidak
              otomatis menambah angka progres.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-surface p-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-muted text-[#06B6D4]">
            <ShieldCheck className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-heading">
              Hierarki Sumber &amp; Akurasi
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-body">
              Materi memisahkan dokumentasi akademik historis PMI (2018/2019),
              referensi resmi Panasonic Global, dan teori manufaktur umum. Tidak ada
              merek mesin, parameter kimia, atau SOP internal yang dikarang.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

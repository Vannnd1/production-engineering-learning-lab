import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookText,
  Briefcase,
  ClipboardCheck,
  FlaskConical,
  Layers,
} from 'lucide-react';
import { LearningOverview } from '../components/dashboard/LearningOverview';
import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { LEARNING_MODULES } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProgress } from '../hooks/useProgress';

const QUICK_PRACTICE = [
  {
    to: '/lab',
    title: 'Lab Interaktif',
    desc: 'Simulasi pabrik kulkas, OEE, Line Balancing & PLC',
    icon: FlaskConical,
  },
  {
    to: '/work-simulation',
    title: 'Simulasi Kerja PE',
    desc: 'Latihan harian intern: dashboard, WO & laporan',
    icon: Briefcase,
  },
  {
    to: '/flashcards',
    title: '60 Flashcards',
    desc: 'Hafalan cepat istilah teknik sebelum wawancara',
    icon: Layers,
  },
  {
    to: '/knowledge-check',
    title: 'Uji Pengetahuan',
    desc: '49 soal penalaran lapangan lintas 4 modul',
    icon: ClipboardCheck,
  },
  {
    to: '/pocket-guide',
    title: 'Pocket Guide',
    desc: 'Rumus KPI & checklist praktis siap buka',
    icon: BookText,
  },
];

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

      <LearningOverview modules={LEARNING_MODULES} />

      <section aria-labelledby="practice-tools-heading" className="space-y-3.5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="practice-tools-heading"
              className="text-xl font-bold tracking-tight text-heading"
            >
              Praktik &amp; Evaluasi Cepat
            </h2>
            <p className="mt-0.5 text-[15px] text-muted sm:text-base">
              Langsung coba hitung, simulasi, atau uji pemahaman tanpa harus membaca panjang.
            </p>
          </div>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
          >
            <span>Lihat Assessment</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {QUICK_PRACTICE.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group flex flex-col justify-between gap-3 rounded-xl border border-border-subtle bg-surface p-4 transition-colors hover:border-brand/50"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-heading transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

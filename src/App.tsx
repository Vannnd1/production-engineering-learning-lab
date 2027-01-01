import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ArrowLeft, Compass, Loader2 } from 'lucide-react';
import { EmptyState } from './components/common/EmptyState';
import { AppLayout } from './components/layout/AppLayout';
import {
  LEGACY_MODULE_SLUG_REDIRECTS,
  resolveLegacyLessonRoute,
} from './data/lessons';
import { PreferencesProvider } from './hooks/usePreferences';
import { ProgressProvider } from './hooks/useProgress';

const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const LearningPathPage = lazy(() =>
  import('./pages/LearningPathPage').then((m) => ({ default: m.LearningPathPage })),
);
const LevelPage = lazy(() =>
  import('./pages/LevelPage').then((m) => ({ default: m.LevelPage })),
);
const LessonPage = lazy(() =>
  import('./pages/LessonPage').then((m) => ({ default: m.LessonPage })),
);
const PracticeLabPage = lazy(() =>
  import('./pages/PracticeLabPage').then((m) => ({ default: m.PracticeLabPage })),
);
const AssessmentPage = lazy(() =>
  import('./pages/AssessmentPage').then((m) => ({ default: m.AssessmentPage })),
);
const LevelAssessmentPage = lazy(() =>
  import('./pages/LevelAssessmentPage').then((m) => ({
    default: m.LevelAssessmentPage,
  })),
);
const FinalAssessmentPage = lazy(() =>
  import('./pages/FinalAssessmentPage').then((m) => ({
    default: m.FinalAssessmentPage,
  })),
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })),
);
const PanasonicManufacturingPage = lazy(() =>
  import('./pages/PanasonicManufacturingPage').then((m) => ({
    default: m.PanasonicManufacturingPage,
  })),
);
const ReferenceLibraryPage = lazy(() =>
  import('./pages/ReferenceLibraryPage').then((m) => ({
    default: m.ReferenceLibraryPage,
  })),
);
const RefrigeratorProcessLabPage = lazy(() =>
  import('./pages/RefrigeratorProcessLabPage').then((m) => ({
    default: m.RefrigeratorProcessLabPage,
  })),
);
const OeeCalculatorPage = lazy(() =>
  import('./pages/OeeCalculatorPage').then((m) => ({
    default: m.OeeCalculatorPage,
  })),
);
const LineBalancingPage = lazy(() =>
  import('./pages/LineBalancingPage').then((m) => ({
    default: m.LineBalancingPage,
  })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const ProductionControlSimPage = lazy(() =>
  import('./pages/work-simulation/ProductionControlSimPage').then((m) => ({
    default: m.ProductionControlSimPage,
  })),
);
const MaintenanceSimPage = lazy(() =>
  import('./pages/work-simulation/MaintenanceSimPage').then((m) => ({
    default: m.MaintenanceSimPage,
  })),
);
const FactoryObservationSimPage = lazy(() =>
  import('./pages/work-simulation/FactoryObservationSimPage').then((m) => ({
    default: m.FactoryObservationSimPage,
  })),
);
const DailyWorkSimPage = lazy(() =>
  import('./pages/work-simulation/DailyWorkSimPage').then((m) => ({
    default: m.DailyWorkSimPage,
  })),
);
const ReportingSimPage = lazy(() =>
  import('./pages/work-simulation/ReportingSimPage').then((m) => ({
    default: m.ReportingSimPage,
  })),
);
const ProductionDataSandboxPage = lazy(() =>
  import('./pages/advanced-lab/ProductionDataSandboxPage').then((m) => ({
    default: m.ProductionDataSandboxPage,
  })),
);
const ConveyorPlcSimPage = lazy(() =>
  import('./pages/advanced-lab/ConveyorPlcSimPage').then((m) => ({
    default: m.ConveyorPlcSimPage,
  })),
);
const TroubleshootingLabPage = lazy(() =>
  import('./pages/advanced-lab/TroubleshootingLabPage').then((m) => ({
    default: m.TroubleshootingLabPage,
  })),
);
const CapstoneMissionPage = lazy(() =>
  import('./pages/advanced-lab/CapstoneMissionPage').then((m) => ({
    default: m.CapstoneMissionPage,
  })),
);
const FlashcardsPage = lazy(() =>
  import('./pages/FlashcardsPage').then((m) => ({ default: m.FlashcardsPage })),
);
const WrongAnswerReviewPage = lazy(() =>
  import('./pages/WrongAnswerReviewPage').then((m) => ({
    default: m.WrongAnswerReviewPage,
  })),
);
const PocketGuidePage = lazy(() =>
  import('./pages/PocketGuidePage').then((m) => ({ default: m.PocketGuidePage })),
);
const ImprovementSimulatorPage = lazy(() =>
  import('./pages/ImprovementSimulatorPage').then((m) => ({
    default: m.ImprovementSimulatorPage,
  })),
);

function LegacyModuleRedirect() {
  const { slug = '', lessonId } = useParams<{ slug: string; lessonId?: string }>();
  if (lessonId) {
    return <Navigate to={resolveLegacyLessonRoute(lessonId)} replace />;
  }
  const target = LEGACY_MODULE_SLUG_REDIRECTS[slug] ?? '/learn';
  return <Navigate to={target} replace />;
}

function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[260px] items-center justify-center gap-2.5 text-sm text-muted"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-4.5 w-4.5 animate-spin text-brand" />
      <span>Memuat halaman…</span>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="py-10">
      <EmptyState
        icon={Compass}
        title="Halaman tidak ditemukan"
        description="Alamat halaman yang diminta tidak tersedia di Production Engineering Learning Lab."
        action={
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover dark:text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Dashboard
          </Link>
        }
      />
    </div>
  );
}

export function App() {
  return (
    <PreferencesProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route element={<AppLayout />}>
                {/* Primary 6 Navigation Sections */}
                <Route index element={<DashboardPage />} />
                <Route path="learn" element={<LearningPathPage />} />
                <Route path="learn/:levelSlug" element={<LevelPage />} />
                <Route path="learn/:levelSlug/:lessonId" element={<LessonPage />} />
                <Route path="practice" element={<PracticeLabPage />} />
                <Route path="assessment" element={<AssessmentPage />} />
                <Route
                  path="assessment/level/:levelSlug"
                  element={<LevelAssessmentPage />}
                />
                <Route path="assessment/final" element={<FinalAssessmentPage />} />
                <Route path="pocket-guide" element={<PocketGuidePage />} />
                <Route path="resources" element={<ResourcesPage />} />

                {/* Preserved Practice Labs & Simulations */}
                <Route
                  path="interactive-lab/refrigerator-process"
                  element={<RefrigeratorProcessLabPage />}
                />
                <Route
                  path="interactive-lab/oee-calculator"
                  element={<OeeCalculatorPage />}
                />
                <Route
                  path="interactive-lab/line-balancing"
                  element={<LineBalancingPage />}
                />
                <Route
                  path="interactive-lab/production-data-sandbox"
                  element={<ProductionDataSandboxPage />}
                />
                <Route
                  path="interactive-lab/conveyor-plc"
                  element={<ConveyorPlcSimPage />}
                />
                <Route
                  path="interactive-lab/troubleshooting"
                  element={<TroubleshootingLabPage />}
                />
                <Route
                  path="interactive-lab/capstone-mission"
                  element={<CapstoneMissionPage />}
                />
                <Route
                  path="improvement-simulator"
                  element={<ImprovementSimulatorPage />}
                />
                <Route
                  path="work-simulation/dashboard"
                  element={<ProductionControlSimPage />}
                />
                <Route
                  path="work-simulation/maintenance"
                  element={<MaintenanceSimPage />}
                />
                <Route
                  path="work-simulation/factory-observation"
                  element={<FactoryObservationSimPage />}
                />
                <Route
                  path="work-simulation/daily-work"
                  element={<DailyWorkSimPage />}
                />
                <Route
                  path="work-simulation/reporting"
                  element={<ReportingSimPage />}
                />

                {/* Preserved Study & Resource Tools */}
                <Route path="flashcards" element={<FlashcardsPage />} />
                <Route
                  path="knowledge-check/review"
                  element={<WrongAnswerReviewPage />}
                />
                <Route path="panasonic" element={<PanasonicManufacturingPage />} />
                <Route path="references" element={<ReferenceLibraryPage />} />
                <Route path="settings" element={<SettingsPage />} />

                {/* Legacy Redirects */}
                <Route path="modules" element={<Navigate to="/learn" replace />} />
                <Route path="modules/:slug" element={<LegacyModuleRedirect />} />
                <Route
                  path="modules/:slug/:lessonId"
                  element={<LegacyModuleRedirect />}
                />
                <Route path="lab" element={<Navigate to="/practice" replace />} />
                <Route
                  path="work-simulation"
                  element={<Navigate to="/practice" replace />}
                />
                <Route
                  path="knowledge-check"
                  element={<Navigate to="/assessment" replace />}
                />
                <Route path="progress" element={<Navigate to="/" replace />} />
                <Route
                  path="achievement-summary"
                  element={<Navigate to="/" replace />}
                />

                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ProgressProvider>
    </PreferencesProvider>
  );
}

export default App;

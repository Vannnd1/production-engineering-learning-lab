import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft, Compass, Loader2 } from 'lucide-react';
import { EmptyState } from './components/common/EmptyState';
import { AppLayout } from './components/layout/AppLayout';
import { PreferencesProvider } from './hooks/usePreferences';
import { ProgressProvider } from './hooks/useProgress';

const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const LearningModulesPage = lazy(() =>
  import('./pages/LearningModulesPage').then((m) => ({
    default: m.LearningModulesPage,
  })),
);
const ModuleDetailPage = lazy(() =>
  import('./pages/ModuleDetailPage').then((m) => ({ default: m.ModuleDetailPage })),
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
const InteractiveLabPage = lazy(() =>
  import('./pages/InteractiveLabPage').then((m) => ({
    default: m.InteractiveLabPage,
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
const KnowledgeCheckPage = lazy(() =>
  import('./pages/KnowledgeCheckPage').then((m) => ({
    default: m.KnowledgeCheckPage,
  })),
);
const LearningProgressPage = lazy(() =>
  import('./pages/LearningProgressPage').then((m) => ({
    default: m.LearningProgressPage,
  })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);
const WorkSimulationHubPage = lazy(() =>
  import('./pages/work-simulation/WorkSimulationHubPage').then((m) => ({
    default: m.WorkSimulationHubPage,
  })),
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
const AssessmentDashboardPage = lazy(() =>
  import('./pages/AssessmentDashboardPage').then((m) => ({
    default: m.AssessmentDashboardPage,
  })),
);
const PocketGuidePage = lazy(() =>
  import('./pages/PocketGuidePage').then((m) => ({ default: m.PocketGuidePage })),
);
const AchievementSummaryPage = lazy(() =>
  import('./pages/AchievementSummaryPage').then((m) => ({
    default: m.AchievementSummaryPage,
  })),
);
const ImprovementSimulatorPage = lazy(() =>
  import('./pages/ImprovementSimulatorPage').then((m) => ({
    default: m.ImprovementSimulatorPage,
  })),
);

function RouteLoadingFallback() {
  return (
    <div
      className="flex min-h-[260px] items-center justify-center gap-2.5 text-sm text-muted"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-4.5 w-4.5 animate-spin text-[#2563EB]" />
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
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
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
                <Route index element={<DashboardPage />} />
                <Route path="modules" element={<LearningModulesPage />} />
                <Route path="modules/:slug" element={<ModuleDetailPage />} />
                <Route path="modules/:slug/:lessonId" element={<ModuleDetailPage />} />
                <Route path="panasonic" element={<PanasonicManufacturingPage />} />
                <Route path="references" element={<ReferenceLibraryPage />} />
                <Route path="lab" element={<InteractiveLabPage />} />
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
                <Route path="knowledge-check" element={<KnowledgeCheckPage />} />
                <Route
                  path="knowledge-check/review"
                  element={<WrongAnswerReviewPage />}
                />
                <Route path="flashcards" element={<FlashcardsPage />} />
                <Route path="assessment" element={<AssessmentDashboardPage />} />
                <Route path="pocket-guide" element={<PocketGuidePage />} />
                <Route
                  path="achievement-summary"
                  element={<AchievementSummaryPage />}
                />
                <Route
                  path="improvement-simulator"
                  element={<ImprovementSimulatorPage />}
                />
                <Route path="work-simulation" element={<WorkSimulationHubPage />} />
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
                <Route path="progress" element={<LearningProgressPage />} />
                <Route path="settings" element={<SettingsPage />} />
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

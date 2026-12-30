export type ModuleStatus = 'completed' | 'in_progress' | 'not_started';

export type LessonStatus = 'completed' | 'introduced' | 'in_progress' | 'planned';

export type ThemeMode = 'light' | 'dark' | 'system';

export type ModulesViewMode = 'grid' | 'list';

export type SchematicVariant =
  | 'manufacturing'
  | 'automation'
  | 'metrics'
  | 'maintenance';

export type SourceCategory =
  | 'PMI Documentation'
  | 'Panasonic Global'
  | 'General Manufacturing Theory'
  | 'Academic Research'
  | 'Technical Documentation';

export type DiagramKey =
  | 'pmi-flow'
  | 'refrigeration-cycle'
  | 'fridge-components'
  | 'inner-liner-thermoforming'
  | 'vacuum-forming'
  | 'liner-assembly'
  | 'sheet-metal'
  | 'cabinet-cross-section'
  | 'pu-foaming'
  | 'door-assembly'
  | 'final-assembly'
  | 'quality-testing'
  | 'packing-flow'
  // Module 02 — Industrial Machines & Automation
  | 'machine-anatomy'
  | 'machine-classification'
  | 'power-transmission'
  | 'electric-motor'
  | 'pneumatic-system'
  | 'hydraulic-system'
  | 'sensors-actuators'
  | 'plc-scan-cycle'
  | 'hmi-monitoring'
  | 'automation-layers'
  | 'machine-safety'
  | 'troubleshooting-compare'
  // Module 03 — Production Engineering Fundamentals
  | 'pe-sqcd'
  | 'production-flow-wip'
  | 'productivity-efficiency'
  | 'cycle-takt-lead'
  | 'capacity-utilization'
  | 'downtime-timeline'
  | 'bottleneck-conveyor'
  | 'line-balancing-visual'
  | 'oee-dashboard'
  | 'kpi-map'
  | 'fishbone-pareto'
  | 'kaizen-pdca'
  // Module 04 — Production Control & Maintenance
  | 'production-control-cycle'
  | 'production-gantt'
  | 'production-monitoring-board'
  | 'production-control-dashboard'
  | 'data-collection-flow'
  | 'maintenance-strategy'
  | 'preventive-maintenance-map'
  | 'corrective-maintenance-flow'
  | 'maintenance-schedule-wo'
  | 'work-order-lifecycle'
  | 'mtbf-mttr-timeline'
  | 'maintenance-documentation-flow'
  | 'loto-concept';

export interface ReferenceSource {
  id: string;
  title: string;
  publisher: string;
  author?: string;
  year?: string;
  category: SourceCategory;
  url?: string;
  description: string;
  relatedLessonIds: string[];
  scopeNote?: string;
}

export interface GlossaryTerm {
  term: string;
  idMeaning: string;
  example: string;
}

export interface ExplanationBlock {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
}

export interface WorkflowStep {
  step: string;
  title: string;
  input: string;
  process: string;
  output: string;
  note?: string;
}

export interface MachineDetail {
  name: string;
  function: string;
  principle: string;
  components: string[];
  inputOutput: string;
  considerations: string;
}

export interface DefectItem {
  name: string;
  appearance: string;
  causes: string;
  impact: string;
  inspection: string;
  prevention: string;
  sourceLabel: SourceCategory;
}

export interface CauseEffectItem {
  condition: string;
  effect: string;
  detection: string;
  peAnalysis: string;
}

export interface LessonContent {
  lessonId: string;
  sourceLabels: SourceCategory[];
  sourceIds: string[];
  diagramKey: DiagramKey;
  diagramCaption: string;
  secondaryDiagramKey?: DiagramKey;
  secondaryDiagramCaption?: string;
  objectives: string[];
  introduction: string[];
  glossary: GlossaryTerm[];
  technicalExplanation: ExplanationBlock[];
  workflow: WorkflowStep[];
  machines: MachineDetail[];
  panasonicContext: {
    pmiNote?: string;
    globalNote?: string;
    generalNote: string;
    limitationNote?: string;
  };
  defects: DefectItem[];
  causeEffectAnalysis?: CauseEffectItem[];
  productionEngineering: {
    summary: string;
    coreQuestions?: {
      howItWorks: string;
      potentialIssues: string;
      howPeEvaluates: string;
    };
    pillars: { label: string; insight: string }[];
    scenario: {
      title: string;
      situation: string;
      steps: string[];
    };
  };
  takeaways: string[];
  knowledgePreview: {
    question: string;
    hint: string;
    kind?: 'Sebab–Akibat' | 'Skenario PE' | 'Diagnosis';
  }[];
}

export interface LearningModule {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  overview: string;
  estimatedMinutes: number;
  topicCount: number;
  status: ModuleStatus;
  /** Distinguishes initial exposure from full mastery. */
  isInitiallyStudied: boolean;
  /** True when the module contains full Stage 2 lesson articles. */
  hasFullContent?: boolean;
  statusNote: string;
  schematic: SchematicVariant;
  category: string;
  learningObjectives: string[];
  topics: string[];
  scopeNote: {
    general: string;
    companySpecific: string;
  };
}

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  code: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  status: LessonStatus;
  stageTag: 'Stage 1 · Initial Pass' | 'Stage 2 · Full Lesson' | 'Stage 2 · Planned Lesson';
  keyConcepts: string[];
  sourceLabels?: SourceCategory[];
}

export interface ModuleProgressSummary {
  moduleId: string;
  moduleNumber: string;
  shortTitle: string;
  totalTopics: number;
  completedCount: number;
  introducedCount: number;
  inProgressCount: number;
  plannedCount: number;
  status: ModuleStatus;
  isInitiallyStudied: boolean;
  /** Percentage of completed lessons (Stage 2) or initial exposure (Stage 1). */
  exposurePercent: number;
  hasFullContent: boolean;
}

export interface UserPreferences {
  theme: ThemeMode;
  sidebarCollapsed: boolean;
  modulesViewMode: ModulesViewMode;
}

export interface LabPreviewItem {
  id: string;
  code: string;
  title: string;
  description: string;
  relatedModules: string[];
  plannedCapabilities: string[];
  stageLabel: string;
  kind: 'conveyor' | 'plc' | 'line' | 'oee';
}

export interface KnowledgeFormatItem {
  id: string;
  title: string;
  description: string;
  examples: string[];
  plannedCountLabel: string;
  iconKey: 'quiz' | 'flashcards' | 'cases';
}

export interface ProgressStorageSchema {
  version: 2;
  updatedAt: string | null;
  completedLessonIds: string[];
  lastAccessedLessonId: string | null;
  lastAccessedModuleSlug: string | null;
}

export type ModuleStatus = 'completed' | 'in_progress' | 'not_started';

export type LevelId =
  | 'level-0'
  | 'level-1'
  | 'level-2'
  | 'level-3'
  | 'level-4'
  | 'level-5';

export type LessonType =
  | 'conceptual'
  | 'technical'
  | 'calculation'
  | 'process'
  | 'workplace';

export type LessonProgressStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'needs_review';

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
  // Level 0 — Roadmap
  | 'learning-roadmap'
  // Module 01 / Level 1 — Refrigerator Manufacturing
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
  // Module 02 / Level 2 — Industrial Machines & Automation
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
  // Module 03 / Level 3 — Production Engineering Fundamentals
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
  // Module 04 / Level 4 — Production Control & Maintenance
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

export interface QualityCheckpoint {
  stage: string;
  check: string;
  standard: string;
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

export interface VisualGalleryItem {
  key: DiagramKey;
  label: string;
  caption: string;
}

export interface LessonAnalogy {
  title: string;
  text: string;
}

export interface RelatedLabLink {
  label: string;
  to: string;
  description: string;
}

export interface FormulaItem {
  name: string;
  expression: string;
  variables: string[];
  unitNote?: string;
}

export interface WorkedExample {
  title: string;
  given: string[];
  steps: string[];
  result: string;
  calculatorLink?: {
    label: string;
    to: string;
  };
}

export type InlineCalculatorKind = 'oee' | 'ct-tt-lt' | 'productivity' | 'mtbf-mttr';

export interface PracticeChoiceOption {
  id: string;
  label: string;
  feedback: string;
}

export interface PracticeStepChoice {
  kind: 'choice';
  id: string;
  prompt: string;
  hint?: string;
  options: PracticeChoiceOption[];
  correctOptionId: string;
}

export interface PracticeStepNumeric {
  kind: 'numeric';
  id: string;
  prompt: string;
  answer: number;
  tolerance: number;
  unit: string;
  hint?: string;
  solution: string[];
}

export type WorkplaceSimKey =
  | 'dashboard'
  | 'maintenance'
  | 'observation'
  | 'dailyWork'
  | 'reporting'
  | 'improvement';

export interface PracticeStepConfirm {
  kind: 'confirm';
  id: string;
  prompt: string;
  simulationRoute: string;
  simulationLabel: string;
  simulationKey?: WorkplaceSimKey;
  checklist: string[];
  reflectionPrompt: string;
}

export type PracticeStep =
  | PracticeStepChoice
  | PracticeStepNumeric
  | PracticeStepConfirm;

export interface GuidedPractice {
  title: string;
  instruction: string;
  steps: PracticeStep[];
}

export interface LessonContent {
  lessonId: string;
  lessonType: LessonType;
  sourceLabels: SourceCategory[];
  sourceIds: string[];
  diagramKey: DiagramKey;
  diagramCaption: string;
  secondaryDiagramKey?: DiagramKey;
  secondaryDiagramCaption?: string;
  visualGallery?: VisualGalleryItem[];
  tldr?: string[];
  analogy?: LessonAnalogy;
  relatedLab?: RelatedLabLink;
  objectives: string[];
  introduction: string[];
  glossary: GlossaryTerm[];
  technicalExplanation: ExplanationBlock[];
  workflow: WorkflowStep[];
  qualityCheckpoints?: QualityCheckpoint[];
  machines: MachineDetail[];
  formulas?: FormulaItem[];
  workedExample?: WorkedExample;
  inlineCalculator?: InlineCalculatorKind;
  industrialApplication?: string[];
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
  guidedPractice: GuidedPractice;
  takeaways: string[];
  knowledgePreview?: {
    question: string;
    hint: string;
    kind?:
      | 'Sebab–Akibat'
      | 'Skenario PE'
      | 'Diagnosis'
      | 'Pemahaman Konsep'
      | 'Interpretasi Data';
  }[];
}

export interface LearningLevel {
  id: LevelId;
  number: 0 | 1 | 2 | 3 | 4 | 5;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  prerequisiteLevelIds: LevelId[];
  hasLevelAssessment: boolean;
}

export interface Lesson {
  id: string;
  levelId: LevelId;
  /** Legacy compatibility field used only during transitional refactor. */
  moduleId?: string;
  order: number;
  code: string;
  title: string;
  summary: string;
  lessonType: LessonType;
  estimatedMinutes: number;
  prerequisiteIds: string[];
  keyConcepts: string[];
  practiceIds?: string[];
  sourceLabels?: SourceCategory[];
  isBacklog?: boolean;
  /** Legacy compatibility fields kept optional until cleanup finishes. */
  status?: LessonStatus;
  stageTag?: 'Stage 1 · Initial Pass' | 'Stage 2 · Full Lesson' | 'Stage 2 · Planned Lesson';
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
  isInitiallyStudied: boolean;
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
  version: 2 | 3;
  updatedAt: string | null;
  completedLessonIds: string[];
  lastAccessedLessonId: string | null;
  lastAccessedModuleSlug: string | null;
}

export interface BacklogItem {
  id: string;
  levelId: LevelId;
  lessonId?: string;
  priority: 'P0' | 'P1' | 'P2';
  title: string;
  description: string;
  reason: string;
}

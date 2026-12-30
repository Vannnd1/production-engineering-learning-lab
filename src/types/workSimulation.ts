export type WorkSimModuleKey =
  | 'dashboard'
  | 'maintenance'
  | 'observation'
  | 'dailyWork'
  | 'reporting';

export type WorkSimStatus = 'not_started' | 'in_progress' | 'completed';

export interface RubricScores {
  problemIdentification: number;
  dataCollection: number;
  analysis: number;
  followUp: number;
  authorityBoundary: number;
}

export interface DecisionOption {
  id: 'A' | 'B' | 'C' | 'D';
  label: string;
  isBest: boolean;
  feedback: string;
  rubric: RubricScores;
}

export interface SimulationQuestion {
  id: string;
  prompt: string;
  contextHint?: string;
  options: DecisionOption[];
  bestExplanation: string;
}

export interface WorkSimFollowUpNote {
  id: string;
  createdAt: string;
  author: string;
  text: string;
  simulatedStatus?: string;
}

export interface WorkOrderOverride {
  status?: MaintenanceStatus;
  notes: WorkSimFollowUpNote[];
  lastUpdate?: string;
}

export interface WorkSimProgressSchema {
  version: 1;
  updatedAt: string | null;
  visitedModules: WorkSimModuleKey[];
  completedModules: WorkSimModuleKey[];
  answeredQuestions: Record<
    string,
    {
      optionId: 'A' | 'B' | 'C' | 'D';
      isBest: boolean;
      rubric: RubricScores;
    }
  >;
  workOrderOverrides: Record<string, WorkOrderOverride>;
  submittedReportTemplates: string[];
  reportDrafts: Record<string, Record<string, string>>;
}

// --- Module A: Production Control Dashboard ---
export type ShiftKey = 'shift_a' | 'shift_b' | 'all_day';

export interface HourlyPoint {
  hour: string;
  target: number;
  actual: number;
  downtimeMin: number;
}

export interface NamedMetric {
  name: string;
  value: number;
}

export interface ShiftDataset {
  label: string;
  dateLabel: string;
  target: number;
  actual: number;
  defect: number;
  downtimeMin: number;
  cycleTimeSec: number | null;
  plannedProductionTimeMin: number | null;
  idealCycleTimeSec: number | null;
  hourly: HourlyPoint[];
  downtimeBreakdown: NamedMetric[];
  defectBreakdown: NamedMetric[];
}

export interface ProductionScenario {
  id: 'below-target' | 'high-downtime' | 'high-defect';
  code: string;
  title: string;
  badge: string;
  initialCondition: string;
  problemSummary: string;
  abnormalIndicators: string[];
  extraDataAvailable: {
    label: string;
    detail: string;
  }[];
  shifts: Record<ShiftKey, ShiftDataset>;
  question: SimulationQuestion;
}

// --- Module B: System Maintenance ---
export type MaintenanceType = 'PM' | 'CM' | 'BM';
export type MaintenanceStatus =
  | 'Open'
  | 'Initial Review'
  | 'In Progress'
  | 'Verification'
  | 'Completed';
export type MaintenancePriority = 'High' | 'Medium' | 'Low';

export interface WorkOrder {
  id: string;
  equipment: string;
  lineArea: string;
  problemDescription: string;
  type: MaintenanceType;
  priority: MaintenancePriority;
  requestDate: string;
  dueDate: string;
  assignedDept: string;
  status: MaintenanceStatus;
  lastUpdate: string;
  isOverdue: boolean;
  initialNotes: WorkSimFollowUpNote[];
  checkItems: string[];
}

// --- Module C: Factory Observation ---
export interface ObservationScenario {
  id: string;
  code: string;
  title: string;
  zoneId: 'conveyor' | 'buffer' | 'assembly' | 'inspection';
  zoneLabel: string;
  areaCondition: string;
  eventDescription: string;
  observableIndicators: string[];
  dataToCollect: string[];
  possibleCauses: string[];
  discussionPrompt: string;
  question: SimulationQuestion;
}

// --- Module D: Daily Work ---
export interface DailyWorkflowStep {
  step: number;
  title: string;
  timeRange: string;
  summary: string;
  internBoundary: string;
}

export interface DailyScenario {
  id: string;
  code: string;
  title: string;
  timeSlot: string;
  situation: string;
  taskSteps: string[];
  question: SimulationQuestion;
}

// --- Module E: Reporting ---
export type ReportTemplateKey =
  | 'daily-activity'
  | 'production-observation'
  | 'maintenance-followup'
  | 'performance-summary';

export interface ReportField {
  key: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
  required?: boolean;
  sampleValue: string;
}

export interface ReportTemplate {
  key: ReportTemplateKey;
  code: string;
  title: string;
  description: string;
  fields: ReportField[];
}

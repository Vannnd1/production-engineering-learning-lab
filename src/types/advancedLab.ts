export type AdvancedLabKey = 'lab05' | 'lab06' | 'lab07' | 'lab08';

export interface CapstoneDecision {
  stepId: string;
  selectedOptionId: string;
  score: number;
  maxScore: number;
  isOptimal: boolean;
  label: string;
  feedback: string;
}

export interface CapstoneState {
  currentStep: number; // 1..7
  unlockedStep: number; // 1..7
  decisions: Record<string, CapstoneDecision>;
  reportFields: {
    problemStatement: string;
    evidence: string;
    possibleCauses: string;
    verification: string;
    followUp: string;
  };
  completedAt: string | null;
}

export interface TroubleshootingProgress {
  selectedIndicators: string[];
  revealedExtra: boolean;
  selectedCauseId: string | null;
  selectedActionId: string | null;
  completed: boolean;
  score: number;
}

export interface AdvancedLabStorageSchema {
  version: 1;
  updatedAt: string | null;
  visitedLabs: AdvancedLabKey[];
  completedLabs: AdvancedLabKey[];
  selectedSandboxPresetId: string | null;
  troubleshooting: Record<string, TroubleshootingProgress>;
  capstone: CapstoneState;
}

export interface SandboxInput {
  label: string;
  shift: string;
  target: number;
  actual: number;
  goodOutput: number | null;
  defect: number;
  downtimeMin: number;
  plannedProductionTimeMin: number | null;
  idealCycleTimeSec: number | null;
  totalProductionTimeMin: number | null;
  downtimeDetails?: { name: string; value: number }[];
  defectDetails?: { name: string; value: number }[];
  trend?: { period: string; target: number; actual: number }[];
}

export interface SandboxPreset {
  id: string;
  title: string;
  badge: string;
  description: string;
  data: SandboxInput;
}

export type AnalysisMethod =
  | '5 Whys'
  | 'Fishbone Diagram'
  | 'Pareto Analysis'
  | 'Cause and Effect'
  | 'Basic Data Comparison';

export interface TroubleshootingOption {
  id: string;
  label: string;
  isBest: boolean;
  feedback: string;
  points: number;
}

export interface TroubleshootingCase {
  id: string;
  code: string;
  title: string;
  method: AnalysisMethod;
  methodSummary: string;
  methodExample: string[];
  caseDescription: string;
  initialSymptoms: string[];
  availableData: { key: string; label: string; value: string; isKeyClue: boolean }[];
  productionContext: string;
  additionalInformation: string[];
  investigationSteps: string[];
  causeOptions: TroubleshootingOption[];
  actionOptions: TroubleshootingOption[];
  analysisSummary: string;
  recommendedFollowUp: string[];
  finalExplanation: string;
  relatedLessonLinks: { label: string; to: string }[];
}

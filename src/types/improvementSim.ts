export type ImpScenarioId =
  | 'imp-bottleneck'
  | 'imp-downtime'
  | 'imp-defect'
  | 'imp-wip'
  | 'imp-achievement';

export type SimMode = 'guided' | 'challenge';

export type RcaMethod =
  | '5 Whys'
  | 'Fishbone Diagram'
  | 'Pareto Analysis'
  | 'Cycle Time Analysis';

export interface ImpKpiItem {
  key: string;
  label: string;
  unit: string;
  value: number | null;
  higherIsBetter: boolean;
}

export interface ImpOption {
  id: string;
  label: string;
  isOptimal: boolean;
  score: number;
  feedback: string;
  missedConsideration?: string;
}

export interface ImpProposal {
  id: string;
  title: string;
  expectedBenefit: string;
  potentialRisk: string;
  resourceRequirement: string;
  complexity: 'Rendah' | 'Sedang' | 'Tinggi';
  safetyConsideration: string;
  score: number;
  safetyAuthorityScore: number;
  isRecommended: boolean;
  feedback: string;
  /** Effect modifiers applied deterministically during simulation */
  effectTag: 'balanced' | 'speed_only' | 'skip_maint' | 'extreme_cut' | 'do_nothing';
}

export interface ImpScenarioData {
  id: ImpScenarioId;
  code: string;
  title: string;
  difficulty: 'Dasar' | 'Menengah' | 'Lanjut';
  estimatedMinutes: number;
  shortDescription: string;
  guidedHint: string;
  processDescription: string;
  initialCondition: string;
  observedIssue: string;
  problemOptions: ImpOption[];
  dataTabs: {
    production: { headers: string[]; rows: string[][] };
    machine: { headers: string[]; rows: string[][] };
    quality: { headers: string[]; rows: string[][] };
    process: { headers: string[]; rows: string[][] };
  };
  bestRcaMethod: RcaMethod;
  rcaHint: string;
  rootCauseOptions: ImpOption[];
  proposals: ImpProposal[];
  defaultParams: Record<string, number>;
  relatedLinks: { label: string; to: string }[];
  tradeOffLesson: string;
}

export interface ImpWeightedScores {
  problemIdentification: number; // 15%
  dataAnalysis: number; // 20%
  rootCauseAnalysis: number; // 20%
  improvementSelection: number; // 20%
  kpiEvaluation: number; // 15%
  safetyAuthority: number; // 10%
  total: number;
}

export interface ImpScenarioResultRecord {
  scenarioId: ImpScenarioId;
  mode: SimMode;
  completedAt: string;
  lastStep: number;
  totalScore: number;
  scores: ImpWeightedScores;
  selectedProposalTitle: string;
  beforeKpis: ImpKpiItem[];
  afterKpis: ImpKpiItem[];
}

export interface ImpStorageSchema {
  version: 1;
  updatedAt: string | null;
  completedScenarios: ImpScenarioId[];
  lastCompletedStep: Partial<Record<ImpScenarioId, number>>;
  bestScores: Partial<Record<ImpScenarioId, number>>;
  history: ImpScenarioResultRecord[];
}

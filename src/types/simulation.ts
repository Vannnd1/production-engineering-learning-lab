import type { DiagramKey, SourceCategory } from './learning';

export type ProcessBranch = 'shared' | 'plastic' | 'metal' | 'assembly';

export interface ProcessStep {
  stepNumber: number;
  title: string;
  physicalAction: string;
  materialState: string;
  keyCheck: string;
}

export interface SimulationStage {
  id: string;
  order: number;
  code: string;
  title: string;
  shortTitle: string;
  branch: ProcessBranch;
  branchLabel: string;
  pmiHistoricalStage: string;
  sourceLabels: SourceCategory[];
  purpose: string;
  input: string[];
  output: string[];
  transformation: {
    before: string;
    process: string;
    after: string;
  };
  transitionNote: string;
  upstreamIds: string[];
  downstreamIds: string[];
  mainActivities: string[];
  equipment: { name: string; role: string }[];
  qualityCheckpoints: string[];
  potentialDefects: { name: string; impact: string }[];
  steps: ProcessStep[];
  relatedLesson?: {
    id: string;
    code: string;
    title: string;
    path: string;
  };
  reusableDiagramKey?: DiagramKey;
  reusableDiagramCaption?: string;
  peInsight: {
    whatToObserve: string[];
    potentialProblems: string[];
    evaluationData: string[];
    relevantIndicators: string[];
    internTakeaway: string;
    hypotheticalExample: {
      title: string;
      description: string;
      safeAction: string;
    };
  };
}

export interface SimulationQuizQuestion {
  id: string;
  category:
    | 'Identifikasi Proses'
    | 'Input / Output'
    | 'Relasi Cabang'
    | 'Penalaran Cacat'
    | 'Observasi PE';
  question: string;
  termNote: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
}

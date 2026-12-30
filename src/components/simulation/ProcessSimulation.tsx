import { useCallback, useEffect, useState } from 'react';
import type {
  SimulationQuizQuestion,
  SimulationStage,
} from '../../types/simulation';
import { ProcessFlowDiagram } from './ProcessFlowDiagram';
import { ProcessStageDetail } from './ProcessStageDetail';
import { ProcessStageSelector } from './ProcessStageSelector';
import { SimulationControls } from './SimulationControls';
import { SimulationKnowledgeCheck } from './SimulationKnowledgeCheck';

const SIMULATION_STORAGE_KEY = 'pe-lab:simulation-fridge:v1';

interface SimulationState {
  selectedStageId: string;
  visitedStageIds: string[];
}

function readSimulationState(defaultStageId: string): SimulationState {
  try {
    const raw = window.localStorage.getItem(SIMULATION_STORAGE_KEY);
    if (!raw) {
      return { selectedStageId: defaultStageId, visitedStageIds: [defaultStageId] };
    }
    const parsed = JSON.parse(raw) as Partial<SimulationState>;
    const selectedStageId =
      typeof parsed.selectedStageId === 'string'
        ? parsed.selectedStageId
        : defaultStageId;
    const visitedStageIds = Array.isArray(parsed.visitedStageIds)
      ? parsed.visitedStageIds.filter((id): id is string => typeof id === 'string')
      : [selectedStageId];
    return {
      selectedStageId,
      visitedStageIds: Array.from(new Set([...visitedStageIds, selectedStageId])),
    };
  } catch {
    return { selectedStageId: defaultStageId, visitedStageIds: [defaultStageId] };
  }
}

interface ProcessSimulationProps {
  stages: SimulationStage[];
  quizQuestions: SimulationQuizQuestion[];
}

export function ProcessSimulation({
  stages,
  quizQuestions,
}: ProcessSimulationProps) {
  const defaultStageId = stages[0]?.id ?? 'raw-material';
  const [simState, setSimState] = useState<SimulationState>(() =>
    readSimulationState(defaultStageId),
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const selectedIndex = Math.max(
    0,
    stages.findIndex((s) => s.id === simState.selectedStageId),
  );
  const activeStage = stages[selectedIndex] ?? stages[0];

  // Keep simulation exploration state strictly separate from Module 01 lesson progress.
  useEffect(() => {
    try {
      window.localStorage.setItem(SIMULATION_STORAGE_KEY, JSON.stringify(simState));
    } catch {
      // Ignore storage errors gracefully.
    }
  }, [simState]);

  const selectStage = useCallback((stageId: string, pause = false) => {
    setSimState((prev) => ({
      selectedStageId: stageId,
      visitedStageIds: prev.visitedStageIds.includes(stageId)
        ? prev.visitedStageIds
        : [...prev.visitedStageIds, stageId],
    }));
    setStepIndex(0);
    if (pause) setIsPlaying(false);
  }, []);

  // Deterministic autoplay stepping through stages 1 -> 10.
  useEffect(() => {
    if (!isPlaying) return;
    if (selectedIndex >= stages.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      const nextStage = stages[selectedIndex + 1];
      if (nextStage) {
        selectStage(nextStage.id, false);
      } else {
        setIsPlaying(false);
      }
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [isPlaying, selectedIndex, stages, selectStage]);

  const handleStartOrTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (selectedIndex >= stages.length - 1) {
      selectStage(defaultStageId, false);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (selectedIndex > 0) {
      selectStage(stages[selectedIndex - 1].id, true);
    }
  };

  const handleNext = () => {
    if (selectedIndex < stages.length - 1) {
      selectStage(stages[selectedIndex + 1].id, true);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
    setSimState({
      selectedStageId: defaultStageId,
      visitedStageIds: [defaultStageId],
    });
  };

  return (
    <div className="space-y-6">
      <SimulationControls
        currentOrder={activeStage.order}
        totalStages={stages.length}
        visitedCount={simState.visitedStageIds.length}
        isPlaying={isPlaying}
        transitionNote={activeStage.transitionNote}
        onStartOrTogglePlay={handleStartOrTogglePlay}
        onPrev={handlePrev}
        onNext={handleNext}
        onReset={handleReset}
      />

      <ProcessFlowDiagram
        stages={stages}
        selectedStageId={activeStage.id}
        visitedStageIds={simState.visitedStageIds}
        onSelectStage={(id) => selectStage(id, true)}
      />

      <ProcessStageSelector
        stages={stages}
        selectedStageId={activeStage.id}
        visitedStageIds={simState.visitedStageIds}
        onSelectStage={(id) => selectStage(id, true)}
      />

      <ProcessStageDetail
        stage={activeStage}
        allStages={stages}
        stepIndex={stepIndex}
        onChangeStep={setStepIndex}
        onSelectStage={(id) => selectStage(id, true)}
      />

      <SimulationKnowledgeCheck questions={quizQuestions} />
    </div>
  );
}

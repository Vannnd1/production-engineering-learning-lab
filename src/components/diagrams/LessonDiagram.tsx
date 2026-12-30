import type { DiagramKey } from '../../types/learning';
import {
  CabinetCrossSectionDiagram,
  DoorAssemblyDiagram,
  FinalAssemblyDiagram,
  PackingFlowDiagram,
  PuFoamingDiagram,
  QualityTestingDiagram,
} from './AssemblyDiagrams';
import {
  HydraulicSystemDiagram,
  PneumaticSystemDiagram,
  PowerTransmissionDiagram,
  SensorsActuatorsDiagram,
} from './AutomationDiagramsA';
import {
  HmiMonitoringDiagram,
  MachineSafetyDiagram,
  PlcScanCycleDiagram,
} from './AutomationDiagramsB';
import {
  LotoConceptDiagram,
  ProductionControlCycleDiagram,
  WorkOrderLifecycleDiagram,
} from './MaintenanceDiagrams';
import {
  FridgeComponentsDiagram,
  LinerAssemblyDiagram,
  PmiFlowDiagram,
  RefrigerationCycleDiagram,
  SheetMetalDiagram,
  VacuumFormingDiagram,
} from './ProcessDiagrams';

interface LessonDiagramProps {
  diagramKey: DiagramKey;
  caption?: string;
}

export function LessonDiagram({ diagramKey, caption }: LessonDiagramProps) {
  const renderDiagram = () => {
    switch (diagramKey) {
      case 'pmi-flow':
        return <PmiFlowDiagram />;
      case 'refrigeration-cycle':
        return <RefrigerationCycleDiagram />;
      case 'fridge-components':
        return <FridgeComponentsDiagram />;
      case 'vacuum-forming':
        return <VacuumFormingDiagram />;
      case 'liner-assembly':
        return <LinerAssemblyDiagram />;
      case 'sheet-metal':
        return <SheetMetalDiagram />;
      case 'cabinet-cross-section':
        return <CabinetCrossSectionDiagram />;
      case 'pu-foaming':
        return <PuFoamingDiagram />;
      case 'door-assembly':
        return <DoorAssemblyDiagram />;
      case 'final-assembly':
        return <FinalAssemblyDiagram />;
      case 'quality-testing':
        return <QualityTestingDiagram />;
      case 'packing-flow':
        return <PackingFlowDiagram />;
      case 'power-transmission':
        return <PowerTransmissionDiagram />;
      case 'pneumatic-system':
        return <PneumaticSystemDiagram />;
      case 'hydraulic-system':
        return <HydraulicSystemDiagram />;
      case 'sensors-actuators':
        return <SensorsActuatorsDiagram />;
      case 'plc-scan-cycle':
        return <PlcScanCycleDiagram />;
      case 'hmi-monitoring':
        return <HmiMonitoringDiagram />;
      case 'machine-safety':
        return <MachineSafetyDiagram />;
      case 'production-control-cycle':
        return <ProductionControlCycleDiagram />;
      case 'work-order-lifecycle':
        return <WorkOrderLifecycleDiagram />;
      case 'loto-concept':
        return <LotoConceptDiagram />;
    }
  };

  return (
    <figure className="overflow-hidden rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
      <div className="overflow-x-auto">{renderDiagram()}</div>
      {caption && (
        <figcaption className="mt-3 border-t border-border-subtle pt-2.5 text-xs text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

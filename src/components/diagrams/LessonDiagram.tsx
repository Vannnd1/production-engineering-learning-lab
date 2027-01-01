import { lazy, Suspense, type ComponentType } from 'react';
import { Loader2 } from 'lucide-react';
import type { DiagramKey } from '../../types/learning';
import { PmiFlowDiagram, RefrigerationCycleDiagram } from './ProcessDiagrams';
import { WorkOrderLifecycleDiagram } from './MaintenanceDiagrams';
import { LearningRoadmapDiagram } from './LearningRoadmapDiagram';

// Lazy-loaded comprehensive visual libraries (keeps initial bundle slim)
const RefrigeratorExplorerVisual = lazy(() =>
  import('../visuals/Module01VisualsA').then((m) => ({ default: m.RefrigeratorExplorerVisual })),
);
const InnerLinerThermoformingVisual = lazy(() =>
  import('../visuals/Module01VisualsA').then((m) => ({ default: m.InnerLinerThermoformingVisual })),
);
const VacuumFormingAnimatedVisual = lazy(() =>
  import('../visuals/Module01VisualsA').then((m) => ({ default: m.VacuumFormingAnimatedVisual })),
);
const LinerAssemblyVisual = lazy(() =>
  import('../visuals/Module01VisualsA').then((m) => ({ default: m.LinerAssemblyVisual })),
);
const SheetMetalExpandedVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.SheetMetalExpandedVisual })),
);
const CabinetAssemblySectionVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.CabinetAssemblySectionVisual })),
);
const PuFoamingAnimatedVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.PuFoamingAnimatedVisual })),
);
const DoorExplodedVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.DoorExplodedVisual })),
);
const FinalAssemblyInteractiveVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.FinalAssemblyInteractiveVisual })),
);
const QualityTestingProcessVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.QualityTestingProcessVisual })),
);
const PackingWarehouseVisual = lazy(() =>
  import('../visuals/Module01VisualsB').then((m) => ({ default: m.PackingWarehouseVisual })),
);

// Module 02
const MachineAnatomyVisual = lazy(() =>
  import('../visuals/Module02VisualsA').then((m) => ({ default: m.MachineAnatomyVisual })),
);
const MachineClassificationVisual = lazy(() =>
  import('../visuals/Module02VisualsA').then((m) => ({ default: m.MachineClassificationVisual })),
);
const PowerTransmissionFullVisual = lazy(() =>
  import('../visuals/Module02VisualsA').then((m) => ({ default: m.PowerTransmissionFullVisual })),
);
const ElectricMotorVisual = lazy(() =>
  import('../visuals/Module02VisualsA').then((m) => ({ default: m.ElectricMotorVisual })),
);
const PneumaticFullVisual = lazy(() =>
  import('../visuals/Module02VisualsA').then((m) => ({ default: m.PneumaticFullVisual })),
);
const HydraulicFullVisual = lazy(() =>
  import('../visuals/Module02VisualsA').then((m) => ({ default: m.HydraulicFullVisual })),
);
const SensorsActuatorsCatalogVisual = lazy(() =>
  import('../visuals/Module02VisualsB').then((m) => ({ default: m.SensorsActuatorsCatalogVisual })),
);
const PlcArchitectureScanVisual = lazy(() =>
  import('../visuals/Module02VisualsB').then((m) => ({ default: m.PlcArchitectureScanVisual })),
);
const HmiIndustrialPanelVisual = lazy(() =>
  import('../visuals/Module02VisualsB').then((m) => ({ default: m.HmiIndustrialPanelVisual })),
);
const AutomationLayersVisual = lazy(() =>
  import('../visuals/Module02VisualsB').then((m) => ({ default: m.AutomationLayersVisual })),
);
const MachineSafetyFullVisual = lazy(() =>
  import('../visuals/Module02VisualsB').then((m) => ({ default: m.MachineSafetyFullVisual })),
);
const TroubleshootingCompareVisual = lazy(() =>
  import('../visuals/Module02VisualsB').then((m) => ({ default: m.TroubleshootingCompareVisual })),
);

// Module 03
const PeSqcdVisual = lazy(() =>
  import('../visuals/Module03VisualsA').then((m) => ({ default: m.PeSqcdVisual })),
);
const ProductionFlowWipVisual = lazy(() =>
  import('../visuals/Module03VisualsA').then((m) => ({ default: m.ProductionFlowWipVisual })),
);
const ProductivityEfficiencyVisual = lazy(() =>
  import('../visuals/Module03VisualsA').then((m) => ({ default: m.ProductivityEfficiencyVisual })),
);
const CycleTaktLeadTimelineVisual = lazy(() =>
  import('../visuals/Module03VisualsA').then((m) => ({ default: m.CycleTaktLeadTimelineVisual })),
);
const CapacityUtilizationVisual = lazy(() =>
  import('../visuals/Module03VisualsA').then((m) => ({ default: m.CapacityUtilizationVisual })),
);
const DowntimeTimelineVisual = lazy(() =>
  import('../visuals/Module03VisualsA').then((m) => ({ default: m.DowntimeTimelineVisual })),
);
const BottleneckConveyorVisual = lazy(() =>
  import('../visuals/Module03VisualsB').then((m) => ({ default: m.BottleneckConveyorVisual })),
);
const LineBalancingVisual = lazy(() =>
  import('../visuals/Module03VisualsB').then((m) => ({ default: m.LineBalancingVisual })),
);
const OeeDashboardVisual = lazy(() =>
  import('../visuals/Module03VisualsB').then((m) => ({ default: m.OeeDashboardVisual })),
);
const KpiMapVisual = lazy(() =>
  import('../visuals/Module03VisualsB').then((m) => ({ default: m.KpiMapVisual })),
);
const FishboneParetoVisual = lazy(() =>
  import('../visuals/Module03VisualsB').then((m) => ({ default: m.FishboneParetoVisual })),
);
const KaizenPdcaVisual = lazy(() =>
  import('../visuals/Module03VisualsB').then((m) => ({ default: m.KaizenPdcaVisual })),
);

// Module 04
const ProductionControlCycleVisual = lazy(() =>
  import('../visuals/Module04VisualsA').then((m) => ({ default: m.ProductionControlCycleVisual })),
);
const ProductionGanttVisual = lazy(() =>
  import('../visuals/Module04VisualsA').then((m) => ({ default: m.ProductionGanttVisual })),
);
const ProductionMonitoringBoardVisual = lazy(() =>
  import('../visuals/Module04VisualsA').then((m) => ({ default: m.ProductionMonitoringBoardVisual })),
);
const ProductionControlDashboardVisual = lazy(() =>
  import('../visuals/Module04VisualsA').then((m) => ({ default: m.ProductionControlDashboardVisual })),
);
const DataCollectionFlowVisual = lazy(() =>
  import('../visuals/Module04VisualsA').then((m) => ({ default: m.DataCollectionFlowVisual })),
);
const MaintenanceStrategyVisual = lazy(() =>
  import('../visuals/Module04VisualsA').then((m) => ({ default: m.MaintenanceStrategyVisual })),
);
const PreventiveMaintenanceMapVisual = lazy(() =>
  import('../visuals/Module04VisualsB').then((m) => ({ default: m.PreventiveMaintenanceMapVisual })),
);
const CorrectiveMaintenanceFlowVisual = lazy(() =>
  import('../visuals/Module04VisualsB').then((m) => ({ default: m.CorrectiveMaintenanceFlowVisual })),
);
const MaintenanceScheduleWoVisual = lazy(() =>
  import('../visuals/Module04VisualsB').then((m) => ({ default: m.MaintenanceScheduleWoVisual })),
);
const MtbfMttrTimelineVisual = lazy(() =>
  import('../visuals/Module04VisualsB').then((m) => ({ default: m.MtbfMttrTimelineVisual })),
);
const MaintenanceDocumentationFlowVisual = lazy(() =>
  import('../visuals/Module04VisualsB').then((m) => ({ default: m.MaintenanceDocumentationFlowVisual })),
);
const LotoIsolationVisual = lazy(() =>
  import('../visuals/Module04VisualsB').then((m) => ({ default: m.LotoIsolationVisual })),
);

const DIAGRAM_REGISTRY: Record<DiagramKey, ComponentType> = {
  'learning-roadmap': LearningRoadmapDiagram,
  'pmi-flow': PmiFlowDiagram,
  'refrigeration-cycle': RefrigerationCycleDiagram,
  'fridge-components': RefrigeratorExplorerVisual,
  'inner-liner-thermoforming': InnerLinerThermoformingVisual,
  'vacuum-forming': VacuumFormingAnimatedVisual,
  'liner-assembly': LinerAssemblyVisual,
  'sheet-metal': SheetMetalExpandedVisual,
  'cabinet-cross-section': CabinetAssemblySectionVisual,
  'pu-foaming': PuFoamingAnimatedVisual,
  'door-assembly': DoorExplodedVisual,
  'final-assembly': FinalAssemblyInteractiveVisual,
  'quality-testing': QualityTestingProcessVisual,
  'packing-flow': PackingWarehouseVisual,
  // Module 02
  'machine-anatomy': MachineAnatomyVisual,
  'machine-classification': MachineClassificationVisual,
  'power-transmission': PowerTransmissionFullVisual,
  'electric-motor': ElectricMotorVisual,
  'pneumatic-system': PneumaticFullVisual,
  'hydraulic-system': HydraulicFullVisual,
  'sensors-actuators': SensorsActuatorsCatalogVisual,
  'plc-scan-cycle': PlcArchitectureScanVisual,
  'hmi-monitoring': HmiIndustrialPanelVisual,
  'automation-layers': AutomationLayersVisual,
  'machine-safety': MachineSafetyFullVisual,
  'troubleshooting-compare': TroubleshootingCompareVisual,
  // Module 03
  'pe-sqcd': PeSqcdVisual,
  'production-flow-wip': ProductionFlowWipVisual,
  'productivity-efficiency': ProductivityEfficiencyVisual,
  'cycle-takt-lead': CycleTaktLeadTimelineVisual,
  'capacity-utilization': CapacityUtilizationVisual,
  'downtime-timeline': DowntimeTimelineVisual,
  'bottleneck-conveyor': BottleneckConveyorVisual,
  'line-balancing-visual': LineBalancingVisual,
  'oee-dashboard': OeeDashboardVisual,
  'kpi-map': KpiMapVisual,
  'fishbone-pareto': FishboneParetoVisual,
  'kaizen-pdca': KaizenPdcaVisual,
  // Module 04
  'production-control-cycle': ProductionControlCycleVisual,
  'production-gantt': ProductionGanttVisual,
  'production-monitoring-board': ProductionMonitoringBoardVisual,
  'production-control-dashboard': ProductionControlDashboardVisual,
  'data-collection-flow': DataCollectionFlowVisual,
  'maintenance-strategy': MaintenanceStrategyVisual,
  'preventive-maintenance-map': PreventiveMaintenanceMapVisual,
  'corrective-maintenance-flow': CorrectiveMaintenanceFlowVisual,
  'maintenance-schedule-wo': MaintenanceScheduleWoVisual,
  'work-order-lifecycle': WorkOrderLifecycleDiagram,
  'mtbf-mttr-timeline': MtbfMttrTimelineVisual,
  'maintenance-documentation-flow': MaintenanceDocumentationFlowVisual,
  'loto-concept': LotoIsolationVisual,
};

interface LessonDiagramProps {
  diagramKey: DiagramKey;
  caption?: string;
}

export function LessonDiagram({ diagramKey, caption }: LessonDiagramProps) {
  const VisualComponent = DIAGRAM_REGISTRY[diagramKey];

  return (
    <figure className="overflow-hidden rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
      <Suspense
        fallback={
          <div className="flex min-h-[140px] items-center justify-center gap-2 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin text-brand" />
            <span>Memuat visual teknis…</span>
          </div>
        }
      >
        <div className="min-w-0">
          <VisualComponent />
        </div>
      </Suspense>
      {caption && (
        <figcaption className="mt-3 border-t border-border-subtle pt-2.5 text-sm sm:text-[15px] leading-relaxed text-body">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

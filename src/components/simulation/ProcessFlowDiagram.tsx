import type { SimulationStage } from '../../types/simulation';

interface ProcessFlowDiagramProps {
  stages: SimulationStage[];
  selectedStageId: string;
  visitedStageIds: string[];
  onSelectStage: (stageId: string) => void;
}

interface NodePos {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

const NODE_POSITIONS: NodePos[] = [
  { id: 'raw-material', x: 14, y: 112, w: 114, h: 68 },
  // Plastic branch (top)
  { id: 'plastic-forming', x: 158, y: 36, w: 128, h: 68 },
  { id: 'inner-liner-assembly', x: 316, y: 36, w: 126, h: 68 },
  // Metal branch (bottom)
  { id: 'sheet-metal', x: 158, y: 188, w: 128, h: 68 },
  // Cabinet merge (mid-bottom)
  { id: 'cabinet-assembly', x: 316, y: 188, w: 126, h: 68 },
  { id: 'urethane-foaming', x: 472, y: 188, w: 120, h: 68 },
  // Door parallel branch (top-right)
  { id: 'door-assembly', x: 472, y: 36, w: 120, h: 68 },
  // Final convergence & downstream
  { id: 'final-assembly', x: 622, y: 112, w: 116, h: 68 },
  { id: 'quality-testing', x: 766, y: 112, w: 112, h: 68 },
  { id: 'packaging-warehouse', x: 906, y: 112, w: 112, h: 68 },
];

const EDGES: { from: string; to: string; path: string; label?: string; lx?: number; ly?: number }[] = [
  // 1 -> 2 (plastic)
  { from: 'raw-material', to: 'plastic-forming', path: 'M128 134 L142 134 L142 70 L155 70' },
  // 1 -> 3 (metal)
  { from: 'raw-material', to: 'sheet-metal', path: 'M128 158 L142 158 L142 222 L155 222' },
  // 2 -> 4 (inner liner)
  { from: 'plastic-forming', to: 'inner-liner-assembly', path: 'M286 70 L313 70' },
  // 2 -> 7 (inner door branch over top)
  { from: 'plastic-forming', to: 'door-assembly', path: 'M222 36 L222 14 L532 14 L532 33', label: 'Inner Door', lx: 377, ly: 10 },
  // 4 -> 5 (liner sub-assembly -> cabinet merge)
  { from: 'inner-liner-assembly', to: 'cabinet-assembly', path: 'M379 104 L379 185', label: 'Liner', lx: 398, ly: 146 },
  // 3 -> 5 (outer panel -> cabinet merge)
  { from: 'sheet-metal', to: 'cabinet-assembly', path: 'M286 222 L313 222' },
  // 3 -> 7 (door metal panel parallel under bottom -> up to door)
  { from: 'sheet-metal', to: 'door-assembly', path: 'M222 256 L222 278 L456 278 L456 84 L469 84', label: 'Door Panel', lx: 344, ly: 274 },
  // 5 -> 6 (cabinet -> foaming)
  { from: 'cabinet-assembly', to: 'urethane-foaming', path: 'M442 222 L469 222' },
  // 6 -> 8 (insulated cabinet -> final assembly)
  { from: 'urethane-foaming', to: 'final-assembly', path: 'M592 222 L607 222 L607 158 L619 158' },
  // 7 -> 8 (door -> final assembly)
  { from: 'door-assembly', to: 'final-assembly', path: 'M592 70 L607 70 L607 134 L619 134' },
  // 8 -> 9
  { from: 'final-assembly', to: 'quality-testing', path: 'M738 146 L763 146' },
  // 9 -> 10
  { from: 'quality-testing', to: 'packaging-warehouse', path: 'M878 146 L903 146' },
];

export function ProcessFlowDiagram({
  stages,
  selectedStageId,
  visitedStageIds,
  onSelectStage,
}: ProcessFlowDiagramProps) {
  const stageMap = new Map(stages.map((s) => [s.id, s]));
  const selected = stageMap.get(selectedStageId);
  const visitedSet = new Set(visitedStageIds);
  const upstreamSet = new Set(selected?.upstreamIds ?? []);
  const downstreamSet = new Set(selected?.downstreamIds ?? []);

  return (
    <div className="space-y-3 rounded-xl border border-border-subtle bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-heading">
            Diagram Alur Proses Interaktif (10 Tahap)
          </h3>
          <p className="text-xs text-muted">
            Klik kotak tahap mana pun untuk memeriksa input, output, langkah fisik, dan
            relasi hulu–hilir.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-brand-solid" />
            Aktif
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-cyan-accent bg-cyan-500/20" />
            Hulu (Upstream)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm border border-emerald-500 bg-emerald-500/20" />
            Hilir (Downstream)
          </span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 1032 294"
          className="h-auto w-full min-w-[760px]"
          role="group"
          aria-label="Diagram interaktif 10 tahap proses manufaktur kulkas dengan cabang paralel plastik dan logam"
        >
          <defs>
            <marker id="simArrowMuted" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" className="fill-slate-400 dark:fill-slate-600" />
            </marker>
            <marker id="simArrowUp" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" className="fill-cyan-500" />
            </marker>
            <marker id="simArrowDown" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 z" className="fill-emerald-500" />
            </marker>
          </defs>

          {/* Branch zone labels */}
          <text x="160" y="30" className="fill-cyan-700 font-mono text-[8.5px] font-semibold tracking-wider dark:fill-cyan-400">
            CABANG PLASTIK
          </text>
          <text x="160" y="182" className="fill-blue-700 font-mono text-[8.5px] font-semibold tracking-wider dark:fill-blue-400">
            CABANG LOGAM
          </text>
          <text x="624" y="106" className="fill-slate-500 font-mono text-[8.5px] font-semibold tracking-wider dark:fill-slate-400">
            TITIK TEMU UTAMA
          </text>

          {/* Edges */}
          {EDGES.map((edge) => {
            const isUpstreamLink = edge.to === selectedStageId;
            const isDownstreamLink = edge.from === selectedStageId;
            const strokeClass = isUpstreamLink
              ? 'stroke-cyan-500'
              : isDownstreamLink
                ? 'stroke-emerald-500'
                : 'stroke-slate-300 dark:stroke-slate-700';
            const marker = isUpstreamLink
              ? 'url(#simArrowUp)'
              : isDownstreamLink
                ? 'url(#simArrowDown)'
                : 'url(#simArrowMuted)';

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <path
                  d={edge.path}
                  fill="none"
                  className={`${strokeClass} transition-colors duration-200`}
                  strokeWidth={isUpstreamLink || isDownstreamLink ? 2.4 : 1.5}
                  strokeDasharray={edge.label ? '4 3' : undefined}
                  markerEnd={marker}
                />
                {edge.label && edge.lx && edge.ly && (
                  <text
                    x={edge.lx}
                    y={edge.ly}
                    textAnchor="middle"
                    className={
                      isUpstreamLink || isDownstreamLink
                        ? 'fill-slate-800 font-mono text-[8px] font-semibold dark:fill-slate-200'
                        : 'fill-slate-500 font-mono text-[8px] dark:fill-slate-400'
                    }
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {NODE_POSITIONS.map((pos) => {
            const stage = stageMap.get(pos.id);
            if (!stage) return null;
            const isSelected = stage.id === selectedStageId;
            const isUp = upstreamSet.has(stage.id);
            const isDown = downstreamSet.has(stage.id);
            const isVisited = visitedSet.has(stage.id);

            const rectClass = isSelected
              ? 'fill-[#0F766E] stroke-[#115E59]'
              : isUp
                ? 'fill-cyan-50 stroke-cyan-500 dark:fill-cyan-950/60 dark:stroke-cyan-400'
                : isDown
                  ? 'fill-emerald-50 stroke-emerald-500 dark:fill-emerald-950/60 dark:stroke-emerald-400'
                  : 'fill-white stroke-slate-300 hover:stroke-teal-500 dark:fill-slate-900 dark:stroke-slate-700';

            const numClass = isSelected
              ? 'fill-teal-100'
              : 'fill-blue-700 dark:fill-blue-400';
            const titleClass = isSelected
              ? 'fill-white'
              : 'fill-slate-900 dark:fill-slate-100';
            const subClass = isSelected
              ? 'fill-blue-100/90'
              : 'fill-slate-500 dark:fill-slate-400';

            return (
              <g
                key={pos.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Tahap ${stage.order}: ${stage.title}`}
                onClick={() => onSelectStage(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStage(stage.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={pos.w}
                  height={pos.h}
                  rx="8"
                  className={`${rectClass} transition-colors duration-200`}
                  strokeWidth={isSelected ? 2.2 : 1.5}
                />
                {/* Stage number badge */}
                <text
                  x={pos.x + 10}
                  y={pos.y + 18}
                  className={`${numClass} font-mono text-[9.5px] font-semibold`}
                >
                  {String(stage.order).padStart(2, '0')}
                </text>
                {/* Visited dot */}
                {isVisited && !isSelected && (
                  <circle
                    cx={pos.x + pos.w - 11}
                    cy={pos.y + 14}
                    r="3.2"
                    className="fill-emerald-500"
                  />
                )}
                {/* Short Title */}
                <text
                  x={pos.x + 10}
                  y={pos.y + 39}
                  className={`${titleClass} text-[11px] font-semibold`}
                >
                  {stage.shortTitle}
                </text>
                {/* Branch tag */}
                <text
                  x={pos.x + 10}
                  y={pos.y + 55}
                  className={`${subClass} text-[8.5px]`}
                >
                  {isUp ? 'Hulu terkait' : isDown ? 'Hilir terkait' : stage.branchLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

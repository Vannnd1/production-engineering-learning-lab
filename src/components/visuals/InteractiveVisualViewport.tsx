import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import {
  Maximize2,
  Minimize2,
  Move,
  RotateCcw,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface InteractiveVisualViewportProps {
  children: (ctx: { showLabels: boolean; zoom: number }) => ReactNode;
  showLabelsDefault?: boolean;
  hasLabelToggle?: boolean;
  enable3dTilt?: boolean;
  aspectClassName?: string;
  extraControls?: ReactNode;
  minHeightClassName?: string;
  surfaceClassName?: string;
  title?: string;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.75;
const ZOOM_STEP = 0.25;

export function InteractiveVisualViewport({
  children,
  showLabelsDefault = true,
  hasLabelToggle = true,
  enable3dTilt = false,
  extraControls,
  minHeightClassName = 'min-h-[260px]',
  surfaceClassName = 'bg-[#f4f6f9] dark:bg-slate-900',
  title = 'Explorer Visual Interaktif',
}: InteractiveVisualViewportProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showLabels, setShowLabels] = useState(showLabelsDefault);
  const [fullscreen, setFullscreen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);
  const pinchDistRef = useRef<number | null>(null);
  const pinchStartZoomRef = useRef<number>(1);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const clampZoom = (next: number) =>
    Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(next * 100) / 100));

  const handleZoomIn = () => setZoom((z) => clampZoom(z + ZOOM_STEP));
  const handleZoomOut = () =>
    setZoom((z) => {
      const next = clampZoom(z - ZOOM_STEP);
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });

  const handleReset = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setTilt({ rx: 0, ry: 0 });
  }, []);

  // Close fullscreen on Escape
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey && zoom === 1) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.15 : -0.15;
    setZoom((z) => {
      const next = clampZoom(z + delta);
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handleMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (zoom <= 1 && !enable3dTilt) return;
    if ((e.target as HTMLElement).closest('button, a, [role="button"]')) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (isDragging && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (zoom > 1) {
        const maxPan = 220 * (zoom - 1);
        setPan({
          x: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.px + dx)),
          y: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.py + dy)),
        });
      } else if (enable3dTilt) {
        setTilt({
          rx: Math.max(-8, Math.min(8, -dy * 0.05)),
          ry: Math.max(-12, Math.min(12, dx * 0.06)),
        });
      }
    }
  };

  const stopDrag = () => {
    setIsDragging(false);
    dragStartRef.current = null;
    if (zoom <= 1 && enable3dTilt) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistRef.current = Math.hypot(dx, dy);
      pinchStartZoomRef.current = zoom;
    } else if (e.touches.length === 1 && zoom > 1) {
      if ((e.target as HTMLElement).closest('button, a, [role="button"]')) return;
      setIsDragging(true);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        px: pan.x,
        py: pan.y,
      };
    }
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / pinchDistRef.current;
      const next = clampZoom(pinchStartZoomRef.current * ratio);
      setZoom(next);
      if (next <= 1) setPan({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && isDragging && dragStartRef.current && zoom > 1) {
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      const maxPan = 220 * (zoom - 1);
      setPan({
        x: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.px + dx)),
        y: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.py + dy)),
      });
    }
  };

  const handleTouchEnd = () => {
    pinchDistRef.current = null;
    stopDrag();
  };

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface px-2.5 py-2 text-[11px]">
      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          onClick={handleZoomOut}
          disabled={zoom <= MIN_ZOOM}
          aria-label="Zoom out"
          title="Zoom out"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-surface text-body hover:bg-surface-hover disabled:opacity-40"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[44px] text-center font-mono text-[10.5px] font-semibold text-heading tabular-nums">
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={handleZoomIn}
          disabled={zoom >= MAX_ZOOM}
          aria-label="Zoom in"
          title="Zoom in"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-surface text-body hover:bg-surface-hover disabled:opacity-40"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
          aria-label="Reset zoom dan posisi"
          title="Reset tampilan"
          className="inline-flex h-7 items-center gap-1 rounded-md border border-border-subtle bg-surface px-2 text-[10.5px] font-medium text-muted hover:bg-surface-hover hover:text-heading disabled:opacity-40"
        >
          <RotateCcw className="h-3 w-3" />
          <span className="hidden sm:inline">Reset</span>
        </button>

        {zoom > 1 && (
          <span className="ml-1 inline-flex items-center gap-1 rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[9.5px] text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            <Move className="h-3 w-3" /> Geser untuk pan
          </span>
        )}
        {zoom === 1 && enable3dTilt && (
          <span className="ml-1 hidden items-center gap-1 rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[9.5px] text-muted sm:inline-flex">
            Drag untuk tilt 3D
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1">
        {extraControls}
        {hasLabelToggle && (
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            aria-pressed={showLabels}
            className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[10.5px] font-medium transition-colors ${
              showLabels
                ? 'border-blue-300 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                : 'border-border-subtle bg-surface text-muted hover:text-heading'
            }`}
          >
            <Tag className="h-3 w-3" />
            <span>{showLabels ? 'Label: ON' : 'Label: OFF'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setFullscreen((v) => !v)}
          aria-label={fullscreen ? 'Tutup layar penuh' : 'Perbesar layar penuh'}
          title={fullscreen ? 'Tutup layar penuh' : 'Layar penuh'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-surface text-body hover:bg-surface-hover"
        >
          {fullscreen ? (
            <Minimize2 className="h-3.5 w-3.5" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </div>
  );

  const stage = (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={stopDrag}
      onMouseLeave={stopDrag}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full overflow-hidden select-none ${minHeightClassName} ${surfaceClassName} ${
        zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : enable3dTilt ? 'cursor-grab' : ''
      }`}
      style={enable3dTilt ? { perspective: '1200px' } : undefined}
    >
      <div
        className="w-full origin-center transition-transform ease-out"
        style={{
          transitionDuration: isDragging ? '0ms' : '180ms',
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom}) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {children({ showLabels, zoom })}
      </div>
    </div>
  );

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-xs">
        {toolbar}
        {stage}
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/85 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-subtle px-4 py-2.5">
              <h5 className="text-sm font-semibold text-heading">{title}</h5>
              <button
                type="button"
                onClick={() => setFullscreen(false)}
                aria-label="Tutup tampilan layar penuh"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-body hover:bg-surface-hover"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {toolbar}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#f4f6f9] p-2 dark:bg-slate-900">
              <div className="w-full max-w-5xl">{stage}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

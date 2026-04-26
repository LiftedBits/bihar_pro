import { useMemo, useRef, useState, useEffect } from "react";
import { BiharMap, JourneyLayer } from "../map";
import type { JourneyStopPoint, FadedSymbolPoint } from "../map";
import { CornerKolam } from "../motifs";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { cn } from "../../lib/cn";

interface JourneyMapCanvasProps {
  width?: number;
  height?: number;
  highlightSlugs?: string[];
  onDistrictClick?: (slug: string) => void;
  stops: JourneyStopPoint[];
  themeColor?: string;
  activePosition?: number | null;
  onStopClick?: (position: number) => void;
  fadedSymbols?: FadedSymbolPoint[];
  reducedMotion?: boolean;
  urlNote?: string;
}

const REGION_LABELS: { name: string; xPct: number; yPct: number }[] = [
  { name: "TIRHUT", xPct: 0.22, yPct: 0.16 },
  { name: "MAGADH", xPct: 0.42, yPct: 0.78 },
  { name: "SEEMANCHAL", xPct: 0.78, yPct: 0.18 },
];

export function JourneyMapCanvas({
  width = 760,
  height = 540,
  highlightSlugs,
  onDistrictClick,
  stops,
  themeColor = "#C9933C",
  activePosition,
  onStopClick,
  fadedSymbols,
  reducedMotion = false,
  urlNote,
}: JourneyMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);

  const transform = useMemo(() => `scale(${zoom})`, [zoom]);

  useEffect(() => {
    if (!onStopClick || stops.length === 0) return;
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const sorted = [...stops].sort((a, b) => a.position - b.position);
      const currentIdx = sorted.findIndex((s) => s.position === activePosition);
      if (e.key === "ArrowRight") {
        const next = sorted[currentIdx >= 0 && currentIdx < sorted.length - 1 ? currentIdx + 1 : 0];
        if (next) onStopClick(next.position);
      } else {
        const prev = sorted[currentIdx > 0 ? currentIdx - 1 : sorted.length - 1];
        if (prev) onStopClick(prev.position);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [stops, activePosition, onStopClick]);

  return (
    <div className="px-8 pb-2">
      <div
        ref={containerRef}
        className={cn(
          "relative overflow-hidden",
          "border border-line/80 dark:border-line/30",
          "bg-parchment-deep/40 dark:bg-clay/50",
        )}
        style={{ height }}
      >
        <CornerKolam corner="tl" size={20} />
        <CornerKolam corner="tr" size={20} />
        <CornerKolam corner="bl" size={20} />
        <CornerKolam corner="br" size={20} />

        <div
          className="absolute inset-0 origin-center transition-transform"
          style={{ transform }}
        >
          <BiharMap
            width={width}
            height={height}
            highlightSlugs={highlightSlugs}
            onDistrictClick={onDistrictClick}
            showRivers
            showLabels={false}
          />
          <JourneyLayer
            width={width}
            height={height}
            stops={stops}
            themeColor={themeColor}
            activePosition={activePosition}
            onStopClick={onStopClick}
            fadedSymbols={fadedSymbols}
            reducedMotion={reducedMotion}
          />

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden
          >
            {REGION_LABELS.map((r) => (
              <text
                key={r.name}
                x={r.xPct * width}
                y={r.yPct * height}
                textAnchor="middle"
                className="font-mono fill-ink-3/70 dark:fill-parchment/40"
                style={{ fontSize: 9, letterSpacing: "0.18em" }}
              >
                {r.name}
              </text>
            ))}
          </svg>
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            aria-label="Zoom in"
            onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
            className="w-7 h-7 flex items-center justify-center bg-parchment dark:bg-charcoal border border-line/70 dark:border-line/40 text-ink-2 hover:text-ink dark:text-parchment/80 dark:hover:text-parchment"
          >
            <Plus size={13} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Zoom out"
            onClick={() => setZoom((z) => Math.max(z - 0.2, 0.6))}
            className="w-7 h-7 flex items-center justify-center bg-parchment dark:bg-charcoal border border-line/70 dark:border-line/40 text-ink-2 hover:text-ink dark:text-parchment/80 dark:hover:text-parchment"
          >
            <Minus size={13} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Reset zoom"
            onClick={() => setZoom(1)}
            className="w-7 h-7 flex items-center justify-center bg-parchment dark:bg-charcoal border border-line/70 dark:border-line/40 text-ink-3 hover:text-ink dark:text-parchment/60 dark:hover:text-parchment"
          >
            <RotateCcw size={11} strokeWidth={1.5} />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/50">
          zoom · {zoom.toFixed(1)}×
        </div>
        {urlNote && (
          <div className="absolute bottom-3 right-3 font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/50">
            ⌘ {urlNote}
          </div>
        )}
      </div>
    </div>
  );
}

import { useMemo } from "react";
import { useBiharProjection } from "./useBiharProjection";
import { cn } from "../../lib/cn";

export interface JourneyStopPoint {
  position: number;
  label: string;
  place: {
    slug: string;
    name_en: string;
    centroid_lat: number | null;
    centroid_lng: number | null;
  };
}

export interface FadedSymbolPoint {
  id: string;
  lat: number;
  lng: number;
}

interface JourneyLayerProps {
  width?: number;
  height?: number;
  stops: JourneyStopPoint[];
  themeColor: string;
  activePosition?: number | null;
  onStopClick?: (position: number) => void;
  fadedSymbols?: FadedSymbolPoint[];
  className?: string;
  reducedMotion?: boolean;
}

export function JourneyLayer({
  width = 600,
  height = 500,
  stops,
  themeColor,
  activePosition,
  onStopClick,
  fadedSymbols,
  className,
  reducedMotion = false,
}: JourneyLayerProps) {
  const { project } = useBiharProjection(width, height);

  const projected = useMemo(() => {
    if (!project) return [];
    return stops
      .map((s) => {
        if (s.place.centroid_lng == null || s.place.centroid_lat == null) return null;
        const c = project(s.place.centroid_lng, s.place.centroid_lat);
        return c ? { ...s, x: c.x, y: c.y } : null;
      })
      .filter((s): s is JourneyStopPoint & { x: number; y: number } => s !== null)
      .sort((a, b) => a.position - b.position);
  }, [stops, project]);

  const projectedFaded = useMemo(() => {
    if (!project || !fadedSymbols) return [];
    return fadedSymbols
      .map((s) => {
        const c = project(s.lng, s.lat);
        return c ? { id: s.id, x: c.x, y: c.y } : null;
      })
      .filter((s): s is { id: string; x: number; y: number } => s !== null);
  }, [fadedSymbols, project]);

  if (!project) return null;

  const pathD =
    projected.length > 1
      ? "M " + projected.map((s) => `${s.x.toFixed(2)} ${s.y.toFixed(2)}`).join(" L ")
      : "";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
      role="presentation"
    >
      {projectedFaded.map((p) => (
        <circle
          key={p.id}
          cx={p.x}
          cy={p.y}
          r={2.4}
          className="fill-ink-3/40 dark:fill-parchment/30"
        />
      ))}

      {pathD && (
        <path
          d={pathD}
          fill="none"
          stroke={themeColor}
          strokeWidth={1.8}
          strokeDasharray={reducedMotion ? undefined : "4 4"}
          strokeLinecap="round"
          opacity={0.85}
        />
      )}

      {projected.map((s) => {
        const isActive = s.position === activePosition;
        return (
          <g
            key={s.position}
            className={cn(onStopClick && "pointer-events-auto cursor-pointer")}
            onClick={onStopClick ? () => onStopClick(s.position) : undefined}
          >
            {isActive && (
              <circle
                cx={s.x}
                cy={s.y}
                r={18}
                fill={themeColor}
                opacity={0.12}
              />
            )}
            <circle
              cx={s.x}
              cy={s.y}
              r={isActive ? 12 : 10}
              className="fill-parchment dark:fill-charcoal"
              stroke={themeColor}
              strokeWidth={isActive ? 2.2 : 1.5}
            />
            <text
              x={s.x}
              y={s.y + 3}
              textAnchor="middle"
              className="font-mono text-[9px] fill-ink dark:fill-parchment"
            >
              {String(s.position).padStart(2, "0")}
            </text>
            <text
              x={s.x}
              y={s.y + 26}
              textAnchor="middle"
              className="font-hand text-[13px] fill-ink dark:fill-parchment"
            >
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

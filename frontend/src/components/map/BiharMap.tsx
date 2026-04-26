import { useMemo } from "react";
import { useBiharProjection } from "./useBiharProjection";
import { cn } from "../../lib/cn";

interface BiharMapProps {
  width?: number;
  height?: number;
  className?: string;
  highlightSlugs?: string[];
  onDistrictClick?: (slug: string) => void;
  showLabels?: boolean;
  showRivers?: boolean;
}

export function BiharMap({
  width = 600,
  height = 500,
  className,
  highlightSlugs,
  onDistrictClick,
  showLabels = true,
  showRivers = false,
}: BiharMapProps) {
  const { isLoading, paths, centroids } = useBiharProjection(width, height);

  const highlight = useMemo(
    () => new Set(highlightSlugs ?? []),
    [highlightSlugs],
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("w-full h-full select-none", className)}
      role="img"
      aria-label="Map of Bihar's 38 districts"
    >
      <defs>
        <pattern
          id="bihar-map-dots"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="0.6" className="fill-haldi/20" />
        </pattern>
      </defs>
      <rect width={width} height={height} fill="url(#bihar-map-dots)" />

      {isLoading && (
        <text
          x={width / 2}
          y={height / 2}
          textAnchor="middle"
          className="fill-ink-3 font-sans text-xs uppercase tracking-[0.18em]"
        >
          loading map …
        </text>
      )}

      {paths.map((p) => {
        const isHighlight = highlight.has(p.slug);
        return (
          <path
            key={p.slug}
            d={p.d}
            className={cn(
              "transition-colors",
              isHighlight
                ? "fill-haldi/25 stroke-haldi"
                : "fill-parchment-deep/50 stroke-haldi/60 dark:fill-clay/60 dark:stroke-haldi/40",
              onDistrictClick && "cursor-pointer hover:fill-haldi/15",
            )}
            strokeWidth={0.6}
            strokeDasharray={isHighlight ? undefined : "2 2"}
            strokeLinejoin="round"
            onClick={onDistrictClick ? () => onDistrictClick(p.slug) : undefined}
          >
            <title>{p.name}</title>
          </path>
        );
      })}

      {showRivers && (
        <g
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-indigo/40"
          strokeLinecap="round"
        >
          <path d={`M ${width * 0.05} ${height * 0.42} Q ${width * 0.4} ${height * 0.46} ${width * 0.95} ${height * 0.4}`} />
          <path d={`M ${width * 0.18} ${height * 0.7} Q ${width * 0.5} ${height * 0.66} ${width * 0.85} ${height * 0.74}`} strokeOpacity={0.6} />
        </g>
      )}

      {showLabels &&
        centroids
          .filter((c) => highlight.has(c.slug))
          .map((c) => (
            <text
              key={c.slug}
              x={c.x}
              y={c.y}
              textAnchor="middle"
              className="fill-ink-2 font-display text-[8px] pointer-events-none dark:fill-parchment/80"
            >
              {c.name}
            </text>
          ))}
    </svg>
  );
}

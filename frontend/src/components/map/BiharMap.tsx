import { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { useDistricts } from "../../data/queries";
import { cn } from "../../lib/cn";

interface BiharMapProps {
  width?: number;
  height?: number;
  className?: string;
  highlightSlugs?: string[];
  onDistrictClick?: (slug: string) => void;
}

export function BiharMap({
  width = 600,
  height = 500,
  className,
  highlightSlugs,
  onDistrictClick,
}: BiharMapProps) {
  const { data: districts, isLoading } = useDistricts();

  const { paths, centroids } = useMemo(() => {
    if (!districts) return { paths: [], centroids: [] };

    const features: Feature<Geometry, { slug: string; name_en: string }>[] = districts
      .filter((d) => d.geometry)
      .map((d) => ({
        type: "Feature",
        geometry: d.geometry as unknown as Geometry,
        properties: { slug: d.slug, name_en: d.name_en },
      }));

    const fc: FeatureCollection = {
      type: "FeatureCollection",
      features,
    };

    const projection = geoMercator().fitSize([width, height], fc);
    const path = geoPath(projection);

    return {
      paths: features.map((f) => ({
        slug: f.properties!.slug,
        name: f.properties!.name_en,
        d: path(f) ?? "",
      })),
      centroids: features.map((f) => {
        const c = path.centroid(f);
        return {
          slug: f.properties!.slug,
          name: f.properties!.name_en,
          x: c[0],
          y: c[1],
        };
      }),
    };
  }, [districts, width, height]);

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
      {/* paper-grain background dots, subtle */}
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
            strokeLinejoin="round"
            onClick={onDistrictClick ? () => onDistrictClick(p.slug) : undefined}
          >
            <title>{p.name}</title>
          </path>
        );
      })}

      {/* faded district names — only render if highlighted, else too noisy */}
      {centroids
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

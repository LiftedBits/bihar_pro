import { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { useDistricts } from "../../data/queries";

export interface BiharProjection {
  isLoading: boolean;
  paths: { slug: string; name: string; d: string }[];
  centroids: { slug: string; name: string; x: number; y: number }[];
  project: ((lng: number, lat: number) => { x: number; y: number } | null) | null;
}

export function useBiharProjection(width: number, height: number): BiharProjection {
  const { data: districts, isLoading } = useDistricts();

  return useMemo(() => {
    if (!districts) {
      return { isLoading, paths: [], centroids: [], project: null };
    }

    const features: Feature<Geometry, { slug: string; name_en: string }>[] = districts
      .filter((d) => d.geometry)
      .map((d) => ({
        type: "Feature",
        geometry: d.geometry as unknown as Geometry,
        properties: { slug: d.slug, name_en: d.name_en },
      }));

    const fc: FeatureCollection = { type: "FeatureCollection", features };
    const projection = geoMercator().fitSize([width, height], fc);
    const path = geoPath(projection);

    return {
      isLoading,
      paths: features.map((f) => ({
        slug: f.properties!.slug,
        name: f.properties!.name_en,
        d: path(f) ?? "",
      })),
      centroids: features.map((f) => {
        const c = path.centroid(f);
        return { slug: f.properties!.slug, name: f.properties!.name_en, x: c[0], y: c[1] };
      }),
      project: (lng, lat) => {
        const p = projection([lng, lat]);
        return p ? { x: p[0], y: p[1] } : null;
      },
    };
  }, [districts, width, height, isLoading]);
}

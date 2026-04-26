import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useJourneys, useSymbols } from "../data/queries";
import {
  JourneyList,
  JourneyHeader,
  ExplorerHeader,
  JourneyMapCanvas,
  StopCarousel,
  StopDetail,
  StopDetailEmpty,
} from "../components/mappage";
import type {
  JourneySummary,
  StopCarouselItem,
  StopDetailData,
  StopDetailSymbol,
} from "../components/mappage";
import type { JourneyStopPoint, FadedSymbolPoint } from "../components/map";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

export function MapPage() {
  const [params, setParams] = useSearchParams();
  const journeySlug = params.get("journey");
  const stopParam = params.get("stop");
  const stopPosition = stopParam ? parseInt(stopParam, 10) : null;
  const districtSlug = params.get("district");
  const [activeSymbolId, setActiveSymbolId] = useState<string | null>(null);

  const reducedMotion = useReducedMotion();

  const { data: journeysData, isLoading: journeysLoading } = useJourneys();
  const { data: symbolsData } = useSymbols();

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value == null || value === "") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const journeys = useMemo(() => journeysData ?? [], [journeysData]);
  const allSymbols = useMemo(() => symbolsData ?? [], [symbolsData]);

  const activeJourney = useMemo(
    () => journeys.find((j) => j.slug === journeySlug) ?? null,
    [journeys, journeySlug],
  );

  const journeyStops = useMemo(() => {
    if (!activeJourney) return [];
    type JourneyStopRow = (typeof activeJourney.stops)[number];
    return [...(activeJourney.stops ?? [])].sort(
      (a: JourneyStopRow, b: JourneyStopRow) => a.position - b.position,
    );
  }, [activeJourney]);

  const journeyDistrictSlugs = useMemo(
    () => new Set(journeyStops.map((s) => s.place?.slug).filter(Boolean) as string[]),
    [journeyStops],
  );

  const filteredJourneys: JourneySummary[] = useMemo(() => {
    const items: JourneySummary[] = journeys.map((j) => ({
      slug: j.slug,
      title_en: j.title_en,
      title_native: j.title_native ?? null,
      theme_color: j.theme_color ?? null,
      stop_count: j.stops?.length ?? 0,
    }));
    if (!districtSlug) return items;
    const slugsAtDistrict = new Set(
      journeys
        .filter((j) => j.stops?.some((s) => s.place?.slug === districtSlug))
        .map((j) => j.slug),
    );
    return items.filter((j) => slugsAtDistrict.has(j.slug));
  }, [journeys, districtSlug]);

  const stopPoints: JourneyStopPoint[] = useMemo(
    () =>
      journeyStops
        .filter((s) => s.place && s.place.centroid_lat != null && s.place.centroid_lng != null)
        .map((s) => ({
          position: s.position,
          label: s.label_en ?? s.place!.name_en,
          place: {
            slug: s.place!.slug,
            name_en: s.place!.name_en,
            centroid_lat: s.place!.centroid_lat,
            centroid_lng: s.place!.centroid_lng,
          },
        })),
    [journeyStops],
  );

  const fadedSymbols: FadedSymbolPoint[] = useMemo(() => {
    return allSymbols
      .filter((s) => s.place?.centroid_lat != null && s.place?.centroid_lng != null)
      .filter((s) => !journeyDistrictSlugs.has(s.place!.slug))
      .map((s) => ({
        id: s.id,
        lat: s.place!.centroid_lat as number,
        lng: s.place!.centroid_lng as number,
      }));
  }, [allSymbols, journeyDistrictSlugs]);

  const carouselItems: StopCarouselItem[] = useMemo(
    () =>
      journeyStops.map((s) => ({
        position: s.position,
        label: s.label_en ?? s.place?.name_en ?? `Stop ${s.position}`,
        placeName: s.place?.name_en ?? "",
        symbolCount: s.place
          ? allSymbols.filter((sym) => sym.place?.slug === s.place!.slug).length
          : 0,
      })),
    [journeyStops, allSymbols],
  );

  const activeStopRow = useMemo(
    () => journeyStops.find((s) => s.position === stopPosition) ?? null,
    [journeyStops, stopPosition],
  );

  const stopDetail: StopDetailData | null = useMemo(() => {
    if (!activeStopRow || !activeStopRow.place) return null;
    const symbolsAtPlace: StopDetailSymbol[] = allSymbols
      .filter((sym) => sym.place?.slug === activeStopRow.place!.slug)
      .map((sym) => ({
        id: sym.id,
        name_en: sym.name_en,
        name_native: sym.name_native ?? null,
        type: sym.type,
        body_md: sym.body_md ?? null,
        culture: sym.culture
          ? {
              slug: sym.culture.slug,
              name_en: sym.culture.name_en,
              name_native: sym.culture.name_native ?? null,
              category: sym.culture.category,
              theme_color: sym.culture.theme_color ?? null,
            }
          : null,
      }));
    return {
      position: activeStopRow.position,
      label_en: activeStopRow.label_en ?? activeStopRow.place.name_en,
      label_native: activeStopRow.label_native ?? null,
      body_md: activeStopRow.body_md ?? null,
      place: {
        slug: activeStopRow.place.slug,
        name_en: activeStopRow.place.name_en,
        name_native: activeStopRow.place.name_native ?? null,
      },
      symbols: symbolsAtPlace,
    };
  }, [activeStopRow, allSymbols]);

  useEffect(() => {
    if (!stopDetail) {
      setActiveSymbolId(null);
      return;
    }
    if (
      activeSymbolId &&
      stopDetail.symbols.some((s) => s.id === activeSymbolId)
    ) {
      return;
    }
    setActiveSymbolId(stopDetail.symbols[0]?.id ?? null);
  }, [stopDetail, activeSymbolId]);

  const handleSelectJourney = (slug: string | null) => {
    const next = new URLSearchParams(params);
    if (slug) next.set("journey", slug);
    else next.delete("journey");
    next.delete("stop");
    setParams(next, { replace: false });
  };

  const handleSelectStop = (position: number) => {
    setParam("stop", String(position));
  };

  const handleDistrictClick = (slug: string) => {
    if (journeySlug) {
      const stopHere = journeyStops.find((s) => s.place?.slug === slug);
      if (stopHere) {
        setParam("stop", String(stopHere.position));
        return;
      }
    }
    setParam("district", districtSlug === slug ? null : slug);
  };

  const sortedStops = journeyStops;
  const currentIdx = sortedStops.findIndex((s) => s.position === stopPosition);
  const hasPrev = currentIdx > 0;
  const hasNext = currentIdx >= 0 && currentIdx < sortedStops.length - 1;

  const onPrev = () => {
    if (currentIdx > 0) handleSelectStop(sortedStops[currentIdx - 1].position);
  };
  const onNext = () => {
    if (currentIdx >= 0 && currentIdx < sortedStops.length - 1)
      handleSelectStop(sortedStops[currentIdx + 1].position);
  };

  const themeColor = activeJourney?.theme_color ?? "#C9933C";
  const highlightSlugs = useMemo(() => {
    const set: string[] = [];
    if (activeJourney) {
      for (const s of journeyStops) {
        if (s.place?.slug) set.push(s.place.slug);
      }
    }
    if (districtSlug && !set.includes(districtSlug)) set.push(districtSlug);
    return set;
  }, [activeJourney, journeyStops, districtSlug]);

  return (
    <main className="bg-parchment dark:bg-charcoal">
      <div className="flex h-[calc(100vh-105px)] min-h-[640px]">
        <JourneyList
          journeys={filteredJourneys}
          activeSlug={journeySlug}
          onSelect={handleSelectJourney}
        />

        <section className="flex-1 flex flex-col min-w-0">
          {activeJourney ? (
            <JourneyHeader
              kicker={`Journey · ${activeJourney.title_en}`}
              kickerColor={themeColor}
              titleEn={journeyTitle(activeJourney.slug, activeJourney.title_en)}
              titleHi={activeJourney.title_native ?? activeJourney.title_en}
              summary={activeJourney.summary}
            />
          ) : (
            <ExplorerHeader />
          )}

          <JourneyMapCanvas
            highlightSlugs={highlightSlugs}
            onDistrictClick={handleDistrictClick}
            stops={stopPoints}
            themeColor={themeColor}
            activePosition={stopPosition}
            onStopClick={handleSelectStop}
            fadedSymbols={fadedSymbols}
            reducedMotion={reducedMotion}
            urlNote={
              journeySlug
                ? `?journey=${journeySlug}${stopPosition ? `&stop=${String(stopPosition).padStart(2, "0")}` : ""}`
                : "?free-explore"
            }
          />

          <StopCarousel
            items={carouselItems}
            activePosition={stopPosition}
            onSelect={handleSelectStop}
            themeColor={themeColor}
          />

          {journeysLoading && journeys.length === 0 && (
            <div className="px-8 pb-6 font-mono text-[11px] tracking-wide text-ink-3">
              loading journeys …
            </div>
          )}

          {districtSlug && (
            <div className="px-8 pb-6">
              <button
                type="button"
                onClick={() => setParam("district", null)}
                className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3 hover:text-ink dark:hover:text-parchment"
              >
                ✕ Filter · {districtSlug}
              </button>
            </div>
          )}
        </section>

        {stopDetail ? (
          <StopDetail
            stop={stopDetail}
            activeSymbolId={activeSymbolId}
            onSelectSymbol={setActiveSymbolId}
            onPrev={onPrev}
            onNext={onNext}
            hasPrev={hasPrev}
            hasNext={hasNext}
            totalStops={sortedStops.length}
          />
        ) : (
          <StopDetailEmpty />
        )}
      </div>
    </main>
  );
}

const JOURNEY_TITLES: Record<string, string> = {
  "folk-painters": "Four villages, one brush",
  "chhath-route": "A river, a sun, four mornings",
  "monastic-bihar": "Where the Buddha walked",
  "bhojpuri-tongue": "A tongue that walked across oceans",
};

function journeyTitle(slug: string, fallback: string) {
  return JOURNEY_TITLES[slug] ?? fallback;
}

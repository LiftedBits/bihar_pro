import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Bilingual, Kicker } from "../typography";
import { Pill, Placeholder, Button } from "../primitives";
import { CornerKolam, Divider } from "../motifs";
import { categoryToColor, categoryLabel } from "../../lib/theme";
import type { CultureCategory } from "../../lib/theme";
import { cn } from "../../lib/cn";

export interface StopDetailSymbol {
  id: string;
  name_en: string;
  name_native: string | null;
  type: string;
  body_md: string | null;
  culture: {
    slug: string;
    name_en: string;
    name_native: string | null;
    category: string;
    theme_color: string | null;
  } | null;
}

export interface StopDetailData {
  position: number;
  label_en: string;
  label_native: string | null;
  body_md: string | null;
  place: {
    slug: string;
    name_en: string;
    name_native: string | null;
  };
  symbols: StopDetailSymbol[];
}

interface StopDetailProps {
  stop: StopDetailData;
  activeSymbolId: string | null;
  onSelectSymbol: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  totalStops: number;
}

export function StopDetail({
  stop,
  activeSymbolId,
  onSelectSymbol,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  totalStops,
}: StopDetailProps) {
  const activeSymbol =
    stop.symbols.find((s) => s.id === activeSymbolId) ?? stop.symbols[0] ?? null;

  const category = (activeSymbol?.culture?.category ?? "history") as CultureCategory;
  const accentColor =
    activeSymbol?.culture?.theme_color ?? categoryToColor[category] ?? "#C9933C";

  return (
    <aside className="relative w-[320px] shrink-0 border-l border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal overflow-y-auto">
      <CornerKolam corner="tr" size={16} />

      <div className="px-5 py-5">
        <div className="font-mono text-[10px] tracking-[0.16em] text-ink-3 dark:text-parchment/55 uppercase">
          Bihar › {stop.place.name_en} › Stop {String(stop.position).padStart(2, "0")}
        </div>

        <Placeholder
          label={(activeSymbol?.name_en ?? stop.label_en).toLowerCase()}
          motif="lotus"
          className="h-40 mt-3"
        />

        {stop.symbols.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {stop.symbols.map((s) => {
              const isActive = s === activeSymbol;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectSymbol(s.id)}
                  className={cn(
                    "px-2.5 py-1 text-[11px] border rounded-full transition-colors",
                    isActive
                      ? "bg-ink text-parchment border-ink dark:bg-parchment dark:text-charcoal dark:border-parchment"
                      : "border-line/60 text-ink-2 hover:border-ink/40 dark:border-line/30 dark:text-parchment/80",
                  )}
                >
                  {s.name_en}
                </button>
              );
            })}
          </div>
        )}

        {activeSymbol?.culture && (
          <Kicker
            color="haldi"
            className="mt-4"
          >
            {categoryLabel[(activeSymbol.culture.category as CultureCategory) ?? "art"] ?? "Symbol"}
            {" · "}
            {activeSymbol.culture.name_en}
          </Kicker>
        )}

        <Bilingual
          en={stop.label_en}
          hi={stop.label_native ?? stop.place.name_native ?? stop.place.name_en}
          size="h3"
          className="mt-1.5"
        />

        {stop.body_md && (
          <div
            className="mt-3 pl-3 border-l-2 italic text-[13px] text-ink-2 dark:text-parchment/85 leading-relaxed"
            style={{ borderColor: accentColor }}
          >
            {stop.body_md}
          </div>
        )}

        {activeSymbol?.body_md && activeSymbol.body_md !== stop.body_md && (
          <p className="mt-3 text-[13px] text-ink-2 dark:text-parchment/85 leading-relaxed">
            {activeSymbol.body_md}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {activeSymbol?.culture && (
            <Link to={`/cultures/${activeSymbol.culture.slug}`}>
              <Pill className="hover:border-ink/50 dark:hover:border-parchment/50 transition-colors">
                Open culture <ArrowUpRight size={12} strokeWidth={1.6} />
              </Pill>
            </Link>
          )}
          <button type="button" className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs border border-line/60 dark:border-line/30 text-ink-2 dark:text-parchment/80 rounded-full hover:border-ink/40 transition-colors">
            Communities here
          </button>
        </div>

        <div
          className="mt-3 px-3 py-2 border border-dashed flex items-center justify-between text-[12px]"
          style={{ borderColor: accentColor, color: accentColor }}
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={12} strokeWidth={1.6} /> I'm from {stop.place.name_en}
          </span>
          <span aria-hidden>+</span>
        </div>

        <div className="my-4">
          <Divider motif="lotus" compact />
        </div>

        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="Previous stop"
          >
            <ArrowLeft size={13} strokeWidth={1.5} /> Prev
          </Button>
          <span className="font-mono text-[10px] text-ink-3 dark:text-parchment/55">
            {String(stop.position).padStart(2, "0")} / {String(totalStops).padStart(2, "0")}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Next stop"
          >
            Next <ArrowRight size={13} strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </aside>
  );
}

export function StopDetailEmpty() {
  return (
    <aside className="w-[320px] shrink-0 border-l border-line/70 dark:border-line/30 bg-parchment-deep/30 dark:bg-clay/40 px-5 py-5">
      <CornerKolam corner="tr" size={16} />
      <Kicker>Begin</Kicker>
      <p className="mt-3 text-[13px] text-ink-2 dark:text-parchment/80 leading-relaxed">
        Pick a journey from the left, or click any stop on the map. Each stop opens its place,
        its symbols, and the cultures that live there.
      </p>
      <div className="mt-4">
        <Divider motif="diamond" compact />
      </div>
      <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-ink-3 dark:text-parchment/55 uppercase">
        ← / → arrows<br />
        navigate stops on a journey
      </p>
    </aside>
  );
}

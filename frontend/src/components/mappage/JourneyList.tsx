import { Kicker } from "../typography";
import { Divider } from "../motifs";
import { cn } from "../../lib/cn";

export interface JourneySummary {
  slug: string;
  title_en: string;
  title_native: string | null;
  theme_color: string | null;
  stop_count: number;
}

interface JourneyListProps {
  journeys: JourneySummary[];
  activeSlug: string | null;
  onSelect: (slug: string | null) => void;
}

const filterCategories: { label: string; color: string }[] = [
  { label: "Art", color: "#C9933C" },
  { label: "History", color: "#2C3E6B" },
  { label: "Cuisine", color: "#A85438" },
  { label: "Music", color: "#5D7F4C" },
];

export function JourneyList({ journeys, activeSlug, onSelect }: JourneyListProps) {
  return (
    <aside className="w-[200px] shrink-0 border-r border-line/70 dark:border-line/30 bg-parchment-deep/40 dark:bg-clay/40 px-4 py-5 overflow-y-auto">
      <Kicker>Journeys</Kicker>

      <ul className="mt-3 space-y-1.5">
        {journeys.map((j) => {
          const isActive = j.slug === activeSlug;
          const color = j.theme_color ?? "#1C1917";
          return (
            <li key={j.slug}>
              <button
                type="button"
                onClick={() => onSelect(isActive ? null : j.slug)}
                aria-pressed={isActive}
                className={cn(
                  "w-full text-left px-3 py-2.5 border transition-colors",
                  "hover:bg-parchment dark:hover:bg-charcoal/80",
                  isActive
                    ? "bg-parchment dark:bg-charcoal/80 shadow-sm"
                    : "border-line/50 dark:border-line/20 bg-transparent",
                )}
                style={{
                  borderColor: isActive ? color : undefined,
                  borderWidth: isActive ? 1.5 : 1,
                }}
              >
                <div
                  className={cn(
                    "font-display text-sm leading-tight",
                    isActive ? "font-semibold" : "font-normal text-ink-2 dark:text-parchment/85",
                  )}
                  style={{ color: isActive ? color : undefined }}
                >
                  {j.title_en}
                </div>
                {j.title_native && (
                  <div className="deva text-[11px] mt-0.5 text-ink-3 dark:text-parchment/60">
                    {j.title_native}
                  </div>
                )}
                <div className="font-mono text-[10px] tracking-wide mt-1.5 text-ink-3 dark:text-parchment/60">
                  {j.stop_count} stop{j.stop_count === 1 ? "" : "s"}
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {activeSlug && (
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="mt-3 font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3 hover:text-ink dark:hover:text-parchment"
        >
          ← Free explore
        </button>
      )}

      <div className="mt-6">
        <Divider motif="diamond" compact />
      </div>

      <Kicker className="mt-4">Or filter by</Kicker>
      <ul className="mt-2 space-y-1.5">
        {filterCategories.map((c) => (
          <li key={c.label} className="flex items-center gap-2 text-xs text-ink-2 dark:text-parchment/80">
            <span
              aria-hidden
              className="inline-block w-2.5 h-2.5 rounded-full"
              style={{ background: c.color }}
            />
            {c.label}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[10px] font-mono tracking-wide text-ink-3 dark:text-parchment/60">
        Filter view — coming soon.
      </p>
    </aside>
  );
}

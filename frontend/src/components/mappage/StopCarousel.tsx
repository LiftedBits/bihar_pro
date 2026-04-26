import { useEffect, useRef } from "react";
import { cn } from "../../lib/cn";

export interface StopCarouselItem {
  position: number;
  label: string;
  placeName: string;
  symbolCount: number;
}

interface StopCarouselProps {
  items: StopCarouselItem[];
  activePosition: number | null;
  onSelect: (position: number) => void;
  themeColor?: string;
}

export function StopCarousel({ items, activePosition, onSelect, themeColor }: StopCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activePosition == null) return;
    const node = containerRef.current?.querySelector<HTMLButtonElement>(
      `[data-stop="${activePosition}"]`,
    );
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activePosition]);

  if (items.length === 0) return null;

  return (
    <div className="px-8 pb-4">
      <div
        ref={containerRef}
        className="flex gap-2.5 overflow-x-auto pb-1 -mb-1"
        role="listbox"
        aria-label="Journey stops"
      >
        {items.map((s) => {
          const isActive = s.position === activePosition;
          return (
            <button
              key={s.position}
              data-stop={s.position}
              role="option"
              aria-selected={isActive}
              type="button"
              onClick={() => onSelect(s.position)}
              className={cn(
                "shrink-0 w-[156px] text-left px-3 py-2.5 border transition-colors",
                isActive
                  ? "bg-parchment-deep dark:bg-clay shadow-sm"
                  : "bg-parchment dark:bg-charcoal/70 border-line/60 dark:border-line/30 hover:border-line dark:hover:border-line/60",
              )}
              style={{
                borderColor: isActive && themeColor ? themeColor : undefined,
                borderWidth: isActive ? 1.5 : 1,
              }}
            >
              <div
                className="font-mono text-[10px] tracking-[0.16em]"
                style={{ color: isActive && themeColor ? themeColor : undefined }}
              >
                STOP {String(s.position).padStart(2, "0")}
              </div>
              <div className="mt-1 font-display text-[15px] font-semibold text-ink dark:text-parchment leading-snug">
                {s.label}
              </div>
              {s.label !== s.placeName && (
                <div className="text-[11px] text-ink-3 dark:text-parchment/60 leading-snug">
                  {s.placeName}
                </div>
              )}
              <div className="mt-1.5 font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55">
                {s.symbolCount} symbol{s.symbolCount === 1 ? "" : "s"}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

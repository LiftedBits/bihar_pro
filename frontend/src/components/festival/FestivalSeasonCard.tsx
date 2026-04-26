import { Link } from "react-router-dom";
import { CornerKolam } from "../motifs/CornerKolam";
import { Bilingual } from "../typography/Bilingual";
import { Kicker } from "../typography/Kicker";
import { Button } from "../primitives/Button";
import { cn } from "../../lib/cn";

export interface FestivalDay {
  number: number;
  label_en: string;
  label_native: string;
  when: string;
}

export interface FestivalSeasonContent {
  kicker: string;
  title_en: string;
  title_native: string;
  blurb: string;
  days: FestivalDay[];
  current_day_index: number;
  primary_cta: { label: string; to: string };
  secondary_cta?: { label: string; to: string };
  next_event?: { kicker: string; title: string };
}

interface FestivalSeasonCardProps {
  content: FestivalSeasonContent;
  variant?: "banner" | "modal";
  className?: string;
}

// Self-contained: same body works inside the dismissible Home banner today
// and inside a modal later if surface refactors. No assumptions about its
// host beyond being a `relative` container that can absorb decorative
// CornerKolams.
export function FestivalSeasonCard({
  content,
  variant = "banner",
  className,
}: FestivalSeasonCardProps) {
  return (
    <div
      className={cn(
        "relative px-8 md:px-12 py-8 md:py-10",
        "bg-sindoor/[0.06] dark:bg-sindoor/[0.12]",
        variant === "banner" && "border-b-[1.5px] border-sindoor/60",
        variant === "modal" && "border border-sindoor/60",
        className,
      )}
    >
      <CornerKolam corner="tl" size={22} className="text-sindoor/70" />
      <CornerKolam corner="tr" size={22} className="text-sindoor/70" />

      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-12 items-center max-w-7xl mx-auto">
        <div>
          <Kicker color="sindoor">{content.kicker}</Kicker>
          <div className="mt-2">
            <Bilingual
              en={content.title_en}
              hi={content.title_native}
              size="h1"
              hiClassName="text-sindoor"
            />
          </div>
          <p className="mt-4 italic text-base md:text-lg text-ink-2 dark:text-parchment/80 max-w-xl leading-relaxed">
            {content.blurb}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={content.primary_cta.to}>
              <Button variant="accent">{content.primary_cta.label} →</Button>
            </Link>
            {content.secondary_cta && (
              <Link to={content.secondary_cta.to}>
                <Button variant="outline">{content.secondary_cta.label}</Button>
              </Link>
            )}
          </div>
        </div>

        <DayTimeline
          days={content.days}
          currentIndex={content.current_day_index}
          nextEvent={content.next_event}
        />
      </div>
    </div>
  );
}

function DayTimeline({
  days,
  currentIndex,
  nextEvent,
}: {
  days: FestivalDay[];
  currentIndex: number;
  nextEvent?: FestivalSeasonContent["next_event"];
}) {
  return (
    <div>
      <Kicker>
        Today · Day {currentIndex + 1} of {days.length}
      </Kicker>
      <div
        className="mt-4 grid relative"
        style={{ gridTemplateColumns: `repeat(${days.length}, 1fr)`, gap: 8 }}
      >
        <div
          aria-hidden
          className="absolute top-[14px] left-[12%] right-[12%] border-t-[1.5px] border-dashed border-sindoor/60"
        />
        {days.map((d, i) => {
          const isCurrent = i === currentIndex;
          return (
            <div key={d.number} className="relative text-center">
              <div
                className={cn(
                  "w-7 h-7 rounded-full mx-auto flex items-center justify-center font-mono font-bold text-[12px] border-2 border-sindoor",
                  isCurrent
                    ? "bg-sindoor text-parchment"
                    : "bg-parchment dark:bg-charcoal text-sindoor",
                )}
              >
                {d.number}
              </div>
              <div
                className={cn(
                  "mt-2 deva text-sm",
                  isCurrent ? "font-bold text-ink dark:text-parchment" : "text-ink-2 dark:text-parchment/80",
                )}
              >
                {d.label_native}
              </div>
              <div className="mt-0.5 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-3">
                {d.when}
              </div>
            </div>
          );
        })}
      </div>
      {nextEvent && (
        <div className="mt-4 px-3 py-2 border-[1.5px] border-sindoor bg-parchment dark:bg-charcoal text-center">
          <Kicker color="sindoor">{nextEvent.kicker}</Kicker>
          <div className="font-display font-semibold mt-1 text-base">
            {nextEvent.title}
          </div>
        </div>
      )}
    </div>
  );
}

import { Bilingual, Kicker } from "../typography";
import { Button } from "../primitives";
import { Bookmark } from "lucide-react";

interface JourneyHeaderProps {
  kicker?: string;
  kickerColor?: string;
  titleEn: string;
  titleHi: string;
  summary?: string | null;
  onSave?: () => void;
}

export function JourneyHeader({
  kicker,
  kickerColor,
  titleEn,
  titleHi,
  summary,
  onSave,
}: JourneyHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-6 px-8 pt-6 pb-3">
      <div className="min-w-0">
        {kicker && (
          <div
            className="font-sans uppercase text-[11px] font-semibold tracking-[0.18em]"
            style={{ color: kickerColor ?? undefined }}
          >
            {kicker}
          </div>
        )}
        <Bilingual en={titleEn} hi={titleHi} size="h2" className="mt-1.5" />
        {summary && (
          <p className="mt-2 text-sm text-ink-2 dark:text-parchment/80 max-w-2xl leading-relaxed">
            {summary}
          </p>
        )}
      </div>
      <div className="shrink-0 pt-1">
        <Button variant="outline" size="sm" onClick={onSave}>
          <Bookmark size={14} strokeWidth={1.5} /> Save journey
        </Button>
      </div>
    </div>
  );
}

export function ExplorerHeader() {
  return (
    <div className="px-8 pt-6 pb-3">
      <Kicker>Explore</Kicker>
      <Bilingual
        en="The map of Bihar"
        hi="बिहार का नक्शा"
        size="h2"
        className="mt-1.5"
      />
      <p className="mt-2 text-sm text-ink-2 dark:text-parchment/80 max-w-2xl leading-relaxed">
        Pick a journey from the left to follow a thread, or click any district to begin.
      </p>
    </div>
  );
}

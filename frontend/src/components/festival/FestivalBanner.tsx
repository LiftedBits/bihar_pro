import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  FestivalSeasonCard,
  type FestivalSeasonContent,
} from "./FestivalSeasonCard";

interface FestivalBannerProps {
  content: FestivalSeasonContent;
  // localStorage key so the dismissal sticks per-festival, not globally
  dismissKey: string;
}

// Dismissible chrome around the FestivalSeasonCard body.
// If the user closes it, we remember per dismissKey (so a new festival
// next season gets a fresh banner). When the surface refactors into a
// modal, swap this wrapper for a Dialog and reuse FestivalSeasonCard
// untouched.
export function FestivalBanner({ content, dismissKey }: FestivalBannerProps) {
  const storageKey = `festival-banner-dismissed:${dismissKey}`;
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    setDismissed(localStorage.getItem(storageKey) === "1");
  }, [storageKey]);

  if (dismissed) return null;

  return (
    <div className="relative">
      <FestivalSeasonCard content={content} variant="banner" />
      <button
        type="button"
        aria-label="Dismiss festival banner"
        onClick={() => {
          localStorage.setItem(storageKey, "1");
          setDismissed(true);
        }}
        className="absolute top-3 right-3 p-1.5 rounded-full text-sindoor hover:bg-sindoor/10 transition-colors"
      >
        <X size={18} strokeWidth={1.6} />
      </button>
    </div>
  );
}

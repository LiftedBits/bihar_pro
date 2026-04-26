import { Link } from "react-router-dom";
import { Share2, Plus, Bookmark, BookmarkCheck } from "lucide-react";
import { CornerKolam } from "../motifs";
import { Bilingual, Kicker } from "../typography";
import { Button, Pill } from "../primitives";
import { categoryLabel } from "../../lib/theme";
import type { CultureCategory } from "../../lib/theme";

const CATEGORY_PARENT: Record<string, string> = {
  art: "ART FORMS",
  craft: "CRAFTS",
  cuisine: "CUISINES",
  language: "LANGUAGES",
  music: "MUSIC",
  dance: "DANCE",
  festival: "FESTIVALS",
  history: "HISTORY",
  ritual: "RITUALS",
};

interface CultureHeroProps {
  category: string;
  themeColor: string;
  nameEn: string;
  nameHi: string;
  period: string | null;
  region: string | null;
  tagline: string | null;
  practitionerCount: number;
  communityCount: number;
  isFollowing: boolean;
  onToggleFollow: () => void;
}

export function CultureHero({
  category,
  themeColor,
  nameEn,
  nameHi,
  period,
  region,
  tagline,
  practitionerCount,
  communityCount,
  isFollowing,
  onToggleFollow,
}: CultureHeroProps) {
  const cat = category as CultureCategory;
  const parentLabel = CATEGORY_PARENT[category] ?? "CULTURES";
  const heroBg = `${themeColor}14`;

  return (
    <section
      className="relative px-10 lg:px-16 pt-12 pb-8 border-b border-line/60 dark:border-line/30"
      style={{ background: heroBg }}
    >
      <CornerKolam corner="tl" size={26} />
      <CornerKolam corner="tr" size={26} />

      <div className="font-mono text-[11px] tracking-[0.18em]" style={{ color: themeColor }}>
        <Link to="/cultures/madhubani" className="hover:underline opacity-70">
          CULTURES
        </Link>
        {" › "}
        {parentLabel}
        {" › "}
        {nameEn.toUpperCase()}
      </div>

      <div className="mt-4 flex items-end justify-between gap-8 flex-wrap">
        <div className="min-w-0 flex-1">
          <Kicker className="!font-semibold" color={categoryColorKey(cat)}>
            {categoryLabel[cat] ?? "Culture"}
            {period ? ` · ${period}` : ""}
          </Kicker>
          <Bilingual en={nameEn} hi={nameHi} size="h1" className="mt-2" />
          {tagline && (
            <p className="mt-3 italic text-base text-ink-2 dark:text-parchment/85 max-w-2xl leading-relaxed">
              {tagline}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {region && <Pill>Region · {region}</Pill>}
            <Pill>{practitionerCount} practitioner{practitionerCount === 1 ? "" : "s"}</Pill>
            <Pill>{communityCount} active communit{communityCount === 1 ? "y" : "ies"}</Pill>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button variant="outline" size="sm">
            <Share2 size={13} strokeWidth={1.5} /> Share
          </Button>
          <Button variant="outline" size="sm">
            <Plus size={13} strokeWidth={1.5} /> Contribute
          </Button>
          <Button
            variant={isFollowing ? "outline" : "accent"}
            size="sm"
            onClick={onToggleFollow}
          >
            {isFollowing ? (
              <>
                <BookmarkCheck size={13} strokeWidth={1.5} /> Following
              </>
            ) : (
              <>
                <Bookmark size={13} strokeWidth={1.5} /> Follow
              </>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}

function categoryColorKey(
  cat: CultureCategory,
): "haldi" | "sindoor" | "saffron" | "indigo" | "peepal" | "ink" {
  switch (cat) {
    case "festival":
      return "sindoor";
    case "art":
    case "craft":
      return "haldi";
    case "cuisine":
      return "saffron";
    case "language":
    case "history":
      return "indigo";
    case "music":
    case "dance":
      return "peepal";
    case "ritual":
      return "saffron";
    default:
      return "ink";
  }
}

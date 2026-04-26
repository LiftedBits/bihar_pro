import { Link } from "react-router-dom";
import { Bilingual } from "../typography/Bilingual";
import { Kicker } from "../typography/Kicker";
import { Button } from "../primitives/Button";
import { Placeholder } from "../primitives/Placeholder";
import { useCultures } from "../../data/queries";
import { categoryLabel } from "../../lib/theme";
import type { CultureCategory } from "../../lib/theme";

export function ChapterCulturesInSeason() {
  const { data: cultures } = useCultures();
  const list = cultures ?? [];
  const featured = list.find((c) => c.slug === "madhubani") ?? list[0];
  const others = list.filter((c) => c.id !== featured?.id).slice(0, 3);

  return (
    <section className="px-6 md:px-16 py-12">
      <header className="flex justify-between items-baseline gap-6 flex-wrap">
        <div>
          <Kicker color="haldi">Chapter II · Cultures in season</Kicker>
          <h2 className="font-display font-medium text-3xl md:text-4xl mt-2 tracking-tight">
            Four quiet masters, waiting.
          </h2>
        </div>
        <Link to="/cultures/madhubani">
          <Button variant="outline" size="sm">All {list.length} cultures →</Button>
        </Link>
      </header>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-6">
        {featured && (
          <Link to={`/cultures/${featured.slug}`} className="group">
            <Placeholder
              label="featured"
              className="h-64 md:h-80"
              motif="lotus"
            />
            <div className="mt-3">
              <Kicker color="haldi">
                Featured · {categoryLabel[featured.category as CultureCategory] ?? featured.category}
              </Kicker>
              <div className="mt-1">
                <Bilingual
                  en={featured.name_en}
                  hi={featured.name_native ?? ""}
                  size="h2"
                  inline
                />
              </div>
              <p className="mt-2 text-sm italic text-ink-2 dark:text-parchment/80 line-clamp-2">
                {featured.tagline}
              </p>
              <div className="mt-2 font-mono text-[11px] text-ink-3 group-hover:text-ink transition-colors">
                ↗ Open the entry
              </div>
            </div>
          </Link>
        )}

        {others.map((c) => (
          <Link key={c.id} to={`/cultures/${c.slug}`} className="group">
            <Placeholder
              label=""
              className="h-40"
              motif={pickMotif(c.category)}
            />
            <div className="mt-3">
              <Kicker
                color={pickKickerColor(c.category)}
              >
                {categoryLabel[c.category as CultureCategory] ?? c.category}
              </Kicker>
              <div className="mt-1">
                <Bilingual
                  en={c.name_en}
                  hi={c.name_native ?? ""}
                  size="h3"
                  inline
                />
              </div>
              <p className="mt-1 text-xs italic text-ink-3 line-clamp-2">
                {c.tagline}
              </p>
              <div className="mt-2 font-mono text-[11px] text-ink-3 group-hover:text-ink transition-colors">
                ↗ entry
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function pickMotif(category: string): "lotus" | "fish" | "sun" | "diamond" {
  switch (category) {
    case "festival": return "sun";
    case "cuisine":  return "fish";
    case "music":
    case "dance":
    case "language": return "diamond";
    default:         return "lotus";
  }
}

function pickKickerColor(category: string) {
  switch (category) {
    case "festival": return "sindoor";
    case "art":
    case "craft":    return "haldi";
    case "cuisine":  return "sindoor";
    case "language":
    case "history":  return "indigo";
    case "music":
    case "dance":    return "peepal";
    default:         return "haldi";
  }
}

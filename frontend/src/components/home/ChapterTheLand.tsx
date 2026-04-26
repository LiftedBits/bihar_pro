import { Link } from "react-router-dom";
import { Bilingual } from "../typography/Bilingual";
import { Kicker } from "../typography/Kicker";
import { Button } from "../primitives/Button";
import { BiharMap } from "../map/BiharMap";

const HIGHLIGHTS = ["patna", "madhubani", "gaya", "darbhanga", "muzaffarpur"];

export function ChapterTheLand() {
  return (
    <section className="px-6 md:px-16 py-10 grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-10 items-center bg-haldi/[0.06] dark:bg-haldi/[0.10] border-y border-line dark:border-line/40">
      <div>
        <Kicker color="haldi">Chapter I · The land</Kicker>
        <div className="mt-2">
          <Bilingual
            en="Begin where the rivers do."
            hi="नदी से आरंभ करें"
            size="h1"
          />
        </div>
        <p className="mt-4 text-base leading-[1.7] text-ink-2 dark:text-parchment/80 max-w-md">
          Thirty-eight districts, a thousand stories. The land holds them in a shape made by three rivers — Ganga, Kosi, Gandak — and the people who built villages where the rivers turned.
        </p>
        <div className="mt-5 flex gap-3 flex-wrap">
          <Link to="/map">
            <Button variant="solid">Open the map →</Button>
          </Link>
          <Link to="/map">
            <Button variant="outline" size="sm">Browse 38 districts</Button>
          </Link>
        </div>
        <div className="mt-5 font-mono text-[11px] tracking-[0.12em] text-ink-3">
          1,284 places · 38 districts · 41 countries of diaspora
        </div>
      </div>

      <div className="h-72 md:h-80">
        <BiharMap highlightSlugs={HIGHLIGHTS} />
      </div>
    </section>
  );
}

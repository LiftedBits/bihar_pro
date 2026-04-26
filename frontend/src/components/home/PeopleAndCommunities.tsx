import { Link } from "react-router-dom";
import { Kicker } from "../typography/Kicker";
import { Avatar } from "../primitives/Avatar";
import { Button } from "../primitives/Button";
import { Ornament } from "../motifs/Ornament";
import { useActiveCommunities, useFeaturedProfiles } from "../../data/queries";

export function PeopleAndCommunities() {
  return (
    <section className="px-6 md:px-16 py-10 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12">
      <People />
      <Communities />
    </section>
  );
}

function People() {
  const { data: profiles } = useFeaturedProfiles(4);
  return (
    <div>
      <Kicker color="ink">People to follow · नए लोग</Kicker>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {(profiles ?? []).map((p) => (
          <article
            key={p.id}
            className="border border-line-soft dark:border-line/30 p-3 flex gap-3 items-center"
          >
            <Avatar initials={initialsOf(p.name_en)} size={42} ring />
            <div className="flex-1 min-w-0">
              <Link
                to={`/profiles/${p.handle}`}
                className="block text-sm font-semibold hover:text-saffron transition-colors"
              >
                {p.name_en}
              </Link>
              <div className="text-[11px] italic text-ink-3 truncate">
                {p.tagline}
              </div>
            </div>
            <Button variant="outline" size="sm">Follow</Button>
          </article>
        ))}
      </div>
    </div>
  );
}

const motifFor = (i: number) =>
  ["lotus", "fish", "sun", "diamond"][i % 4] as
    "lotus" | "fish" | "sun" | "diamond";

function Communities() {
  const { data: communities } = useActiveCommunities(4);
  return (
    <div>
      <Kicker color="ink">Active communities</Kicker>
      <ul className="mt-3 divide-y divide-dashed divide-line-soft dark:divide-line/20">
        {(communities ?? []).map((c, i) => (
          <li key={c.id} className="py-3 flex justify-between items-center gap-3">
            <Link
              to={`/communities/${c.slug}`}
              className="flex gap-2 items-center hover:text-saffron transition-colors"
            >
              <Ornament kind={motifFor(i)} size={14} />
              <span className="text-sm">{c.name_en}</span>
            </Link>
            <span className="font-mono text-[11px] text-ink-3">
              {c.member_count.toLocaleString()} members
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("");
}

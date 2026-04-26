import { Link } from "react-router-dom";
import { Kicker } from "../typography";
import { Pill } from "../primitives";
import { BiharMap } from "../map";
import { categoryToColor } from "../../lib/theme";
import type { CultureCategory } from "../../lib/theme";

export interface SidebarPlace {
  id: string;
  slug: string;
  name_en: string;
}

export interface SidebarCommunity {
  id: string;
  slug: string;
  name_en: string;
  name_native: string | null;
  tagline: string | null;
  member_count: number;
}

export interface SidebarRelatedCulture {
  id: string;
  slug: string;
  name_en: string;
  name_native: string | null;
  category: string;
  tagline: string | null;
}

interface CultureSidebarProps {
  places: SidebarPlace[];
  communities: SidebarCommunity[];
  relatedCultures: SidebarRelatedCulture[];
}

export function CultureSidebar({
  places,
  communities,
  relatedCultures,
}: CultureSidebarProps) {
  const placeSlugs = places.map((p) => p.slug);

  return (
    <aside className="space-y-4">
      <SidebarCard title="Originating places">
        {places.length === 0 ? (
          <p className="mt-2 text-[12px] text-ink-3 italic">No places linked yet.</p>
        ) : (
          <>
            <div className="mt-2 h-[160px] relative bg-parchment dark:bg-clay/40 border border-line/40 dark:border-line/20">
              <BiharMap highlightSlugs={placeSlugs} showLabels={false} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {places.map((p) => (
                <Link key={p.id} to={`/map?district=${p.slug}`}>
                  <Pill className="hover:border-ink/50 transition-colors">{p.name_en}</Pill>
                </Link>
              ))}
            </div>
          </>
        )}
      </SidebarCard>

      <SidebarCard title="Communities practising">
        {communities.length === 0 ? (
          <p className="mt-2 text-[12px] text-ink-3 italic">No communities yet.</p>
        ) : (
          <ul className="mt-2 divide-y divide-dashed divide-line/60 dark:divide-line/30">
            {communities.map((c) => (
              <li key={c.id} className="py-2 flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <Link
                    to={`/communities/${c.slug}`}
                    className="font-display text-sm font-semibold text-ink dark:text-parchment hover:underline"
                  >
                    {c.name_en}
                  </Link>
                  <div className="font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55">
                    {c.member_count} member{c.member_count === 1 ? "" : "s"}
                  </div>
                </div>
                <Link
                  to={`/communities/${c.slug}`}
                  className="font-mono text-[10px] tracking-[0.14em] uppercase text-ink-3 hover:text-ink dark:hover:text-parchment"
                >
                  open →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </SidebarCard>

      <SidebarCard title="Related cultures">
        {relatedCultures.length === 0 ? (
          <p className="mt-2 text-[12px] text-ink-3 italic">No related entries yet.</p>
        ) : (
          <ul className="mt-2 divide-y divide-dashed divide-line/60 dark:divide-line/30">
            {relatedCultures.map((r) => {
              const color = categoryToColor[r.category as CultureCategory] ?? "#1C1917";
              return (
                <li key={r.id} className="py-2">
                  <Link to={`/cultures/${r.slug}`} className="block group">
                    <div className="flex items-baseline gap-2">
                      <span
                        aria-hidden
                        className="inline-block w-2 h-2 rounded-full mt-1"
                        style={{ background: color }}
                      />
                      <div className="font-display text-sm font-semibold text-ink dark:text-parchment group-hover:underline">
                        {r.name_en}
                      </div>
                      {r.name_native && (
                        <div className="deva text-[12px] text-ink-3 dark:text-parchment/60">
                          · {r.name_native}
                        </div>
                      )}
                    </div>
                    {r.tagline && (
                      <p className="ml-4 text-[12px] italic text-ink-3 dark:text-parchment/60 leading-snug">
                        {r.tagline}
                      </p>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </SidebarCard>
    </aside>
  );
}

interface SidebarCardProps {
  title: string;
  children: React.ReactNode;
}

function SidebarCard({ title, children }: SidebarCardProps) {
  return (
    <div className="border border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal/70 p-4">
      <Kicker>{title}</Kicker>
      {children}
    </div>
  );
}

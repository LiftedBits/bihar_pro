import { Link } from "react-router-dom";
import { Kicker } from "../typography";
import { Avatar, DateBlock } from "../primitives";
import { Divider } from "../motifs";
import { BiharMap } from "../map";

export interface RootedInProps {
  placeName: string | null;
  placeNative: string | null;
  region: string | null;
  cultureName: string | null;
  cultureSlug: string | null;
  themeColor: string;
}

export function RootedIn({
  placeName,
  placeNative,
  region,
  cultureName,
  cultureSlug,
  themeColor,
}: RootedInProps) {
  return (
    <SidebarCard>
      <Kicker>Rooted in</Kicker>
      <div className="mt-3 flex items-center gap-3">
        <div
          className="w-14 h-14 shrink-0 border border-line/60 dark:border-line/30 flex items-center justify-center"
          style={{ background: `${themeColor}1c` }}
        >
          <span className="font-display text-base text-ink dark:text-parchment">
            {(placeName ?? "?").slice(0, 2)}
          </span>
        </div>
        <div className="min-w-0">
          <div className="font-display text-sm font-semibold text-ink dark:text-parchment">
            {placeName ?? "Across Bihar"}
          </div>
          <div className="font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55">
            {[region, placeNative].filter(Boolean).join(" · ") || "—"}
          </div>
        </div>
      </div>
      <div className="my-3">
        <Divider motif="diamond" compact />
      </div>
      <Kicker>Practising</Kicker>
      {cultureName && cultureSlug ? (
        <Link
          to={`/cultures/${cultureSlug}`}
          className="mt-2 flex items-center gap-2 text-[13px] text-ink dark:text-parchment hover:underline"
        >
          <span
            aria-hidden
            className="inline-block w-2.5 h-2.5 rounded-full"
            style={{ background: themeColor }}
          />
          {cultureName}
        </Link>
      ) : (
        <p className="mt-2 text-[13px] italic text-ink-3">An open-cultural community.</p>
      )}
    </SidebarCard>
  );
}

export interface StewardData {
  handle: string;
  name_en: string;
  name_native: string | null;
  origin: string | null;
  current: string | null;
}

interface StewardsProps {
  stewards: StewardData[];
}

export function Stewards({ stewards }: StewardsProps) {
  if (stewards.length === 0) return null;
  return (
    <SidebarCard>
      <Kicker>Stewards · संरक्षक</Kicker>
      <ul className="mt-3 space-y-3">
        {stewards.map((s) => (
          <li key={s.handle}>
            <Link
              to={`/profiles/${s.handle}`}
              className="flex items-center gap-3 group"
            >
              <Avatar
                initials={initials(s.name_en)}
                size={32}
                ring
              />
              <div className="min-w-0">
                <div className="font-display text-[13px] font-semibold text-ink dark:text-parchment group-hover:underline">
                  {s.name_en}
                </div>
                {(s.origin || s.current) && (
                  <div className="font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55">
                    {s.origin ?? "?"}
                    {s.current && s.current !== s.origin ? ` → ${s.current}` : ""}
                  </div>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </SidebarCard>
  );
}

interface OriginsProps {
  highlightSlugs: string[];
  totalMembers: number;
  topOrigins: { name: string; count: number }[];
}

export function Origins({ highlightSlugs, totalMembers, topOrigins }: OriginsProps) {
  return (
    <SidebarCard>
      <Kicker>Origins of members</Kicker>
      <div className="mt-2 relative h-[140px] bg-parchment dark:bg-clay/40 border border-line/40 dark:border-line/20">
        <BiharMap highlightSlugs={highlightSlugs} showLabels={false} />
        <div className="absolute bottom-1.5 right-2 font-mono text-[9px] tracking-wide text-ink-3 dark:text-parchment/55">
          {totalMembers} pin{totalMembers === 1 ? "" : "s"}
        </div>
      </div>
      {topOrigins.length > 0 && (
        <div className="mt-2 font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55">
          Top ·{" "}
          {topOrigins
            .slice(0, 4)
            .map((o) => `${o.name} ${o.count}`)
            .join(" · ")}
        </div>
      )}
    </SidebarCard>
  );
}

export interface UpcomingEventLite {
  id: string;
  slug: string;
  name_en: string;
  starts_at: string;
  place_name: string | null;
}

interface UpcomingProps {
  events: UpcomingEventLite[];
}

export function Upcoming({ events }: UpcomingProps) {
  if (events.length === 0) return null;
  return (
    <SidebarCard>
      <Kicker>Upcoming · events</Kicker>
      <ul className="mt-2 divide-y divide-dashed divide-line/60 dark:divide-line/30">
        {events.map((e) => {
          const d = new Date(e.starts_at);
          const month = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
          const day = d.getDate();
          return (
          <li key={e.id} className="py-2.5">
            <Link
              to={`/events/${e.slug}`}
              className="flex items-start gap-3 group"
            >
              <DateBlock month={month} day={day} />
              <div className="min-w-0">
                <div className="font-display text-[13px] font-semibold text-ink dark:text-parchment leading-snug group-hover:underline">
                  {e.name_en}
                </div>
                {e.place_name && (
                  <div className="font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55 mt-0.5">
                    {e.place_name}
                  </div>
                )}
              </div>
            </Link>
          </li>
          );
        })}
      </ul>
    </SidebarCard>
  );
}

interface SidebarCardProps {
  children: React.ReactNode;
}

function SidebarCard({ children }: SidebarCardProps) {
  return (
    <div className="border border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal/70 p-4">
      {children}
    </div>
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

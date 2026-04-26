import { Link } from "react-router-dom";
import { Kicker } from "../typography/Kicker";
import { Avatar } from "../primitives/Avatar";
import { DateBlock } from "../primitives/DateBlock";
import { Button } from "../primitives/Button";
import { Divider } from "../motifs/Divider";
import { useFeaturedProfiles, useUpcomingEvents } from "../../data/queries";

const MONTH_ABBR = [
  "JAN","FEB","MAR","APR","MAY","JUN",
  "JUL","AUG","SEP","OCT","NOV","DEC",
] as const;

export function ChapterVoicesCalendar() {
  return (
    <section className="px-6 md:px-16 py-10">
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-12">
        <Voices />
        <Calendar />
      </div>
      <div className="mt-10">
        <Divider motif="diamond" />
      </div>
    </section>
  );
}

function Voices() {
  const { data: profiles } = useFeaturedProfiles(3);
  return (
    <div>
      <Kicker color="sindoor">Chapter III · Voices</Kicker>
      <h2 className="font-display font-medium text-3xl mt-2 tracking-tight">
        Letters from everywhere Bihar is.
      </h2>
      <ul className="mt-6 divide-y divide-dashed divide-line-soft dark:divide-line/20">
        {(profiles ?? []).map((p) => {
          const origin = (p.origin as { name_en?: string } | null)?.name_en;
          const current = (p.current as { name_en?: string } | null)?.name_en;
          return (
            <li key={p.id} className="py-5 flex gap-4">
              <Avatar initials={initialsOf(p.name_en)} size={42} ring />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold">
                  {p.name_en}
                  <span className="ml-2 font-normal font-mono text-[11px] text-ink-3">
                    · {origin ?? "—"} → {current ?? "—"}
                  </span>
                </div>
                {p.tagline && (
                  <blockquote className="mt-2 border-l-2 border-haldi pl-3 italic text-base">
                    "{p.tagline}"
                  </blockquote>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-4">
        <Link to="/about">
          <Button variant="outline" size="sm">More voices →</Button>
        </Link>
      </div>
    </div>
  );
}

function Calendar() {
  const { data: events } = useUpcomingEvents(5);
  return (
    <div>
      <Kicker color="haldi">Cultural calendar</Kicker>
      <ul className="mt-3 divide-y divide-line-soft dark:divide-line/20">
        {(events ?? []).map((e) => {
          const d = new Date(e.starts_at);
          const month = MONTH_ABBR[d.getMonth()];
          const day = String(d.getDate()).padStart(2, "0");
          const placeName = (e.place as { name_en?: string } | null)?.name_en;
          return (
            <li key={e.id} className="py-3 flex gap-3 items-center">
              <DateBlock month={month} day={day} />
              <div className="flex-1 min-w-0">
                <Link
                  to={`/events/${e.slug}`}
                  className="text-sm font-semibold hover:text-saffron transition-colors line-clamp-1"
                >
                  {e.name_en}
                </Link>
                <div className="font-mono text-[11px] text-ink-3 mt-1">
                  {placeName ?? "Online"}
                </div>
              </div>
              <Button variant="outline" size="sm">RSVP</Button>
            </li>
          );
        })}
        {(events ?? []).length === 0 && (
          <li className="py-6 text-sm italic text-ink-3">
            No upcoming events scheduled. Check back soon.
          </li>
        )}
      </ul>
      <div className="mt-3">
        <Button variant="ghost" size="sm">Full calendar →</Button>
      </div>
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

import { Kicker } from "../typography";

export interface TimelineEntry {
  position: number;
  year_label: string;
  body_md: string;
}

interface TimelineProps {
  entries: TimelineEntry[];
}

export function Timeline({ entries }: TimelineProps) {
  if (entries.length === 0) return null;
  return (
    <section>
      <Kicker>Deep history · timeline</Kicker>
      <ol className="mt-3 border-l-2 border-line/70 dark:border-line/30 pl-6 ml-1">
        {entries.map((e) => (
          <li key={e.position} className="relative py-3">
            <span
              aria-hidden
              className="absolute -left-[31px] top-[18px] w-2 h-2 rounded-full bg-haldi"
            />
            <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-3 dark:text-parchment/55">
              {e.year_label}
            </div>
            <p className="mt-1 text-[14px] text-ink dark:text-parchment/90 leading-relaxed">
              {e.body_md}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

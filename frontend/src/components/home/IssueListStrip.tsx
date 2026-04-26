import { Kicker } from "../typography/Kicker";

const stories = [
  "Madhubani",
  "Walking to Nalanda",
  "11 Chhaths of thekua",
  "Bhojpuri lullabies, mapped",
  "A letter from Toronto",
];

export function IssueListStrip() {
  return (
    <section className="px-6 md:px-16 py-3 border-b border-line/60 dark:border-line/30 flex items-center gap-4 flex-wrap text-xs text-ink-2 dark:text-parchment/80">
      <Kicker color="ink" className="!tracking-[0.18em]">
        In this issue
      </Kicker>
      <span className="text-ink-3">·</span>
      {stories.map((s, i) => (
        <span key={s} className="flex items-center gap-4">
          <span className="hover:text-ink dark:hover:text-parchment cursor-pointer transition-colors">
            {s}
          </span>
          {i < stories.length - 1 && <span className="text-ink-3">·</span>}
        </span>
      ))}
      <span className="ml-auto font-mono text-[11px] text-ink-3">↗ all stories</span>
    </section>
  );
}

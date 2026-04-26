import { Divider } from "../motifs";

interface PullQuoteProps {
  quote: string;
  attribution?: string;
}

export function PullQuote({ quote, attribution }: PullQuoteProps) {
  return (
    <section className="px-10 lg:px-32 py-10 bg-parchment-deep/50 dark:bg-clay/40 text-center">
      <div className="max-w-[160px] mx-auto">
        <Divider motif="lotus" compact />
      </div>
      <blockquote className="mt-4 deva text-2xl md:text-3xl italic text-ink dark:text-parchment leading-snug">
        “{quote}”
      </blockquote>
      {attribution && (
        <div className="mt-3 font-mono text-[11px] tracking-[0.16em] text-ink-3 dark:text-parchment/55">
          — {attribution}
        </div>
      )}
    </section>
  );
}

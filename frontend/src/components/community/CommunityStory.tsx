import { Kicker } from "../typography";
import { Divider } from "../motifs";
import { Placeholder } from "../primitives";

interface IntroductionProps {
  leadEn: string;
  manifesto: string;
  pullQuote?: string;
}

export function Introduction({ leadEn, manifesto, pullQuote }: IntroductionProps) {
  const paragraphs = manifesto
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const [first, ...rest] = paragraphs;
  return (
    <section>
      <Kicker>An introduction</Kicker>
      <h2 className="mt-2 font-display deva text-2xl md:text-3xl text-ink dark:text-parchment leading-snug font-medium">
        {leadEn}
      </h2>

      {first && (
        <p className="mt-4 text-[15px] leading-[1.75] text-ink dark:text-parchment/90 first-letter:font-display first-letter:text-[46px] first-letter:leading-[0.9] first-letter:font-medium first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-haldi">
          {first}
        </p>
      )}

      {pullQuote && (
        <blockquote className="mt-5 pl-4 border-l-2 border-haldi italic text-base text-ink-2 dark:text-parchment/85 leading-relaxed">
          “{pullQuote}”
        </blockquote>
      )}

      {rest.map((p, i) => (
        <p key={i} className="mt-4 text-[15px] leading-[1.75] text-ink dark:text-parchment/90">
          {p}
        </p>
      ))}
    </section>
  );
}

const VALUES: { title: string; body: string }[] = [
  { title: "Credit the line", body: "No painting without its lineage." },
  { title: "Teach, don't guard", body: "Every question deserves a brush." },
  { title: "Dignity, indoors and out", body: "No condescension — to anyone." },
  { title: "Bilingual by breath", body: "English and the mother tongue, equally carried." },
];

export function Values() {
  return (
    <section>
      <Kicker>Our values · मूल्य</Kicker>
      <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {VALUES.map((v, i) => (
          <li
            key={v.title}
            className="border border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal/70 px-4 py-3"
          >
            <div className="font-display text-[14px] font-semibold text-ink dark:text-parchment">
              <span className="font-mono text-[11px] tracking-wide text-haldi mr-2">
                0{i + 1}
              </span>
              {v.title}
            </div>
            <p className="mt-1.5 text-[13px] italic text-ink-2 dark:text-parchment/80 leading-snug">
              {v.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function MadeGallery() {
  return (
    <section>
      <Kicker>What we have made · हमारी रचनाएँ</Kicker>
      <div className="mt-3 grid grid-cols-[1.3fr_1fr_1fr] gap-2.5">
        <Placeholder label="work · 1" motif="lotus" className="row-span-2 h-[208px]" />
        <Placeholder label="work · 2" motif="fish" className="h-[100px]" />
        <Placeholder label="work · 4" motif="diamond" className="h-[100px]" />
        <Placeholder label="work · 3" motif="sun" className="h-[100px]" />
        <Placeholder label="work · 5" motif="kolam" className="h-[100px]" />
      </div>
    </section>
  );
}

interface InsiderTeaserProps {
  onJoin: () => void;
}

export function InsiderTeaser({ onJoin }: InsiderTeaserProps) {
  return (
    <section className="relative px-7 py-6 border border-dashed border-haldi bg-haldi/[0.06]">
      <div className="absolute top-2 left-2 text-haldi/80">
        <Divider motif="diamond" compact className="!text-haldi/80" />
      </div>
      <Kicker color="haldi">Inside the circle</Kicker>
      <h3 className="mt-2 font-display text-2xl text-ink dark:text-parchment leading-snug">
        Members share daily sketches, critiques, recipes, and patterns.
      </h3>
      <p className="mt-2 text-sm italic text-ink-2 dark:text-parchment/80">
        The feed, events, and resources live here — for members only.
      </p>
      <button
        type="button"
        onClick={onJoin}
        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-sindoor text-parchment text-sm font-medium hover:bg-sindoor/90"
      >
        Request to join →
      </button>
    </section>
  );
}

import type { ReactNode } from "react";
import { Kicker } from "../typography";
import { Divider } from "../motifs";
import { Placeholder } from "../primitives";

interface OverviewProps {
  body: string;
}

export function Overview({ body }: OverviewProps) {
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  const [first, ...rest] = paragraphs;

  return (
    <section>
      <Kicker>Origin & overview</Kicker>
      {first && (
        <p className="mt-3 text-[15px] leading-[1.75] text-ink dark:text-parchment/90 first-letter:font-display first-letter:text-[54px] first-letter:leading-[0.9] first-letter:font-medium first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-haldi">
          {first}
        </p>
      )}
      {rest.map((p, i) => (
        <p
          key={i}
          className="mt-4 text-[15px] leading-[1.75] text-ink dark:text-parchment/90"
        >
          {p}
        </p>
      ))}
    </section>
  );
}

export function Gallery() {
  return (
    <section>
      <Kicker>Gallery</Kicker>
      <div className="mt-3 grid grid-cols-[1.3fr_1fr_1fr] gap-2.5">
        <Placeholder label="bharni style" motif="lotus" className="row-span-2 h-[252px]" />
        <Placeholder label="kachni" motif="fish" className="h-[120px]" />
        <Placeholder label="godna" motif="diamond" className="h-[120px]" />
        <Placeholder label="tantrik" motif="sun" className="h-[120px]" />
        <Placeholder label="gobar" motif="kolam" className="h-[120px]" />
      </div>
      <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-ink-3 dark:text-parchment/55">
        Imagery is illustrative — real photographs land with the content team.
      </p>
    </section>
  );
}

export interface PractitionerCardData {
  id: string;
  handle: string;
  name_en: string;
  name_native: string | null;
  tagline: string | null;
  avatar_url: string | null;
}

interface PractitionersProps {
  practitioners: PractitionerCardData[];
}

export function Practitioners({ practitioners }: PractitionersProps) {
  if (practitioners.length === 0) return null;
  return (
    <section>
      <Kicker>Notable practitioners</Kicker>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {practitioners.slice(0, 6).map((p) => (
          <a
            key={p.id}
            href={`/profiles/${p.handle}`}
            className="border border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal p-3 hover:border-ink/40 dark:hover:border-parchment/50 transition-colors block"
          >
            <Placeholder label="portrait" motif="lotus" className="h-[120px]" />
            <div className="mt-2 font-display text-[15px] font-semibold text-ink dark:text-parchment leading-tight">
              {p.name_en}
            </div>
            {p.name_native && (
              <div className="deva text-[12px] text-ink-3 dark:text-parchment/65">
                {p.name_native}
              </div>
            )}
            {p.tagline && (
              <p className="mt-1.5 text-[12px] text-ink-2 dark:text-parchment/80 leading-snug">
                {p.tagline}
              </p>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}

interface CultureBodyMainProps {
  children: ReactNode;
}

export function CultureBodyMain({ children }: CultureBodyMainProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10 px-10 lg:px-16 py-12">
      <div className="min-w-0 space-y-7">{children}</div>
    </div>
  );
}

export function BodyDivider({ motif }: { motif: "fish" | "sun" | "diamond" | "lotus" }) {
  return (
    <div className="my-2">
      <Divider motif={motif} />
    </div>
  );
}

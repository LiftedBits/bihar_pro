import { cn } from "../../lib/cn";

type Size = "h1" | "h2" | "h3" | "h4" | "body";

interface BilingualProps {
  en: string;
  hi: string;
  size?: Size;
  inline?: boolean;
  separator?: string;
  className?: string;
  enClassName?: string;
  hiClassName?: string;
  italicAccent?: string;
}

const sizeMap: Record<Size, { en: string; hi: string }> = {
  h1: { en: "text-5xl md:text-6xl leading-[1.04]", hi: "text-2xl md:text-3xl" },
  h2: { en: "text-3xl md:text-4xl leading-tight", hi: "text-lg md:text-xl" },
  h3: { en: "text-xl md:text-2xl leading-snug", hi: "text-sm md:text-base" },
  h4: { en: "text-base md:text-lg", hi: "text-xs md:text-sm" },
  body: { en: "text-base", hi: "text-sm" },
};

export function Bilingual({
  en,
  hi,
  size = "h2",
  inline = false,
  separator = "·",
  className,
  enClassName,
  hiClassName,
  italicAccent,
}: BilingualProps) {
  const sz = sizeMap[size];
  const enContent = italicAccent ? renderWithAccent(en, italicAccent) : en;

  if (inline) {
    return (
      <div
        className={cn("flex items-baseline gap-2 flex-wrap", className)}
      >
        <span
          className={cn(
            "font-display font-medium tracking-tight text-ink",
            sz.en,
            enClassName,
          )}
        >
          {enContent}
        </span>
        <span className={cn("text-ink-3", sz.hi)}>{separator}</span>
        <span
          className={cn(
            "deva text-ink-2",
            sz.hi,
            hiClassName,
          )}
        >
          {hi}
        </span>
      </div>
    );
  }
  return (
    <div className={className}>
      <div
        className={cn(
          "font-display font-medium tracking-tight text-ink",
          sz.en,
          enClassName,
        )}
      >
        {enContent}
      </div>
      <div
        className={cn(
          "deva text-ink-2 mt-1",
          sz.hi,
          hiClassName,
        )}
      >
        {hi}
      </div>
    </div>
  );
}

function renderWithAccent(text: string, accentWord: string) {
  const idx = text.toLowerCase().indexOf(accentWord.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span className="italic text-saffron">
        {text.slice(idx, idx + accentWord.length)}
      </span>
      {text.slice(idx + accentWord.length)}
    </>
  );
}

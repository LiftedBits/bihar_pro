import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CultureFooterNavProps {
  prev: { slug: string; name_en: string } | null;
  next: { slug: string; name_en: string } | null;
  categoryLabel: string;
}

export function CultureFooterNav({ prev, next, categoryLabel }: CultureFooterNavProps) {
  return (
    <nav className="flex items-center justify-between gap-4 px-10 lg:px-16 py-7 bg-parchment-deep/50 dark:bg-clay/40 border-t-2 border-line/70 dark:border-line/30">
      <div>
        {prev ? (
          <Link
            to={`/cultures/${prev.slug}`}
            className="inline-flex items-center gap-2 font-display text-base text-ink dark:text-parchment hover:text-haldi"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            {prev.name_en}
          </Link>
        ) : (
          <span className="text-ink-3 italic text-sm">— first in {categoryLabel}</span>
        )}
      </div>

      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-3 dark:text-parchment/55">
        Next in {categoryLabel}
      </div>

      <div>
        {next ? (
          <Link
            to={`/cultures/${next.slug}`}
            className="inline-flex items-center gap-2 font-display text-base text-ink dark:text-parchment hover:text-haldi"
          >
            {next.name_en}
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        ) : (
          <span className="text-ink-3 italic text-sm">last in {categoryLabel} —</span>
        )}
      </div>
    </nav>
  );
}

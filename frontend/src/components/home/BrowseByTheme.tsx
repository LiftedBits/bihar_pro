import { Kicker } from "../typography/Kicker";

const themes = [
  ["Food",      "भोजन",     "var(--color-sindoor)"],
  ["Music",     "संगीत",    "var(--color-peepal)"],
  ["Faith",     "आस्था",    "var(--color-haldi)"],
  ["Festivals", "पर्व",      "var(--color-sindoor)"],
  ["Painting",  "चित्रकला", "var(--color-haldi)"],
  ["Language",  "भाषा",     "var(--color-indigo)"],
  ["Crafts",    "शिल्प",    "var(--color-haldi)"],
  ["Land",      "भूमि",     "var(--color-peepal)"],
  ["History",   "इतिहास",   "var(--color-indigo)"],
] as const;

export function BrowseByTheme() {
  return (
    <section className="px-6 md:px-16 py-10">
      <Kicker color="ink">Browse by theme · विषय</Kicker>
      <div className="mt-3 grid grid-cols-3 gap-2 md:gap-3">
        {themes.map(([en, hi, color]) => (
          <button
            key={en}
            type="button"
            className="border-[1.5px] py-4 px-3 text-center transition-colors hover:bg-haldi/5"
            style={{
              borderColor: `rgb(${color})`,
              color: `rgb(${color})`,
            }}
          >
            <div className="font-display font-medium text-base md:text-lg">
              {en}
            </div>
            <div className="deva text-sm opacity-85">{hi}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

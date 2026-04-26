import { Link } from "react-router-dom";
import { Ornament } from "../motifs/Ornament";
import { Kicker } from "../typography/Kicker";

const sections = [
  {
    label: "Explore",
    links: [
      { to: "/map", label: "Map" },
      { to: "/cultures/madhubani", label: "Cultures" },
      { to: "/communities/mithila-painters", label: "Communities" },
      { to: "/events/chhath-2026", label: "Events" },
    ],
  },
  {
    label: "Contribute",
    links: [
      { to: "/about", label: "Add a piece" },
      { to: "/about", label: "Editorial guide" },
      { to: "/about", label: "Acknowledgments" },
    ],
  },
  {
    label: "About",
    links: [
      { to: "/about", label: "The project" },
      { to: "/about", label: "Team" },
      { to: "/about", label: "Newsletter" },
    ],
  },
  {
    label: "Legal",
    links: [
      { to: "/about", label: "Terms" },
      { to: "/about", label: "Privacy" },
      { to: "/about", label: "Community guidelines" },
    ],
  },
];

const languages = ["English", "हिन्दी", "भोजपुरी", "मैथिली", "मगही"];

export function Footer() {
  return (
    <footer className="border-t border-line dark:border-line/40 bg-parchment-deep dark:bg-clay mt-24">
      <div className="px-8 py-12 grid grid-cols-1 md:grid-cols-6 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-baseline gap-2">
            <Ornament kind="lotus" size={16} className="text-haldi self-center" />
            <span className="font-display font-medium text-2xl text-ink dark:text-parchment">
              Bihar
            </span>
            <span className="deva text-lg text-ink-2 dark:text-parchment/80">
              · बिहार
            </span>
          </div>
          <p className="mt-3 italic text-sm text-ink-2 dark:text-parchment/70 max-w-xs leading-relaxed">
            a living archive, a gathering place, a love letter.
          </p>
          <div className="mt-6">
            <Kicker color="ink">Language</Kicker>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.1em] text-ink-3">
              {languages.map((l) => (
                <li key={l}>
                  <button className="hover:text-ink dark:hover:text-parchment transition-colors">
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {sections.map((s) => (
          <div key={s.label}>
            <Kicker>{s.label}</Kicker>
            <ul className="mt-3 space-y-2 text-sm text-ink-2 dark:text-parchment/80">
              {s.links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="hover:text-ink dark:hover:text-parchment transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="px-8 py-4 border-t border-line/60 dark:border-line/30 flex justify-between text-[11px] font-mono tracking-[0.14em] text-ink-3">
        <span>Bihar · बिहार · A LIVING ARCHIVE</span>
        <span>© 2026 · The Bihari Platform</span>
      </div>
    </footer>
  );
}

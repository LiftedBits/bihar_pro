import { NavLink, Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Ornament } from "../motifs/Ornament";
import { Button } from "../primitives/Button";
import { Avatar } from "../primitives/Avatar";
import { cn } from "../../lib/cn";

interface NavProps {
  user?: { initials: string };
  season?: string;
  showIssueStrip?: boolean;
}

const links = [
  { to: "/map", label: "Map" },
  { to: "/cultures/madhubani", label: "Cultures" },
  { to: "/communities/mithila-painters", label: "Communities" },
  { to: "/events/chhath-2026", label: "Events" },
  { to: "/about", label: "About" },
];

export function Nav({
  user,
  season = "IN SEASON · CHHATH BEGINS IN 184 DAYS",
  showIssueStrip = true,
}: NavProps) {
  return (
    <header className="border-b border-line dark:border-line/40 bg-parchment dark:bg-charcoal">
      <div className="flex items-center justify-between px-8 py-4 gap-6">
        <Link to="/" className="flex items-baseline gap-2.5 group">
          <Ornament kind="lotus" size={18} className="text-haldi self-center" />
          <span className="font-display font-medium text-2xl tracking-tight text-ink dark:text-parchment leading-none">
            Bihar
          </span>
          <span className="deva text-lg text-ink-2 dark:text-parchment/80 leading-none">
            · बिहार
          </span>
          <span className="hidden md:inline-block ml-2 pl-3 border-l border-line/80 dark:border-line/40 font-mono text-[10px] tracking-[0.18em] text-ink-3">
            A LIVING ARCHIVE
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-ink-2 dark:text-parchment/80">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "hover:text-ink dark:hover:text-parchment transition-colors pb-0.5 border-b border-transparent",
                  isActive && "text-ink dark:text-parchment border-haldi",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-block font-mono text-[11px] tracking-[0.16em] text-ink-3">
            EN ↕
          </span>
          <button
            aria-label="Search"
            className="text-ink-2 hover:text-ink dark:text-parchment/80 dark:hover:text-parchment"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          {user ? (
            <Avatar initials={user.initials} size={32} ring />
          ) : (
            <Button variant="outline" size="sm">
              Sign in
            </Button>
          )}
        </div>
      </div>

      {showIssueStrip && (
        <div className="hidden md:flex items-center justify-between px-8 py-1.5 border-t border-line/60 dark:border-line/30 bg-parchment-deep/60 dark:bg-clay/60 font-mono text-[10px] tracking-[0.14em] text-ink-3">
          <span>VOL XII · ISSUE CXXII · वैशाख १९४८</span>
          <span className="text-sindoor">{season}</span>
          <span>SAT · 24 APR 2026 · DIASPORA · 41 COUNTRIES</span>
        </div>
      )}
    </header>
  );
}

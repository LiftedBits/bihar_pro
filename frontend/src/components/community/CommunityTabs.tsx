import { Pin, Image as ImageIcon, Calendar, Mic, BarChart3 } from "lucide-react";
import { Avatar, Pill } from "../primitives";
import { Kicker } from "../typography";
import { cn } from "../../lib/cn";

export type CommunityTab = "feed" | "events" | "members" | "resources" | "about";

const TAB_ORDER: { key: CommunityTab; label: string }[] = [
  { key: "feed", label: "Feed" },
  { key: "events", label: "Events" },
  { key: "members", label: "Members" },
  { key: "resources", label: "Resources" },
  { key: "about", label: "About" },
];

interface CommunityTabBarProps {
  active: CommunityTab;
  onChange: (tab: CommunityTab) => void;
}

export function CommunityTabBar({ active, onChange }: CommunityTabBarProps) {
  return (
    <nav
      role="tablist"
      aria-label="Community sections"
      className="flex gap-6 border-b border-line/70 dark:border-line/30 px-10 lg:px-16"
    >
      {TAB_ORDER.map((t) => (
        <button
          key={t.key}
          type="button"
          role="tab"
          aria-selected={active === t.key}
          onClick={() => onChange(t.key)}
          className={cn(
            "pb-2 pt-2.5 text-sm transition-colors border-b-2 -mb-px",
            active === t.key
              ? "text-ink dark:text-parchment border-haldi font-medium"
              : "text-ink-3 dark:text-parchment/60 border-transparent hover:text-ink dark:hover:text-parchment",
          )}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}

interface ComposerProps {
  communityName: string;
}

export function Composer({ communityName }: ComposerProps) {
  return (
    <section className="border border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal/70 p-4">
      <div className="flex gap-3">
        <Avatar initials="·" size={36} />
        <div className="flex-1">
          <input
            type="text"
            placeholder={`Share something with ${communityName} …`}
            className="w-full bg-transparent border-b border-line/50 focus:border-ink/40 dark:border-line/20 dark:focus:border-parchment/40 pb-2 text-sm text-ink dark:text-parchment placeholder:text-ink-3 dark:placeholder:text-parchment/45 outline-none"
          />
        </div>
      </div>
      <div className="mt-3 flex gap-2 justify-end text-ink-3 dark:text-parchment/60">
        <ComposerAction icon={<ImageIcon size={14} strokeWidth={1.5} />} label="Image" />
        <ComposerAction icon={<Mic size={14} strokeWidth={1.5} />} label="Audio" />
        <ComposerAction icon={<Calendar size={14} strokeWidth={1.5} />} label="Event" />
        <ComposerAction icon={<BarChart3 size={14} strokeWidth={1.5} />} label="Poll" />
      </div>
    </section>
  );
}

function ComposerAction({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] hover:text-ink dark:hover:text-parchment border border-line/60 dark:border-line/30"
    >
      {icon} {label}
    </button>
  );
}

export interface PostCardData {
  id: string;
  type: string;
  body_md: string | null;
  is_pinned: boolean;
  created_at: string;
  author: {
    handle: string;
    name_en: string;
    name_native: string | null;
    avatar_url: string | null;
    origin: { name_en: string } | null;
    current: { name_en: string } | null;
  } | null;
}

interface PostCardProps {
  post: PostCardData;
}

export function PostCard({ post }: PostCardProps) {
  const author = post.author;
  const origin = author?.origin?.name_en;
  const current = author?.current?.name_en;
  const created = new Date(post.created_at);
  const dateLabel = created.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  return (
    <article
      className={cn(
        "p-4 border bg-parchment dark:bg-charcoal/70 transition-colors",
        post.is_pinned
          ? "border-haldi/70 shadow-[0_0_0_1px_rgba(201,147,60,0.15)]"
          : "border-line/70 dark:border-line/30",
      )}
    >
      {post.is_pinned && (
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-haldi">
          <Pin size={10} strokeWidth={1.8} /> Pinned
        </div>
      )}
      <header className="flex items-baseline gap-3">
        <Avatar
          initials={author ? initials(author.name_en) : "·"}
          size={32}
        />
        <div className="min-w-0 flex-1">
          <div className="font-display text-[14px] font-semibold text-ink dark:text-parchment">
            {author?.name_en ?? "Unknown"}
            {origin && (
              <span className="ml-2 font-mono text-[10px] tracking-wide font-normal text-ink-3 dark:text-parchment/55">
                · {origin}
                {current && current !== origin ? ` → ${current}` : ""}
              </span>
            )}
          </div>
        </div>
        <span className="font-mono text-[10px] tracking-wide text-ink-3 dark:text-parchment/55">
          {dateLabel}
        </span>
      </header>
      {post.body_md && (
        <p className="mt-3 text-[14px] leading-relaxed text-ink dark:text-parchment/90 whitespace-pre-wrap">
          {post.body_md}
        </p>
      )}
      <footer className="mt-3 flex items-center gap-3 font-mono text-[11px] tracking-wide text-ink-3 dark:text-parchment/55">
        <button type="button" className="hover:text-haldi">🪔 lit up</button>
        <button type="button" className="hover:text-peepal">🎵 felt this</button>
        <button type="button" className="hover:text-ink dark:hover:text-parchment">↗ comment</button>
        <Pill className="ml-auto !text-[10px] !py-0">{post.type}</Pill>
      </footer>
    </article>
  );
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

interface SimplePlaceholderTabProps {
  label: string;
  body: string;
}

export function SimplePlaceholderTab({ label, body }: SimplePlaceholderTabProps) {
  return (
    <section className="border border-dashed border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal/40 p-8 text-center">
      <Kicker>{label}</Kicker>
      <p className="mt-3 max-w-md mx-auto text-[14px] italic text-ink-2 dark:text-parchment/80 leading-relaxed">
        {body}
      </p>
    </section>
  );
}

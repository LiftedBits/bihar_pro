import { Kicker } from "../typography/Kicker";
import { Button } from "../primitives/Button";
import { useRecentContributions } from "../../data/queries";

const placeholders = [
  ["A photo of my grandmother's tilak",  "Sita J. · Patna",     "PHOTO"],
  ["Sohar lyrics — मेरी अम्मा का गाना",   "Asha D. · Gaya",      "TEXT"],
  ["Madhubani correction · kachni vs godna","Vikram P. · NY",   "EDIT"],
  ["A field recording of dholak",        "Ravi K. · Samastipur","AUDIO"],
] as const;

export function LivingArchive() {
  const { data: contributions } = useRecentContributions(4);
  const items = (contributions ?? []).length > 0
    ? (contributions ?? []).map((c) => {
        const author = (c.author as { name_en?: string } | null)?.name_en ?? "—";
        const title = (c.payload as { title?: string } | null)?.title ?? `${c.kind} contribution`;
        return [title, author, c.kind.toUpperCase()] as const;
      })
    : placeholders;

  return (
    <section className="px-6 md:px-16 py-10">
      <Kicker color="ink">Living archive · recent contributions</Kicker>
      <ul className="mt-3 divide-y divide-dashed divide-line-soft dark:divide-line/20">
        {items.map(([title, who, kind]) => (
          <li key={title} className="py-3">
            <div className="flex justify-between items-baseline gap-4">
              <div className="text-sm font-semibold">{title}</div>
              <div className="font-mono text-[10px] tracking-[0.12em] text-ink-3">
                {kind}
              </div>
            </div>
            <div className="font-mono text-[11px] text-ink-3 mt-1">{who}</div>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <Button variant="ghost" size="sm">All contributions →</Button>
      </div>
    </section>
  );
}

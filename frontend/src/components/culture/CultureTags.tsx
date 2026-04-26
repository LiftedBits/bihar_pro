import { Kicker } from "../typography";
import { Pill } from "../primitives";

interface CultureTagsProps {
  tags: string[];
}

export function CultureTags({ tags }: CultureTagsProps) {
  if (tags.length === 0) return null;
  return (
    <div className="border border-line/70 dark:border-line/30 bg-parchment dark:bg-charcoal/70 p-4">
      <Kicker>Cultural tags</Kicker>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <Pill key={t}>#{t}</Pill>
        ))}
      </div>
    </div>
  );
}

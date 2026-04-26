import { cn } from "../../lib/cn";

interface DateBlockProps {
  month: string;
  day: string | number;
  className?: string;
  highlight?: boolean;
}

export function DateBlock({ month, day, highlight = false, className }: DateBlockProps) {
  return (
    <div
      className={cn(
        "shrink-0 text-center w-12 px-2 py-1.5 border",
        highlight
          ? "border-sindoor text-sindoor"
          : "border-line text-ink dark:border-line/40 dark:text-parchment",
        className,
      )}
    >
      <div className="text-[9px] font-sans tracking-[0.16em] uppercase">
        {month}
      </div>
      <div className="font-display font-semibold text-lg leading-none mt-0.5">
        {day}
      </div>
    </div>
  );
}

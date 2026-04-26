import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface PillProps {
  children: ReactNode;
  color?: string;
  dashed?: boolean;
  className?: string;
}

export function Pill({ children, color, dashed = false, className }: PillProps) {
  const style = color
    ? { borderColor: color, color }
    : undefined;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-sans border rounded-full",
        dashed ? "border-dashed" : "border-solid",
        !color && "border-ink/25 text-ink-2 dark:border-parchment/25 dark:text-parchment/80",
        className,
      )}
      style={style}
    >
      {children}
    </span>
  );
}

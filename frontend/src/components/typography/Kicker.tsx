import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

interface KickerProps {
  children: ReactNode;
  color?: "ink" | "haldi" | "sindoor" | "saffron" | "indigo" | "peepal";
  className?: string;
}

const colorMap = {
  ink: "text-ink-3",
  haldi: "text-haldi",
  sindoor: "text-sindoor",
  saffron: "text-saffron",
  indigo: "text-indigo",
  peepal: "text-peepal",
};

export function Kicker({ children, color = "ink", className }: KickerProps) {
  return (
    <div
      className={cn(
        "font-sans uppercase text-[11px] font-semibold tracking-[0.18em]",
        colorMap[color],
        className,
      )}
    >
      {children}
    </div>
  );
}

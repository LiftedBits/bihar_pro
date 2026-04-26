import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "solid" | "outline" | "accent" | "ghost";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const base =
  "inline-flex items-center gap-2 font-sans font-medium tracking-wide transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-haldi focus-visible:ring-offset-2 focus-visible:ring-offset-parchment dark:focus-visible:ring-offset-charcoal";

const variants: Record<Variant, string> = {
  solid:
    "bg-ink text-parchment hover:bg-ink-2 dark:bg-parchment dark:text-charcoal dark:hover:bg-parchment-deep",
  outline:
    "border border-ink/30 text-ink hover:border-ink/60 hover:bg-ink/5 dark:border-parchment/30 dark:text-parchment dark:hover:border-parchment/60 dark:hover:bg-parchment/5",
  accent:
    "bg-sindoor text-parchment hover:bg-sindoor/90 dark:bg-sindoor dark:text-parchment",
  ghost:
    "text-ink hover:bg-ink/5 dark:text-parchment dark:hover:bg-parchment/5",
};

const sizes: Record<Size, string> = {
  sm: "text-xs px-3 py-1.5",
  md: "text-sm px-4 py-2",
};

export function Button({
  variant = "outline",
  size = "md",
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

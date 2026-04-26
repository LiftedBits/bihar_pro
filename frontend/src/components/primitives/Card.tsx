import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "bordered" | "parchment" | "ghost";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  bordered: "border border-line bg-parchment dark:bg-clay dark:border-line/40",
  parchment: "bg-parchment-deep dark:bg-clay border border-line/60 dark:border-line/30",
  ghost: "bg-transparent",
};

export function Card({ variant = "bordered", className, children, ...rest }: CardProps) {
  return (
    <div className={cn(variants[variant], className)} {...rest}>
      {children}
    </div>
  );
}

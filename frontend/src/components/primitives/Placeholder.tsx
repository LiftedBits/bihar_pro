import { cn } from "../../lib/cn";
import { Ornament } from "../motifs/Ornament";

interface PlaceholderProps {
  label?: string;
  className?: string;
  motif?: "lotus" | "fish" | "sun" | "diamond" | "kolam";
  ratio?: string;
}

export function Placeholder({
  label,
  className,
  motif = "lotus",
  ratio,
}: PlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        "bg-parchment-deep dark:bg-clay border border-line/70 dark:border-line/30",
        className,
      )}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "14px 14px",
          color: "rgb(var(--color-ink))",
        }}
      />
      <div className="relative flex flex-col items-center gap-2 text-haldi/70">
        <Ornament kind={motif} size={22} className="" />
        {label && (
          <span className="text-[10px] font-sans uppercase tracking-[0.18em] text-ink-3">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

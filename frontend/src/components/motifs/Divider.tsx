import { Ornament } from "./Ornament";

interface DividerProps {
  motif?: "diamond" | "lotus" | "fish" | "sun";
  compact?: boolean;
  className?: string;
}

export function Divider({
  motif = "diamond",
  compact = false,
  className = "text-haldi",
}: DividerProps) {
  return (
    <div
      className={`flex items-center gap-3 ${compact ? "my-1" : "my-2"} ${className}`}
    >
      <span className="h-px flex-1 bg-haldi/40" />
      <Ornament kind={motif} size={14} strokeWidth={1.1} />
      <span className="h-px flex-1 bg-haldi/40" />
    </div>
  );
}

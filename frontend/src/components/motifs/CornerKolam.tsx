import { Ornament } from "./Ornament";

type Corner = "tl" | "tr" | "bl" | "br";

interface CornerKolamProps {
  corner?: Corner;
  size?: number;
  className?: string;
}

const rotations: Record<Corner, number> = {
  tl: 0,
  tr: 90,
  br: 180,
  bl: 270,
};

const positions: Record<Corner, string> = {
  tl: "top-2 left-2",
  tr: "top-2 right-2",
  bl: "bottom-2 left-2",
  br: "bottom-2 right-2",
};

export function CornerKolam({
  corner = "tl",
  size = 18,
  className = "text-haldi/80",
}: CornerKolamProps) {
  return (
    <div
      className={`absolute pointer-events-none ${positions[corner]} ${className}`}
      style={{ transform: `rotate(${rotations[corner]}deg)` }}
      aria-hidden
    >
      <Ornament kind="kolam" size={size} strokeWidth={1.1} className="" />
    </div>
  );
}

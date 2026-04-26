import { cn } from "../../lib/cn";

interface AvatarProps {
  initials?: string;
  src?: string;
  alt?: string;
  size?: number;
  ring?: boolean;
  ringColor?: string;
  className?: string;
}

export function Avatar({
  initials,
  src,
  alt,
  size = 40,
  ring = false,
  ringColor = "#C9933C",
  className,
}: AvatarProps) {
  const ringPad = ring ? 3 : 0;
  return (
    <div
      className={cn("relative inline-flex shrink-0", className)}
      style={{ width: size + ringPad * 2, height: size + ringPad * 2 }}
    >
      {ring && (
        <span
          className="absolute inset-0 rounded-full border-[1.5px]"
          style={{
            borderColor: ringColor,
            borderStyle: "solid",
          }}
          aria-hidden
        />
      )}
      <div
        className="relative overflow-hidden rounded-full bg-line/60 dark:bg-clay flex items-center justify-center font-display font-medium text-ink-2 dark:text-parchment/80"
        style={{
          width: size,
          height: size,
          margin: ring ? ringPad : 0,
          fontSize: Math.max(11, size * 0.36),
        }}
      >
        {src ? (
          <img src={src} alt={alt ?? ""} className="w-full h-full object-cover" />
        ) : (
          <span className="select-none">{initials ?? "·"}</span>
        )}
      </div>
    </div>
  );
}

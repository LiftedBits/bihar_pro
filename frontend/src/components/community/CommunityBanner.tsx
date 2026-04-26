import { CornerKolam } from "../motifs";
import { Ornament } from "../motifs/Ornament";

interface CommunityBannerProps {
  foundedAt: string | null;
  placeLabel: string | null;
  themeColor?: string;
}

export function CommunityBanner({ foundedAt, placeLabel, themeColor }: CommunityBannerProps) {
  const stripeColor = themeColor ?? "#C9933C";
  const year = foundedAt ? new Date(foundedAt).getUTCFullYear() : null;
  return (
    <div
      className="relative h-44 md:h-48 border-b border-line/70 dark:border-line/30 bg-parchment-deep/40 dark:bg-clay/40 overflow-hidden"
      role="banner"
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(135deg, transparent 0 9px, ${stripeColor}29 9px 10px)`,
        }}
      />
      <CornerKolam corner="tl" size={26} />
      <CornerKolam corner="tr" size={26} />
      <CornerKolam corner="bl" size={26} />
      <CornerKolam corner="br" size={26} />

      <div className="absolute -bottom-9 left-10 w-20 h-20 rounded-full bg-parchment dark:bg-charcoal border-2 border-haldi flex items-center justify-center shadow-passport">
        <Ornament kind="lotus" size={28} />
      </div>

      {(year || placeLabel) && (
        <div className="absolute top-5 right-7 font-mono text-[11px] tracking-[0.18em] text-ink-3 dark:text-parchment/60 uppercase">
          {year ? `Est · ${year}` : ""}
          {year && placeLabel ? " · " : ""}
          {placeLabel ?? ""}
        </div>
      )}
    </div>
  );
}

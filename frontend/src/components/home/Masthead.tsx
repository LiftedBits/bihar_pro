import { CornerKolam } from "../motifs/CornerKolam";
import { Divider } from "../motifs/Divider";
import { Kicker } from "../typography/Kicker";

export function Masthead() {
  return (
    <section className="relative px-6 md:px-16 pt-12 pb-8 text-center border-b border-line dark:border-line/40">
      <CornerKolam corner="tl" size={26} />
      <CornerKolam corner="tr" size={26} />

      <Kicker color="haldi" className="font-mono">
        The Bihari · since 2024
      </Kicker>

      <h1 className="font-display font-medium text-5xl md:text-7xl tracking-tight mt-3 leading-[1.02] text-ink dark:text-parchment">
        Bihar, told in pieces
      </h1>
      <div className="deva text-2xl md:text-3xl mt-2 text-ink-2 dark:text-parchment/80">
        बिहार की एक कहानी
      </div>

      <div className="mx-auto mt-5 max-w-md text-haldi">
        <Divider motif="lotus" compact />
      </div>

      <p className="mt-3 italic text-sm md:text-base text-ink-2 dark:text-parchment/70 max-w-xl mx-auto leading-relaxed">
        a land where every river has a story, every wall a painting, every meal a memory.
      </p>
    </section>
  );
}

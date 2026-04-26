import { useParams } from "react-router-dom";
import { CornerKolam } from "../components/motifs/CornerKolam";
import { Divider } from "../components/motifs/Divider";
import { Kicker } from "../components/typography/Kicker";
import { Bilingual } from "../components/typography/Bilingual";

interface StubPageProps {
  pageKey: string;
  titleEn: string;
  titleHi: string;
  kicker: string;
  description: string;
}

export function StubPage({ titleEn, titleHi, kicker, description }: StubPageProps) {
  const params = useParams();
  const slug = params.slug ?? params.handle;
  return (
    <main className="relative max-w-5xl mx-auto px-8 py-20">
      <CornerKolam corner="tl" size={22} />
      <CornerKolam corner="tr" size={22} />
      <div className="text-center">
        <Kicker color="haldi">{kicker}</Kicker>
        <div className="mt-4">
          <Bilingual en={titleEn} hi={titleHi} size="h1" />
        </div>
        <div className="max-w-md mx-auto mt-6">
          <Divider motif="lotus" />
        </div>
        <p className="mt-6 text-ink-2 dark:text-parchment/70 italic max-w-xl mx-auto leading-relaxed">
          {description}
        </p>
        {slug && (
          <p className="mt-6 font-mono text-[11px] tracking-[0.16em] text-ink-3">
            ROUTE PARAM · {slug}
          </p>
        )}
      </div>
    </main>
  );
}

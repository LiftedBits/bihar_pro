import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCultureWithRelations, useCultures } from "../data/queries";
import {
  CultureHero,
  PullQuote,
  Overview,
  Gallery,
  Practitioners,
  CultureBodyMain,
  BodyDivider,
  CultureSidebar,
  CultureFooterNav,
  Timeline,
  CultureTags,
} from "../components/culture";
import { categoryPlural, categoryToColor } from "../lib/theme";
import type { CultureCategory } from "../lib/theme";
import { Kicker } from "../components/typography";

const QUOTE_FALLBACKS: Record<string, { quote: string; attribution: string }> = {
  madhubani: {
    quote:
      "A painting is not decoration — it is the wall remembering a wedding, a harvest, a god who came to visit.",
    attribution: "Sita Devi · 1972",
  },
};

export function CulturePage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: culture, isLoading, error } = useCultureWithRelations(slug);
  const { data: allCultures } = useCultures();
  const [isFollowing, setIsFollowing] = useState(false);

  const sortedSameCategory = useMemo(() => {
    if (!allCultures || !culture) return [];
    return allCultures
      .filter((c) => c.category === culture.category)
      .sort((a, b) => a.name_en.localeCompare(b.name_en));
  }, [allCultures, culture]);

  const relatedCultures = useMemo(() => {
    if (!allCultures || !culture) return [];
    return allCultures
      .filter((c) => c.category === culture.category && c.slug !== culture.slug)
      .slice(0, 4)
      .map((c) => ({
        id: c.id,
        slug: c.slug,
        name_en: c.name_en,
        name_native: c.name_native,
        category: c.category,
        tagline: c.tagline ?? null,
      }));
  }, [allCultures, culture]);

  const { prev, next } = useMemo(() => {
    if (!culture || sortedSameCategory.length === 0) return { prev: null, next: null };
    const idx = sortedSameCategory.findIndex((c) => c.slug === culture.slug);
    return {
      prev: idx > 0 ? sortedSameCategory[idx - 1] : null,
      next: idx >= 0 && idx < sortedSameCategory.length - 1 ? sortedSameCategory[idx + 1] : null,
    };
  }, [culture, sortedSameCategory]);

  if (isLoading) {
    return (
      <main className="px-10 lg:px-16 py-16">
        <Kicker>Loading culture …</Kicker>
      </main>
    );
  }

  if (error || !culture) {
    return (
      <main className="px-10 lg:px-16 py-16">
        <Kicker color="sindoor">Not found</Kicker>
        <p className="mt-3 text-ink-2 dark:text-parchment/80">
          No culture entry exists at <code className="font-mono">/{slug}</code>.
        </p>
        <Link to="/" className="mt-4 inline-block underline text-haldi">
          ← Home
        </Link>
      </main>
    );
  }

  const cat = culture.category as CultureCategory;
  const themeColor = culture.theme_color ?? categoryToColor[cat] ?? "#C9933C";
  const quote = QUOTE_FALLBACKS[culture.slug] ?? {
    quote: culture.tagline ?? culture.name_en,
    attribution: culture.region ? `From ${culture.region}` : "Bihari archive",
  };

  return (
    <main className="bg-parchment dark:bg-charcoal">
      <CultureHero
        category={culture.category}
        themeColor={themeColor}
        nameEn={culture.name_en}
        nameHi={culture.name_native ?? culture.name_en}
        period={culture.period}
        region={culture.region}
        tagline={culture.tagline}
        practitionerCount={culture.practitioners.length}
        communityCount={culture.communities.length}
        isFollowing={isFollowing}
        onToggleFollow={() => setIsFollowing((v) => !v)}
      />

      <PullQuote quote={quote.quote} attribution={quote.attribution} />

      <CultureBodyMain>
        <div className="space-y-7">
          {culture.body_md && <Overview body={culture.body_md} />}
          <BodyDivider motif="fish" />
          <Gallery />
          {culture.timeline.length > 0 && (
            <>
              <BodyDivider motif="sun" />
              <Timeline entries={culture.timeline} />
            </>
          )}
          <BodyDivider motif="diamond" />
          <Practitioners practitioners={culture.practitioners} />
        </div>
        <div className="space-y-4">
          <CultureSidebar
            places={culture.places.map((p) => ({ id: p.id, slug: p.slug, name_en: p.name_en }))}
            communities={culture.communities}
            relatedCultures={relatedCultures}
          />
          <CultureTags tags={culture.tags ?? []} />
        </div>
      </CultureBodyMain>

      <CultureFooterNav
        prev={prev}
        next={next}
        categoryLabel={categoryPlural[cat] ?? "cultures"}
      />
    </main>
  );
}

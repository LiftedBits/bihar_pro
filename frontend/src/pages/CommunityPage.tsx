import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  useCommunity,
  useCommunityEvents,
  useCommunityMembers,
  useCommunityPosts,
} from "../data/queries";
import {
  CommunityBanner,
  CommunityHeader,
  Introduction,
  Values,
  MadeGallery,
  InsiderTeaser,
  RootedIn,
  Stewards,
  Origins,
  Upcoming,
  CommunityTabBar,
  Composer,
  PostCard,
  SimplePlaceholderTab,
} from "../components/community";
import type { CommunityTab, StewardData, UpcomingEventLite } from "../components/community";
import { Divider } from "../components/motifs";
import { Kicker } from "../components/typography";
import { categoryToColor } from "../lib/theme";
import type { CultureCategory } from "../lib/theme";

const COMMUNITY_LEAD: Record<string, { lead: string; quote?: string }> = {
  "mithila-painters": {
    lead: "Lines, first passed from grandmother to bride.",
    quote:
      "We are painters. We are also the walls, the daughters, the patient. This is the company we keep.",
  },
  "biharis-of-bangalore": {
    lead: "A thousand kitchens that smell like home.",
    quote:
      "We share Litti recipes, rent leads, and Chhath ghat locations. We also remember each other's parents' names.",
  },
  "bhojpuri-poets": {
    lead: "A tongue that walked across oceans, gathered into verse.",
  },
  "chhath-volunteers": {
    lead: "At every shoreline, the same sun.",
    quote:
      "We cut the sugarcane. We tie the bamboo. We stand knee-deep in November water so the sun can watch us remember.",
  },
  "maithili-readers": {
    lead: "A language is read into existence each generation.",
  },
  "sujani-stitchers": {
    lead: "Each quilt remembers a story, stitched by the hands that lived it.",
  },
};

export function CommunityPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: community, isLoading, error } = useCommunity(slug);
  const communityId = community?.id;

  const { data: members = [] } = useCommunityMembers(communityId);
  const { data: posts = [] } = useCommunityPosts(communityId, 10);
  const { data: events = [] } = useCommunityEvents(communityId, 4);

  const [isJoined, setIsJoined] = useState(false);
  const [tab, setTab] = useState<CommunityTab>("feed");

  const { stewards, originsData } = useMemo(() => {
    const stewards: StewardData[] = members
      .filter((m) => m.role === "founder" || m.role === "mod")
      .map((m) => ({
        handle: m.profile?.handle ?? "",
        name_en: m.profile?.name_en ?? "Unknown",
        name_native: m.profile?.name_native ?? null,
        origin: m.profile?.origin?.name_en ?? null,
        current: m.profile?.current?.name_en ?? null,
      }))
      .filter((s) => s.handle);

    const counts = new Map<string, number>();
    for (const m of members) {
      const o = m.profile?.origin?.name_en;
      if (!o) continue;
      counts.set(o, (counts.get(o) ?? 0) + 1);
    }
    const top = Array.from(counts, ([name, count]) => ({ name, count })).sort(
      (a, b) => b.count - a.count,
    );

    return { stewards, originsData: top };
  }, [members]);

  const upcoming: UpcomingEventLite[] = useMemo(
    () =>
      events.map((e) => ({
        id: e.id,
        slug: e.slug,
        name_en: e.name_en,
        starts_at: e.starts_at,
        place_name: e.place?.name_en ?? null,
      })),
    [events],
  );

  if (isLoading) {
    return (
      <main className="px-10 lg:px-16 py-16">
        <Kicker>Loading community …</Kicker>
      </main>
    );
  }

  if (error || !community) {
    return (
      <main className="px-10 lg:px-16 py-16">
        <Kicker color="sindoor">Not found</Kicker>
        <p className="mt-3 text-ink-2 dark:text-parchment/80">
          No community exists at <code className="font-mono">/{slug}</code>.
        </p>
        <Link to="/" className="mt-4 inline-block underline text-haldi">
          ← Home
        </Link>
      </main>
    );
  }

  const themeColor =
    community.culture?.theme_color ??
    categoryToColor[(community.culture?.category as CultureCategory) ?? "art"] ??
    "#C9933C";

  const lead = COMMUNITY_LEAD[community.slug] ?? {
    lead: community.tagline ?? `Welcome to ${community.name_en}.`,
  };

  const placeSlug = community.place?.slug ?? null;
  const placeName = community.place?.name_en ?? null;
  const cultureSlug = community.culture?.slug ?? null;
  const cultureName = community.culture?.name_en ?? null;

  const memberPlaceSlugs = members
    .map((m) => m.profile?.origin?.name_en)
    .filter((n): n is string => !!n);
  const placeSlugsForMap: string[] = [];
  if (placeSlug) placeSlugsForMap.push(placeSlug);

  return (
    <main className="bg-parchment dark:bg-charcoal">
      <CommunityBanner
        foundedAt={community.founded_at}
        placeLabel={placeName?.toUpperCase() ?? null}
        themeColor={themeColor}
      />

      <CommunityHeader
        nameEn={community.name_en}
        nameHi={community.name_native ?? community.name_en}
        cultureSlug={cultureSlug}
        cultureLabel={cultureName}
        placeSlug={placeSlug}
        placeLabel={placeName}
        memberCount={community.member_count ?? members.length}
        isJoined={isJoined}
        onToggleJoin={() => setIsJoined((v) => !v)}
      />

      <div className="px-10 lg:px-16">
        <Divider motif="lotus" />
      </div>

      {isJoined ? (
        <>
          <CommunityTabBar active={tab} onChange={setTab} />
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 px-10 lg:px-16 py-8">
            <div className="min-w-0 space-y-4">
              {tab === "feed" && (
                <>
                  <Composer communityName={community.name_en} />
                  {posts.length === 0 ? (
                    <SimplePlaceholderTab
                      label="The feed is quiet"
                      body="Be the first to share something — a sketch, a recipe, a question."
                    />
                  ) : (
                    posts.map((p) => <PostCard key={p.id} post={p} />)
                  )}
                </>
              )}
              {tab === "events" && (
                <SimplePlaceholderTab
                  label="Events · आयोजन"
                  body={`Member-only event details land here. ${upcoming.length} upcoming.`}
                />
              )}
              {tab === "members" && (
                <SimplePlaceholderTab
                  label="Members · सदस्य"
                  body={`${members.length} members. Filter by role, origin, and activity is coming with the auth phase.`}
                />
              )}
              {tab === "resources" && (
                <SimplePlaceholderTab
                  label="Resources · संसाधन"
                  body="Curated content pinned by stewards lands here."
                />
              )}
              {tab === "about" && (
                <SimplePlaceholderTab
                  label="About · परिचय"
                  body={community.manifesto_md ?? "An introduction to this community."}
                />
              )}
            </div>
            <Sidebar
              placeSlugsForMap={placeSlugsForMap}
              memberCount={members.length}
              memberPlaceCount={memberPlaceSlugs.length}
              originsData={originsData}
              stewards={stewards}
              upcoming={upcoming}
              rootedProps={{
                placeName,
                placeNative: community.place?.name_native ?? null,
                region: regionForPlace(placeName),
                cultureName,
                cultureSlug,
                themeColor,
              }}
            />
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 px-10 lg:px-16 pt-4 pb-12">
          <div className="min-w-0 space-y-7">
            <Introduction
              leadEn={lead.lead}
              manifesto={
                community.manifesto_md ??
                `${community.name_en} is a community within the Bihari Platform.`
              }
              pullQuote={lead.quote}
            />
            <Divider motif="diamond" />
            <Values />
            <Divider motif="fish" />
            <MadeGallery />
            <InsiderTeaser onJoin={() => setIsJoined(true)} />
          </div>
          <Sidebar
            placeSlugsForMap={placeSlugsForMap}
            memberCount={members.length}
            memberPlaceCount={memberPlaceSlugs.length}
            originsData={originsData}
            stewards={stewards}
            upcoming={upcoming}
            rootedProps={{
              placeName,
              placeNative: community.place?.name_native ?? null,
              region: regionForPlace(placeName),
              cultureName,
              cultureSlug,
              themeColor,
            }}
          />
        </div>
      )}
    </main>
  );
}

interface SidebarProps {
  placeSlugsForMap: string[];
  memberCount: number;
  memberPlaceCount: number;
  originsData: { name: string; count: number }[];
  stewards: StewardData[];
  upcoming: UpcomingEventLite[];
  rootedProps: {
    placeName: string | null;
    placeNative: string | null;
    region: string | null;
    cultureName: string | null;
    cultureSlug: string | null;
    themeColor: string;
  };
}

function Sidebar({
  placeSlugsForMap,
  memberCount,
  originsData,
  stewards,
  upcoming,
  rootedProps,
}: SidebarProps) {
  return (
    <aside className="space-y-4">
      <RootedIn {...rootedProps} />
      <Stewards stewards={stewards} />
      <Origins
        highlightSlugs={placeSlugsForMap}
        totalMembers={memberCount}
        topOrigins={originsData}
      />
      <Upcoming events={upcoming} />
    </aside>
  );
}

const REGION_BY_DISTRICT: Record<string, string> = {
  Madhubani: "Tirhut · मिथिला",
  Darbhanga: "Tirhut · मिथिला",
  Sitamarhi: "Tirhut · मिथिला",
  Muzaffarpur: "Tirhut · मिथिला",
  Samastipur: "Tirhut · मिथिला",
  Saharsa: "Kosi · कोसी",
  Bhagalpur: "Anga · अंग",
  Munger: "Anga · अंग",
  Patna: "Magadh · मगध",
  Nalanda: "Magadh · मगध",
  Gaya: "Magadh · मगध",
  Vaishali: "Magadh · मगध",
  Bhojpur: "Bhojpur · भोजपुर",
  Buxar: "Bhojpur · भोजपुर",
  Saran: "Saran · सारन",
  Rohtas: "Magadh · मगध",
};

function regionForPlace(name: string | null): string | null {
  if (!name) return null;
  return REGION_BY_DISTRICT[name] ?? null;
}

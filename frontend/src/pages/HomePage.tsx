import { FestivalBanner } from "../components/festival/FestivalBanner";
import {
  Masthead,
  IssueListStrip,
  HeroThreeColumn,
  ChapterTheLand,
  ChapterCulturesInSeason,
  ChapterVoicesCalendar,
  BrowseByTheme,
  LivingArchive,
  PeopleAndCommunities,
  ClosingStrip,
} from "../components/home";
import { Divider } from "../components/motifs/Divider";
import type { FestivalSeasonContent } from "../components/festival/FestivalSeasonCard";

const CHHATH_2026: FestivalSeasonContent = {
  kicker: "The season · ऋतु",
  title_en: "Chhath has begun.",
  title_native: "छठ शुरू हो गया है",
  blurb:
    "Four days of sun, water, and the daughters of Bihar. Today is खरना — the second.",
  days: [
    { number: 1, label_en: "Nahay-Khay",    label_native: "नहाय-खाय", when: "yesterday" },
    { number: 2, label_en: "Kharna",        label_native: "खरना",     when: "today" },
    { number: 3, label_en: "Sandhya Arghya",label_native: "संध्या",    when: "tmrw" },
    { number: 4, label_en: "Usha Arghya",   label_native: "उषा",       when: "Mon" },
  ],
  current_day_index: 1,
  primary_cta: { label: "Open the Chhath page", to: "/cultures/chhath" },
  secondary_cta: { label: "Find a ghat near you", to: "/map" },
  next_event: {
    kicker: "Sunset arghya · tomorrow",
    title: "17:54 · Patna · Ganga ghat",
  },
};

export function HomePage() {
  return (
    <>
      <FestivalBanner content={CHHATH_2026} dismissKey="chhath-2026" />
      <Masthead />
      <IssueListStrip />
      <HeroThreeColumn />
      <div className="px-6 md:px-16 py-2">
        <Divider motif="fish" />
      </div>
      <ChapterTheLand />
      <ChapterCulturesInSeason />
      <ChapterVoicesCalendar />
      <BrowseByTheme />
      <div className="px-6 md:px-16">
        <Divider motif="lotus" />
      </div>
      <LivingArchive />
      <PeopleAndCommunities />
      <ClosingStrip />
    </>
  );
}

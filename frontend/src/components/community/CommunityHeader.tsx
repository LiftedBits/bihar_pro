import { Link } from "react-router-dom";
import { Share2, Check, Hand } from "lucide-react";
import { Bilingual, Kicker } from "../typography";
import { Button, Pill } from "../primitives";

interface CommunityHeaderProps {
  nameEn: string;
  nameHi: string;
  cultureSlug: string | null;
  cultureLabel: string | null;
  placeSlug: string | null;
  placeLabel: string | null;
  memberCount: number;
  isJoined: boolean;
  onToggleJoin: () => void;
}

export function CommunityHeader({
  nameEn,
  nameHi,
  cultureSlug,
  cultureLabel,
  placeSlug,
  placeLabel,
  memberCount,
  isJoined,
  onToggleJoin,
}: CommunityHeaderProps) {
  return (
    <div className="px-10 lg:px-16 pt-14 pb-5 flex items-start justify-between gap-6 flex-wrap">
      <div className="min-w-0 flex-1">
        <Kicker color="haldi">A Community · समुदाय</Kicker>
        <Bilingual en={nameEn} hi={nameHi} size="h1" className="mt-2" />
        <div className="mt-4 flex flex-wrap gap-1.5">
          {cultureLabel && cultureSlug && (
            <Link to={`/cultures/${cultureSlug}`}>
              <Pill className="hover:border-ink/50 transition-colors">
                Culture · {cultureLabel}
              </Pill>
            </Link>
          )}
          {placeLabel && placeSlug && (
            <Link to={`/map?district=${placeSlug}`}>
              <Pill className="hover:border-ink/50 transition-colors">
                Place · {placeLabel}
              </Pill>
            </Link>
          )}
          <Pill className="text-haldi border-haldi/60">
            {memberCount} member{memberCount === 1 ? "" : "s"}
          </Pill>
        </div>
      </div>

      <div className="flex gap-2 shrink-0 pt-1">
        <Button variant="outline" size="sm">
          <Share2 size={13} strokeWidth={1.5} /> Share
        </Button>
        <Button
          variant={isJoined ? "outline" : "accent"}
          size="sm"
          onClick={onToggleJoin}
        >
          {isJoined ? (
            <>
              <Check size={13} strokeWidth={1.7} /> Joined
            </>
          ) : (
            <>
              <Hand size={13} strokeWidth={1.5} /> Request to join
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

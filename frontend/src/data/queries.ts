import { useQuery } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";

// ──────────────────────────────────────────────────────────────
// Cultures
// ──────────────────────────────────────────────────────────────
export function useCultures() {
  return useQuery({
    queryKey: ["cultures"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("cultures")
        .select("id, slug, name_en, name_native, category, tagline, theme_color, hero_url")
        .order("name_en");
      if (error) throw error;
      return data;
    },
  });
}

export interface CultureWithRelations {
  id: string;
  slug: string;
  name_en: string;
  name_native: string | null;
  category: string;
  region: string | null;
  period: string | null;
  tagline: string | null;
  body_md: string | null;
  theme_color: string | null;
  hero_url: string | null;
  tags: string[];
  featured_quote_md: string | null;
  featured_quote_attribution: string | null;
  places: {
    id: string;
    slug: string;
    name_en: string;
    name_native: string | null;
    kind: string;
  }[];
  communities: {
    id: string;
    slug: string;
    name_en: string;
    name_native: string | null;
    tagline: string | null;
    member_count: number;
  }[];
  practitioners: {
    id: string;
    handle: string;
    name_en: string;
    name_native: string | null;
    tagline: string | null;
    avatar_url: string | null;
  }[];
  timeline: {
    position: number;
    year_label: string;
    body_md: string;
  }[];
}

export function useCultureWithRelations(slug: string | undefined) {
  return useQuery({
    queryKey: ["culture", slug],
    enabled: !!slug,
    queryFn: async (): Promise<CultureWithRelations | null> => {
      const { data, error } = await supabase.rpc("culture_with_relations", {
        p_slug: slug!,
      });
      if (error) throw error;
      return (data ?? null) as CultureWithRelations | null;
    },
  });
}

// ──────────────────────────────────────────────────────────────
// Places (for map)
// ──────────────────────────────────────────────────────────────
export function useDistricts() {
  return useQuery({
    queryKey: ["places", "districts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("places")
        .select("id, slug, name_en, name_native, geometry, centroid_lat, centroid_lng, importance")
        .eq("kind", "district");
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60_000,
  });
}

// ──────────────────────────────────────────────────────────────
// Communities
// ──────────────────────────────────────────────────────────────
export interface CommunityValue {
  title: string;
  body: string;
}

export function useCommunity(slug: string | undefined) {
  return useQuery({
    queryKey: ["community", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("communities")
        .select(
          "*, culture:cultures(id, slug, name_en, name_native, category, theme_color), place:places(id, slug, name_en, name_native), members:community_members(count)",
        )
        .eq("slug", slug!)
        .single();
      if (error) throw error;
      const member_count = data?.members?.[0]?.count ?? 0;
      return { ...data, member_count } as typeof data & {
        member_count: number;
        lead_en: string | null;
        lead_native: string | null;
        featured_quote_md: string | null;
        featured_quote_attribution: string | null;
        values_jsonb: CommunityValue[];
      };
    },
  });
}

export function useCommunityMembers(communityId: string | undefined) {
  return useQuery({
    queryKey: ["community-members", communityId],
    enabled: !!communityId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("community_members")
        .select(
          "role, joined_at, profile:profiles(id, handle, name_en, name_native, tagline, avatar_url, origin:places!profiles_origin_place_id_fkey(name_en), current:places!profiles_current_place_id_fkey(name_en))",
        )
        .eq("community_id", communityId!)
        .order("joined_at", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useCommunityPosts(communityId: string | undefined, limit = 10) {
  return useQuery({
    queryKey: ["community-posts", communityId, limit],
    enabled: !!communityId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("posts")
        .select(
          "id, type, body_md, attachments, is_pinned, created_at, author:profiles(handle, name_en, name_native, avatar_url, origin:places!profiles_origin_place_id_fkey(name_en), current:places!profiles_current_place_id_fkey(name_en))",
        )
        .eq("community_id", communityId!)
        .order("is_pinned", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useCommunityEvents(communityId: string | undefined, limit = 4) {
  return useQuery({
    queryKey: ["community-events", communityId, limit],
    enabled: !!communityId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("events")
        .select("id, slug, name_en, name_native, starts_at, place:places(name_en)")
        .eq("host_community_id", communityId!)
        .is("parent_event_id", null)
        .order("starts_at", { ascending: true })
        .limit(limit);
      if (error) throw error;
      return data ?? [];
    },
  });
}

// ──────────────────────────────────────────────────────────────
// Profiles
// ──────────────────────────────────────────────────────────────
export function useProfile(handle: string | undefined) {
  return useQuery({
    queryKey: ["profile", handle],
    enabled: !!handle,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select(
          "*, origin:places!profiles_origin_place_id_fkey(id, slug, name_en, name_native), current:places!profiles_current_place_id_fkey(id, slug, name_en, name_native)",
        )
        .eq("handle", handle!)
        .single();
      if (error) throw error;
      return data;
    },
  });
}

// ──────────────────────────────────────────────────────────────
// Events
// ──────────────────────────────────────────────────────────────
export function useEvent(slug: string | undefined) {
  return useQuery({
    queryKey: ["event", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("events")
        .select(
          "*, host:communities(id, slug, name_en, name_native), culture:cultures(id, slug, name_en, name_native), place:places(id, slug, name_en, name_native), children:events!events_parent_event_id_fkey(id, slug, name_en, name_native, starts_at, ends_at)",
        )
        .eq("slug", slug!)
        .single();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpcomingEvents(limit = 8) {
  return useQuery({
    queryKey: ["events", "upcoming", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("events")
        .select("id, slug, name_en, name_native, starts_at, place:places(name_en), culture:cultures(slug, name_en)")
        .is("parent_event_id", null)
        .gte("starts_at", new Date().toISOString())
        .order("starts_at")
        .limit(limit);
      if (error) throw error;
      return data;
    },
  });
}

// ──────────────────────────────────────────────────────────────
// Journeys (Map V3)
// ──────────────────────────────────────────────────────────────
const JOURNEY_SELECT =
  "*, stops:journey_stops(position, place_id, label_en, label_native, body_md, place:places(id, slug, name_en, name_native, centroid_lat, centroid_lng))";

export function useJourneys() {
  return useQuery({
    queryKey: ["journeys"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("journeys")
        .select(JOURNEY_SELECT)
        .order("title_en")
        .order("position", { referencedTable: "journey_stops", ascending: true });
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60_000,
  });
}

export function useJourney(slug: string | undefined) {
  return useQuery({
    queryKey: ["journey", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("journeys")
        .select(JOURNEY_SELECT)
        .eq("slug", slug!)
        .order("position", { referencedTable: "journey_stops", ascending: true })
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60_000,
  });
}

export function useSymbols() {
  return useQuery({
    queryKey: ["symbols", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("symbols")
        .select(
          "id, type, name_en, name_native, importance, body_md, place_id, place:places(id, slug, name_en, name_native, centroid_lat, centroid_lng), culture:cultures(id, slug, name_en, name_native, category, theme_color)",
        )
        .order("importance", { ascending: false });
      if (error) throw error;
      return data;
    },
    staleTime: 5 * 60_000,
  });
}

// ──────────────────────────────────────────────────────────────
// Home page aggregates
// ──────────────────────────────────────────────────────────────
export function useActiveCommunities(limit = 4) {
  return useQuery({
    queryKey: ["communities", "active", limit],
    queryFn: async () => {
      // Pull each community with a member-count subquery via PostgREST aggregate.
      const { data, error } = await supabase
        .from("communities")
        .select(
          "id, slug, name_en, name_native, tagline, members:community_members(count)",
        )
        .eq("is_public", true)
        .limit(limit);
      if (error) throw error;
      return (data ?? []).map((c) => ({
        id: c.id,
        slug: c.slug,
        name_en: c.name_en,
        name_native: c.name_native,
        tagline: c.tagline,
        member_count: c.members?.[0]?.count ?? 0,
      }));
    },
  });
}

export function useFeaturedProfiles(limit = 4) {
  return useQuery({
    queryKey: ["profiles", "featured", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, handle, name_en, name_native, tagline, theme_color, avatar_url, origin:places!profiles_origin_place_id_fkey(name_en), current:places!profiles_current_place_id_fkey(name_en)",
        )
        .order("profile_no")
        .limit(limit);
      if (error) throw error;
      return data;
    },
  });
}

export function useRecentContributions(limit = 4) {
  return useQuery({
    queryKey: ["contributions", "recent", limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contributions")
        .select("id, kind, payload, created_at, author:profiles(handle, name_en)")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data;
    },
  });
}

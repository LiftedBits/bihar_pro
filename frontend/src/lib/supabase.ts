import { createClient } from "@supabase/supabase-js";
import type { Database } from "../data/types";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!url || !key) {
  throw new Error(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. " +
      "Copy frontend/.env.local.example to frontend/.env.local and fill in values from `cd backend && npx supabase status`.",
  );
}

export const supabase = createClient<Database>(url, key);

export type Tables = Database["public"]["Tables"];
export type Place = Tables["places"]["Row"];
export type Culture = Tables["cultures"]["Row"];
export type Symbol_ = Tables["symbols"]["Row"];
export type Profile = Tables["profiles"]["Row"];
export type Community = Tables["communities"]["Row"];
export type Event_ = Tables["events"]["Row"];
export type Journey = Tables["journeys"]["Row"];
export type JourneyStop = Tables["journey_stops"]["Row"];

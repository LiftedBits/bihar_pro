// Edge function: submit-contribution
// Validates a contribution payload and inserts it as status='pending'.
// Rate-limited per profile (8 submissions per rolling hour) by counting
// recent rows in the contributions table.
//
// Authenticated callers only — Authorization: Bearer <user JWT> required.
// auth.uid() (from the JWT) is used as author_id; clients can't spoof it.

import "@supabase/functions-js/edge-runtime.d.ts";
import { createClient, type SupabaseClient } from "jsr:@supabase/supabase-js@^2";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 8;

const ALLOWED_KINDS = new Set([
  "photo",
  "text",
  "audio",
  "correction",
  "translation",
  "recipe",
  "field_note",
]);
const ALLOWED_TARGETS = new Set([
  "place",
  "culture",
  "symbol",
  "community",
  "profile",
  "event",
]);

interface SubmitBody {
  kind?: string;
  target_type?: string | null;
  target_id?: string | null;
  payload?: Record<string, unknown>;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

const bad = (message: string, status = 400) => json({ error: message }, status);

Deno.serve(async (req) => {
  if (req.method !== "POST") return bad("method not allowed", 405);

  const auth = req.headers.get("Authorization") ?? "";
  if (!auth.startsWith("Bearer ")) return bad("missing bearer token", 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnon =
    Deno.env.get("SUPABASE_ANON_KEY") ??
    Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  if (!supabaseUrl || !supabaseAnon) {
    return bad("server misconfigured: missing supabase env", 500);
  }

  const client: SupabaseClient = createClient(supabaseUrl, supabaseAnon, {
    global: { headers: { Authorization: auth } },
  });

  const { data: userData, error: userErr } = await client.auth.getUser();
  if (userErr || !userData?.user) return bad("invalid token", 401);
  const userId = userData.user.id;

  let body: SubmitBody;
  try {
    body = await req.json();
  } catch {
    return bad("body is not valid json");
  }

  const kind = String(body.kind ?? "");
  if (!ALLOWED_KINDS.has(kind)) {
    return bad(`kind must be one of ${[...ALLOWED_KINDS].join(", ")}`);
  }
  if (
    body.target_type != null &&
    !ALLOWED_TARGETS.has(String(body.target_type))
  ) {
    return bad(`target_type must be one of ${[...ALLOWED_TARGETS].join(", ")}`);
  }
  if (!body.payload || typeof body.payload !== "object") {
    return bad("payload (object) is required");
  }
  const payloadStr = JSON.stringify(body.payload);
  if (payloadStr.length > 16_000) {
    return bad("payload exceeds 16KB limit");
  }

  const sinceIso = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
  const { count, error: countErr } = await client
    .from("contributions")
    .select("*", { count: "exact", head: true })
    .eq("author_id", userId)
    .gte("created_at", sinceIso);
  if (countErr) return bad("rate-limit check failed", 500);
  if ((count ?? 0) >= RATE_LIMIT_MAX) {
    return bad(`rate limit: ${RATE_LIMIT_MAX} per hour`, 429);
  }

  const { data, error } = await client
    .from("contributions")
    .insert({
      author_id: userId,
      kind,
      target_type: body.target_type ?? null,
      target_id: body.target_id ?? null,
      payload: body.payload,
    })
    .select("id, status, created_at")
    .single();

  if (error) return bad(error.message, 400);
  return json({ contribution: data }, 201);
});

import { CONFIG } from "./config.js";

let clientPromise = null;

export function isReviewsConfigured() {
  return Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY);
}

function getClient() {
  if (!isReviewsConfigured()) return null;
  if (!clientPromise) {
    clientPromise = import("https://esm.sh/@supabase/supabase-js@2").then(({ createClient }) =>
      createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY)
    );
  }
  return clientPromise;
}

export async function fetchReviews(eventId) {
  const client = await getClient();
  if (!client) return [];
  const { data, error } = await client
    .from("reviews")
    .select("*")
    .eq("event_id", eventId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Failed to fetch reviews:", error.message);
    return [];
  }
  return (data || []).map((r) => ({
    author: r.author,
    rating: r.rating,
    year: r.visited_year || new Date(r.created_at).getFullYear(),
    comment: r.comment,
  }));
}

export async function submitReview(eventId, { author, rating, comment, visitedYear }) {
  const client = await getClient();
  if (!client) {
    return { ok: false, error: "Reviews aren't set up yet - check back soon." };
  }
  const { error } = await client.from("reviews").insert({
    event_id: eventId,
    author,
    rating,
    comment,
    visited_year: visitedYear || null,
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function submitSuggestion({ festivalName, location, dateInfo, description, submitterName }) {
  const client = await getClient();
  if (!client) {
    return { ok: false, error: "Suggestions aren't set up yet - check back soon." };
  }
  const { error } = await client.from("suggestions").insert({
    festival_name: festivalName,
    location,
    date_info: dateInfo || null,
    description,
    submitter_name: submitterName || null,
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

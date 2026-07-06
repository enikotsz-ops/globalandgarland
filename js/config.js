// Fill these in to activate donations and real visitor reviews.
// Nothing breaks if they're left blank — the app just shows a
// graceful "not set up yet" state for that feature.

export const CONFIG = {
  // Stripe Dashboard -> Payment Links -> create one -> paste the URL here.
  // e.g. "https://buy.stripe.com/xxxxxxxx"
  STRIPE_PAYMENT_LINK: "",

  // Supabase project -> Project Settings -> API -> "Project URL".
  // e.g. "https://abcdefghijk.supabase.co"
  SUPABASE_URL: "",

  // Supabase project -> Project Settings -> API -> "anon public" key.
  // Safe to expose client-side; Row Level Security policies control access.
  SUPABASE_ANON_KEY: "",
};

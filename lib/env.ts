import "server-only";

const read = (name: string) => process.env[name]?.trim() || "";

export type Provider = "anthropic" | "openrouter";

export function aiProvider(): Provider | null {
  if (read("ANTHROPIC_API_KEY")) return "anthropic";
  if (read("OPENROUTER_API_KEY")) return "openrouter";
  return null;
}

export function supabaseConfig() {
  const url = read("SUPABASE_URL");
  const anonKey = read("SUPABASE_ANON_KEY");
  return url && anonKey ? { url, anonKey } : null;
}

export const serviceRoleKey = () => read("SUPABASE_SERVICE_ROLE_KEY");
export const googleEnabled = () => read("GOOGLE_SIGN_IN") === "true";
export const contactEmail = () => read("CONTACT_EMAIL");
export const anthropicModel = () => read("ANTHROPIC_MODEL") || "claude-haiku-5-5";
export const openRouterModels = () =>
  (read("OPENROUTER_MODELS") || "google/gemma-4-31b-it:free,google/gemma-4-26b-a4b-it:free").split(",").map((m) => m.trim()).filter(Boolean);

export function aiDailyLimit() {
  const n = Number(read("AI_DAILY_LIMIT") || 1000);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 1000;
}

/** The public address, without a trailing slash. Empty when not configured. */
export const configuredSiteUrl = () => read("SITE_URL").replace(/\/+$/, "");

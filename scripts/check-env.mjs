// Run with: npm run check:env     Says which features your .env switches on. Never prints a key.
import { existsSync, readFileSync } from "node:fs";
if (!existsSync(".env")) { console.log("No .env file. Copy .env.example to .env first."); process.exit(1); }
const env = Object.fromEntries(readFileSync(".env", "utf8").split(/\r?\n/).filter((l) => /^\s*[A-Z_]+\s*=/.test(l)).map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, "")]; }));
const has = (k) => Boolean(env[k]);
let problems = 0;
const line = (ok, text) => { if (ok === false) problems++; console.log(`${ok ? "[on]     " : ok === null ? "[off]    " : "[problem]"} ${text}`); };
if (has("ANTHROPIC_API_KEY")) line(true, "AI marking, tutor and new questions, using Claude"); else if (has("OPENROUTER_API_KEY")) line(true, "AI marking, tutor and new questions, using OpenRouter"); else line(null, "AI marking, tutor and new questions (no AI key)");
const db = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"].filter(has);
if (!db.length) line(null, "Accounts and saved progress (no Supabase keys)"); else if (db.length < 3) line(false, "Supabase needs all three values: URL, anon key and service role key"); else line(/^https?:\/\//.test(env.SUPABASE_URL), /^https?:\/\//.test(env.SUPABASE_URL) ? "Accounts and saved progress" : "SUPABASE_URL should start with https://");
if (db.length === 3 && env.SUPABASE_ANON_KEY === env.SUPABASE_SERVICE_ROLE_KEY) line(false, "The two Supabase keys are the same. Copy the anon and service_role keys separately");
if (has("SITE_URL")) { let ok = true; try { new URL(env.SITE_URL); } catch { ok = false; } line(ok, ok ? `Public address: ${env.SITE_URL}` : "SITE_URL isn't a full address, such as https://example.com"); } else line(null, "Public address (set SITE_URL before going live)");
line(has("CONTACT_EMAIL") ? true : null, "Contact email on the About and Privacy pages");
process.exit(problems ? 1 : 0);

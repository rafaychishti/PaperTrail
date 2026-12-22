import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies, headers } from "next/headers";
import { configuredSiteUrl, serviceRoleKey, supabaseConfig } from "./env";

/** Acts as the signed-in student. Row-level security decides what it can touch. */
export async function userClient() {
  const config = supabaseConfig();
  if (!config) return null;
  const store = await cookies();
  return createServerClient(config.url, config.anonKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server Components can't write cookies; proxy.ts refreshes the session.
        }
      },
    },
  });
}

/** Bypasses row-level security. Server only: rate limits, reports, account deletion. */
export function adminClient() {
  const config = supabaseConfig();
  const key = serviceRoleKey();
  if (!config || !key) return null;
  return createClient(config.url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function currentUser() {
  const client = await userClient();
  if (!client) return null;
  const { data } = await client.auth.getUser();
  return data.user;
}

/** Where auth emails and redirects should point. */
export async function siteUrl() {
  const configured = configuredSiteUrl();
  if (configured) return configured;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (/^(localhost|127\.)/.test(host) ? "http" : "https");
  return `${proto}://${host}`;
}

import "server-only";
import { createHash } from "node:crypto";
import { aiDailyLimit } from "./env";
import { adminClient, currentUser } from "./supabase";

const DAY = 86_400;
export const DAILY = { mark: 40, tutor: 80, generate: 30, report: 20 } as const;
export type Action = keyof typeof DAILY;
const COST: Record<Action, number> = { mark: 1, tutor: 1, generate: 2, report: 0 };

// Fallback when Supabase isn't connected. Per server process, so it is a brake, not a guarantee.
const memory = new Map<string, { count: number; resetAt: number }>();

function takeFromMemory(key: string, limit: number, seconds: number) {
  const now = Date.now();
  if (memory.size > 5000) for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + seconds * 1000 });
    return limit >= 1;
  }
  entry.count += 1;
  return entry.count <= limit;
}

async function take(key: string, limit: number, seconds: number) {
  const admin = adminClient();
  if (admin) {
    const { data, error } = await admin.rpc("take_quota", { p_key: key, p_limit: limit, p_seconds: seconds });
    if (!error) return data === true;
    console.error("take_quota failed, using the in-memory limit:", error.message);
  }
  return takeFromMemory(key, limit, seconds);
}

/** Returns a message to show the student, or null when the request may go ahead. */
export async function checkLimit(req: Request, action: Action): Promise<string | null> {
  const user = await currentUser();
  // Nginx should set X-Real-IP; Vercel sets it for you.
  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const who = user ? `u:${user.id}` : `ip:${createHash("sha256").update(`papertrail:${ip}`).digest("hex").slice(0, 32)}`;

  if (!(await take(`${action}:min:${who}`, 8, 60))) return "You're going a little fast. Wait a minute, then try again.";
  if (!(await take(`${action}:day:${who}`, DAILY[action], DAY))) return "You've reached today's limit for this. It resets within 24 hours.";
  // A generated question is written, then checked, so it counts twice towards the site total.
  for (let i = 0; i < COST[action]; i++) if (!(await take("ai:day:all", aiDailyLimit(), DAY))) {
    return "PaperTrail has reached its AI limit for today. You can still mark answers yourself.";
  }
  return null;
}

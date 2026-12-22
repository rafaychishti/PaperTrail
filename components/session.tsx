"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AttemptSchema } from "@/lib/schemas";
import type { Attempt } from "@/lib/types";

type Me = { user: { email: string } | null; accounts: boolean; ai: boolean; reports: boolean };
type Session = {
  ready: boolean;
  me: Me;
  attempts: Attempt[];
  syncError: string;
  record: (a: Omit<Attempt, "id" | "createdAt">) => void;
  clearAttempts: () => Promise<string | null>;
};

const KEY = "papertrail.attempts";
const LIMIT = 500;
const AUTH_PAGES = ["/login", "/register", "/account"];
const OFFLINE: Me = { user: null, accounts: false, ai: false, reports: false };
const Ctx = createContext<Session | null>(null);

function readLocal(): Attempt[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? list.flatMap((a) => { const p = AttemptSchema.safeParse(a); return p.success ? [p.data] : []; }) : [];
  } catch {
    return [];
  }
}
function writeLocal(list: Attempt[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, LIMIT)));
  } catch {
    // Storage is full or blocked. Progress still works until the page closes.
  }
}
const post = (attempts: Attempt[]) =>
  fetch("/api/attempts", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ attempts }) });

/** Progress lives in the browser until a student signs in. After that the account
 *  is the source of truth, and the browser only holds attempts still waiting to be saved. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<Me>(OFFLINE);
  const [ready, setReady] = useState(false);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [syncError, setSyncError] = useState("");
  const signedIn = useRef(false);

  // Signing in or out moves to a new page without a full reload, so check who
  // is signed in again whenever a student leaves one of those pages.
  const path = usePathname();
  const lastPath = useRef(path);
  const [visit, setVisit] = useState(0);
  useEffect(() => {
    if (lastPath.current !== path && AUTH_PAGES.includes(lastPath.current)) setVisit((v) => v + 1);
    lastPath.current = path;
  }, [path]);

  useEffect(() => {
    let live = true;
    setReady(false);
    setSyncError("");
    (async () => {
      const local = readLocal();
      setAttempts(local);
      let next = OFFLINE;
      try {
        const res = await fetch("/api/me");
        if (res.ok) next = await res.json();
      } catch {
        // Offline: carry on with what's in the browser.
      }
      if (!live) return;
      signedIn.current = Boolean(next.user);
      setMe(next);
      if (next.user) {
        try {
          if (local.length) {
            const saved = await post(local);
            if (!saved.ok) throw new Error();
            const sent = new Set(local.map((a) => a.id));
            writeLocal(readLocal().filter((a) => !sent.has(a.id)));
          }
          const res = await fetch("/api/attempts");
          if (!res.ok) throw new Error();
          const { attempts: remote } = (await res.json()) as { attempts: Attempt[] };
          if (live) setAttempts((now) => merge(remote, now));
        } catch {
          if (live) setSyncError("We couldn't reach your saved progress. Anything you do now is kept in this browser until we can.");
        }
      }
      if (live) setReady(true);
    })();
    return () => { live = false; };
  }, [visit]);

  const record = useCallback<Session["record"]>((a) => {
    const attempt: Attempt = { ...a, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    setAttempts((list) => [attempt, ...list]);
    writeLocal([attempt, ...readLocal()]);
    if (!signedIn.current) return;
    post([attempt])
      .then((res) => {
        if (!res.ok) throw new Error();
        writeLocal(readLocal().filter((x) => x.id !== attempt.id));
      })
      .catch(() => setSyncError("Your last answer is saved in this browser, but not to your account yet. We'll try again next time you open PaperTrail."));
  }, []);

  const clearAttempts = useCallback(async () => {
    if (signedIn.current) {
      const res = await fetch("/api/attempts", { method: "DELETE" }).catch(() => null);
      if (!res?.ok) return "Your progress couldn't be deleted. Try again.";
    }
    writeLocal([]);
    setAttempts([]);
    return null;
  }, []);

  const value = useMemo(() => ({ ready, me, attempts, syncError, record, clearAttempts }), [ready, me, attempts, syncError, record, clearAttempts]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

function merge(a: Attempt[], b: Attempt[]) {
  const seen = new Set<string>();
  return [...a, ...b].filter((x) => !seen.has(x.id) && seen.add(x.id)).sort((x, y) => y.createdAt.localeCompare(x.createdAt));
}

export function useSession() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useSession must be used inside SessionProvider");
  return value;
}

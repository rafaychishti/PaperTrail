import { Suspense } from "react";
import { isDemo } from "@/lib/mode";
import SessionClient from "./session-client";

export default function SessionPage() {
  const demo = isDemo();
  return (
    <Suspense fallback={<div className="py-10 text-muted">Loading session…</div>}>
      <SessionClient demo={demo} />
    </Suspense>
  );
}

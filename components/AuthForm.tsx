"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/auth/actions";
import { Button } from "./ui";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  submit: string;
  fields: ("email" | "password" | "new-password")[];
  next?: string;
  initialError?: string;
};

export function AuthForm({ action, submit, fields, next, initialError }: Props) {
  const [state, run, pending] = useActionState(action, { error: initialError });
  if (state.notice) return <p role="status" className="rounded-2xl bg-ok-wash px-4 py-3 leading-7 text-ok">{state.notice}</p>;
  return (
    <form action={run} className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}
      {fields.includes("email") && <div><label htmlFor="email" className="font-semibold">Email</label><input id="email" name="email" type="email" autoComplete="email" required defaultValue={state.email} className="field mt-2" /></div>}
      {fields.includes("password") && <div><label htmlFor="password" className="font-semibold">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required className="field mt-2" /></div>}
      {fields.includes("new-password") && <div><label htmlFor="new-password" className="font-semibold">{fields.includes("email") ? "Password" : "New password"}</label><input id="new-password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required aria-describedby="pw-help" className="field mt-2" /><p id="pw-help" className="mt-1.5 text-sm text-muted">At least 8 characters.</p></div>}
      {state.exists && <p role="alert" className="rounded-2xl bg-partial-wash px-4 py-3 leading-7 text-partial">An account with this email already exists. <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold underline">Sign in</Link> or <Link href="/forgot-password" className="font-semibold underline">reset your password</Link>.</p>}
      {state.error && <p role="alert" className="rounded-2xl bg-red-wash px-4 py-3 leading-7 text-red">{state.error}</p>}
      <Button type="submit" size="md" loading={pending} className="w-full">{submit}</Button>
    </form>
  );
}

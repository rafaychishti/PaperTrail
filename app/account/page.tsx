import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { changePassword, signOut } from "@/app/auth/actions";
import { AuthForm } from "@/components/AuthForm";
import { DeleteAccount } from "@/components/DeleteAccount";
import { Button } from "@/components/ui";
import { currentUser } from "@/lib/supabase";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

export const dynamic = "force-dynamic";

export default async function Account() {
  const user = await currentUser();
  if (!user) redirect("/login?next=/account");
  return (
    <div className="page-top mx-auto w-full max-w-xl px-4 pb-24">
      <h1 className="h-page">Account</h1>
      <section className="card mt-8 flex flex-wrap items-center justify-between gap-4 p-6"><div><h2 className="font-bold">Signed in as</h2><p className="text-muted">{user.email}</p></div><form action={signOut}><Button type="submit" variant="outline">Sign out</Button></form></section>
      <section className="card mt-4 p-6"><h2 className="mb-4 text-xl font-bold">Change your password</h2><AuthForm action={changePassword} submit="Save new password" fields={["new-password"]} /></section>
      <section className="card mt-4 p-6"><h2 className="mb-4 text-xl font-bold">Delete your account</h2><DeleteAccount /></section>
    </div>
  );
}

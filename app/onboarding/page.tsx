import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { completeOnboarding } from "./actions";

export default async function OnboardingPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/onboarding");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/onboarding");

  const profile = await getProfile(user.id);
  if (profile?.onboardingComplete) redirect("/dashboard");

  const suggestedName = user.email?.split("@")[0] ?? "";

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <section className="w-full max-w-md rounded-2xl border border-rule bg-sheet px-8 py-10 shadow-sm">
        <div className="mb-2 flex items-baseline gap-2">
          <span className="text-lg font-bold">PaperTrail</span>
          <span className="hand text-xl text-red" aria-hidden>✓</span>
        </div>
        <h1 className="text-2xl font-bold">Welcome — let&apos;s get you set up</h1>
        <p className="mt-2 text-sm text-muted">This takes under a minute.</p>

        <form action={completeOnboarding} className="mt-8 flex flex-col gap-8">
          <fieldset>
            <legend className="text-base font-bold">What should we call you?</legend>
            <input
              name="display_name"
              type="text"
              defaultValue={suggestedName}
              placeholder="Your name"
              className="mt-3 w-full rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-ink placeholder:text-muted/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
            />
          </fieldset>

          <fieldset>
            <legend className="text-base font-bold">How often do you want to practise?</legend>
            <p className="mt-1 text-sm text-muted">We&apos;ll use this to track your streak.</p>
            <div className="mt-4 flex flex-col gap-3">
              {[
                { value: "casual", label: "Casual", sub: "A few questions when I feel like it" },
                { value: "regular", label: "Regular", sub: "A short session most days" },
                { value: "serious", label: "Serious", sub: "Daily practice, exam coming soon" },
              ].map(({ value, label, sub }) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border border-rule p-4 transition-colors hover:bg-brand-wash hover:border-brand has-[:checked]:border-brand has-[:checked]:bg-brand-wash"
                >
                  <input
                    type="radio"
                    name="daily_goal"
                    value={value}
                    defaultChecked={value === "regular"}
                    className="mt-1 accent-brand"
                  />
                  <div>
                    <p className="font-semibold">{label}</p>
                    <p className="text-sm text-muted">{sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="rounded-lg bg-ink px-5 py-3 font-bold text-paper transition-opacity hover:opacity-90"
          >
            Start practising
          </button>
        </form>
      </section>
    </div>
  );
}

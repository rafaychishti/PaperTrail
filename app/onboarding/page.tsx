import { redirect } from "next/navigation";
import { createAuthClient } from "@/lib/supabase-auth";
import { getProfile } from "@/lib/profile";
import { completeOnboarding } from "./actions";

export default async function OnboardingPage() {
  const supabase = await createAuthClient();
  if (!supabase) redirect("/login?next=/onboarding");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/onboarding");

  const profile = await getProfile(user.id);
  if (profile?.onboardingComplete) redirect("/dashboard");

  const suggestedName = user.email?.split("@")[0] ?? "";

  return (
    <section className="mx-auto max-w-lg py-16">
      <p className="hand text-lg text-red">PaperTrail</p>
      <h1 className="mt-2 text-3xl font-bold">Welcome — let&apos;s get you set up</h1>
      <p className="mt-3 text-muted">This takes under a minute.</p>

      <form action={completeOnboarding} className="mt-10 flex flex-col gap-8">
        <fieldset>
          <legend className="text-lg font-bold">What should we call you?</legend>
          <input
            name="display_name"
            type="text"
            defaultValue={suggestedName}
            placeholder="Your name"
            className="mt-3 w-full rounded-md border border-rule bg-sheet px-3 py-2 text-ink focus:outline-none focus:ring-2 focus:ring-ink"
          />
        </fieldset>

        <fieldset>
          <legend className="text-lg font-bold">How often do you want to practise?</legend>
          <p className="mt-1 text-sm text-muted">We&apos;ll use this to track your streak.</p>
          <div className="mt-4 flex flex-col gap-3">
            {[
              { value: "casual", label: "Casual", sub: "A few questions when I feel like it" },
              { value: "regular", label: "Regular", sub: "A short session most days" },
              { value: "serious", label: "Serious", sub: "Daily practice, exam coming soon" },
            ].map(({ value, label, sub }) => (
              <label key={value} className="flex cursor-pointer items-start gap-3 rounded-md border border-rule p-4 hover:bg-wash has-[:checked]:border-ink has-[:checked]:bg-wash">
                <input
                  type="radio"
                  name="daily_goal"
                  value={value}
                  defaultChecked={value === "regular"}
                  className="mt-1"
                />
                <div>
                  <p className="font-bold">{label}</p>
                  <p className="text-sm text-muted">{sub}</p>
                </div>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className="rounded-md bg-ink px-5 py-3 font-bold text-paper hover:opacity-90"
        >
          Start practising
        </button>
      </form>
    </section>
  );
}

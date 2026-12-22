import Link from "next/link";
import { QUESTIONS } from "@/lib/questions";

export default function Home() {
  const subjects = Array.from(new Set(QUESTIONS.map((q) => `${q.subject} · ${q.paper}`)));

  const features = [
    {
      icon: "🎯",
      title: "Point-by-point marking",
      body: "Every mark in the official Cambridge scheme is checked individually. You see which evidence earned each mark and why.",
    },
    {
      icon: "📈",
      title: "Track your progress",
      body: "Score trends, topic breakdowns, streak tracking, and XP levels — see exactly how you're improving over time.",
    },
    {
      icon: "📚",
      title: "Built-in study notes",
      body: "Full chapter notes, condensed summaries, and flashcard sets for Cambridge 9709 Pure Maths 1 — all in one place.",
    },
    {
      icon: "✨",
      title: "AI Tutor",
      body: "Ask any Cambridge Maths question. The AI tutor knows your past performance and explains concepts at your level.",
    },
    {
      icon: "🔁",
      title: "Fix Mistakes",
      body: "After each session, re-attempt incorrect questions immediately for bonus XP. Targeted repetition that actually works.",
    },
    {
      icon: "👩‍🏫",
      title: "Teacher assignments",
      body: "Teachers can set targeted question sets for students. Auto-marking means no manual grading.",
    },
  ];

  return (
    <>
      {/* Navy hero */}
      <section className="-mx-4 -mt-6 overflow-hidden rounded-b-2xl bg-navy px-6 py-14 lg:-mx-8 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-medium text-navy-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Cambridge A-Level · AI Marking
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <h1 className="text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-white lg:text-[3.3rem]">
                Mark your past-paper answers the way{" "}
                <span className="text-navy-accent">an examiner would.</span>
              </h1>
              <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-white/70">
                Write or photograph your working. PaperTrail checks every mark point in the official
                Cambridge scheme and shows exactly which marks you earned, which you lost, and why.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/practice/setup"
                  className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.5)] transition-colors hover:bg-brand-dark"
                >
                  Start Practising Free →
                </Link>
                <Link
                  href="/practice/custom"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  Mark your own question
                </Link>
              </div>
              <p className="mt-4 text-sm text-white/50">
                ✓ Free to start &nbsp;·&nbsp; ✓ No credit card &nbsp;·&nbsp; ✓ No sign-up needed
              </p>
            </div>

            <figure
              aria-label="Example of a marked answer"
              className="ruled rounded-2xl border border-white/10 bg-white/5 px-5 py-5 shadow-[0_30px_80px_rgba(0,0,0,.55)] backdrop-blur-sm"
            >
              {[
                ["2x² − 12x + 7 = 2(x² − 6x) + 7", "B1 ✓"],
                ["= 2[(x − 3)² − 9] + 7", "M1 ✓"],
                ["= 2(x − 3)² − 2", "A0 ✗"],
                ["minimum value is −2", "B1 ft ✓"],
              ].map(([line, mark]) => (
                <div key={line} className="grid grid-cols-[1fr_4.5rem]">
                  <span className="truncate pr-3 text-white">{line}</span>
                  <span className="hand pl-3 text-[1.05rem] text-red">{mark}</span>
                </div>
              ))}
              <figcaption className="grid grid-cols-[1fr_4.5rem] text-white/60">
                <span className="text-[15px] leading-snug">
                  −9 × 2 is −18, so c = −11. Method right, one slip.
                </span>
                <span className="hand circled ml-2 mt-1 grid h-11 w-14 place-items-center text-xl text-red">
                  3/4
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="mt-10 rounded-2xl border border-rule bg-sheet">
        <div className="grid divide-y divide-rule sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: `${QUESTIONS.length}+`, label: "Past-paper questions" },
            { value: "9709", label: "Cambridge A-Level Maths" },
            { value: "AI", label: "Mark-scheme checking" },
            { value: "Free", label: "No subscription needed" },
          ].map((s) => (
            <div key={s.label} className="px-6 py-5 text-center">
              <p className="text-2xl font-extrabold text-brand">{s.value}</p>
              <p className="mt-0.5 text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mt-16">
        <h2 className="mb-2 text-[2rem] font-extrabold tracking-tight text-ink">How It Works</h2>
        <p className="mb-8 text-muted">Three steps from question to feedback.</p>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            {
              num: "01",
              bg: "bg-brand",
              title: "Choose Your Question",
              body: "Pick from Cambridge 9709 Maths past-paper questions, or paste your own question and mark scheme.",
            },
            {
              num: "02",
              bg: "bg-step-blue",
              title: "Write Your Working",
              body: "Type your answer or attach a photo of your handwritten working. No special formatting needed.",
            },
            {
              num: "03",
              bg: "bg-step-green",
              title: "Get Instant Feedback",
              body: "AI marks every point in the official scheme. Each mark shows the evidence from your answer and the reason it was awarded or lost.",
            },
          ].map(({ num, bg, title, body }) => (
            <div key={num} className="overflow-hidden rounded-2xl">
              <div className={`${bg} px-6 py-5`}>
                <p className="text-xs font-semibold text-white/70 uppercase tracking-widest">{num}</p>
                <h3 className="mt-1 text-xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{body}</p>
              </div>
              <div className="rounded-b-2xl border border-t-0 border-rule bg-sheet px-6 py-4">
                <div className="h-20 rounded-lg bg-paper" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features grid */}
      <section className="mt-20">
        <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand">Everything you need</div>
        <h2 className="mb-8 text-[2rem] font-extrabold tracking-tight text-ink">
          More than just a mark checker
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
              <span className="text-2xl">{f.icon}</span>
              <h3 className="mt-3 font-bold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="-mx-4 mt-20 overflow-hidden rounded-2xl bg-navy px-6 py-14 text-center lg:-mx-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-accent">Get started today</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white lg:text-4xl">
          Ready to Ace Your Exams?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-white/70">
          Mark your answers point-by-point against the official scheme. Know exactly what you lost
          and why before the real exam.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/practice/setup"
            className="rounded-full bg-brand px-7 py-3.5 font-bold text-white shadow-[0_10px_30px_rgba(100,85,245,.5)] transition-colors hover:bg-brand-dark"
          >
            Start Practising Now →
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-white/30 px-7 py-3.5 font-bold text-white transition-colors hover:bg-white/10"
          >
            Create free account
          </Link>
        </div>
      </section>

      {/* Question list */}
      <section aria-labelledby="qs" className="mt-16">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="qs" className="text-2xl font-extrabold tracking-tight text-ink">
            Practice Questions
          </h2>
          <p className="text-sm text-muted">
            {subjects.join(", ")} · Cambridge-style marking
          </p>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {[`${QUESTIONS.length} questions`, "Free, no account", "AI marked"].map((label) => (
            <span key={label} className="rounded-full bg-brand-wash px-4 py-1 text-sm font-medium text-ink">
              {label}
            </span>
          ))}
        </div>

        <ul className="rounded-2xl border border-rule bg-sheet">
          {QUESTIONS.map((q, i) => (
            <li key={q.id} className={i < QUESTIONS.length - 1 ? "border-b border-rule" : ""}>
              <Link
                href={`/practice/${q.id}`}
                className="grid grid-cols-[8.5rem_1fr_3rem] items-baseline gap-4 px-5 py-4 transition-colors hover:bg-brand-wash/40 sm:grid-cols-[11rem_1fr_3rem]"
              >
                <span className="font-bold text-ink">{q.topic}</span>
                <span className="truncate text-sm text-muted">{q.prompt.split("\n")[0]}</span>
                <span className="text-right tabular-nums text-sm text-muted">[{q.totalMarks}]</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

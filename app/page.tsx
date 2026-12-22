import { ArrowRight, BookOpen, Camera, FileCheck2, Layers, Lightbulb, MessageCircle, PencilLine, ShieldCheck, Sparkles, Target } from "lucide-react";
import Link from "next/link";
import { HeroMock, StepAnswer, StepChoose, StepReview, Tick, TutorPhone } from "@/components/mocks";
import { TopicBrowser } from "@/components/TopicBrowser";
import { ButtonLink, ClosingBand, Faq } from "@/components/ui";
import { COUNTS, SUBJECTS } from "@/lib/content";

const STEPS = [
  { n: "01", bg: "bg-brand", title: "Pick what to practise", text: "One topic or several. Set the length, and a time limit if you want exam pressure.", mock: <StepChoose /> },
  { n: "02", bg: "bg-blue", title: "Show your working", text: "Type it line by line, or do it on paper and add a photo.", mock: <StepAnswer /> },
  { n: "03", bg: "bg-green", title: "See every mark", text: "Each mark point is ticked or crossed against the line that earned or lost it.", mock: <StepReview /> },
];
const CARDS = [
  { href: "/study", bg: "bg-brand", icon: BookOpen, title: "Read the notes", text: `${COUNTS.topics} topics, each with worked examples and recall cards` },
  { href: "/practice", bg: "bg-blue", icon: PencilLine, title: "Build a practice set", text: "Mixed topics, your length, timed or untimed" },
  { href: "/mark", bg: "bg-green", icon: FileCheck2, title: "Mark your own question", text: "Paste a question and mark scheme you already have" },
  { href: "/exam-technique", bg: "bg-[#b8431a]", icon: Lightbulb, title: "Learn the technique", text: "What M, A and B marks reward, and how to earn them" },
];
const FEATURES = [
  { icon: Target, title: "Method marks count", text: "A slip in the arithmetic doesn't erase good method. You see which marks you kept and which you dropped." },
  { icon: Camera, title: "Photos of real working", text: "Write on paper as you would in the exam. Photos are used for marking and not kept by PaperTrail." },
  { icon: ShieldCheck, title: "A second check", text: "Fixed rules review the AI's marks. No quoted working means no mark, and accuracy marks need their method." },
  { icon: Sparkles, title: "Fresh questions", text: "Finished a topic? Get a new written or multiple-choice question at the level you choose. Each one is solved twice before you see it." },
  { icon: MessageCircle, title: "Help in context", text: "The tutor can see the question and your marks, so you don't have to explain it all again." },
  { icon: Layers, title: "Know your weak spots", text: "Progress by topic shows where your next hour of revision is worth most." },
];

export default function Home() {
  const subjects = SUBJECTS.map((s) => ({ slug: s.slug, label: `${s.name} ${s.code}`, topics: s.topics.map((t) => ({ slug: t.slug, title: t.title, questions: t.questions.length })) }));
  return (
    <>
      <section data-navy className="on-navy relative overflow-hidden bg-navy text-white">
        <div className="glow" aria-hidden />
        <div className="wrap relative grid items-center gap-14 pt-28 pb-20 xl:grid-cols-[1fr_1.12fr] xl:gap-10 xl:pt-32 xl:pb-24">
          <div>
            <Link href="/exam-technique" className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-sm font-semibold hover:bg-white/15"><Lightbulb className="size-4 text-yellow" aria-hidden />How the marks work <ArrowRight className="size-4" aria-hidden /></Link>
            <h1 className="h-hero mt-6">Find the marks <br className="hidden sm:block" />you’re losing. <span className="block text-navy-accent">Then win them back.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/85 md:text-xl">Cambridge-style AS & A Level practice, marked point by point like a real script, with a tutor to explain anything you dropped.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/practice" variant="glow" size="lg">Start practising <ArrowRight className="size-5" aria-hidden /></ButtonLink>
              <ButtonLink href="/study" variant="onNavy" size="lg">Browse the notes</ButtonLink>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/85"><Tick>Free to use</Tick><Tick>No account needed</Tick><Tick>Original questions</Tick></ul>
          </div>
          <HeroMock />
        </div>
      </section>

      <section className="wrap band">
        <h2 className="h-page">Free notes and practice</h2>
        <TopicBrowser subjects={subjects} />
      </section>

      <section className="wrap pb-20 lg:pb-24">
        <h2 className="h-page">Four ways to use it</h2>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ href, bg, icon: Icon, title, text }) => (
            <li key={href}>
              <Link href={href} className={`group flex h-full min-h-56 flex-col rounded-3xl p-6 text-white transition-transform duration-200 hover:-translate-y-1 ${bg}`}>
                <Icon className="size-8" aria-hidden />
                <span className="mt-auto pt-8 text-2xl leading-8 font-bold">{title}</span>
                <span className="mt-2 flex items-end justify-between gap-3 leading-6">{text}<ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-sheet">
        <div className="wrap band">
          <h2 className="h-band">From question to marked script</h2>
          <ol className="mt-12 grid gap-6 lg:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="overflow-hidden rounded-3xl shadow-lift">
                <div className={`p-7 text-white lg:min-h-[196px] ${s.bg}`}>
                  <p className="text-sm font-bold" aria-hidden>{s.n}</p>
                  <h3 className="mt-1 text-2xl leading-8 font-bold">{s.title}</h3>
                  <p className="mt-2 leading-7">{s.text}</p>
                </div>
                {s.mock}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-navy id="tutor" className="on-navy relative overflow-hidden bg-navy text-white">
        <div className="glow" aria-hidden />
        <div className="wrap band relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-yellow px-3.5 py-1.5 text-sm font-bold text-[#14122e]"><MessageCircle className="size-4" aria-hidden />AI tutor</p>
            <h2 className="h-band mt-6">A dropped mark is a question worth asking</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/85">Send any marked answer to the tutor. It has your question, your working and your marks in front of it, and it will nudge you to the next step before giving the answer away.</p>
            <ul className="mt-7 space-y-3.5"><Tick>Points to the exact line that cost you</Tick><Tick>Uses your topic scores to suggest what’s next</Tick><Tick>Links straight to matching practice</Tick></ul>
            <ButtonLink href="/tutor" variant="white" size="lg" className="mt-9">Open the tutor <ArrowRight className="size-5" aria-hidden /></ButtonLink>
          </div>
          <TutorPhone />
        </div>
      </section>

      <section className="wrap band">
        <h2 className="h-band">Built around the mark scheme</h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card p-7"><span className="grid size-11 place-items-center rounded-full bg-brand-wash text-link"><Icon className="size-5" aria-hidden /></span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-muted">{text}</p></li>
          ))}
        </ul>
      </section>

      <section className="bg-wash">
        <div className="wrap band">
          <h2 className="h-band mb-10">Fair questions</h2>
          <Faq items={[
            ["How accurate is the marking?", <>It’s a careful guide, not an official mark. The AI marks each point against the scheme and has to quote your working. Fixed rules then remove marks that break the scheme’s logic. It can still misread an answer, so every result comes with a worked solution to check against.</>],
            ["What does it cover?", <>Right now: {COUNTS.subjects} subjects, {COUNTS.topics} topics and {COUNTS.questions} questions, all listed on the <Link href="/study" className="text-link underline">notes and practice page</Link>. Mathematics covers all of Pure Mathematics 1. Economics and Computer Science cover selected AS topics.</>],
            ["Are these real past-paper questions?", <>No. Every built-in question is original and written in the style of the syllabus. If you have a past-paper question and its mark scheme, you can paste both into <Link href="/mark" className="text-link underline">Mark my own question</Link>.</>],
            ["What happens to my photos?", <>They’re shrunk in your browser, sent to our AI provider to be marked, and not stored by PaperTrail. The <Link href="/privacy" className="text-link underline">privacy page</Link> has the details.</>],
            ["Does it cost anything?", <>No. There’s nothing to buy. To keep it fair, each student has a daily limit on AI marking, tutor messages and new questions. Notes, multiple choice and marking your own answers have no limit.</>],
          ]} />
        </div>
      </section>

      <ClosingBand title="Your next mark is one question away" lead="Choose a topic, write out your working, and see what an examiner would see.">
        <ButtonLink href="/practice" variant="glow" size="lg">Start practising</ButtonLink>
        <ButtonLink href="/study" variant="onNavy" size="lg">Browse the notes</ButtonLink>
      </ClosingBand>
    </>
  );
}

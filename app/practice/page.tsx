import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeSetup } from "@/components/PracticeSetup";
import { SUBJECTS } from "@/lib/content";

export const metadata: Metadata = { title: "Build a practice set", description: "Choose your topics, length and time limit, then practise with point-by-point marking." };

export default function Practice() {
  const subjects = SUBJECTS.map((s) => ({ slug: s.slug, name: s.name, code: s.code, topics: s.topics.map((t) => ({ slug: t.slug, title: t.title, mcq: t.questions.filter((q) => q.kind === "mcq").length, written: t.questions.filter((q) => q.kind === "written").length })) }));
  return (
    <>
      <section data-navy className="on-navy relative overflow-hidden bg-navy pt-32 pb-44 text-center text-white">
        <div className="glow" aria-hidden />
        <div className="wrap relative"><h1 className="h-band">Build a practice set</h1><p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-white/85">Mix topics the way a paper does. Answer one question at a time and see your marks as you go.</p></div>
      </section>
      <div className="wrap relative -mt-28 max-w-[1080px] pb-24"><Suspense><PracticeSetup subjects={subjects} /></Suspense></div>
    </>
  );
}

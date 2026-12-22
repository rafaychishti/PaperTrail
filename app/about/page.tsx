import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { ButtonLink } from "@/components/ui";
import { contactEmail } from "@/lib/env";

export const metadata: Metadata = { title: "About", description: "Why PaperTrail exists, how its marking works, and where it can go wrong." };
export const dynamic = "force-dynamic";

export default function About() {
  const email = contactEmail();
  return (
    <Article title="About PaperTrail" lead="A score tells you how you did. A marked script tells you what to do next. PaperTrail gives every student the second one.">
      <h2>Why we made it</h2>
      <p>Most revision tools stop at right or wrong. Exams don’t work that way. A long question has several marks in it, and many students lose one or two for the same reason every time without ever seeing why.</p>
      <h2>How the marking works</h2>
      <ol>
        <li><strong>The AI reads your answer</strong> next to the question and its mark scheme. For each point it decides whether you earned the mark, and quotes the working that shows it.</li>
        <li><strong>Fixed rules check the result.</strong> With no quoted working, the mark is withheld. An accuracy mark needs its method mark. Nothing can score above its maximum.</li>
        <li><strong>You see everything:</strong> each point, the evidence, the reason, and a worked solution to compare with.</li>
      </ol>
      <h2>Where it can go wrong</h2>
      <p>The AI can misread handwriting, miss an unusual but valid method, or judge a borderline answer differently from a teacher. Questions written by AI are labelled, and haven’t been checked by a person. Use your results to find what to work on, not to predict a grade.</p>
      <h2>What we don’t do</h2>
      <p>We don’t host past papers or mark schemes. The built-in questions are our own. PaperTrail is independent and isn’t affiliated with or endorsed by Cambridge International.</p>
      {email && <><h2>Get in touch</h2><p>Found a mistake, or want a topic added? Write to <a href={`mailto:${email}`}>{email}</a>.</p></>}
      <div className="pt-6"><ButtonLink href="/study" size="md">See the topics</ButtonLink></div>
    </Article>
  );
}

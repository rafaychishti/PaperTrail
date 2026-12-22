import type { Metadata } from "next";
import { Article } from "@/components/Article";

export const metadata: Metadata = { title: "Terms" };

export default function Terms() {
  return (
    <Article title="Terms" lead="The short version: use it to learn, be fair to other students, and don’t treat an AI mark as an official one.">
      <h2>What PaperTrail is</h2>
      <p>PaperTrail is a free study tool. It is independent and isn’t affiliated with or endorsed by Cambridge International or any exam board.</p>
      <h2>Marks are guidance</h2>
      <p>Marks, explanations and AI-written questions can contain mistakes. They aren’t official results and don’t predict your grade. Check anything important with a teacher or your course materials.</p>
      <h2>Fair use</h2>
      <ul>
        <li>Don’t use PaperTrail during a live exam, or to produce assessed coursework you’ll hand in as your own.</li>
        <li>Only paste questions and mark schemes you’re allowed to use.</li>
        <li>Don’t try to get round the limits, overload the site, or use it for anything unlawful or harmful.</li>
      </ul>
      <h2>Your work and ours</h2>
      <p>Your answers stay yours. The notes, questions and design on this site belong to PaperTrail. Use them for your own study or in class, but don’t republish them.</p>
      <h2>Availability</h2>
      <p>We try to keep PaperTrail running, but we can’t promise it will always be available or free of errors. We may change or remove features, and we may block accounts that break these terms.</p>
    </Article>
  );
}

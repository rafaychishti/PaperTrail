import type { Metadata } from "next";
import { Article } from "@/components/Article";
import { aiProvider, contactEmail } from "@/lib/env";

export const metadata: Metadata = { title: "Privacy" };
export const dynamic = "force-dynamic";

export default function Privacy() {
  const email = contactEmail();
  const provider = aiProvider();
  return (
    <Article title="Privacy" lead="You can use PaperTrail without telling us who you are. Here’s what happens to your work either way.">
      <h2>Without an account</h2>
      <p>Your scores are kept in your own browser. We can’t see them. Clearing your browser data removes them.</p>
      <h2>With an account</h2>
      <p>We store your email address and, for each question you finish, which question it was, your score and the time. We don’t save your answers. Our database and sign-in are run by Supabase.</p>
      <h2>When you use the AI</h2>
      <p>Your typed answer, photos and tutor messages are sent to {provider === "anthropic" ? "Anthropic" : provider === "openrouter" ? "OpenRouter and the AI model host it selects" : "our AI provider"} so it can reply. With tutor messages we also send your average for each topic. PaperTrail doesn’t keep the photos, answers or conversations. The provider may hold them for a limited time under its own policy.</p>
      <p>Please leave your name, school and other personal details out of answers, photos and messages. Photos are redrawn in your browser before sending, which removes location data.</p>
      <h2>If you report a mark</h2>
      <p>We store that mark, the short piece of your working it quoted, and your note, so we can check it.</p>
      <h2>Limits and logs</h2>
      <p>To stop misuse we count AI requests. If you aren’t signed in, we do this with a scrambled form of your IP address and clear it after it expires. Our hosting provider may keep standard server logs.</p>
      <h2>Cookies and tracking</h2>
      <p>We use cookies only to keep you signed in. There are no adverts and no tracking.</p>
      <h2>Deleting your data</h2>
      <p>Delete your results from the progress page, or your whole account from the account page. Deleting your account also deletes your saved results and any reports you sent while signed in.</p>
      <h2>Younger students</h2>
      <p>If you’re under 18, check with a parent, guardian or teacher before creating an account.</p>
      {email && <><h2>Questions</h2><p>Write to <a href={`mailto:${email}`}>{email}</a>.</p></>}
    </Article>
  );
}

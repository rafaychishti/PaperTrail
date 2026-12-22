import Link from "next/link";
import { SUBJECTS } from "@/lib/content";
import { Logo } from "./ui";

const COLUMNS = [
  { title: "Practise", links: [["Build a practice set", "/practice"], ["Mark my own question", "/mark"], ["AI tutor", "/tutor"], ["My progress", "/progress"]] },
  { title: "Subjects", links: SUBJECTS.map((s) => [`${s.name} ${s.code}`, `/study/${s.slug}`]) },
  { title: "Learn", links: [["Notes and practice", "/study"], ["Exam technique", "/exam-technique"], ["About PaperTrail", "/about"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-sheet pb-20 lg:pb-0">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">Exam practice that shows you where each mark was won and lost.</p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-semibold tracking-wider uppercase">{c.title}</h2>
            <ul className="mt-3">{c.links.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-10 items-center text-muted hover:text-link hover:underline">{label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap">
        <div className="flex flex-col gap-3 border-t border-line py-7 text-sm leading-6 text-muted md:flex-row md:justify-between">
          <p className="max-w-3xl">© {new Date().getFullYear()} PaperTrail. An independent study tool, not affiliated with or endorsed by Cambridge International. All questions are original.</p>
          <p className="flex shrink-0 gap-6"><Link href="/privacy" className="hover:text-link hover:underline">Privacy</Link><Link href="/terms" className="hover:text-link hover:underline">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}

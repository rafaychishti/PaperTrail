"use client";

import { BookOpen, ChartNoAxesColumn, ChevronDown, FileCheck2, Home, Lightbulb, Menu, MessageCircle, Moon, PencilLine, Sun, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { signOut } from "@/app/auth/actions";
import { useSession } from "./session";
import { ButtonLink, Logo, cx } from "./ui";

const RESOURCES = [
  { href: "/study", icon: BookOpen, tint: "bg-brand-wash text-link", title: "Notes and practice", text: "Every topic, with questions to match" },
  { href: "/practice", icon: PencilLine, tint: "bg-ok-wash text-ok", title: "Build a practice set", text: "Pick topics, length and a time limit" },
  { href: "/mark", icon: FileCheck2, tint: "bg-red-wash text-red", title: "Mark my own question", text: "Paste a question and its mark scheme" },
  { href: "/exam-technique", icon: Lightbulb, tint: "bg-partial-wash text-partial", title: "Exam technique", text: "What M, A and B marks really reward" },
];
const LINKS = [
  { href: "/tutor", label: "AI tutor" },
  { href: "/progress", label: "Progress" },
  { href: "/about", label: "About" },
];
const TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/study", label: "Study", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: PencilLine },
  { href: "/tutor", label: "Tutor", icon: MessageCircle },
  { href: "/progress", label: "Progress", icon: ChartNoAxesColumn },
];

function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("papertrail.theme", next); } catch { /* storage blocked */ }
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark" className={cx("grid size-11 place-items-center rounded-full", className)}>
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}

export function Header() {
  const path = usePathname();
  const { me, ready } = useSession();
  const [onNavy, setOnNavy] = useState(path === "/");
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const check = () => setOnNavy([...document.querySelectorAll("[data-navy]")].some((el) => { const b = el.getBoundingClientRect(); return b.top <= 32 && b.bottom > 32; }));
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => { window.removeEventListener("scroll", check); window.removeEventListener("resize", check); };
  }, [path]);

  useEffect(() => { setMenu(false); setMobile(false); }, [path]);
  useEffect(() => {
    const d = dialog.current;
    if (mobile && !d?.open) d?.showModal();
    if (!mobile && d?.open) d.close();
  }, [mobile]);
  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        menuRef.current?.querySelector("button")?.focus();
      } else if (menuRef.current?.contains(e.target as Node)) return;
      setMenu(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => { document.removeEventListener("keydown", close); document.removeEventListener("pointerdown", close); };
  }, [menu]);

  const active = (href: string) => path === href || path.startsWith(`${href}/`);
  const linkCls = (on: boolean) => cx("inline-flex min-h-11 items-center gap-1.5 text-sm font-medium transition-colors duration-300", onNavy ? cx("hover:text-white", on ? "text-white" : "text-white/80") : cx("hover:text-link", on ? "text-link" : "text-muted"));
  const account = me.user ? { href: "/account", label: "Account" } : { href: "/login", label: "Sign in" };

  return (
    <>
      <header className={cx("fixed inset-x-0 top-0 z-40 h-16 border-b backdrop-blur-md transition-colors duration-500", onNavy ? "on-navy border-white/20 bg-[#14122e]/85" : "border-line bg-paper/90")}>
        <div className="wrap flex h-full items-center justify-between gap-6">
          <Link href="/" aria-label="PaperTrail home" className="flex items-center rounded-lg"><Logo onNavy={onNavy} /></Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            <div ref={menuRef} className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false); }}>
              <button type="button" aria-expanded={menu} aria-controls="resources" onClick={() => setMenu((v) => !v)} className={linkCls(["/study", "/practice", "/mark", "/exam-technique"].some(active))}>
                Study resources <ChevronDown className={cx("size-4 transition-transform", menu && "rotate-180")} aria-hidden />
              </button>
              <div id="resources" hidden={!menu} className="absolute top-12 left-0 w-[640px] rounded-3xl border border-line bg-sheet p-6 text-ink shadow-menu">
                <ul className="grid grid-cols-2 gap-2">
                  {RESOURCES.map(({ href, icon: Icon, tint, title, text }) => (
                    <li key={href}>
                      <Link href={href} className="flex gap-3 rounded-2xl p-3 hover:bg-wash">
                        <span className={cx("grid size-10 shrink-0 place-items-center rounded-full", tint)}><Icon className="size-5" aria-hidden /></span>
                        <span><span className="block font-semibold">{title}</span><span className="mt-0.5 block text-sm leading-5 text-muted">{text}</span></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {LINKS.map((l) => <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined} className={linkCls(active(l.href))}>{l.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle className={onNavy ? "text-white/85 hover:bg-white/10" : "text-muted hover:bg-wash"} />
            {ready && me.accounts && <Link href={account.href} className={linkCls(active(account.href))}><UserRound className="size-4" aria-hidden />{account.label}</Link>}
            <ButtonLink href="/practice" className="!min-h-9 !px-4">Start practice</ButtonLink>
          </div>
          <button type="button" aria-label="Open menu" onClick={() => setMobile(true)} className={cx("grid size-11 place-items-center rounded-full lg:hidden", onNavy ? "text-white" : "text-ink")}><Menu className="size-7" aria-hidden /></button>
        </div>
      </header>

      <dialog ref={dialog} onClose={() => setMobile(false)} aria-label="Menu" className="m-0 h-dvh max-h-none w-screen max-w-none bg-paper text-ink">
        <div className="flex h-full flex-col">
          <div className="wrap flex h-16 shrink-0 items-center justify-between border-b border-line">
            <Logo />
            <div className="flex"><ThemeToggle /><button type="button" aria-label="Close menu" onClick={() => setMobile(false)} className="grid size-11 place-items-center"><X className="size-7" aria-hidden /></button></div>
          </div>
          <nav aria-label="Menu" className="wrap flex-1 overflow-y-auto py-6">
            <ul className="space-y-1">
              {RESOURCES.map(({ href, icon: Icon, tint, title, text }) => (
                <li key={href}><Link href={href} onClick={() => setMobile(false)} className="flex items-center gap-4 rounded-2xl py-3"><span className={cx("grid size-11 shrink-0 place-items-center rounded-full", tint)}><Icon className="size-5" aria-hidden /></span><span><span className="block text-lg font-semibold">{title}</span><span className="block text-sm text-muted">{text}</span></span></Link></li>
              ))}
            </ul>
            <ul className="mt-5 border-t border-line pt-4">
              {[...LINKS, ...(ready && me.accounts ? [account] : [])].map((l) => <li key={l.href}><Link href={l.href} onClick={() => setMobile(false)} className="flex min-h-12 items-center text-lg font-medium">{l.label}</Link></li>)}
              {me.user && <li><form action={signOut}><button className="flex min-h-12 items-center text-lg font-medium text-muted">Sign out</button></form></li>}
            </ul>
          </nav>
          <div className="wrap shrink-0 border-t border-line py-4"><ButtonLink href="/practice" size="md" className="w-full" onClick={() => setMobile(false)}>Start practice</ButtonLink></div>
        </div>
      </dialog>

      <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-sheet/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
        <ul className="grid grid-cols-5">
          {TABS.map(({ href, label, icon: Icon }) => {
            const on = href === "/" ? path === "/" : active(href);
            return <li key={href}><Link href={href} aria-current={on ? "page" : undefined} className={cx("flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium", on ? "text-link" : "text-muted")}><Icon className="size-5" aria-hidden />{label}</Link></li>;
          })}
        </ul>
      </nav>
    </>
  );
}

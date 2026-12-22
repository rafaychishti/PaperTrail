import { ChevronDown, ChevronRight, LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

const VARIANTS = {
  primary: "bg-brand text-white hover:bg-brand-dark active:bg-brand-press",
  glow: "bg-brand text-white shadow-glow hover:bg-brand-light active:bg-brand-dark",
  outline: "border border-line-strong bg-sheet text-ink hover:border-link hover:text-link",
  onNavy: "border border-white/35 text-white hover:bg-white/10",
  white: "bg-white text-[#14122e] hover:bg-[#ece9ff]",
  danger: "border border-red-line text-red hover:bg-red-wash",
} as const;
const SIZES = { sm: "min-h-11 px-6 text-sm", md: "min-h-12 px-7 text-base", lg: "min-h-[60px] px-8 text-lg" } as const;

type Look = { variant?: keyof typeof VARIANTS; size?: keyof typeof SIZES };
const look = ({ variant = "primary", size = "sm" }: Look, className?: string) =>
  cx("inline-flex items-center justify-center gap-2 rounded-full text-center font-bold transition-colors duration-150 disabled:opacity-55", VARIANTS[variant], SIZES[size], className);

export function Button({ variant, size, className, loading, children, disabled, ...props }: Look & ComponentProps<"button"> & { loading?: boolean }) {
  return (
    <button type="button" {...props} disabled={disabled || loading} aria-busy={loading || undefined} className={look({ variant, size }, className)}>
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

export function ButtonLink({ variant, size, className, ...props }: Look & ComponentProps<typeof Link>) {
  return <Link {...props} className={look({ variant, size }, className)} />;
}

export function Logo({ onNavy = false }: { onNavy?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5 text-[1.45rem] font-extrabold tracking-[-0.03em] transition-colors duration-500", onNavy ? "text-white" : "text-ink")}>
      <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
        <rect x="4" y="2" width="21" height="28" rx="4" fill="var(--brand)" />
        <path d="M9 10h11M9 15h11M9 20h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".7" />
        <path d="M14 22.5l5 5L30 13" fill="none" stroke={onNavy ? "#14122e" : "var(--paper)"} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 22.5l5 5L30 13" fill="none" stroke="#e23b4c" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      PaperTrail
    </span>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-muted" aria-hidden />}
            {item.href ? <Link href={item.href} className="text-muted hover:text-link hover:underline">{item.label}</Link> : <span aria-current="page" className="font-medium">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const Chip = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={cx("inline-flex items-center gap-1.5 rounded-full bg-brand-wash px-3 py-1.5 text-sm font-semibold text-ink", className)}>{children}</span>
);

export const pill = (selected: boolean) =>
  cx("inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[0.95rem] font-medium whitespace-nowrap transition-colors", selected ? "border-ink bg-ink text-paper" : "border-line-strong bg-sheet hover:border-link hover:text-link");

export function Faq({ items }: { items: [question: string, answer: ReactNode][] }) {
  return (
    <div className="card divide-y divide-line px-5 sm:px-8">
      {items.map(([q, a]) => (
        <details key={q} className="group py-1">
          <summary className="flex items-center justify-between gap-4 py-5 text-lg font-semibold hover:text-link">
            {q}
            <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className="max-w-3xl pb-6 leading-7 text-muted">{a}</div>
        </details>
      ))}
    </div>
  );
}

export function ClosingBand({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section data-navy className="on-navy relative overflow-hidden bg-navy text-white">
      <div className="glow" aria-hidden />
      <div className="wrap band relative text-center">
        <h2 className="h-band">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/85">{lead}</p>
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">{children}</div>
      </div>
    </section>
  );
}

/** A small marked exam sheet: PaperTrail's own subject and topic picture. */
const GLYPHS: Record<string, string> = {
  maths: "x²", economics: "D=S", computing: "101",
  quadratics: "x²", functions: "f(x)", series: "Σ", "coordinate-geometry": "(x,y)", "circular-measure": "rθ", trigonometry: "sin θ", differentiation: "dy/dx", integration: "∫",
  "scarcity-and-choice": "PPC", "price-elasticity-of-demand": "%ΔQ", inflation: "CPI",
  "data-representation": "101", "logic-gates": "A·B", databases: "SQL",
};
export function PaperTile({ name, className }: { name: string; className?: string }) {
  const glyph = GLYPHS[name] ?? "✓";
  return (
    <svg viewBox="0 0 88 88" className={cx("size-20", className)} aria-hidden>
      <rect x="21" y="9" width="50" height="66" rx="7" fill="var(--brand-wash)" transform="rotate(8 46 42)" />
      <g transform="rotate(-4 42 44)">
        <rect x="15" y="10" width="54" height="68" rx="7" fill="var(--sheet)" stroke="var(--brand)" strokeWidth="2" />
        <path d="M24 10v68" stroke="var(--margin)" strokeWidth="1.5" />
        <path d="M29 22h33M29 58h33M29 67h20" stroke="var(--rule)" strokeWidth="2.5" strokeLinecap="round" />
        <text x="46" y="47" textAnchor="middle" fontSize={glyph.length > 4 ? 17 : glyph.length > 2 ? 21 : 30} fill="var(--link)" className="hand">{glyph}</text>
      </g>
      <path d="M57 68l7 8 15-20" fill="none" stroke="#e23b4c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

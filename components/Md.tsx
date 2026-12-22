import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { slugify } from "@/lib/slug";

const text = (node: unknown): string => {
  const n = node as { value?: string; children?: unknown[] };
  return n?.value ?? (n?.children ?? []).map(text).join("");
};

const base: Components = {
  h2: ({ node, children }) => <h2 id={slugify(text(node))}>{children}</h2>,
  table: ({ children }) => <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table"><table>{children}</table></div>,
  // Only same-site links become clickable, so tutor replies can't send students elsewhere.
  a: ({ href, children }) => (href?.startsWith("/") && !href.startsWith("//") ? <Link href={href}>{children}</Link> : <span>{children}</span>),
  img: () => null,
};
const inline: Components = { ...base, p: ({ children }) => <>{children}</> };

/** Markdown with typeset maths. Raw HTML is never rendered. */
export function Md({ children, asInline = false }: { children: string; asInline?: boolean }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkMath, remarkGfm]} rehypePlugins={[[rehypeKatex, { throwOnError: false, errorColor: "currentColor" }]]} components={asInline ? inline : base}>
      {children}
    </ReactMarkdown>
  );
}

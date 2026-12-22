import type { ReactNode } from "react";

export function Article({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return <article className="narrow page-top pb-24"><h1 className="h-band">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{lead}</p><div className="prose-pt mt-12 max-w-[44rem]">{children}</div></article>;
}

"use client";

import { useEffect, useState } from "react";
import { cx } from "./ui";

export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const update = () => {
      let current = items[0]?.id;
      for (const { id } of items) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160) current = id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  return (
    <ul className="text-sm">
      {items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined} className={cx("block py-1.5 leading-5 hover:text-link", active === i.id ? "font-semibold text-link" : "text-muted")}>{i.text}</a></li>)}
    </ul>
  );
}

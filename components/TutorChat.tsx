"use client";

import { ArrowUp, FileText, MessageCircle, RotateCcw, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { byTopic } from "@/lib/stats";
import { takeTutorContext, type TutorContext } from "@/lib/tutor-context";
import { Md } from "./Md";
import { useSession } from "./session";
import { Button, cx } from "./ui";

type Msg = { role: "user" | "assistant"; content: string };
const KEY = "papertrail.chat";
const IDEAS = ["Which topic should I work on next?", "When do I use the discriminant?", "Explain opportunity cost with an example", "Quiz me on two's complement"];

export function TutorChat({ titles }: { titles: Record<string, string> }) {
  const { me, ready, attempts } = useSession();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [context, setContext] = useState<TutorContext | null>(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const c = takeTutorContext();
    if (c) { setContext(c); setText(c.starter); return; } // a new question starts a new chat
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      if (Array.isArray(saved?.msgs)) { setMsgs(saved.msgs); setContext(saved.context ?? null); }
    } catch { /* nothing saved */ }
  }, []);
  useEffect(() => () => abort.current?.abort(), []);
  useEffect(() => {
    if (msgs.length) end.current?.scrollIntoView({ block: "end" });
    if (busy) return;
    try { if (msgs.length) sessionStorage.setItem(KEY, JSON.stringify({ msgs, context })); } catch { /* storage blocked */ }
  }, [msgs, busy, context]);

  const send = async (raw: string) => {
    const content = raw.trim();
    if (!content || busy || !me.ai) return;
    const history: Msg[] = [...msgs, { role: "user", content }];
    setMsgs(history);
    setText("");
    setError("");
    setBusy(true);
    const controller = new AbortController();
    abort.current = controller;
    let reply = "";
    try {
      const progress = byTopic(attempts).flatMap((t) => { const topic = titles[`${t.subject}/${t.topic}`]; return topic ? [{ topic, percent: t.percent, questions: t.questions }] : []; });
      const res = await fetch("/api/tutor", { method: "POST", signal: controller.signal, headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history.slice(-16).map((m) => ({ ...m, content: m.content.slice(0, 6000) })), context: context?.text, progress }) });
      if (!res.ok || !res.body) throw new Error((await res.json().catch(() => null))?.error ?? "The tutor couldn't reply. Try again.");
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += value;
        setMsgs([...history, { role: "assistant", content: reply }]);
      }
    } catch (e) {
      if (!controller.signal.aborted) {
        setError(reply ? "The reply was cut off. Ask again to continue." : e instanceof Error && !(e instanceof TypeError) ? e.message : "We couldn't reach the tutor. Check your connection and try again.");
      }
      if (!reply) { setMsgs(msgs); setText(content); }
    }
    abort.current = null;
    setBusy(false);
  };
  const reset = () => { abort.current?.abort(); setMsgs([]); setContext(null); setError(""); setText(""); try { sessionStorage.removeItem(KEY); } catch { /* storage blocked */ } };

  return (
    <div className="narrow flex min-h-[calc(100dvh-4rem)] flex-col pt-24">
      <div className="flex items-center justify-between gap-4 pb-4">
        <h1 className="h-page">Tutor</h1>
        {(msgs.length > 0 || context) && <Button variant="outline" onClick={reset}><RotateCcw className="size-4" aria-hidden />New chat</Button>}
      </div>

      <div className="flex-1 pb-8">
        {!msgs.length && !context && (
          <div className="mx-auto max-w-xl py-10 text-center sm:py-16">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-wash text-link"><MessageCircle className="size-7" aria-hidden /></span>
            <h2 className="mt-5 text-2xl font-bold">What are you stuck on?</h2>
            <p className="mt-2 leading-7 text-muted">Ask about any topic here, or press “Ask the tutor about this” on a marked answer to bring it with you.</p>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">{IDEAS.map((i) => <li key={i}><button type="button" disabled={!me.ai} onClick={() => send(i)} className="card min-h-14 w-full px-4 py-3 text-left font-medium hover:border-link hover:text-link disabled:opacity-60">{i}</button></li>)}</ul>
          </div>
        )}
        <div role="log" aria-label="Conversation" aria-busy={busy} className="space-y-4">
          {msgs.map((m, i) => (
            <div key={i} className={cx("w-fit max-w-[92%] rounded-3xl px-5 py-3 sm:max-w-[80%]", m.role === "user" ? "ml-auto rounded-br-lg bg-brand whitespace-pre-wrap text-white" : "prose-sm-pt rounded-bl-lg bg-wash")}>
              <span className="sr-only">{m.role === "user" ? "You: " : "Tutor: "}</span>
              {m.role === "user" ? m.content : <Md>{m.content}</Md>}
            </div>
          ))}
          {busy && msgs.at(-1)?.role === "user" && <p role="status" className="w-fit rounded-3xl rounded-bl-lg bg-wash px-5 py-3 text-muted">Thinking…</p>}
        </div>
        {error && <p role="alert" className="mt-4 rounded-2xl bg-red-wash px-4 py-3 leading-7 text-red">{error}</p>}
        <div ref={end} className="h-px scroll-mb-64" />
      </div>

      <div className="sticky bottom-16 z-10 -mx-4 bg-paper px-4 pt-2 pb-4 lg:bottom-0">
        {ready && !me.ai && <p className="mb-3 rounded-2xl bg-partial-wash px-4 py-3 leading-7 text-partial">The tutor isn’t switched on here yet. Notes, practice and worked solutions all still work.</p>}
        {context && <p className="mb-2 inline-flex min-h-9 items-center gap-2 rounded-full bg-brand-wash pl-4 text-sm font-semibold"><FileText className="size-4" aria-hidden />{context.label}<button type="button" aria-label="Remove this question from the chat" onClick={() => setContext(null)} className="grid size-9 place-items-center"><X className="size-4" aria-hidden /></button></p>}
        <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-end gap-2 rounded-[28px] border border-line-strong bg-sheet p-1.5 pl-5 focus-within:border-link">
          <label htmlFor="message" className="sr-only">Message the tutor</label>
          <textarea id="message" rows={1} value={text} maxLength={4000} disabled={!me.ai} onChange={(e) => setText(e.target.value)} placeholder="Ask about a topic or a question"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(text); } }}
            className="field-sizing-content max-h-40 min-h-11 flex-1 resize-none bg-transparent py-2.5 leading-6 outline-none placeholder:text-muted" />
          {busy ? <button type="button" aria-label="Stop" onClick={() => abort.current?.abort()} className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-paper"><Square className="size-4 fill-current" aria-hidden /></button>
            : <button type="submit" aria-label="Send" disabled={!text.trim() || !me.ai} className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-white hover:bg-brand-dark disabled:opacity-45"><ArrowUp className="size-5" aria-hidden /></button>}
        </form>
        <p className="mt-2 text-center text-xs leading-5 text-muted">The tutor is an AI and can make mistakes. Don’t share personal details.</p>
      </div>
    </div>
  );
}

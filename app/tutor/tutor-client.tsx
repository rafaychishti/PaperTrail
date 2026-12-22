"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { sendTutorMessage } from "./actions";

type Message = { role: "user" | "assistant"; content: string; pending?: boolean };

const STARTER_PROMPTS = [
  "What topics should I focus on to improve my score?",
  "Explain completing the square for me",
  "How do I find stationary points?",
  "What's the chain rule and when do I use it?",
  "Help me understand the binomial expansion",
  "How do I solve trigonometric equations?",
];

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
          AI
        </div>
      )}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "rounded-br-sm bg-brand text-white"
            : msg.pending
            ? "rounded-bl-sm border border-rule bg-sheet text-muted italic"
            : "rounded-bl-sm border border-rule bg-sheet text-ink"
        }`}
      >
        {msg.pending ? (
          <span className="flex items-center gap-1.5">
            <span className="animate-pulse">●</span>
            <span className="animate-pulse" style={{ animationDelay: "200ms" }}>●</span>
            <span className="animate-pulse" style={{ animationDelay: "400ms" }}>●</span>
          </span>
        ) : (
          <span style={{ whiteSpace: "pre-wrap" }}>{msg.content}</span>
        )}
      </div>
    </div>
  );
}

export default function TutorChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm your Cambridge A-Level Maths tutor. I can explain concepts, give hints on problems, and help you understand where you're losing marks. What would you like to work on today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = (text: string) => {
    if (!text.trim() || isPending) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    const pendingMsg: Message = { role: "assistant", content: "", pending: true };
    const newMessages = [...messages, userMsg, pendingMsg];
    setMessages(newMessages);
    setInput("");

    const history = newMessages.filter((m) => !m.pending);

    startTransition(async () => {
      const { text: reply, error } = await sendTutorMessage(
        history.map((m) => ({ role: m.role, content: m.content }))
      );
      setMessages((prev) => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        if (updated[lastIdx]?.pending) {
          updated[lastIdx] = { role: "assistant", content: error || reply };
        }
        return updated;
      });
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="mt-6 flex flex-col rounded-2xl border border-rule bg-sheet shadow-sm" style={{ height: "70vh", maxHeight: "680px" }}>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} />
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Starter prompts — only show before user sends anything */}
      {messages.length === 1 && (
        <div className="border-t border-rule px-4 py-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {STARTER_PROMPTS.slice(0, 4).map((p) => (
              <button
                key={p}
                onClick={() => send(p)}
                className="rounded-full border border-rule bg-paper px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-rule p-3">
        <div className="flex items-end gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask your AI tutor anything about Cambridge Maths…"
            rows={1}
            className="flex-1 resize-none rounded-xl border border-rule bg-paper px-4 py-3 text-sm text-ink placeholder-muted outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            style={{ maxHeight: "120px" }}
            disabled={isPending}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || isPending}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_4px_14px_rgba(100,85,245,.35)] transition-all hover:bg-brand-dark disabled:opacity-40"
            aria-label="Send message"
          >
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-muted/60">
          AI can make mistakes — verify important answers with your teacher.
        </p>
      </div>
    </div>
  );
}

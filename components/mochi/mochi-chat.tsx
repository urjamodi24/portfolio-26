"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MochiSvg } from "./mochi-svg";
import { useMochi } from "./mochi-provider";
import { VisitorChips } from "./mochi-companion";
import { profile } from "@/lib/content/profile";

const SUGGESTIONS: Record<string, string[]> = {
  default: ["Who is Urja?", "Which project should I see first?", "What does she do at Perisync?"],
  recruiter: ["Summarise her experience", "Why is she a good frontend hire?", "How do I contact her?"],
  developer: ["How is Chalkline architected?", "What's her tech stack?", "Explain Server Components simply"],
  designer: ["What interaction details should I look at?", "How does she design AI features?", "Tell me about the dark mode work"],
};

/** Turns site paths and the email in Mochi's answers into links. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\/(?:work|writing)\/[a-z0-9-]+|\/Urja-Modi-Resume(?:-SDE1|-Dec2026)?\.pdf|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^\/(work|writing)\//.test(p) || p.endsWith(".pdf") ? (
          <Link key={i} href={p} className="text-cyan underline decoration-cyan/40 underline-offset-2 hover:decoration-cyan">
            {p}
          </Link>
        ) : p.includes("@") && p === profile.email ? (
          <a key={i} href={`mailto:${p}`} className="text-cyan underline decoration-cyan/40 underline-offset-2">
            {p}
          </a>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export function MochiChat() {
  const { messages, ask, streaming, setChatOpen, visitor, mood, accessory, greeted } = useMochi();
  const [q, setQ] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const submit = (text: string) => {
    if (!text.trim()) return;
    void ask(text);
    setQ("");
  };

  return (
    <m.div
      role="dialog"
      aria-label="Chat with Mochi"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-[100px] right-3 z-[55] flex h-[min(560px,calc(100dvh-140px))] w-[min(400px,calc(100vw-24px))] flex-col overflow-hidden rounded-[24px] border border-line2 bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] md:bottom-[150px] md:right-6"
    >
      <header className="flex items-center gap-3 border-b border-line px-4 py-3">
        <MochiSvg mood={mood} accessory={accessory} shadow={false} className="h-11 w-10" />
        <div className="flex-1">
          <p className="text-[15px] font-bold leading-tight">Mochi</p>
          <p className="label !text-cyan">AI portfolio guide · online</p>
        </div>
        <button type="button" onClick={() => setChatOpen(false)} aria-label="Close chat" className="grid h-10 w-10 place-items-center rounded-full text-[20px] text-muted hover:bg-line hover:text-fg">
          ×
        </button>
      </header>

      <div ref={listRef} className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.length === 0 && (
          <div className="space-y-4">
            <p className="serif-it text-[22px] leading-tight">Ask me anything about Urja&apos;s work.</p>
            {!greeted && (
              <div>
                <p className="mb-2 text-[13px] text-muted">First, who&apos;s visiting?</p>
                <VisitorChips />
              </div>
            )}
            <div className="flex flex-col items-start gap-2">
              {SUGGESTIONS[visitor ?? "default"].map((s) => (
                <button key={s} type="button" onClick={() => submit(s)} className="rounded-full border border-line2 px-3.5 py-1.5 text-left text-[13px] text-muted transition-colors hover:border-cyan/60 hover:text-fg">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((msg, i) =>
          msg.role === "user" ? (
            <div key={i} className="ml-auto w-fit max-w-[85%] rounded-[16px] rounded-br-md bg-surface2 px-3.5 py-2.5 text-[14px]">
              {msg.content}
            </div>
          ) : (
            <div key={i} className="w-fit max-w-[90%] rounded-[16px] rounded-bl-md border border-cyan/30 bg-cyan/[0.06] px-3.5 py-2.5 text-[14px] leading-relaxed">
              {msg.content ? <Rich text={msg.content} /> : <span className="inline-flex gap-1 py-1" aria-label="Mochi is thinking"><Dot /><Dot d={0.15} /><Dot d={0.3} /></span>}
              {streaming && i === messages.length - 1 && msg.content && <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-caret bg-cyan align-middle" />}
            </div>
          ),
        )}
      </div>

      <form
        className="flex items-center gap-2 border-t border-line p-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit(q);
        }}
      >
        <label htmlFor="mochi-input" className="sr-only">Ask Mochi</label>
        <input
          id="mochi-input"
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          maxLength={500}
          placeholder="Ask anything about Urja…"
          className="h-11 flex-1 rounded-full border border-line2 bg-bg px-4 text-[14px] text-fg placeholder:text-subtle focus:border-cyan/60 focus:outline-none"
          autoComplete="off"
        />
        <button type="submit" disabled={streaming || !q.trim()} aria-label="Send" className="grid h-11 w-11 place-items-center rounded-full bg-cyan text-bg transition-opacity disabled:opacity-40">
          ↑
        </button>
      </form>
    </m.div>
  );
}

function Dot({ d = 0 }: { d?: number }) {
  return <span className="h-1.5 w-1.5 animate-float rounded-full bg-cyan" style={{ animationDelay: `${d}s`, animationDuration: "0.9s" }} />;
}

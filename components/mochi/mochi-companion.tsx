"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MochiSvg } from "./mochi-svg";
import { useMochi } from "./mochi-provider";
import dynamic from "next/dynamic";
import type { Visitor } from "@/lib/mochi/knowledge";

// The chat panel (and its API client code) is only downloaded when someone opens it.
const MochiChat = dynamic(() => import("./mochi-chat").then((mod) => mod.MochiChat), { ssr: false });

const VISITORS: { id: Visitor; label: string }[] = [
  { id: "recruiter", label: "Recruiter" },
  { id: "developer", label: "Developer" },
  { id: "designer", label: "Designer" },
];

/** Eye offset that follows the pointer, relative to an element. */
export function useLookAt(ref: React.RefObject<HTMLElement>) {
  const [look, setLook] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 3);
        const d = Math.max(1, Math.hypot(dx, dy));
        setLook({ x: (dx / d) * 4, y: (dy / d) * 3 });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref, reduce]);
  return look;
}

export function VisitorChips({ className = "" }: { className?: string }) {
  const { setVisitor, visitor } = useMochi();
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {VISITORS.map((v) => (
        <button
          key={v.id}
          type="button"
          onClick={() => setVisitor(v.id)}
          aria-pressed={visitor === v.id}
          className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
            visitor === v.id ? "border-cyan bg-cyan/20 text-fg" : "border-cyan/40 bg-cyan/5 text-fg hover:bg-cyan/15"
          }`}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}

export function MochiBubble({ children, onClose, tail = "right", className = "" }: { children: React.ReactNode; onClose?: () => void; tail?: "right" | "left" | "none"; className?: string }) {
  return (
    <div className={`relative rounded-[18px] border border-cyan/50 bg-surface p-4 pr-8 text-[14.5px] leading-snug text-fg shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="mb-1.5 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
        <span className="label !text-cyan">Mochi</span>
      </div>
      {children}
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Dismiss" className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full text-[18px] text-subtle hover:bg-line hover:text-fg">
          ×
        </button>
      )}
      {tail !== "none" && (
        <span
          aria-hidden
          className={`absolute -bottom-[7px] h-3 w-3 rotate-45 border-b border-r border-cyan/50 bg-surface ${tail === "right" ? "right-10" : "left-8"}`}
        />
      )}
    </div>
  );
}

export function MochiCompanion() {
  const { hidden, setHidden, heroVisible, mood, pose, accessory, chatOpen, setChatOpen } = useMochi();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const look = useLookAt(ref);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(t);
  }, []);

  // keyboard: M toggles chat, Esc closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable;
      if (e.key === "Escape") setChatOpen(false);
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && (e.key === "m" || e.key === "M")) {
        e.preventDefault();
        if (hidden) setHidden(false);
        setChatOpen(!chatOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen, hidden, setChatOpen, setHidden]);

  // Opt-in helper: a small corner button. No unsolicited speech bubbles.
  const show = ready && !hidden && (!heroVisible || chatOpen);

  return (
    <>
      <AnimatePresence>{chatOpen && <MochiChat key="chat" />}</AnimatePresence>

      {hidden && ready && (
        <button
          type="button"
          onClick={() => setHidden(false)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-cyan/50 bg-surface px-4 py-2 text-[13px] font-semibold text-fg"
        >
          <span className="h-2 w-2 rounded-full bg-cyan" /> Bring Mochi back
        </button>
      )}

      <AnimatePresence>
        {show && (
          <m.div
            key="mochi"
            className="pointer-events-none fixed bottom-3 right-3 z-50 flex flex-col items-end md:bottom-5 md:right-6"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduce ? 0.2 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="group pointer-events-auto relative">
              <button
                ref={ref}
                type="button"
                onClick={() => setChatOpen(!chatOpen)}
                aria-label={chatOpen ? "Close chat with Mochi" : "Chat with Mochi, Urja's AI guide (press M)"}
                aria-expanded={chatOpen}
                className="block rounded-full"
              >
                <MochiSvg mood={mood} pose={pose} accessory={accessory} look={look} wag={mood === "happy"} className="h-[68px] w-[63px] md:h-[84px] md:w-[78px]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  setHidden(true);
                }}
                className="absolute -left-10 top-1 hidden min-h-[28px] rounded-full border border-line2 bg-surface px-3 py-1 text-[12px] text-muted opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100 md:block"
              >
                hide
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

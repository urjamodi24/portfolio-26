"use client";

import { m, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useMochi } from "@/components/mochi/mochi-provider";
import { MochiSvg } from "@/components/mochi/mochi-svg";
import type { CaseStudy } from "@/lib/content/projects";
import type { Visitor } from "@/lib/mochi/knowledge";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return <m.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-pink" aria-hidden />;
}

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Contents">
      <p className="label mb-4">Contents</p>
      <ol className="space-y-2.5">
        {items.map((it, i) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className={`flex items-center gap-3 text-[14px] transition-colors ${active === it.id ? "text-fg" : "text-muted hover:text-fg"}`}>
              <span className={`h-px transition-all ${active === it.id ? "w-5 bg-pink" : "w-0"}`} />
              <span className={`font-mono text-[12px] ${active === it.id ? "text-pink" : "text-subtle"}`}>{String(i + 1).padStart(2, "0")}</span>
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

const AUDIENCES: { id: Visitor; label: string }[] = [
  { id: "recruiter", label: "Recruiter" },
  { id: "developer", label: "Developer" },
  { id: "designer", label: "Designer" },
];

export function Tldr({ tldr }: { tldr: CaseStudy["tldr"] }) {
  const { visitor, setVisitor, mood } = useMochi();
  const [aud, setAud] = useState<Visitor>("recruiter");
  useEffect(() => {
    if (visitor) setAud(visitor);
  }, [visitor]);
  return (
    <aside className="relative mt-24 rounded-card border border-cyan/45 bg-surface p-6 pt-8" aria-label="Summary by Mochi">
      <div className="absolute -top-[70px] left-3 w-[96px]" aria-hidden>
        <MochiSvg mood={mood === "blink" ? "blink" : "idle"} accessory="blueprint" shadow={false} className="w-full" />
      </div>
      <div className="pl-24">
        <p className="label !text-cyan">TL;DR by Mochi</p>
        <p className="serif-it text-[22px] leading-tight">the short version</p>
      </div>
      <div className="mt-6 flex gap-1.5" role="tablist" aria-label="Summary for">
        {AUDIENCES.map((a) => (
          <button
            key={a.id}
            role="tab"
            aria-selected={aud === a.id}
            type="button"
            onClick={() => {
              setAud(a.id);
              if (!visitor) setVisitor(a.id);
            }}
            className={`flex-1 rounded-full border px-2 py-1.5 text-[12px] font-semibold transition-colors ${aud === a.id ? "border-cyan bg-cyan/15 text-fg" : "border-line2 text-muted hover:text-fg"}`}
          >
            {a.label}
          </button>
        ))}
      </div>
      <ul className="mt-5 space-y-3" role="tabpanel">
        {tldr[aud].map((t) => (
          <m.li key={aud + t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2.5 text-[14.5px] leading-snug">
            <span className="text-cyan" aria-hidden>✦</span>
            {t}
          </m.li>
        ))}
      </ul>
    </aside>
  );
}

/** When the reader reaches the end, Mochi throws a tiny party (once). */
export function CompletionSentinel() {
  const ref = useRef<HTMLDivElement>(null);
  const { celebrate } = useMochi();
  const [done, setDone] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || done) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setDone(true);
        celebrate();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [celebrate, done]);
  return (
    <div ref={ref} className="relative overflow-hidden rounded-card border border-pink/40 bg-surface p-8 md:p-12">
      {done && <Confetti />}
      <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center">
        <MochiSvg mood="happy" accessory="party" wag shadow={false} className="w-[150px] shrink-0" aria-hidden />
        <div>
          <p className="label !text-pink">Case complete ✦ Mochi celebrates</p>
          <p className="serif-it mt-3 text-[clamp(32px,4vw,48px)] leading-tight">You read the whole thing!</p>
          <p className="mt-3 max-w-[560px] text-[16px] text-muted">Want the 60-second version for your team? Ask Mochi to summarise it — or head to the next project.</p>
        </div>
      </div>
    </div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 44 }, (_, i) => i);
  const colors = ["bg-pink", "bg-cyan", "bg-aqua", "bg-violet", "bg-neon", "bg-lavender"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {pieces.map((i) => (
        <m.span
          key={i}
          className={`absolute h-1 w-2.5 rounded-sm ${colors[i % colors.length]}`}
          style={{ left: `${(i * 37) % 100}%`, top: "-5%" }}
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{ y: 420 + (i % 5) * 40, rotate: 360 + i * 20, opacity: 0 }}
          transition={{ duration: 2.2 + (i % 4) * 0.3, ease: "easeOut", delay: (i % 6) * 0.05 }}
        />
      ))}
    </div>
  );
}

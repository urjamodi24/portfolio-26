"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { MochiSvg } from "@/components/mochi/mochi-svg";

/** A paragraph where one term can be tapped for Mochi's plain-language explanation. */
export function ExplainParagraph({ text, term, simply }: { text: string; term: string; simply: string }) {
  const [open, setOpen] = useState(false);
  const idx = text.indexOf(term);
  if (idx < 0) return <p>{text}</p>;
  return (
    <p className="relative">
      {text.slice(0, idx)}
      <span className="relative inline-block">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="rounded-sm text-fg underline decoration-cyan decoration-2 underline-offset-4 hover:bg-cyan/10"
        >
          {term}
        </button>
        <AnimatePresence>
          {open && (
            <m.span
              role="note"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="absolute left-0 top-full z-20 mt-3 flex w-[min(340px,80vw)] gap-3 rounded-[18px] border border-cyan/50 bg-surface p-4 text-[14px] leading-snug shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]"
            >
              <MochiSvg mood="think" shadow={false} className="h-14 w-12 shrink-0" aria-hidden />
              <span>
                <span className="label mb-1 block !text-cyan">Mochi explains ✦ simply</span>
                {simply}
              </span>
            </m.span>
          )}
        </AnimatePresence>
      </span>
      {text.slice(idx + term.length)}
    </p>
  );
}

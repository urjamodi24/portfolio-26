"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { MochiSvg } from "@/components/mochi/mochi-svg";
import { useMochi } from "@/components/mochi/mochi-provider";

type Theme = "dark" | "light";

const currentTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

/** One-click dark/light switch with a circle-wipe transition. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const mochi = useMochi();

  // The header and the floating nav each render a toggle, so follow <html data-theme> to keep both in step.
  useEffect(() => {
    const sync = () => setTheme(currentTheme());
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage unavailable — choice just won't persist */
      }
    };

    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) {
      // Wipe from the button itself, so keyboard activation works too.
      const box = e.currentTarget.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc
        .startViewTransition(apply)
        .ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            { duration: 650, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" },
          );
        })
        .catch(() => {
          /* transition skipped (e.g. a quick second click) — the theme still changes */
        });
    } else apply();

    try {
      if (next === "light" && !sessionStorage.getItem("mochi:sunglasses")) {
        sessionStorage.setItem("mochi:sunglasses", "1");
        mochi.say("Ooh, bright! Sunglasses on. 😎", 4000);
      }
    } catch {
      /* ignore */
    }
  };

  const label = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-line2 text-fg transition-colors hover:border-fg/50"
    >
      <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d={theme === "light" ? "M10 3 A7 7 0 0 1 10 17 Z" : "M10 3 A7 7 0 0 0 10 17 Z"} fill="currentColor" />
      </svg>
    </button>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const { say } = useMochi();
  return (
    <div className={`flex h-[72px] w-full max-w-[560px] items-center justify-between rounded-full border bg-surface pl-7 pr-2 transition-colors ${copied ? "border-cyan/60" : "border-line2"}`}>
      <a href={`mailto:${email}`} className="truncate text-[clamp(16px,2vw,24px)] font-semibold text-fg">
        {email}
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
          } catch {
            /* clipboard blocked — the mailto link still works */
          }
          setCopied(true);
          say("Email copied — talk soon! 💌", 3500);
          setTimeout(() => setCopied(false), 1800);
        }}
        className={`relative h-[56px] w-[150px] shrink-0 overflow-hidden rounded-full text-[14px] font-bold text-bg transition-colors ${copied ? "bg-cyan" : "bg-pink-text hover:bg-neon"}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.span key={copied ? "y" : "n"} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 grid place-items-center">
            {copied ? "Copied ✓" : "Copy email"}
          </m.span>
        </AnimatePresence>
      </button>
    </div>
  );
}

export function LocalTime() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return <span suppressHydrationWarning>{t || "--:--"} IST</span>;
}

export function MiniMochi({ className = "" }: { className?: string }) {
  const { mood, accessory } = useMochi();
  return <MochiSvg mood={mood} accessory={accessory} shadow={false} className={className} aria-hidden />;
}

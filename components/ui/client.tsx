"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { MochiSvg } from "@/components/mochi/mochi-svg";
import { useMochi } from "@/components/mochi/mochi-provider";

type Theme = "dark" | "light" | "formal";
type Accent = "auto" | "pink" | "blue" | "teal" | "violet" | "amber";

const THEMES: { id: Theme; label: string; hint: string; swatch: string }[] = [
  { id: "dark", label: "Dark", hint: "Bold, neon accents", swatch: "linear-gradient(135deg,#0E0D10 50%,#FF2E88 50%)" },
  { id: "light", label: "Light", hint: "Warm paper tones", swatch: "linear-gradient(135deg,#F6EFE6 50%,#F0177A 50%)" },
  { id: "formal", label: "Formal", hint: "Navy, calm & corporate", swatch: "linear-gradient(135deg,#0B1120 50%,#60A5FA 50%)" },
];

const ACCENTS: { id: Accent; label: string; color: string }[] = [
  { id: "auto", label: "Theme default", color: "conic-gradient(#FF2E88,#60A5FA,#2DD4BF,#FBBF24,#FF2E88)" },
  { id: "pink", label: "Pink", color: "#FF2E88" },
  { id: "blue", label: "Blue", color: "#60A5FA" },
  { id: "teal", label: "Teal", color: "#2DD4BF" },
  { id: "violet", label: "Violet", color: "#A78BFA" },
  { id: "amber", label: "Amber", color: "#FBBF24" },
];

const store = (k: string, v: string | null) => {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, v);
  } catch {
    /* storage unavailable — choice just won't persist */
  }
};

/** Theme + accent picker. Replaces the old light/dark toggle; same circle-wipe transition. */
export function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark");
  const [accent, setAccent] = useState<Accent>("auto");
  const rootRef = useRef<HTMLDivElement>(null);
  const mochi = useMochi();

  useEffect(() => {
    const d = document.documentElement.dataset;
    setTheme((d.theme as Theme) ?? "dark");
    setAccent((d.accent as Accent) ?? "auto");
  }, []);

  // close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const withTransition = (e: React.MouseEvent, apply: () => void) => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) {
      const x = e.clientX;
      const y = e.clientY;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc.startViewTransition(apply).ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      });
    } else apply();
  };

  const pickTheme = (e: React.MouseEvent, next: Theme) => {
    if (next === theme) return;
    withTransition(e, () => {
      document.documentElement.dataset.theme = next;
      store("theme", next);
      setTheme(next);
    });
    try {
      if (next === "light" && !sessionStorage.getItem("mochi:sunglasses")) {
        sessionStorage.setItem("mochi:sunglasses", "1");
        mochi.say("Ooh, bright! Sunglasses on. 😎", 4000);
      }
    } catch {
      /* ignore */
    }
  };

  const pickAccent = (next: Accent) => {
    const d = document.documentElement;
    if (next === "auto") delete d.dataset.accent;
    else d.dataset.accent = next;
    store("accent", next === "auto" ? null : next);
    setAccent(next);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Theme and colour settings"
        aria-haspopup="dialog"
        aria-expanded={open}
        className="grid h-9 w-9 place-items-center rounded-full border border-line2 text-fg transition-colors hover:border-fg/50"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden>
          <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d={theme === "light" ? "M10 3 A7 7 0 0 1 10 17 Z" : "M10 3 A7 7 0 0 0 10 17 Z"} fill="currentColor" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-label="Appearance"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[calc(100%+10px)] z-[70] w-[260px] origin-top-right rounded-[20px] border border-line2 bg-surface p-3 text-left shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]"
          >
            <p className="label px-2 pb-2 pt-1">Theme</p>
            <ul className="space-y-1">
              {THEMES.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={(e) => pickTheme(e, t.id)}
                    aria-pressed={theme === t.id}
                    className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors ${theme === t.id ? "bg-surface2" : "hover:bg-surface2/60"}`}
                  >
                    <span className="h-7 w-7 shrink-0 rounded-full ring-1 ring-line2" style={{ background: t.swatch }} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-fg">{t.label}</span>
                      <span className="block text-[12.5px] text-muted">{t.hint}</span>
                    </span>
                    {theme === t.id && <span className="text-[14px] text-pink" aria-hidden>✓</span>}
                  </button>
                </li>
              ))}
            </ul>

            <p className="label mt-3 border-t border-line px-2 pb-2 pt-3">Accent colour</p>
            <div className="flex flex-wrap gap-2 px-2 pb-1">
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => pickAccent(a.id)}
                  aria-label={a.label}
                  aria-pressed={accent === a.id}
                  title={a.label}
                  className={`h-7 w-7 rounded-full transition-transform hover:scale-110 ${accent === a.id ? "ring-2 ring-fg ring-offset-2 ring-offset-surface" : "ring-1 ring-line2"}`}
                  style={{ background: a.color }}
                />
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const { say } = useMochi();
  return (
    <div className={`flex h-[72px] w-full max-w-[560px] items-center justify-between rounded-full border bg-surface pl-7 pr-2 transition-colors ${copied ? "border-aqua/60" : "border-line2"}`}>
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
        className={`relative h-[56px] w-[150px] shrink-0 overflow-hidden rounded-full text-[14px] font-bold text-bg transition-colors ${copied ? "bg-aqua" : "bg-pink hover:bg-neon"}`}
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

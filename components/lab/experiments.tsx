"use client";

import { m, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { MochiSvg } from "@/components/mochi/mochi-svg";
import { useMochi } from "@/components/mochi/mochi-provider";

/* -------------------------------------------------------------- Neural field */
export function NeuralField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [found, setFound] = useState(false);
  const { say } = useMochi();

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, t = 0, visible = false;
    const p = { x: 0.6, y: 0.45, tx: 0.6, ty: 0.45 };
    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onResize = () => {
      resize();
      if (!visible || reduce) draw();
    };
    const colors = ["255,46,136", "230,43,208", "25,227,255"];
    const draw = () => {
      t += 0.01;
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      const cx = p.x * w, cy = p.y * h;
      const lines = 24;
      for (let k = 0; k < lines; k++) {
        const base = (h / (lines + 1)) * (k + 1);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const d = Math.hypot(x - cx, base - cy);
          const bend = 70 * Math.exp(-d / 140);
          const y = base + Math.sin(x / 90 + k * 0.3 + t) * (14 + k * 0.6) - bend * Math.sign(base - cy || 1) * -1;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        const mid = 1 - Math.abs(k - lines / 2) / (lines / 2);
        ctx.strokeStyle = `rgba(${colors[k % 3]},${0.12 + mid * 0.45})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      p.tx = (e.clientX - r.left) / r.width;
      p.ty = (e.clientY - r.top) / r.height;
    };
    resize();
    draw();
    io.observe(c);
    c.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      c.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="relative h-full min-h-[280px] overflow-hidden rounded-[20px] bg-deep">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-label="Flow lines that bend around your cursor" role="img" />
      {/* easter egg #1 — a tiny peeking Mochi */}
      <button
        type="button"
        onClick={() => {
          setFound(true);
          say("You found me! 🐾 Easter egg #1 of 3 — keep looking around.", 5000);
        }}
        aria-label="A hidden Mochi — click to find"
        className="absolute bottom-0 right-[14%] w-[64px] translate-y-[38%] transition-transform hover:translate-y-[22%]"
      >
        <MochiSvg pose="peek" mood={found ? "love" : "wow"} shadow={false} className="w-full" />
      </button>
      {found && <p className="absolute bottom-4 left-5 label !text-cyan">Found it</p>}
    </div>
  );
}

/* -------------------------------------------------------------- Prompt → UI */
const PROMPTS = [
  { prompt: "a pill button that says “Hire Urja”, with a glow", variant: "glow", label: "Hire Urja →" },
  { prompt: "an outlined button, calm, for a résumé download", variant: "outline", label: "Résumé ↓" },
  { prompt: "a playful cyan chip that says “Ask Mochi”", variant: "chip", label: "● Ask Mochi" },
] as const;

export function PromptToUI() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"idle" | "typing" | "done">("done");
  const [typed, setTyped] = useState<string>(PROMPTS[0].prompt);
  const run = (n: number) => {
    setI(n);
    setPhase("typing");
    setTyped("");
    const full = PROMPTS[n].prompt;
    let k = 0;
    const id = setInterval(() => {
      k += 2;
      setTyped(full.slice(0, k));
      if (k >= full.length) {
        clearInterval(id);
        setTimeout(() => setPhase("done"), 450);
      }
    }, 22);
  };
  const p = PROMPTS[i];
  return (
    <div className="flex h-full min-h-[280px] flex-col gap-4 rounded-[20px] bg-deep p-5">
      <button type="button" onClick={() => run((i + 1) % PROMPTS.length)} className="flex items-center justify-between gap-3 rounded-full border border-line2 bg-surface px-4 py-3 text-left text-[13.5px] text-muted">
        <span className="truncate">{typed}<span className={phase === "typing" ? "animate-caret" : "opacity-0"}>▍</span></span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan text-bg">↑</span>
      </button>
      <p className="label !text-cyan">{phase === "done" ? "Generated ✦ click the prompt for another" : "Generating…"}</p>
      <div className="grid flex-1 place-items-center">
        {phase === "done" ? (
          <m.span key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}>
            {p.variant === "glow" && <span className="inline-block rounded-full bg-pink-text px-7 py-3.5 text-[15px] font-bold text-bg shadow-[0_0_50px_-4px_rgb(var(--pink)/0.7)]">{p.label}</span>}
            {p.variant === "outline" && <span className="inline-block rounded-full border border-fg/50 px-7 py-3.5 text-[15px] font-semibold">{p.label}</span>}
            {p.variant === "chip" && <span className="inline-block rounded-full border border-cyan/60 bg-cyan/10 px-5 py-2.5 text-[14px] font-bold text-cyan">{p.label}</span>}
          </m.span>
        ) : (
          <span className="h-12 w-44 animate-pulse rounded-full bg-line" />
        )}
      </div>
      <code className="block rounded-xl bg-surface px-4 py-3 font-mono text-[12px] text-muted">
        &lt;<span className="text-cyan">Button</span> variant=<span className="text-pink-text">&quot;{p.variant}&quot;</span>&gt;{p.label}&lt;/<span className="text-cyan">Button</span>&gt;
      </code>
    </div>
  );
}

/* -------------------------------------------------------------- Magnetic type */
function Letter({ ch, pointer }: { ch: string; pointer: { x: number; y: number } | null }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 12 });
  const y = useSpring(0, { stiffness: 180, damping: 12 });
  const r = useSpring(0, { stiffness: 180, damping: 12 });
  useEffect(() => {
    const el = ref.current;
    if (!el || !pointer) {
      x.set(0); y.set(0); r.set(0);
      return;
    }
    const b = el.getBoundingClientRect();
    const dx = b.left + b.width / 2 - pointer.x;
    const dy = b.top + b.height / 2 - pointer.y;
    const d = Math.hypot(dx, dy);
    const k = Math.max(0, 1 - d / 160);
    x.set((dx / (d || 1)) * k * 26);
    y.set((dy / (d || 1)) * k * 26);
    r.set((dx / (d || 1)) * k * 18);
  }, [pointer, x, y, r]);
  return (
    <m.span ref={ref} style={{ x, y, rotate: r }} className="inline-block">
      {ch}
    </m.span>
  );
}

export function MagneticType() {
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const reduce = useReducedMotion();
  return (
    <div
      onPointerMove={(e) => !reduce && setPointer({ x: e.clientX, y: e.clientY })}
      onPointerLeave={() => setPointer(null)}
      className="grid h-full min-h-[260px] place-items-center rounded-[20px] bg-deep"
    >
      <p className="caps select-none whitespace-nowrap text-[clamp(48px,5vw,76px)]" aria-label="Hello">
        {"HELLO".split("").map((ch, i) => (
          <Letter key={i} ch={ch} pointer={pointer} />
        ))}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------- Token stream */
const TOKENS = [["The", 0.92], ["model", 0.81], ["is", 0.97], ["a", 0.64], ["collaborator", 0.38], ["…", 0.2]] as const;
export function TokenStream() {
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) {
      setN(TOKENS.length);
      return;
    }
    const id = setInterval(() => setN((v) => (v >= TOKENS.length + 3 ? 0 : v + 1)), 650);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <div className="flex h-full min-h-[260px] flex-col justify-center gap-3.5 rounded-[20px] bg-deep p-6" aria-label="Tokens streaming with their probabilities">
      {TOKENS.map(([w, p], i) => (
        <div key={w} className={`grid grid-cols-[110px_1fr_40px] items-center gap-3 transition-opacity duration-300 ${i < n ? "opacity-100" : "opacity-15"}`}>
          <span className={`font-mono text-[12px] uppercase ${p > 0.5 ? "text-fg" : "text-cyan"}`}>{w}</span>
          <span className="h-2 overflow-hidden rounded-full bg-line">
            <span className="block h-full rounded-full bg-cyan transition-[width] duration-500" style={{ width: i < n ? `${p * 100}%` : "0%", opacity: 0.35 + p * 0.65 }} />
          </span>
          <span className="text-right font-mono text-[12px] text-subtle">{p.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- Spring lab */
export function SpringLab() {
  const [stiffness, setStiffness] = useState(260);
  const [damping, setDamping] = useState(18);
  const [kick, setKick] = useState(false);
  const path = useMemo(() => {
    const mass = 1;
    const w0 = Math.sqrt(stiffness / mass);
    const zeta = damping / (2 * Math.sqrt(stiffness * mass));
    const pts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * 1.6;
      let v: number;
      if (zeta < 1) {
        const wd = w0 * Math.sqrt(1 - zeta * zeta);
        v = 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
      } else v = 1 - Math.exp(-w0 * t) * (1 + w0 * t);
      pts.push(`${(i / 120) * 300},${120 - v * 80}`);
    }
    return "M" + pts.join(" L");
  }, [stiffness, damping]);

  return (
    <div className="flex h-full min-h-[260px] flex-col gap-3 rounded-[20px] bg-deep p-5">
      <svg viewBox="0 0 300 140" className="w-full" aria-label="Spring response curve" role="img">
        <line x1="0" y1="40" x2="300" y2="40" stroke="rgb(var(--line-2))" strokeDasharray="3 4" />
        <path d={path} fill="none" stroke="rgb(var(--pink))" strokeWidth="2.5" />
      </svg>
      <div className="flex items-center gap-4">
        <m.button
          type="button"
          onClick={() => setKick((k) => !k)}
          animate={{ x: kick ? 120 : 0 }}
          transition={{ type: "spring", stiffness, damping }}
          className="h-9 w-9 rounded-full bg-pink"
          aria-label="Play the spring"
        />
        <span className="label !text-cyan">Tap</span>
      </div>
      {[
        ["Stiffness", stiffness, setStiffness, 60, 600],
        ["Damping", damping, setDamping, 4, 60],
      ].map(([label, val, set, min, max]) => (
        <label key={label as string} className="grid grid-cols-[86px_1fr_36px] items-center gap-3">
          <span className="label">{label as string}</span>
          <input type="range" min={min as number} max={max as number} value={val as number} onChange={(e) => (set as (n: number) => void)(+e.target.value)} className="accent-[rgb(var(--pink))]" />
          <span className="text-right font-mono text-[12px]">{val as number}</span>
        </label>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type Variant = "default" | "link" | "media" | "text";

/** Dot follows 1:1, ring lerps. Elements opt in with data-cursor="link|media|text" (links/buttons are automatic). */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<Variant>("default");
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let raf = 0;
    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = e.target as HTMLElement | null;
      const tagged = t?.closest<HTMLElement>("[data-cursor]");
      if (tagged) {
        setVariant((tagged.dataset.cursor as Variant) || "link");
        setLabel(tagged.dataset.cursorLabel ?? "");
      } else if (t?.closest("a, button, [role='button'], label, select")) {
        setVariant("link");
        setLabel("");
      } else if (t?.closest("input, textarea")) {
        setVariant("text");
        setLabel("");
      } else {
        setVariant("default");
        setLabel("");
      }
    };
    const onLeave = () => {
      pos.x = -100;
      pos.y = -100;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  const ringClass =
    variant === "link"
      ? "h-14 w-14 -ml-7 -mt-7 bg-pink/90 border-transparent mix-blend-difference"
      : variant === "media"
      ? "h-20 w-20 -ml-10 -mt-10 bg-cyan border-transparent"
      : variant === "text"
      ? "h-9 w-1 -ml-0.5 -mt-[18px] rounded-sm bg-pink border-transparent"
      : "h-10 w-10 -ml-5 -mt-5 border-fg/60";

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div className={`grid place-items-center rounded-full border transition-[width,height,margin,background-color] duration-300 ease-out-quint ${ringClass}`}>
          {variant === "media" && <span className="font-mono text-[12px] font-semibold uppercase tracking-wider text-bg">{label || "View"}</span>}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div className={`-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-pink transition-opacity ${variant === "default" ? "opacity-100" : "opacity-0"}`} />
      </div>
    </div>
  );
}

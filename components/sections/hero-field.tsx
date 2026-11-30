"use client";

import { useEffect, useRef } from "react";

/** Dot lattice that bends away from the cursor and lights up pink → cyan inside a lens. Pauses offscreen. */
export function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Touch devices have no pointer to follow: draw one static frame instead of a 60fps loop.
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const GAP = 24;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let raf = 0;
    let visible = true;
    let t = 0;

    const css = getComputedStyle(document.documentElement);
    const rgb = (v: string) => css.getPropertyValue(v).trim().split(/\s+/).join(",");
    let base = rgb("--lavender");
    let pink = rgb("--pink");
    let cyan = rgb("--cyan");

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // idle lens position: upper right, where Mochi sits
      if (pointer.tx < -1000) {
        pointer.tx = pointer.x = w * 0.8;
        pointer.ty = pointer.y = h * 0.3;
      }
    };

    const draw = () => {
      t += 0.012;
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(300, w * 0.28);
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const d = Math.hypot(dx, dy);
          const k = Math.max(0, 1 - d / R);
          const push = k * k * 14;
          const wobble = reduce ? 0 : Math.sin(t + x * 0.01 + y * 0.013) * 0.6;
          const px = x + (d ? (dx / d) * push : 0) + wobble;
          const py = y + (d ? (dy / d) * push : 0);
          if (k > 0.02) {
            const color = k > 0.55 ? cyan : pink;
            ctx.fillStyle = `rgba(${color},${0.25 + k * 0.7})`;
            ctx.beginPath();
            ctx.arc(px, py, 1 + k * 1.6, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(${base},0.13)`;
            ctx.fillRect(px - 0.7, py - 0.7, 1.4, 1.4);
          }
        }
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(draw);
    });
    const mo = new MutationObserver(() => {
      const c2 = getComputedStyle(document.documentElement);
      const f = (v: string) => c2.getPropertyValue(v).trim().split(/\s+/).join(",");
      base = f("--lavender");
      pink = f("--pink");
      cyan = f("--cyan");
      if (reduce) draw();
    });

    const onResize = () => {
      resize();
      if (!visible || reduce) draw();
    };
    // Start after first paint, when the browser is idle, so the canvas never delays LCP.
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const idle = ric(() => {
      resize();
      draw();
      io.observe(canvas);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-accent"] });
    window.addEventListener("resize", onResize);
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      (window.cancelIdleCallback ?? window.clearTimeout)(idle as number);
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}

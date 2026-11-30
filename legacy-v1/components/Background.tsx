"use client";

import { useEffect, useState } from "react";

/**
 * Bright "colorful pop" backdrop: a light canvas with vivid animated
 * mesh-gradient blobs (pink / purple / blue / peach), a faint moving grid,
 * and a soft cursor-follow glow.
 */
export default function Background() {
  const [pos, setPos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* light base */}
      <div className="absolute inset-0 bg-bg" />

      {/* vivid mesh blobs */}
      <div className="animate-blob absolute -left-32 top-[-12%] h-[40rem] w-[40rem] rounded-full bg-[#f472b6] opacity-50 blur-[120px]" />
      <div className="animate-blob absolute right-[-12%] top-[8%] h-[36rem] w-[36rem] rounded-full bg-[#a78bfa] opacity-50 blur-[120px] [animation-delay:-5s]" />
      <div className="animate-blob absolute bottom-[-12%] left-[18%] h-[38rem] w-[38rem] rounded-full bg-[#60a5fa] opacity-50 blur-[130px] [animation-delay:-9s]" />
      <div className="animate-blob absolute bottom-[6%] right-[8%] h-[30rem] w-[30rem] rounded-full bg-[#fbbf77] opacity-45 blur-[120px] [animation-delay:-13s]" />

      {/* moving grid */}
      <div className="absolute inset-0 grid-bg animate-grid-pan opacity-70" />

      {/* cursor glow */}
      <div
        className="absolute h-[26rem] w-[26rem] rounded-full bg-[#e879f9] opacity-25 blur-[100px] transition-transform duration-300 ease-out"
        style={{
          left: `calc(${pos.x}% - 13rem)`,
          top: `calc(${pos.y}% - 13rem)`,
        }}
      />

      {/* keep edges light for text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/0 to-bg/80" />
    </div>
  );
}

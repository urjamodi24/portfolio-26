"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Cursor = dynamic(() => import("./cursor").then((m) => m.Cursor), { ssr: false });

/** Only downloads and runs the custom cursor on mouse/trackpad devices that allow motion. Phones never load it. */
export function LazyCursor() {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;
    // Wait until the browser is idle so the cursor never competes with first paint.
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const id = ric(() => setLoad(true));
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id as number);
  }, []);
  return load ? <Cursor /> : null;
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Current résumé (Dec 2026). Older versions are kept at /urja-modi-resume-sde1.html and /urja-modi-resume.html (plus their PDFs).
const SRC = "/urja-modi-resume-dec2026.html";
const PDF = "/Urja-Modi-Resume-Dec2026.pdf";
const COLLAPSED = 760; // px shown before "Show full résumé"

/**
 * Embeds the HTML résumé (same origin) as a paper card. The iframe is sized to its
 * content so it never scrolls on its own; the card starts collapsed with a fade.
 */
export function ResumeEmbed() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(1200);
  const [expanded, setExpanded] = useState(false);

  const measure = useCallback(() => {
    const doc = frame.current?.contentDocument;
    if (doc?.body) setHeight(Math.ceil(doc.documentElement.scrollHeight));
  }, []);

  const ro = useRef<ResizeObserver | null>(null);

  const onLoad = useCallback(() => {
    const doc = frame.current?.contentDocument;
    if (!doc?.body || doc.location.href === "about:blank") return;
    // Present the page as a flat sheet inside the card (no grey canvas, no shadow).
    if (!doc.getElementById("embed-style")) {
      const style = doc.createElement("style");
      style.id = "embed-style";
      style.textContent = "html{background:#fff!important}body{margin:0 auto!important;box-shadow:none!important}";
      doc.head.appendChild(style);
    }
    measure();
    ro.current?.disconnect();
    ro.current = new ResizeObserver(measure);
    ro.current.observe(doc.body);
  }, [measure]);

  useEffect(() => {
    // The iframe can finish loading before React hydrates and attaches onLoad — catch that case.
    const doc = frame.current?.contentDocument;
    if (doc?.readyState === "complete") onLoad();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      ro.current?.disconnect();
    };
  }, [measure, onLoad]);

  const shown = expanded ? height : Math.min(height, COLLAPSED);

  return (
    <div id="resume" className="mt-20 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label">
            <span className="mr-6 text-pink">N°02.1</span>Résumé
          </p>
          <h3 className="mt-4">
            <span className="caps text-[clamp(28px,4vw,48px)]">The one-page </span>
            <span className="serif-it text-[clamp(30px,4.4vw,52px)] text-pink">version.</span>
          </h3>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={SRC}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-full border border-line2 px-5 text-[14px] font-semibold transition-colors hover:border-fg/60"
          >
            Open full page ↗
          </a>
          {/* Real file download — works on phones, unlike window.print(). Regenerate the PDF whenever the HTML résumé changes. */}
          <a
            href={PDF}
            download="Urja-Modi-Resume-Dec2026.pdf"
            className="inline-flex min-h-[44px] items-center rounded-full bg-pink px-5 text-[14px] font-bold text-bg transition-colors hover:bg-neon"
          >
            Download PDF
          </a>
        </div>
      </div>

      <div className="relative mt-8 overflow-hidden rounded-card border border-line2 bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
        <div className="mx-auto max-w-[860px]">
          <iframe
            ref={frame}
            src={SRC}
            loading="lazy"
            title="Urja Modi — résumé"
            onLoad={onLoad}
            scrolling="no"
            className="block w-full border-0 bg-white transition-[height] duration-500"
            style={{ height: shown }}
          />
        </div>
        {!expanded && height > COLLAPSED && (
          <div className="absolute inset-x-0 bottom-0 flex h-48 items-end justify-center bg-gradient-to-t from-white via-white/90 to-transparent pb-6">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="min-h-[44px] rounded-full bg-[#111] px-6 text-[14px] font-bold text-white transition-transform hover:scale-[1.03]"
            >
              Show full résumé ↓
            </button>
          </div>
        )}
      </div>
      {expanded && (
        <button type="button" onClick={() => { setExpanded(false); document.getElementById("resume")?.scrollIntoView(); }} className="mt-4 min-h-[44px] text-[14px] font-semibold text-muted hover:text-fg">
          Collapse ↑
        </button>
      )}
    </div>
  );
}

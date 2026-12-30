"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ThemeToggle } from "@/components/ui/client";
import { useMochi } from "@/components/mochi/mochi-provider";
import { MochiSvg } from "@/components/mochi/mochi-svg";
import { SHOW_WRITING, profile } from "@/lib/content/profile";

// Same order as the sections on the page. Lab has its own page.
const LINKS = [
  { href: "/#work", label: "Work", section: "work" },
  { href: "/#about", label: "About", section: "about" },
  { href: "/#experience", label: "Experience", section: "experience" },
  { href: "/#education", label: "Education", section: "education" },
  { href: "/lab", label: "Lab", section: "lab" },
  ...(SHOW_WRITING ? [{ href: "/#writing", label: "Writing", section: "writing" }] : []),
  { href: "/#contact", label: "Contact", section: "contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { section, setChatOpen, chatOpen, hidden, setHidden } = useMochi();
  const pathname = usePathname();
  const active = pathname.startsWith("/work") ? "work" : pathname.startsWith("/writing") ? "writing" : pathname.startsWith("/lab") ? "lab" : section;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const askMochi = () => {
    if (hidden) setHidden(false);
    setChatOpen(!chatOpen);
  };

  return (
    <>
      <a href="#main" className="sr-only z-[80] rounded-full bg-pink-text px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>

      {/* top bar */}
      <header className={`absolute inset-x-0 top-0 z-40 transition-opacity duration-300 ${scrolled ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <div className="container-page flex h-[92px] items-center justify-between gap-6">
          <Link href="/" className="flex items-baseline gap-2.5" aria-label="Urja Modi — home">
            <span className="text-[17px] font-bold tracking-tight">Urja Modi</span>
            <span className="hidden text-[14px] text-muted sm:inline">— Software Engineer</span>
          </Link>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={`relative inline-block py-2.5 text-[14px] transition-colors hover:text-fg ${active === l.section ? "font-semibold text-fg" : "font-medium text-muted"}`}>
                    {active === l.section && <span className="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-pink" />}
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 rounded-full border border-line2 px-4 py-1.5 text-[13px] font-medium xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              {profile.available}
            </span>
            {/* Mochi disabled — uncomment to bring back the "Ask Mochi" button.
            <button type="button" onClick={askMochi} className="hidden items-center gap-2 rounded-full border border-cyan/50 bg-cyan/10 px-4 py-1.5 text-[13px] font-bold text-fg transition-colors hover:bg-cyan/20 md:flex">
              <span className="h-2 w-2 rounded-full bg-cyan" />
              Ask Mochi
            </button>
            */}
            <ThemeToggle />
            <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" className="grid h-10 w-12 place-items-center rounded-full border border-line2 lg:hidden">
              <span className="block h-[1.5px] w-4 bg-fg shadow-[0_5px_0_rgb(var(--fg))]" />
            </button>
          </div>
        </div>
      </header>

      {/* floating pill */}
      <AnimatePresence>
        {scrolled && (
          <m.nav
            aria-label="Primary"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-4 z-40 mx-auto flex w-fit items-center gap-1 rounded-full border border-line2 bg-surface/95 p-1.5 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            <Link href="/" aria-label="Home" className="grid h-9 w-9 place-items-center rounded-full bg-fg">
              <span className="serif-it text-[18px] font-semibold text-bg">u</span>
            </Link>
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`hidden rounded-full px-4 py-2 text-[13.5px] transition-colors md:block ${active === l.section ? "bg-pink-text font-bold text-bg" : "font-medium text-muted hover:text-fg"}`}
              >
                {l.label}
              </Link>
            ))}
            <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu" className="rounded-full px-4 py-2 text-[13.5px] font-medium text-muted md:hidden">
              Menu
            </button>
            <ThemeToggle />
          </m.nav>
        )}
      </AnimatePresence>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[65] flex flex-col bg-deep px-5 pb-8 pt-6"
          >
            <div className="flex items-center justify-between">
              <span className="text-[17px] font-bold">Urja Modi</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-10 w-12 place-items-center rounded-full bg-pink-text text-bg" autoFocus>
                ✕
              </button>
            </div>
            <ul className="mt-12 flex-1">
              {LINKS.map((l, i) => (
                <m.li key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.05, duration: 0.6 }} className="border-b border-line">
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="font-mono text-[12px] text-pink-text">0{i + 1}</span>
                    <span className="serif-it text-[52px] leading-none">{l.label}</span>
                  </Link>
                </m.li>
              ))}
            </ul>
            {/* Mochi disabled — uncomment to bring back "Ask Mochi anything" in the mobile menu.
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                askMochi();
              }}
              className="flex items-center gap-3 rounded-full border border-cyan/50 bg-cyan/10 px-5 py-3 text-[15px] font-bold"
            >
              <MochiSvg mood="happy" shadow={false} className="h-8 w-8" aria-hidden /> Ask Mochi anything
            </button>
            */}
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

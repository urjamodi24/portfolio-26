import Link from "next/link";
import type { ReactNode } from "react";
import { accentBorder, accentSoft, accentText, type Accent } from "@/lib/content/profile";
import { Magnetic } from "@/components/motion/primitives";

type BtnProps = { href: string; children: ReactNode; external?: boolean; className?: string };

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf");

function Anchor({ href, children, className, external }: BtnProps) {
  const ext = external ?? isExternal(href);
  return ext ? (
    <a href={href} className={className} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Primary pill — hot pink, arrow coin, magnetic. `tone` swaps to a project colour. */
export function ButtonPrimary({ href, children, tone = "pink", className = "" }: BtnProps & { tone?: Accent }) {
  const bg: Record<Accent, string> = {
    pink: "bg-pink-text hover:bg-neon", cyan: "bg-cyan", neutral: "bg-fg",
  };
  return (
    <Magnetic>
      <Anchor
        href={href}
        className={`group inline-flex h-[58px] items-center gap-4 rounded-full pl-7 pr-2.5 text-[15px] font-bold text-bg transition-[background-color,box-shadow] duration-300 hover:shadow-[0_0_40px_-6px_rgb(var(--neon)/0.6)] ${bg[tone]} ${className}`}
      >
        {children}
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-bg text-fg transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
          →
        </span>
      </Anchor>
    </Magnetic>
  );
}

export function ButtonSecondary({ href, children, className = "" }: BtnProps) {
  return (
    <Magnetic strength={0.25}>
      <Anchor href={href} className={`inline-flex h-[58px] items-center rounded-full border border-line2 px-7 text-[15px] font-semibold text-fg transition-colors hover:border-fg/60 ${className}`}>
        {children}
      </Anchor>
    </Magnetic>
  );
}

export function TextLink({ href, children, className = "", color = "pink" }: BtnProps & { color?: Accent }) {
  const line: Record<Accent, string> = {
    pink: "after:bg-pink", cyan: "after:bg-cyan", neutral: "after:bg-muted",
  };
  return (
    <Anchor
      href={href}
      className={`relative inline-block py-1 text-[15px] font-semibold text-fg after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:transition-transform after:duration-500 after:ease-out-expo hover:after:scale-x-[0.35] ${line[color]} ${className}`}
    >
      {children}
    </Anchor>
  );
}

export function Tag({ children, color = "neutral" }: { children: ReactNode; color?: Accent }) {
  return (
    <span className={`inline-flex h-7 items-center rounded-full border px-3 font-mono text-[12px] uppercase tracking-[0.04em] ${accentBorder[color]} ${accentSoft[color]} ${accentText[color]}`}>
      {children}
    </span>
  );
}

export function SectionHeader({ n, label, right }: { n: string; label: string; right?: string }) {
  return (
    <div className="flex items-center justify-between border-t border-line pt-8">
      <p className="label">
        <span className="mr-6 text-pink-text">N°{n}</span>
        {label}
      </p>
      {right && <p className="label hidden sm:block">{right}</p>}
    </div>
  );
}

/** Section heading: one calm line. The big two-weight headline is reserved for the hero and Contact. */
export function SectionTitle({ id, children, as: H = "h2" }: { id?: string; children: ReactNode; as?: "h1" | "h2" }) {
  return (
    <H id={id} className="mt-10 text-[clamp(34px,4.4vw,60px)] font-semibold leading-[1.08] tracking-[-0.03em]">
      {children}
    </H>
  );
}

/** Small supporting note (was a handwritten aside; now a quiet, professional caption). */
export function HandNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[14px] leading-snug text-muted ${className}`}>{children}</p>;
}

export function RingBadge({ text, className = "", size = 132 }: { text: string; className?: string; size?: number }) {
  const r = size / 2 - 10;
  const c = size / 2;
  // Spread the text over exactly one lap so it never overlaps itself (mono glyphs are 0.6em wide).
  const spacing = (2 * Math.PI * r) / text.length - 12 * 0.6;
  return (
    <div className={className} style={{ width: size, height: size }} aria-hidden>
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 animate-spin-slow">
        <defs>
          <path id={`ring-${size}`} d={`M${c - r} ${c} a${r} ${r} 0 1 1 ${2 * r} 0 a${r} ${r} 0 1 1 ${-2 * r} 0`} />
        </defs>
        <text className="fill-fg font-mono text-[12px] uppercase" letterSpacing={spacing.toFixed(2)}>
          <textPath href={`#ring-${size}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-[30%] grid place-items-center rounded-full bg-pink text-[22px] text-bg">✦</div>
    </div>
  );
}

export function Sample() {
  return (
    <sup className="ml-0.5 text-[0.4em] text-subtle" title="Sample figure — placeholder">
      *
    </sup>
  );
}

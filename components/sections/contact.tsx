import Link from "next/link";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal } from "@/components/motion/primitives";
import { SectionHeader } from "@/components/ui";
import { CopyEmail, LocalTime } from "@/components/ui/client";
import { profile } from "@/lib/content/profile";

const LINKS = [
  { label: "LinkedIn", sub: "/in/urjamodi", href: profile.socials.linkedin },
  { label: "GitHub", sub: "@urjamodi24", href: profile.socials.github },
  { label: "Résumé", sub: "View · download PDF", href: profile.resumeUrl },
];

export function Contact() {
  return (
    <MochiSection id="contact" anchor="contact" className="dots relative overflow-hidden pt-16 md:pt-24" aria-labelledby="contact-title">
      <div aria-hidden className="pointer-events-none absolute -bottom-72 left-1/2 h-[1000px] w-[1400px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--pink)/0.2),transparent)]" />
      <div className="container-page relative">
        <SectionHeader n="07" label="Contact" right="Replies within 24h · IST" />
        <h2 id="contact-title" className="mt-14">
          <MaskLines>
            {[
              <span key="a" className="caps block text-[clamp(32px,8.3vw,120px)]">Let&apos;s build</span>,
              <span key="b" className="serif-it block text-[clamp(44px,9.7vw,140px)] leading-[0.95] text-pink">something together.</span>,
            ]}
          </MaskLines>
        </h2>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[560px] text-[18px] text-muted">Hiring for an SDE, full-stack or frontend role? I&apos;d love to hear about it.</p>
        </div>

        <Reveal className="mt-12 grid gap-4 lg:grid-cols-[minmax(0,560px)_1fr] lg:items-center">
          <CopyEmail email={profile.email} />
          <ul className="grid gap-3 sm:grid-cols-3">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="group block rounded-[22px] border border-line2 px-6 py-4 transition-colors hover:border-pink/60">
                  <span className="serif-it block text-[26px] leading-tight group-hover:text-pink">{l.label} {l.href.startsWith("http") ? "↗" : "→"}</span>
                  <span className="label">{l.sub}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* pb-28 leaves room for the floating Mochi button so it never covers footer text */}
      <footer className="container-page relative mt-24 border-t border-line pb-28 pt-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-2">
            <p className="label">Designed &amp; built by Urja Modi — Next.js · Framer Motion · GSAP · Claude</p>
            <p className="label !text-dim">Mochi is an AI guide — answers come from this site&apos;s content.</p>
          </div>
          <div className="space-y-2 text-right">
            <p className="label !text-fg">
              Bengaluru · <LocalTime />
            </p>
            <Link href="#main" className="inline-block py-2.5 text-[14px] font-semibold hover:text-pink">Back to top ↑</Link>
          </div>
        </div>
        <p aria-hidden className="caps mt-14 select-none whitespace-nowrap text-center text-[clamp(40px,9vw,140px)] text-fg/[0.05]">Urja Modi</p>
      </footer>
    </MochiSection>
  );
}

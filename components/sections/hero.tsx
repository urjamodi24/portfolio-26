import { HeroField } from "./hero-field";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { ButtonPrimary, ButtonSecondary, RingBadge, TextLink } from "@/components/ui";
import { LocalTime } from "@/components/ui/client";
import { profile } from "@/lib/content/profile";

/**
 * Server component. Everything here is in the HTML and painted on the first frame;
 * entrance motion is CSS-only (`.hero-rise` / `.hero-in` in globals.css) and never hides text,
 * so LCP doesn't wait for JavaScript. Client islands: HeroField (canvas), LocalTime, MochiSection.
 */
export function Hero() {
  const lines = [
    <span key="1" className="flex items-center gap-[2vw]">
      <span className="serif-it text-[clamp(44px,10.4vw,150px)] leading-[0.95] tracking-[-0.02em]">Curious</span>
      {/* Code mark pill — animated gradient, no photo needed */}
      <span className="hero-pill relative inline-grid h-[clamp(34px,7.2vw,104px)] w-[clamp(80px,18.7vw,270px)] place-items-center overflow-hidden rounded-full ring-1 ring-fg/15">
        <span className="font-mono text-[clamp(16px,3.6vw,52px)] font-semibold leading-none tracking-[-0.04em] text-white">&lt;/&gt;</span>
      </span>
    </span>,
    <span key="2" className="relative block">
      <span className="caps block text-[clamp(30px,9.15vw,132px)]">Builder,</span>
    </span>,
    <span key="3" className="flex items-baseline gap-[2.2vw]">
      <span className="serif-it text-[clamp(44px,10.4vw,150px)] leading-[0.95] tracking-[-0.02em]">still</span>
      <span className="caps whitespace-nowrap text-[clamp(30px,9.15vw,132px)] text-pink">
        Learning<span className="ml-1 inline-block h-[0.18em] w-[0.18em] rounded-full bg-cyan align-baseline" />
      </span>
    </span>,
  ];

  return (
    <MochiSection id="hero" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[92px]">
      {/* Fades out at the bottom so the hero blends into the next section (no hard seam).
          Soft glows are radial gradients, not `filter: blur()` — same look, nearly free to paint. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
        <div className="absolute -right-[22%] -top-[25%] h-[860px] w-[860px] bg-[radial-gradient(closest-side,rgb(var(--pink)/0.2),transparent)]" />
        <div className="absolute -bottom-[40%] -left-[22%] h-[900px] w-[900px] bg-[radial-gradient(closest-side,rgb(var(--pink)/0.1),transparent)]" />
        <div className="absolute -bottom-[22%] right-[0%] h-[520px] w-[520px] bg-[radial-gradient(closest-side,rgb(var(--cyan)/0.1),transparent)]" />
        <HeroField />
      </div>

      <div className="container-page relative flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-line pb-4 pt-6">
          <p className="label">
            <span className="mr-5 text-pink-text">●</span>Software Engineer — Full-stack &amp; Frontend
          </p>
          <p className="label hidden sm:block">
            Bengaluru 12.97°N — <span className="text-fg"><LocalTime /></span>
          </p>
        </div>

        <h1 className="relative mt-8 flex-1 md:mt-10" aria-label="Curious builder, still learning.">
          <span aria-hidden className="block">
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span className="hero-rise block [&>*]:pb-[0.14em]" style={{ animationDelay: `${i * 80}ms` }}>
                  {line}
                </span>
              </span>
            ))}
          </span>
          <RingBadge text={`${profile.available} ✦ `} className="absolute bottom-[4%] right-[4%] hidden xl:block" size={140} />
        </h1>

        <div className="mt-10 grid gap-8 pb-8 md:grid-cols-12 md:items-center">
          <p className="hero-in max-w-[440px] text-[17px] leading-relaxed text-muted md:col-span-4">
            <span className="font-semibold text-fg">I&apos;m Urja, a software engineer in Bengaluru.</span> I build full-stack web apps with React, Next.js and
            TypeScript, and Spring Boot APIs behind them. I like learning how things work, and I&apos;m learning more with every project.
          </p>
          <div className="hero-in flex flex-wrap items-center gap-3 md:col-span-5" style={{ animationDelay: "60ms" }}>
            <ButtonPrimary href="/#work">View projects</ButtonPrimary>
            <ButtonSecondary href={profile.resumeUrl}>Résumé</ButtonSecondary>
            <TextLink href="/#contact" className="ml-2">Contact</TextLink>
          </div>
          <div className="hero-in space-y-3 md:col-span-3" style={{ animationDelay: "120ms" }}>
            <div>
              <p className="label">Now</p>
              <p className="serif-it text-[19px]">{profile.now}</p>
            </div>
            <div>
              <p className="label">Exploring</p>
              <p className="serif-it text-[19px]">{profile.exploring}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line py-6">
          <a href="#work" className="flex items-center gap-3">
            <span className="relative h-[30px] w-[18px] rounded-full border border-subtle">
              <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 animate-float rounded-full bg-pink" />
            </span>
            <span className="label !text-muted">Scroll to explore</span>
          </a>
          <p className="label hidden md:block">React · Next.js · TypeScript · Redux · Spring Boot · MySQL</p>
          <p className="label">© 2026</p>
        </div>
      </div>
      <p aria-hidden className="label absolute right-3 top-1/2 hidden origin-center -translate-y-1/2 rotate-90 tracking-[0.3em] 2xl:block">
        Full-stack · Frontend · Product
      </p>
    </MochiSection>
  );
}

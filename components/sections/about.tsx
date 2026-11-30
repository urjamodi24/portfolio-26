import { MochiSection } from "@/components/mochi/mochi-provider";
import { Reveal } from "@/components/motion/primitives";
import { SectionHeader } from "@/components/ui";
import { accentBg, accentText, profile, story, type Accent } from "@/lib/content/profile";

export function About() {
  return (
    <MochiSection id="about" anchor="about" className="container-page py-16 md:py-24" aria-labelledby="about-title">
      <SectionHeader n="01" label="About — the story so far" right="2021 → now" />
      <h2 id="about-title" className="sr-only">About Urja</h2>

      {/* Plain server-rendered text; `.scroll-lit` is a single CSS scroll-driven fade (no per-word JS). */}
      <p className="scroll-lit mt-14 max-w-[1240px] text-[clamp(34px,5.2vw,74px)] leading-[1.08] tracking-[-0.02em]">
        {story.statement.map((p, i) => (
          <span key={i} className={p.kind === "serif" ? "serif-it" : `caps text-[0.82em] ${p.accent ? "text-pink" : ""}`}>
            {p.text}
          </span>
        ))}
      </p>

      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <aside className="card relative overflow-hidden p-7 md:p-8" aria-label="At a glance">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 bg-[radial-gradient(closest-side,rgb(var(--pink)/0.15),transparent)]" />
            <span className="hero-pill absolute inset-x-0 top-0 h-1.5" aria-hidden />
            <div className="relative flex items-center gap-4">
              <span className="hero-pill grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-mono text-[18px] font-semibold text-white">UM</span>
              <div>
                <p className="text-[20px] font-bold leading-tight">{profile.name}</p>
                <p className="text-[14px] text-muted">{profile.role} · {profile.location}</p>
              </div>
            </div>
            <dl className="relative mt-7 space-y-4">
              {[
                ["Now", "Junior Software Developer @ Perisync"],
                ["Looking for", "SDE · Full-stack · Frontend roles"],
                ["Education", `${profile.education.degree} — ${profile.education.school}, ${profile.education.gpa}`],
                ["Research", "Published at ENASE — road-accident anomaly detection"],
                ["Core stack", "React · Next.js · TypeScript · Redux · Spring Boot · MySQL"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-4">
                  <dt className="label">{k}</dt>
                  <dd className="mt-1 text-[15px] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <a href="/#resume" className="relative mt-7 inline-flex items-center gap-2 rounded-full border border-line2 px-5 py-2.5 text-[14px] font-semibold transition-colors hover:border-pink/60 hover:text-pink">
              View résumé →
            </a>
          </aside>
        </Reveal>

        <ol className="lg:col-span-8 lg:pl-10">
          {story.chapters.map((c, i) => (
            <Reveal as="li" key={c.n} delay={i * 0.05} className="relative grid grid-cols-[72px_1fr_auto] gap-x-4 border-t border-line py-8 md:grid-cols-[100px_1fr_auto]">
              {i === 0 && <span className="absolute -top-px left-0 h-0.5 w-48 bg-pink" />}
              <span className={`serif-it text-[56px] leading-none md:text-[64px] ${accentText[c.color as Accent]} ${i ? "opacity-60" : ""}`}>{c.n}</span>
              <div>
                <h3 className="serif-it text-[32px] leading-tight md:text-[36px]">{c.title}</h3>
                <p className="mt-2 max-w-[560px] text-[16px] leading-relaxed text-muted">{c.body}</p>
              </div>
              <span className={`label ${accentText[c.color as Accent]}`}>{c.year}</span>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-20">
        <p className="label">
          <span className="mr-6 text-pink">N°01.1</span>Engineering philosophy
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {story.philosophy.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08} className={i % 2 ? "lg:mt-10" : ""}>
              <article className="card relative h-full overflow-hidden p-7">
                <span className={`absolute inset-x-0 top-0 h-1.5 ${accentBg[p.color as Accent]}`} />
                <p className={`serif-it text-[56px] leading-none ${accentText[p.color as Accent]}`}>{p.n}.</p>
                <h3 className="mt-10">
                  <span className="caps block text-[19px]">{p.caps}</span>
                  <span className="serif-it block text-[26px]">{p.serif}</span>
                </h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </MochiSection>
  );
}

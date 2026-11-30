import Link from "next/link";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal, Tilt } from "@/components/motion/primitives";
import { ButtonPrimary, Sample, SectionHeader, TextLink } from "@/components/ui";
import { ProductMock } from "./product-mock";
import { archive, projects } from "@/lib/content/projects";
import { accentBorder, accentSoft, accentText, type Accent } from "@/lib/content/profile";

const glow: Record<Accent, string> = {
  cyan: "from-cyan/15", aqua: "from-aqua/12", violet: "from-purple/15", pink: "from-pink/15",
  magenta: "from-magenta/15", royal: "from-royal/15", lavender: "from-lavender/15", neon: "from-neon/15",
};

export function Work() {
  return (
    <MochiSection id="work" anchor="work" className="container-page py-16 md:py-24" aria-labelledby="work-title">
      <SectionHeader n="03" label="Selected work" right={`0${projects.length} featured · 0${archive.length} archived`} />
      <div className="mt-12 grid items-end gap-6 md:grid-cols-12">
        <h2 id="work-title" className="md:col-span-12">
          <MaskLines>
            {[
              <span key="a" className="caps block text-[clamp(30px,8.9vw,128px)]">Products,</span>,
              <span key="b" className="serif-it block pl-[24%] text-[clamp(62px,10.4vw,150px)] leading-[0.9] text-pink">launched.</span>,
            ]}
          </MaskLines>
        </h2>
        <p className="max-w-[300px] text-[16px] text-muted md:col-span-12 md:justify-self-end md:text-right">
          Each one shipped like a product: a problem, a point of view, and proof.
        </p>
      </div>

      <div className="mt-24 space-y-20 md:space-y-28">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={p.slug} className="grid items-center gap-10 lg:grid-cols-12" aria-labelledby={`p-${p.slug}`}>
              <Reveal className={`relative lg:col-span-8 ${flip ? "lg:order-2" : ""}`}>
                <Link href={`/work/${p.slug}`} data-cursor="media" data-cursor-label="Case study" aria-label={`${p.name} case study`}>
                  <Tilt className={`group relative overflow-hidden rounded-card border bg-surface p-3 md:p-4 ${accentBorder[p.color]}`}>
                    <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent ${glow[p.color]}`} />
                    <div className="relative overflow-hidden rounded-[20px] transition-transform duration-700 ease-out-expo group-hover:scale-[1.015]">
                      <ProductMock kind={p.mock} />
                    </div>
                  </Tilt>
                </Link>
              </Reveal>

              <Reveal delay={0.1} className={`lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
                <div className="flex items-start gap-5">
                  <span className={`serif-it text-[96px] leading-[0.8] ${accentText[p.color]}`}>{p.index}</span>
                  <div className="pt-2">
                    <p className={`label ${accentText[p.color]}`}>{p.kicker}</p>
                    <h3 id={`p-${p.slug}`} className="serif-it mt-2 text-[34px] leading-[1.05]">
                      {p.name}
                    </h3>
                  </div>
                </div>
                <p className="mt-6 text-[15.5px] leading-relaxed text-muted">{p.description}</p>
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5">
                  {[
                    ["Role", p.role],
                    ["Stack", p.stack.slice(0, 3).join(" · ")],
                    ["Year", p.year],
                    ["Status", p.status],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="label">{k}</dt>
                      <dd className="mt-1 text-[14px] font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 grid grid-cols-2 gap-6">
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="serif-it text-[46px] leading-none">
                        {m.value}
                        {m.sample && <Sample />}
                      </p>
                      <p className="label mt-2">{m.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <ButtonPrimary href={`/work/${p.slug}`} tone={p.color}>
                    Read case study
                  </ButtonPrimary>
                  {p.links.live && <TextLink href={p.links.live}>Live ↗</TextLink>}
                  {p.links.github && <TextLink href={p.links.github}>GitHub ↗</TextLink>}
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>

      {/* archive */}
      <div className="mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3>
            <span className="caps text-[44px]">Archive </span>
            <span className="serif-it text-[44px] text-lavender">&amp; experiments</span>
          </h3>
          <p className="text-[15px] text-muted">Everything else I&apos;ve built, learned from, or published.</p>
        </div>
        <div className="mt-8 border-t border-line2">
          <div className="label hidden grid-cols-[100px_1fr_200px_280px_80px] gap-4 border-b border-line py-3 md:grid">
            <span>Year</span><span>Project</span><span>Category</span><span>Built with</span><span className="text-right">Link</span>
          </div>
          {archive.map((a) => (
            <div key={a.name} className="group grid grid-cols-[64px_1fr] items-center gap-x-4 gap-y-2 border-b border-line py-5 transition-colors hover:bg-surface md:grid-cols-[100px_1fr_200px_280px_80px] md:gap-4">
              <span className="serif-it text-[24px] text-subtle transition-colors group-hover:text-fg">{a.year}</span>
              <span className="text-[19px] font-semibold text-muted transition-colors group-hover:text-fg md:text-[21px]">{a.name}</span>
              <span className="col-start-2 md:col-start-auto">
                <span className={`inline-flex rounded-full border px-3 py-1 text-[12.5px] font-semibold ${accentBorder[a.color]} ${accentSoft[a.color]} ${accentText[a.color]}`}>{a.category}</span>
              </span>
              <span className="label col-start-2 md:col-start-auto">{a.built}</span>
              {a.href ? (
                <a href={a.href} target="_blank" rel="noreferrer" className="col-start-2 text-[14px] font-semibold underline-offset-4 hover:text-pink hover:underline md:col-start-auto md:text-right">
                  {a.link} ↗<span className="sr-only"> — {a.name} (opens in a new tab)</span>
                </a>
              ) : (
                // No URL yet: don't pretend to be a link.
                <span className="col-start-2 text-[14px] text-subtle md:col-start-auto md:text-right">{a.link} · soon</span>
              )}
            </div>
          ))}
        </div>
        <p className="label mt-6 text-right">* Sample metrics — placeholders until real numbers are in</p>
      </div>
    </MochiSection>
  );
}

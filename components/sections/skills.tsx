import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal } from "@/components/motion/primitives";
import { SectionHeader } from "@/components/ui";
import { skillGroups, tools } from "@/lib/content/skills";
import { accentBg, accentText, type Accent } from "@/lib/content/profile";

const LEVEL = ["", "Familiar", "Often", "Daily"];

function Dots({ level, color }: { level: number; color: Accent }) {
  return (
    <span className="flex gap-1.5" role="img" aria-label={`Level: ${LEVEL[level]}`} title={LEVEL[level]}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${i <= level ? accentBg[color] : "bg-line2"}`} />
      ))}
    </span>
  );
}

export function Skills() {
  const [frontend, backend, ...rest] = skillGroups;
  return (
    <MochiSection id="skills" anchor="skills" className="container-page py-16 md:py-24" aria-labelledby="skills-title">
      <SectionHeader n="04" label="Capabilities" right="●●● daily   ●●○ often   ●○○ familiar" />
      <h2 id="skills-title" className="mt-12 flex flex-wrap items-baseline gap-x-6">
        <MaskLines className="contents">{[<span key="a" className="caps text-[clamp(40px,7.6vw,110px)]">Tools I</span>]}</MaskLines>
        <MaskLines delay={0.1} className="contents">{[<span key="b" className="serif-it text-[clamp(62px,8.6vw,124px)] leading-none text-pink">think with.</span>]}</MaskLines>
      </h2>

      <div className="mt-16 grid gap-5 lg:grid-cols-2">
        {[frontend, backend].map((g, gi) => (
          <Reveal key={g.id} delay={gi * 0.08}>
            <article className="card relative h-full overflow-hidden p-7 md:p-9">
              <Header group={g} />
              <ul className="mt-8 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                {g.items.map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-4 text-[15px] font-medium">
                    {s.name}
                    <Dots level={s.level} color={g.color} />
                  </li>
                ))}
              </ul>
              <pre className="mt-8 overflow-x-auto rounded-2xl border border-line bg-deep px-5 py-4 font-mono text-[12.5px]" aria-hidden>
                {g.id === "frontend" ? (
                  <>
                    <span className="text-subtle">const</span> <span className="text-violet">bugs</span> = <span className="text-pink">useAppSelector</span>
                    <span className="text-subtle">(</span><span className="text-muted">selectBugs</span><span className="text-subtle">);</span>
                  </>
                ) : (
                  <>
                    <span className="text-aqua">@GetMapping</span><span className="text-subtle">(</span><span className="text-pink">&quot;/api/products/{"{id}"}&quot;</span><span className="text-subtle">)</span>
                  </>
                )}
              </pre>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {rest.map((g, gi) => (
          <Reveal key={g.id} delay={gi * 0.08}>
            <article className="card h-full p-7">
              <Header group={g} />
              <ul className="mt-7 space-y-3">
                {g.items.map((s) => (
                  <li key={s.name} className="flex items-center justify-between gap-4 text-[15px] font-medium">
                    {s.name}
                    <Dots level={s.level} color={g.color} />
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5">
        <div className="card overflow-hidden py-7">
          <p className="label px-7 !text-neon">N°06 · Tools</p>
          {/* Screen readers get a plain list; the scrolling marquee is decorative. */}
          <p className="sr-only">Tools: {tools.join(", ")}</p>
          <div className="group mt-5 flex overflow-hidden" aria-hidden>
            <div className="flex shrink-0 animate-marquee items-baseline gap-10 pr-10 group-hover:[animation-play-state:paused]">
              {[...tools, ...tools].map((t, i) => (
                <span key={i} className="flex items-baseline gap-10 whitespace-nowrap" aria-hidden>
                  {i % 2 === 0 ? <span className="caps text-[26px]">{t}</span> : <span className="serif-it text-[36px] text-muted">{t}</span>}
                  <span className="text-[14px] text-neon">✦</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
      <p className="label mt-6">Levels: daily · often · familiar — each maps to real project or production work</p>
    </MochiSection>
  );
}

function Header({ group }: { group: (typeof skillGroups)[number] }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className={`h-1 w-11 rounded-full ${accentBg[group.color]}`} />
        <span className={`label ${accentText[group.color]}`}>{group.id}</span>
      </div>
      <h3 className="serif-it mt-5 text-[46px] leading-none">{group.title}</h3>
      <p className="mt-3 text-[14.5px] text-muted">{group.desc}</p>
    </>
  );
}

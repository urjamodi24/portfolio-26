import { MochiSection } from "@/components/mochi/mochi-provider";
import { Reveal } from "@/components/motion/primitives";
import { SectionHeader, SectionTitle } from "@/components/ui";
import { education } from "@/lib/content/education";
import { accentBg, accentBorder, accentSoft, accentText } from "@/lib/content/profile";

export function Education() {
  return (
    <MochiSection id="education" anchor="education" className="container-page py-16 md:py-24" aria-labelledby="edu-title">
      <SectionHeader n="04" label="Education" right="2010 → 2025" />
      <SectionTitle id="edu-title">Where I learned.</SectionTitle>
      <p className="mt-4 text-[16px] text-muted">From learning by doing at school to a degree in computer science.</p>

      <ol className="mt-14 grid gap-6 lg:grid-cols-3">
        {education.map((e) => (
          <Reveal as="li" key={e.id} className="flex">
            <article className="card relative flex w-full flex-col overflow-hidden p-6 md:p-8">
              <div className="flex items-start gap-4">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-[24px] font-extrabold text-bg ${accentBg[e.color]}`}>{e.logo}</span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[clamp(22px,2.2vw,28px)] font-extrabold leading-tight">{e.school}</h3>
                  <p className="label mt-1">
                    {e.period}
                    {e.place && ` · ${e.place}`}
                  </p>
                </div>
              </div>
              <p className="serif-it mt-5 text-[19px] text-muted">{e.qualification}</p>

              {e.scores.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {e.scores.map((s) => (
                    <div key={s.label} className="min-w-[120px] flex-1 rounded-2xl bg-surface2 p-4">
                      <p className={`label ${accentText[e.color]}`}>{s.label}</p>
                      <p className="serif-it mt-2 text-[28px] leading-none">{s.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {e.points.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span className={accentText[e.color]} aria-hidden>↳</span>
                      {p}
                    </li>
                  ))}
                </ul>
              )}

              {e.badge && (
                <span className={`mt-6 inline-block self-start rounded-full border px-4 py-1.5 text-[13px] font-semibold${accentBorder[e.color]} ${accentSoft[e.color]} ${accentText[e.color]}`}>
                  {e.badge}
                </span>
              )}
            </article>
          </Reveal>
        ))}
      </ol>
    </MochiSection>
  );
}

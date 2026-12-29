import { MochiSection } from "@/components/mochi/mochi-provider";
import { Reveal } from "@/components/motion/primitives";
import { SectionHeader, SectionTitle, TextLink } from "@/components/ui";
import { skillGroups } from "@/lib/content/skills";

export function Skills() {
  return (
    <MochiSection id="skills" anchor="skills" className="container-page py-16 md:py-24" aria-labelledby="skills-title">
      <SectionHeader n="04" label="Skills" />
      <SectionTitle id="skills-title">Tools I think with.</SectionTitle>

      <Reveal className="mt-12">
        <dl className="border-b border-line">
          {skillGroups.map((g) => (
            <div key={g.id} className="grid gap-x-8 gap-y-3 border-t border-line py-7 md:grid-cols-[220px_1fr] md:items-baseline">
              <dt className="text-[15px] text-muted">{g.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-8 gap-y-2.5 text-[18px] font-medium md:text-[22px]">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
      <p className="mt-6 text-[15px] text-muted">
        Each one comes from a job or a project here. <TextLink href="/#resume">Full list on my résumé</TextLink>
      </p>
    </MochiSection>
  );
}

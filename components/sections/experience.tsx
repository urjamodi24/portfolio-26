"use client";

import Link from "next/link";
import { m, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { MochiSection } from "@/components/mochi/mochi-provider";
import { MaskLines, Reveal } from "@/components/motion/primitives";
import { SectionHeader, Tag } from "@/components/ui";
import { ResumeEmbed } from "./resume-embed";
import { experiences } from "@/lib/content/experience";
import { accentBg, accentBorder, accentSoft, accentText } from "@/lib/content/profile";

export function Experience() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 0.7", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <MochiSection id="experience" anchor="experience" className="container-page py-16 md:py-24" aria-labelledby="exp-title">
      <SectionHeader n="02" label="Experience" right="3 chapters · 2021 → now" />
      <h2 id="exp-title" className="mt-12">
        <MaskLines>
          {[
            <span key="a" className="caps block text-[clamp(32px,6.7vw,96px)]">Where I&apos;ve</span>,
            <span key="b" className="serif-it block pl-[30%] text-[clamp(60px,8.9vw,128px)] leading-none text-pink">shipped.</span>,
          ]}
        </MaskLines>
      </h2>
      <p className="mt-4 max-w-[340px] text-[16px] text-muted">Real teams, real users, real deadlines — and what changed because I was there.</p>

      <div ref={railRef} className="relative mt-16 md:pl-[260px] lg:pl-[330px]">
        {/* rail */}
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[228px] lg:left-[298px]" aria-hidden>
          <m.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-[linear-gradient(to_bottom,rgb(var(--pink)/0.1),rgb(var(--pink)),rgb(var(--purple)))]" />
        </div>

        <ol className="space-y-8 pl-8 md:pl-0">
          {experiences.map((e, i) => (
            <Reveal as="li" key={e.id} className="relative">
              {/* node + date */}
              <span className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full md:-left-[38px] lg:-left-[38px] ${e.current ? "bg-pink shadow-[0_0_0_6px_rgb(var(--pink)/0.2)]" : "border border-line2 bg-bg"}`} aria-hidden />
              <div className="mb-3 md:absolute md:-left-[260px] md:top-5 md:mb-0 md:w-[200px] md:text-right lg:-left-[330px] lg:w-[270px]">
                <p className={`serif-it text-[28px] leading-tight md:text-[34px] ${i === 0 ? "text-fg" : "text-subtle"}`}>{e.period}</p>
                <p className="label mt-1">{e.location}</p>
              </div>

              <article className={`card relative overflow-hidden p-6 md:p-8 ${e.current ? "border-line2" : "opacity-80"}`}>
                {e.current && <div aria-hidden className="pointer-events-none absolute -left-28 -top-28 h-96 w-96 bg-[radial-gradient(closest-side,rgb(var(--pink)/0.1),transparent)]" />}
                <div className="relative flex flex-wrap items-start gap-4">
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-[24px] font-extrabold text-bg ${accentBg[e.color]}`}>{e.logo}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[clamp(24px,2.6vw,32px)] font-extrabold leading-tight">{e.company}</h3>
                    <p className="serif-it text-[19px] text-muted">{e.role}</p>
                  </div>
                  <div className="basis-full sm:basis-auto">
                    <span className={`inline-block rounded-full border px-4 py-1.5 text-[13px] font-semibold ${accentBorder[e.badgeColor]} ${accentSoft[e.badgeColor]} ${accentText[e.badgeColor]}`}>
                      {e.current && "● "}
                      {e.badge}
                    </span>
                  </div>
                </div>

                {e.impacts && (
                  <div className="relative mt-7 grid gap-3 sm:grid-cols-3">
                    {e.impacts.map((im) => (
                      <div key={im.title} className="rounded-2xl bg-surface2 p-5">
                        <p className={`label ${accentText[e.color]}`}>{im.label}</p>
                        <p className="serif-it mt-2 text-[26px] leading-none">{im.title}</p>
                        <p className="mt-2 text-[13px] text-muted">{im.sub}</p>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="relative mt-6 space-y-2.5">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15.5px] leading-relaxed text-muted">
                      <span className={accentText[e.color]} aria-hidden>↳</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <Tag key={t} color={i === 1 ? "aqua" : i === 2 ? "cyan" : "violet"}>{t}</Tag>
                    ))}
                  </div>
                  {e.caseStudy && (
                    <Link href={`/work/${e.caseStudy}`} className="inline-block py-2.5 text-[14px] font-semibold hover:text-pink">
                      Zunoy case study →
                    </Link>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
      <ResumeEmbed />
    </MochiSection>
  );
}

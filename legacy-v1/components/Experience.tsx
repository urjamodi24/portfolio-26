"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import { experiences } from "@/lib/data";
import { fadeUp, stagger } from "./motion";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Where I&apos;ve <span className="gradient-text">worked</span>
        </>
      }
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative"
      >
        {/* timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet via-cyan to-transparent md:left-[9px]" />

        <div className="space-y-8">
          {experiences.map((exp) => (
            <motion.div key={exp.company + exp.period} variants={fadeUp} className="relative pl-8 md:pl-12">
              {/* node */}
              <span className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center md:h-5 md:w-5">
                <span className="absolute h-full w-full rounded-full bg-violet/30" />
                <span className="relative h-2 w-2 rounded-full bg-gradient-to-r from-violet to-cyan md:h-2.5 md:w-2.5" />
                {exp.current && (
                  <span className="absolute h-full w-full animate-ping rounded-full bg-violet/40" />
                )}
              </span>

              <div className="gradient-border rounded-3xl glass glass-hover p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-cyan">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-ink/5 px-3 py-1 text-xs text-ink/60">
                      {exp.period}
                    </span>
                    <p className="mt-1 text-xs text-ink/40">{exp.location}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {exp.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-ink/65">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet to-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-ink/10 bg-ink/5 px-2.5 py-1 text-xs text-ink/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}

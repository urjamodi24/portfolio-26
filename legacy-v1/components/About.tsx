"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import { about, education } from "@/lib/data";
import { fadeUp, stagger } from "./motion";
import { SparkleIcon } from "./Icons";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          A bit <span className="gradient-text">about me</span>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-5">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="md:col-span-3"
        >
          <div className="gradient-border h-full rounded-3xl glass p-7">
            <p className="text-lg leading-relaxed text-ink/70">{about.summary}</p>

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="mt-6 space-y-3"
            >
              {about.highlights.map((h) => (
                <motion.li
                  key={h}
                  variants={fadeUp}
                  className="flex items-start gap-3 text-ink/70"
                >
                  <SparkleIcon className="mt-1 h-4 w-4 shrink-0 text-cyan" />
                  <span>{h}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="md:col-span-2"
        >
          <div className="gradient-border flex h-full flex-col justify-between rounded-3xl glass p-7">
            <div>
              <p className="font-display text-sm uppercase tracking-[0.2em] text-fuchsia">
                Education
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                {education.degree}
              </h3>
              <p className="mt-2 text-ink/60">{education.school}</p>
            </div>
            <div className="mt-8 flex items-end justify-between border-t border-ink/10 pt-5">
              <div>
                <div className="font-display text-3xl font-bold gradient-text">
                  {education.gpa}
                </div>
                <div className="text-xs text-ink/40">GPA</div>
              </div>
              <div className="text-right text-sm text-ink/50">{education.period}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

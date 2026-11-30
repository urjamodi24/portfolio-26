"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import { skillGroups, certifications } from "@/lib/data";
import { fadeUp, stagger } from "./motion";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Toolkit"
      title={
        <>
          Skills &amp; <span className="gradient-text">certifications</span>
        </>
      }
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 lg:grid-cols-3"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              className="gradient-border rounded-2xl glass glass-hover p-5"
            >
              <h3 className="font-display text-sm uppercase tracking-[0.15em] text-ink/50">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-ink/10 bg-gradient-to-br from-ink/[0.07] to-transparent px-3 py-1.5 text-sm text-ink/75 transition-colors hover:border-violet/50 hover:text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeUp} className="gradient-border rounded-2xl glass p-6">
          <h3 className="font-display text-sm uppercase tracking-[0.15em] text-fuchsia">
            Certifications &amp; Achievements
          </h3>
          <ul className="mt-5 space-y-4">
            {certifications.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-fuchsia to-cyan" />
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </Section>
  );
}

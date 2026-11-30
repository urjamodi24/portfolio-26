"use client";

import { motion } from "framer-motion";
import Section from "./Section";
import { projects, type Project } from "@/lib/data";
import { fadeUp, stagger } from "./motion";
import { ArrowUpRight } from "./Icons";

const accentMap: Record<Project["accent"], string> = {
  violet: "from-violet/30 to-violet/0 text-violet",
  cyan: "from-cyan/30 to-cyan/0 text-cyan",
  fuchsia: "from-fuchsia/30 to-fuchsia/0 text-fuchsia",
};

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Things I&apos;ve <span className="gradient-text">built</span>
        </>
      }
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid gap-6 md:grid-cols-2"
      >
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className={`group gradient-border relative overflow-hidden rounded-3xl glass p-7 ${
              i === 0 ? "md:col-span-2" : ""
            }`}
          >
            {/* glow */}
            <div
              className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${accentMap[p.accent]} opacity-40 blur-3xl transition-opacity duration-300 group-hover:opacity-80`}
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {p.badge && (
                    <span className={`mb-3 inline-block rounded-full border border-ink/10 bg-ink/5 px-3 py-1 text-xs font-medium ${accentMap[p.accent].split(" ").pop()}`}>
                      {p.badge}
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink/45">{p.tagline}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink/10 bg-ink/5 text-ink/50 transition-all group-hover:border-ink/30 group-hover:text-ink">
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65">
                {p.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-ink/10 bg-ink/5 px-2.5 py-1 text-xs text-ink/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}

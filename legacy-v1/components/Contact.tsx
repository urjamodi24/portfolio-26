"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { fadeUp } from "./motion";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ArrowUpRight,
} from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 px-5 py-24 sm:py-32">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mx-auto w-full max-w-5xl"
      >
        <div className="gradient-border relative overflow-hidden rounded-[2rem] glass p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan/20 blur-3xl" />

          <div className="relative">
            <p className="font-display text-sm uppercase tracking-[0.3em] text-violet">
              Get in touch
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
              Let&apos;s build something{" "}
              <span className="gradient-text">great together</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-ink/60">
              I&apos;m always happy to talk about new opportunities, projects, or
              just a good engineering problem. My inbox is open.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet via-fuchsia to-cyan px-7 py-3.5 font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                <MailIcon className="h-5 w-5" />
                Say hello
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass glass-hover px-6 py-3.5 font-semibold text-ink"
              >
                <GitHubIcon className="h-5 w-5" />
                GitHub
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass glass-hover px-6 py-3.5 font-semibold text-ink"
              >
                <LinkedInIcon className="h-5 w-5" />
                LinkedIn
              </a>
            </div>

            <p className="mt-8 text-sm text-ink/40">
              {profile.email} · {profile.phone}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

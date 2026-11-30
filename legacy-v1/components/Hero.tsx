"use client";

import { motion } from "framer-motion";
import { profile, stats } from "@/lib/data";
import { fadeUp, stagger } from "./motion";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  DownloadIcon,
  ArrowUpRight,
  MapPinIcon,
  SparkleIcon,
} from "./Icons";

const roles = ["Full-Stack Developer", "React & Next.js Engineer", "UI Craftsman"];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center px-5 pt-28 pb-16">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* availability pill */}
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-ink/70">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to collaborations
          </motion.div>

          <motion.p variants={fadeUp} className="mb-3 font-display text-sm uppercase tracking-[0.3em] text-violet">
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl"
          >
            <span className="gradient-text">{profile.firstName}</span>{" "}
            <span className="text-ink">{profile.lastName}</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl text-ink/80 sm:text-2xl"
          >
            <SparkleIcon className="h-5 w-5 text-cyan" />
            <RoleRotator />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base leading-relaxed text-ink/60 sm:text-lg"
          >
            {profile.blurb}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-4 flex items-center gap-2 text-sm text-ink/50">
            <MapPinIcon className="h-4 w-4 text-fuchsia" />
            {profile.location}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet via-fuchsia to-cyan px-6 py-3 font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              View my work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass glass-hover px-6 py-3 font-semibold text-ink"
            >
              <DownloadIcon className="h-4 w-4" />
              Resume
            </a>
            <div className="ml-1 flex items-center gap-2">
              <SocialButton href={profile.socials.github} label="GitHub">
                <GitHubIcon />
              </SocialButton>
              <SocialButton href={profile.socials.linkedin} label="LinkedIn">
                <LinkedInIcon />
              </SocialButton>
              <SocialButton href={`mailto:${profile.email}`} label="Email">
                <MailIcon />
              </SocialButton>
            </div>
          </motion.div>

          {/* stats */}
          <motion.div
            variants={fadeUp}
            className="mt-14 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="gradient-border rounded-2xl glass glass-hover p-4 text-center"
              >
                <div className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs text-ink/50">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-xl glass text-ink/70 transition-all hover:scale-110 hover:text-ink hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]"
    >
      {children}
    </a>
  );
}

function RoleRotator() {
  return (
    <span className="relative inline-flex h-8 overflow-hidden font-display font-semibold leading-8">
      <span className="flex animate-[roleScroll_9s_steps(1)_infinite] flex-col">
        {[...roles, roles[0]].map((r, i) => (
          <span key={i} className="block h-8 whitespace-nowrap gradient-text leading-8">
            {r}
          </span>
        ))}
      </span>
      <style jsx>{`
        @keyframes roleScroll {
          0%,
          28% {
            transform: translateY(0);
          }
          33%,
          61% {
            transform: translateY(-2rem);
          }
          66%,
          94% {
            transform: translateY(-4rem);
          }
          100% {
            transform: translateY(-6rem);
          }
        }
      `}</style>
    </span>
  );
}

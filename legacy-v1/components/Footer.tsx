import { profile } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold">
            <span className="gradient-text">{profile.name}</span>
          </p>
          <p className="mt-1 text-sm text-ink/40">
            Designed &amp; built with Next.js · {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl glass text-ink/60 transition-colors hover:text-ink"
          >
            <GitHubIcon />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl glass text-ink/60 transition-colors hover:text-ink"
          >
            <LinkedInIcon />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl glass text-ink/60 transition-colors hover:text-ink"
          >
            <MailIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}

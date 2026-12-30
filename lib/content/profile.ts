/** Set to true to bring back the Writing section, its nav tab and the article pages. */
export const SHOW_WRITING: boolean = false;

export const profile = {
  name: "Urja Modi",
  firstName: "Urja",
  role: "Software Engineer",
  focus: "Software Engineer · Full-stack & Frontend",
  tagline: "Curious builder, still learning.",
  intro:
    "I'm Urja, a software engineer in Bengaluru. I build full-stack web apps with React, Next.js and TypeScript, and Spring Boot APIs behind them. I've been at Perisync since August 2025, after an internship at Kaha Technologies.",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "urja7112@gmail.com",
  // Points at the résumé row on the home page (view / download links).
  resumeUrl: "/#resume",
  siteUrl: "https://urja-portfolio.netlify.app",
  available: "Open to entry-level SDE roles",
  now: "Building Zunoy products @ Perisync",
  exploring: "System design, AI-powered UIs",
  socials: {
    github: "https://github.com/urjamodi24",
    linkedin: "https://www.linkedin.com/in/urja-modi-52b682230/",
  },
  hobbies: ["Painting", "Playing games", "Swimming"],
  education: {
    degree: "B.Tech, Computer Science & Engineering",
    school: "PES University, Bengaluru",
    period: "2021 — 2025",
    gpa: "7.82 / 10",
  },
  certifications: [
    "Academic Excellence — Distinction Award, PES University",
    "AWS Educate — Compute, Databases, Storage, Networking, Serverless",
    "Problem Solving (Intermediate) — HackerRank",
    "Jira Work Management Fundamentals — Atlassian",
  ],
} as const;

export const story = {
  statement: [
    { kind: "serif", text: "I started by " },
    { kind: "caps", text: "pulling ", accent: true },
    { kind: "caps", text: "websites apart " },
    { kind: "serif", text: "to see how they worked. I'm still " },
    { kind: "caps", text: "that curious " },
    { kind: "serif", text: "and I learn something " },
    { kind: "caps", text: "new with every project." },
  ] as { kind: "serif" | "caps"; text: string; accent?: boolean }[],
  chapters: [
    {
      n: "01",
      title: "The spark",
      year: "2021",
      color: "pink",
      body: "Started CS at PES University with devtools permanently open. A computer-vision side quest became a research paper published at ENASE.",
    },
    {
      n: "02",
      title: "First team",
      year: "2025",
      color: "neutral",
      body: "Interned at Kaha Technologies (acquired by boAt), working with Angular and Spring Boot on an inventory app. I learned that good UX starts with a good data model.",
    },
    {
      n: "03",
      title: "Growing at Perisync",
      year: "Now",
      color: "cyan",
      body: "At Perisync I work across the Zunoy suite (a bug tracker, an uptime monitor and a no-code form builder) and customer-facing sites: CRUD workflows, API integrations and end-to-end testing.",
    },
    {
      n: "04",
      title: "What's next",
      year: "2027",
      color: "neutral",
      body: "An entry-level SDE role on a product team where I can keep learning: taking features from API to UI, and getting deeper into backend and system design.",
    },
  ],
};

/** Two accents only. pink = primary; cyan = secondary / "live now"; neutral = everything else. */
export type Accent = "pink" | "cyan" | "neutral";

/** Literal class maps so Tailwind can see every class at build time. */
export const accentText: Record<Accent, string> = { pink: "text-pink-text", cyan: "text-cyan", neutral: "text-muted" };
export const accentBg: Record<Accent, string> = { pink: "bg-pink", cyan: "bg-cyan", neutral: "bg-muted" };
export const accentBorder: Record<Accent, string> = { pink: "border-pink/50", cyan: "border-cyan/50", neutral: "border-line2" };
export const accentSoft: Record<Accent, string> = { pink: "bg-pink/10", cyan: "bg-cyan/10", neutral: "bg-surface2" };

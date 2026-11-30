export const profile = {
  name: "Urja Modi",
  firstName: "Urja",
  role: "Software Engineer",
  focus: "Software Engineer · Full-stack & Frontend",
  tagline: "I craft products that think.",
  intro:
    "I'm Urja — a software engineer in Bengaluru. I build full-stack web products with React, Next.js and TypeScript on the front, and Spring Boot and REST APIs behind them.",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  email: "urja7112@gmail.com",
  // Points at the embedded résumé on the home page (the HTML résumé, rendered in place).
  resumeUrl: "/#resume",
  siteUrl: "https://urja-portfolio.netlify.app",
  available: "Open to SDE roles",
  now: "Building Zunoy products @ Perisync",
  exploring: "System design, AI-powered UIs",
  socials: {
    github: "https://github.com/urjamodi24",
    linkedin: "https://linkedin.com/in/urjamodi",
  },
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
    { kind: "serif", text: "to see how they worked. Today I build " },
    { kind: "caps", text: "products " },
    { kind: "serif", text: "people don't notice — because " },
    { kind: "caps", text: "everything just works." },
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
      title: "The craft",
      year: "2025",
      color: "violet",
      body: "Interned at Kaha Technologies (acquired by boAt) — Angular, Spring Boot, real users, real inventory. Great UX starts in the data model.",
    },
    {
      n: "03",
      title: "The product",
      year: "Now",
      color: "cyan",
      body: "At Perisync I build across the Zunoy suite — a bug tracker, an uptime monitor and a no-code form builder — plus customer-facing sites. CRUD workflows, API integrations, end-to-end testing.",
    },
    {
      n: "04",
      title: "What's next",
      year: "2027",
      color: "aqua",
      body: "An SDE role on a product team: owning features end to end, from API contract to UI, and growing deeper in backend and system design.",
    },
  ],
  philosophy: [
    { n: "i", caps: "Ship the", serif: "smallest true thing.", body: "Prototype in the browser, put it in front of people, then sweat the details.", color: "pink" },
    { n: "ii", caps: "Performance", serif: "is a feature.", body: "Every 100ms is UX. I budget JavaScript like I budget money.", color: "cyan" },
    { n: "iii", caps: "Accessible", serif: "by default.", body: "Keyboard, screen readers, reduced motion — from the first commit.", color: "violet" },
    { n: "iv", caps: "AI should", serif: "feel like craft.", body: "Latency, uncertainty and trust are design problems, not footnotes.", color: "aqua" },
  ],
};

export type Accent = "pink" | "cyan" | "violet" | "aqua" | "magenta" | "royal" | "lavender" | "neon";

/** Literal class maps so Tailwind can see every class at build time. */
export const accentText: Record<Accent, string> = {
  pink: "text-pink", cyan: "text-cyan", violet: "text-violet", aqua: "text-aqua",
  magenta: "text-magenta", royal: "text-royal", lavender: "text-lavender", neon: "text-neon",
};
export const accentBg: Record<Accent, string> = {
  pink: "bg-pink", cyan: "bg-cyan", violet: "bg-violet", aqua: "bg-aqua",
  magenta: "bg-magenta", royal: "bg-royal", lavender: "bg-lavender", neon: "bg-neon",
};
export const accentBorder: Record<Accent, string> = {
  pink: "border-pink/50", cyan: "border-cyan/50", violet: "border-violet/50", aqua: "border-aqua/50",
  magenta: "border-magenta/50", royal: "border-royal/50", lavender: "border-lavender/50", neon: "border-neon/50",
};
export const accentSoft: Record<Accent, string> = {
  pink: "bg-pink/10", cyan: "bg-cyan/10", violet: "bg-violet/10", aqua: "bg-aqua/10",
  magenta: "bg-magenta/10", royal: "bg-royal/10", lavender: "bg-lavender/10", neon: "bg-neon/10",
};

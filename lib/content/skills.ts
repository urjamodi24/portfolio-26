import type { Accent } from "./profile";

export type SkillGroup = {
  id: string;
  title: string;
  desc: string;
  color: Accent;
  items: { name: string; level: 1 | 2 | 3 }[];
};

/** First two groups render as the large cards; the rest as the smaller row. */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    desc: "Where I spend most days — product UIs, reusable components, responsive layouts.",
    color: "violet",
    items: [
      { name: "React", level: 3 }, { name: "Next.js", level: 3 }, { name: "TypeScript", level: 3 }, { name: "JavaScript", level: 3 },
      { name: "Redux Toolkit", level: 3 }, { name: "HTML / CSS", level: 3 }, { name: "Tailwind CSS", level: 3 }, { name: "Shadcn UI", level: 3 },
      { name: "Angular 15", level: 2 }, { name: "Angular Material", level: 2 }, { name: "Bootstrap", level: 2 }, { name: "ApexCharts", level: 2 },
      { name: "Framer Motion", level: 2 }, { name: "GSAP", level: 2 }, { name: "Accessibility", level: 2 }, { name: "Three.js / R3F", level: 1 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    desc: "APIs, data models and the services behind the UI.",
    color: "aqua",
    items: [
      { name: "REST APIs", level: 3 }, { name: "Axios", level: 3 }, { name: "Spring Boot", level: 2 }, { name: "Flask", level: 2 },
      { name: "Node / Route Handlers", level: 2 }, { name: "MySQL", level: 2 }, { name: "PostgreSQL", level: 2 }, { name: "SQLite", level: 2 },
      { name: "SQLAlchemy", level: 2 }, { name: "MongoDB", level: 1 },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    desc: "What I write in.",
    color: "pink",
    items: [
      { name: "JavaScript", level: 3 }, { name: "TypeScript", level: 3 }, { name: "Java", level: 2 }, { name: "Python", level: 2 },
      { name: "SQL", level: 2 }, { name: "C++", level: 1 },
    ],
  },
  {
    id: "ai",
    title: "AI",
    desc: "LLMs as a building block — streaming, tools, evals.",
    color: "cyan",
    items: [
      { name: "LLM APIs (Claude, OpenAI)", level: 2 }, { name: "Vercel AI SDK", level: 2 }, { name: "Prompt & eval design", level: 2 },
      { name: "RAG / embeddings", level: 1 }, { name: "PyTorch · YOLOv8 · OpenCV", level: 2 },
    ],
  },
  {
    id: "cloud",
    title: "Cloud",
    desc: "Ship it somewhere real.",
    color: "royal",
    items: [{ name: "Vercel", level: 3 }, { name: "AWS", level: 2 }, { name: "Netlify", level: 2 }, { name: "Neon / Upstash", level: 1 }],
  },
  {
    id: "devops",
    title: "DevOps",
    desc: "Boring, repeatable, automated.",
    color: "magenta",
    items: [{ name: "Git / GitHub", level: 3 }, { name: "GitLab CI", level: 2 }, { name: "Docker", level: 2 }, { name: "Kubernetes", level: 1 }, { name: "Helm", level: 1 }],
  },
];

export const tools = ["Postman", "Jira", "GitLab", "Chrome DevTools", "Figma", "Linear", "Lighthouse", "Storybook", "Playwright", "Docker"];

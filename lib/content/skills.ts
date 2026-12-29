export type SkillGroup = { id: string; title: string; items: string[] };

/** Short on purpose: only skills backed by the résumé, a job or a featured project. The full list lives on the résumé. */
export const skillGroups: SkillGroup[] = [
  { id: "frontend", title: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Angular"] },
  { id: "backend", title: "Backend", items: ["Spring Boot (Java)", "FastAPI (Python)", "Node.js", "REST APIs", "MySQL", "PostgreSQL"] },
  { id: "tools", title: "Tools & AI", items: ["Docker", "GitHub Actions", "Playwright", "LangChain"] },
];

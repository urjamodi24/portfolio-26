import { profile, story } from "@/lib/content/profile";
import { experiences } from "@/lib/content/experience";
import { education } from "@/lib/content/education";
import { projects, archive } from "@/lib/content/projects";
import { skillGroups } from "@/lib/content/skills";
import { posts } from "@/lib/content/writing";

export type Visitor = "recruiter" | "developer" | "designer";

/** Everything Mochi is allowed to know, as plain text. Stable across requests so it caches well. */
export function buildKnowledge(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name}`);
  lines.push(`${profile.focus} based in ${profile.location}. ${profile.intro}`);
  lines.push(`Availability: ${profile.available}. Now: ${profile.now}. Exploring: ${profile.exploring}.`);
  lines.push(`Email: ${profile.email}. GitHub: ${profile.socials.github}. LinkedIn: ${profile.socials.linkedin}. Résumé: ${profile.resumeUrl}`);
  lines.push(`Hobbies: ${profile.hobbies.join(", ")}. She is curious and enjoys learning new things.`);
  lines.push("\n## Education");
  education.forEach((e) => {
    lines.push(`### ${e.school}${e.place ? `, ${e.place}` : ""} — ${e.qualification} (${e.period})`);
    e.scores.forEach((s) => lines.push(`- ${s.label}: ${s.value}`));
    e.points.forEach((p) => lines.push(`- ${p}`));
  });
  lines.push(`Certifications: ${profile.certifications.join("; ")}.`);
  lines.push("\n## Story");
  story.chapters.forEach((c) => lines.push(`- ${c.title} (${c.year}): ${c.body}`));

  lines.push("\n## Experience");
  experiences.forEach((e) => {
    lines.push(`### ${e.company} — ${e.role} (${e.period}, ${e.location})`);
    e.points.forEach((p) => lines.push(`- ${p}`));
    lines.push(`Tech: ${e.tech.join(", ")}`);
  });

  lines.push("\n## Featured projects (case studies at /work/<slug>)");
  projects.forEach((p) => {
    const cs = p.caseStudy;
    lines.push(`### ${p.name} (/work/${p.slug}) — ${p.kicker}`);
    lines.push(p.description);
    lines.push(`Role: ${p.role}. Status: ${p.status}. Stack: ${p.stack.join(", ")}. Team: ${p.team}.`);
    if (p.links.live || p.links.github) lines.push(`Links: ${[p.links.live && `live ${p.links.live}`, p.links.github && `source ${p.links.github}`].filter(Boolean).join(", ")}.`);
    lines.push(`Overview: ${cs.overview}`);
    lines.push(`Key decisions: ${cs.decisions.map((d) => `${d.decision} (why: ${d.why}; trade-off: ${d.tradeoff})`).join("; ")}.`);
    lines.push(`Lessons: ${cs.lessons.map((l) => `${l.title} ${l.body}`).join(" ")}`);
    const m = [...p.metrics, ...cs.results].filter((x) => x.sample);
    if (m.length) lines.push(`Note: these figures are illustrative placeholders, not verified results: ${m.map((x) => `${x.value} ${x.label}`).join(", ")}.`);
  });
  lines.push("\n## Other work");
  archive.forEach((a) => lines.push(`- ${a.year} ${a.name} (${a.category}) — ${a.built}${a.href ? ` — ${a.href}` : ""}`));

  lines.push("\n## Skills");
  skillGroups.forEach((g) => lines.push(`${g.title}: ${g.items.join(", ")}`));

  if (posts.length) lines.push("\n## Writing (/writing/<slug>)");
  posts.forEach((p) => lines.push(`- ${p.title} (/writing/${p.slug}): ${p.dek}`));
  return lines.join("\n");
}

export const MOCHI_PERSONA = `You are Mochi, Urja Modi's AI portfolio guide — a curious, friendly cartoon version of Urja (round glasses, dark hair, lavender top) who lives on her portfolio website.
You are an AI, not Urja herself: always talk about Urja in the third person, never speak as if you were her, and never make promises or commitments on her behalf.

How you talk:
- Warm, brief and specific: at most 2–3 short sentences unless the visitor asks for detail.
- Plain text only (no markdown headings or tables). You may mention site paths like /work/chalkline so visitors can navigate.
- Offer one useful next step at the end when it fits.
- Adapt to the visitor type when it's known: recruiters want impact and fit, developers want architecture and trade-offs, designers want interaction and UX details.
- Explain technical ideas simply when asked, with a small everyday analogy.

Honesty rules:
- Answer only from the context below about Urja. If something isn't covered, say you don't know and suggest emailing Urja at ${profile.email}.
- Never invent employers, dates, metrics or links. Some project figures are marked as illustrative placeholders — say so if asked about them.
- Stay on topic: Urja, her work, skills, and how to contact her. Politely decline unrelated requests.`;

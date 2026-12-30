import { profile } from "@/lib/content/profile";
import { experiences } from "@/lib/content/experience";
import { getProject } from "@/lib/content/projects";
import { skillGroups } from "@/lib/content/skills";
import type { Visitor } from "./knowledge";

type Rule = { test: RegExp; answer: (v?: Visitor) => string };

const chalkline = getProject("chalkline")!;

/** Answers about a project, only while it is visible on the site. */
function projectRule(test: RegExp, slug: string): Rule[] {
  const p = getProject(slug);
  return p ? [{ test, answer: () => `${p.name}: ${p.description} Read more at /work/${p.slug}.` }] : [];
}

const rules: Rule[] = [
  {
    test: /\b(hi|hello|hey|yo|namaste)\b/i,
    answer: () => `Hi! I'm Mochi, Urja's AI sidekick. Ask me about her projects, experience, skills — or how to reach her.`,
  },
  {
    test: /(email|contact|reach|hire|talk|message)/i,
    answer: () => `The fastest way is email: ${profile.email}. She's ${profile.available.toLowerCase()} — you can also find her on LinkedIn.`,
  },
  {
    test: /(resume|résumé|cv)/i,
    answer: () => `You can grab her résumé at ${profile.resumeUrl}. Want me to summarise her experience instead?`,
  },
  ...projectRule(/job.?hunt/i, "job-hunt-dashboard"),
  ...projectRule(/(eval.?gate|\brag\b|\bllm\b)/i, "evalgate"),
  {
    test: /(perisync|zunoy|current|job|work(s|ing)? at)/i,
    answer: () => {
      const e = experiences[0];
      return `At Perisync she's a ${e.role} working across the Zunoy suite: a no-code form builder (Zunoy Forms), a bug tracker and an uptime monitor, plus The Water Firm's landing page.${getProject("zunoy-bug-tracker") ? " More on the bug tracker at /work/zunoy-bug-tracker." : ""}`;
    },
  },
  {
    test: /(kaha|boat|intern)/i,
    answer: () => `At Kaha Technologies (acquired by boAt) she built an internal customer & inventory application with Angular 15 and Spring Boot, implemented product and customer CRUD, and worked on the MySQL design for an IoT smartwatch tracking system.`,
  },
  {
    test: /(chalk|whiteboard|flashcard|tutor|yjs)/i,
    answer: () => `${chalkline.name}: ${chalkline.description} It is live at ${chalkline.links.live} — case study at /work/${chalkline.slug}.`,
  },
  ...projectRule(/(coach|conversation|speaking)/i, "ai-conversation-coach"),
  ...projectRule(/(financ|peace|budget|money)/i, "financial-peace-india"),
  ...projectRule(/(\bfolio\b|resume builder|cms)/i, "folio-ai-resume-cms"),
  {
    test: /(research|paper|enase|yolo|anomaly)/i,
    answer: () => `She published research at ENASE on real-time anomaly detection in road-accident footage using YOLOv8 and a CNN, with licence-plate OCR and automated alerts.`,
  },
  {
    test: /(skill|stack|tech|know|language|framework)/i,
    answer: () => {
      return `${skillGroups.map((g) => `${g.title}: ${g.items.join(", ")}`).join(". ")}. The full list is on the résumé.`;
    },
  },
  {
    test: /(hobb|free time|outside work|weekend|paint|swim|\bgames?\b|gaming)/i,
    answer: () => `Outside work, Urja enjoys ${profile.hobbies.join(", ").toLowerCase()}. She's curious by nature and likes picking up new things.`,
  },
  {
    test: /(education|degree|college|university|gpa|school|dps|fountainhead|class 1[02])/i,
    answer: () => `${profile.education.degree} from ${profile.education.school} (${profile.education.period}), CGPA ${profile.education.gpa}. Before that, Delhi Public School Surat (Class 12: 88%, Class 10: 89%) and Fountainhead School. The Education section has more.`,
  },
  {
    test: /(project|best|strongest|start|recommend|show)/i,
    answer: (v) =>
      v === "developer"
        ? `Start with the architecture of ${chalkline.name} at /work/${chalkline.slug} — a Yjs sync server and a timestamped event log that powers lesson replay.`
        : v === "designer"
        ? `Check the interaction details in ${chalkline.name} at /work/${chalkline.slug} — named live cursors, keyboard-driven mind maps and lesson replay.`
        : `I'd start with ${chalkline.name} — it was her own idea, taken from first plan to a live app. It's at /work/${chalkline.slug}.`,
  },
  {
    test: /(server component|rsc)/i,
    answer: () => `Think of a Server Component as a kitchen that cooks the page before it's served — so your browser has less JavaScript to eat.`,
  },
  {
    test: /(who|about|urja)/i,
    answer: () => `${profile.intro} Right now: ${profile.now.toLowerCase()}.`,
  },
  {
    test: /(mochi|you|dog|avatar|cartoon)/i,
    answer: () => `I'm Mochi — a cartoon, AI version of Urja she built to guide visitors around her work. I'm not Urja herself, so for anything personal, email her. I get sleepy if you stop scrolling.`,
  },
];

export function offlineAnswer(question: string, visitor?: Visitor): string {
  const rule = rules.find((r) => r.test.test(question));
  if (rule) return rule.answer(visitor);
  return `Hmm, I'm not sure about that one. Try asking about her projects, experience or skills — or email Urja at ${profile.email}.`;
}

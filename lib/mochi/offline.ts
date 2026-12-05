import { profile } from "@/lib/content/profile";
import { experiences } from "@/lib/content/experience";
import { getProject } from "@/lib/content/projects";
import { skillGroups } from "@/lib/content/skills";
import type { Visitor } from "./knowledge";

type Rule = { test: RegExp; answer: (v?: Visitor) => string };

const strongest = getProject("ai-conversation-coach")!;
const chalkline = getProject("chalkline")!;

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
  {
    test: /(perisync|zunoy|current|job|work(s|ing)? at)/i,
    answer: () => {
      const e = experiences[0];
      return `At Perisync she's a ${e.role} working across the Zunoy suite: a no-code form builder (Zunoy Forms), a bug tracker and an uptime monitor, plus The Water Firm's landing page. The bug-tracker case study is at /work/zunoy-bug-tracker.`;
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
  {
    test: /(coach|conversation|speaking)/i,
    answer: () => `${strongest.name}: ${strongest.description} The case study is at /work/${strongest.slug}.`,
  },
  {
    test: /(financ|peace|budget|money)/i,
    answer: () => {
      const p = getProject("financial-peace-india")!;
      return `${p.name}: ${p.description} Read more at /work/${p.slug}.`;
    },
  },
  {
    test: /(folio|resume builder|cms)/i,
    answer: () => {
      const p = getProject("folio-ai-resume-cms")!;
      return `${p.name}: ${p.description} Details at /work/${p.slug}.`;
    },
  },
  {
    test: /(research|paper|enase|yolo|anomaly)/i,
    answer: () => `She published research at ENASE on real-time anomaly detection in road-accident footage using YOLOv8 and a CNN, with licence-plate OCR and automated alerts.`,
  },
  {
    test: /(skill|stack|tech|know|language|framework)/i,
    answer: () => {
      const daily = skillGroups.flatMap((g) => g.items.filter((i) => i.level === 3).map((i) => i.name));
      return `Daily drivers: ${Array.from(new Set(daily)).join(", ")}. On the backend she's worked with Spring Boot, Flask, MySQL and MongoDB. Scroll to the Skills section for the full list.`;
    },
  },
  {
    test: /(education|degree|college|university|gpa)/i,
    answer: () => `${profile.education.degree} from ${profile.education.school} (${profile.education.period}), GPA ${profile.education.gpa}.`,
  },
  {
    test: /(project|best|strongest|start|recommend|show)/i,
    answer: (v) =>
      v === "developer"
        ? `Start with the architecture of ${strongest.name} at /work/${strongest.slug} — streaming STT, an edge route and typed LLM output.`
        : v === "designer"
        ? `Check the interaction details in ${strongest.name} at /work/${strongest.slug} — every AI tip shows its evidence.`
        : `I'd start with ${strongest.name} — her strongest end-to-end build. It's at /work/${strongest.slug}.`,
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
    test: /(mochi|you|dog)/i,
    answer: () => `I'm Mochi — a robot shiba Urja built to guide visitors around her work. I get sleepy if you stop scrolling.`,
  },
];

export function offlineAnswer(question: string, visitor?: Visitor): string {
  const rule = rules.find((r) => r.test.test(question));
  if (rule) return rule.answer(visitor);
  return `Hmm, I'm not sure about that one. Try asking about her projects, experience or skills — or email Urja at ${profile.email}.`;
}

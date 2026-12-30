"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { MochiAccessory, MochiMood, MochiPose } from "./mochi-svg";
import type { Visitor } from "@/lib/mochi/knowledge";

export type Section = "hero" | "about" | "experience" | "education" | "work" | "skills" | "lab" | "writing" | "contact" | "case" | "article" | "other";
export type ChatMessage = { role: "user" | "assistant"; content: string };

const ACCESSORY: Record<Section, MochiAccessory> = {
  hero: "glasses",
  about: "none",
  experience: "badge",
  education: "glasses",
  work: "laptop",
  skills: "helmet",
  lab: "none",
  writing: "none",
  contact: "card",
  case: "blueprint",
  article: "none",
  other: "none",
};

const MOOD: Partial<Record<Section, MochiMood>> = { lab: "curious", writing: "think", contact: "love", skills: "curious" };

/** What Mochi says when you arrive in a section, per visitor type. */
const TIPS: Partial<Record<Section, Record<Visitor | "default", string>>> = {
  about: {
    default: "This is Urja's story — four chapters, about a minute to read.",
    recruiter: "Quick version: CS grad with a published paper, now building SaaS products at Perisync.",
    developer: "Chapter three is the one to read — it covers what she builds at Perisync.",
    designer: "Watch the statement — the words light up as you scroll.",
  },
  experience: {
    default: "I'm wearing her developer badge. Two roles, newest first.",
    recruiter: "Current role: Perisync, building Zunoy Forms, Bug Tracker and Uptime.",
    developer: "The Zunoy work covers a form builder, a bug tracker and an uptime monitor.",
    designer: "At Zunoy she built one bug data model rendered as table, Kanban and card views.",
  },
  education: {
    default: "Her school years, from learning by doing to a CS degree.",
    recruiter: "B.Tech in CS from PES University, CGPA 7.82, with a paper published at ENASE.",
    developer: "Her final-year research used YOLOv8 and a CNN to spot road accidents in video.",
    designer: "Fountainhead taught her to learn visually, by seeing and doing.",
  },
  work: {
    default: "Laptop out! Here is what she has built.",
    recruiter: "Start with Chalkline — her own idea, from first plan to live app.",
    developer: "The Chalkline page covers its architecture and trade-offs.",
    designer: "Each project has wireframes and the interaction decisions behind them.",
  },
  skills: {
    default: "No progress bars here — just honest daily / often / familiar levels.",
    recruiter: "Daily drivers: React, Next.js, TypeScript, Tailwind.",
    developer: "She's growing fastest in AI: LLM APIs, prompts and evals.",
    designer: "Framer Motion and GSAP power everything you see moving.",
  },
  lab: {
    default: "The Lab is where she plays. I'm hiding somewhere in here…",
    recruiter: "Small experiments, all open source.",
    developer: "Canvas experiments that pause offscreen — try the neural field.",
    designer: "Try Magnetic Type — move your cursor over the letters.",
  },
  writing: {
    default: "Notes on building for the web. Highlighted terms? I can explain them simply.",
    recruiter: "Her writing shows how she thinks about AI UX and performance.",
    developer: "The streaming + Server Components post is a good one.",
    designer: "Read 'Designing UI for uncertainty' — it's very you.",
  },
  contact: {
    default: "I'm holding her invitation — she replies within a day!",
    recruiter: "Email is fastest. Résumé PDF is right here too.",
    developer: "Her GitHub is linked below.",
    designer: "Say hi — she loves talking about interaction details.",
  },
};

type State = {
  visitor: Visitor | null;
  setVisitor: (v: Visitor) => void;
  hidden: boolean;
  setHidden: (h: boolean) => void;
  section: Section;
  setSection: (s: Section) => void;
  mood: MochiMood;
  pose: MochiPose;
  accessory: MochiAccessory;
  bubble: string | null;
  dismissBubble: () => void;
  say: (text: string, ms?: number) => void;
  celebrate: () => void;
  chatOpen: boolean;
  setChatOpen: (o: boolean) => void;
  messages: ChatMessage[];
  ask: (q: string) => Promise<void>;
  streaming: boolean;
  heroVisible: boolean;
  setHeroVisible: (v: boolean) => void;
  greeted: boolean;
};

const Ctx = createContext<State | null>(null);

export const useMochi = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMochi must be used inside <MochiProvider>");
  return c;
};

const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* storage unavailable — preference just won't persist */
  }
};

export function MochiProvider({ children }: { children: React.ReactNode }) {
  const [visitor, setVisitorState] = useState<Visitor | null>(null);
  const [hidden, setHiddenState] = useState(false);
  const [section, setSection] = useState<Section>("hero");
  const [baseMood, setBaseMood] = useState<MochiMood>("happy");
  const [blink, setBlink] = useState(false);
  const [pose, setPose] = useState<MochiPose>("sit");
  const [party, setParty] = useState(false);
  const [bubble, setBubble] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [greeted, setGreeted] = useState(false);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout>>();
  const seenTips = useRef(new Set<Section>());

  useEffect(() => {
    const v = read("mochi:visitor") as Visitor | null;
    if (v === "recruiter" || v === "developer" || v === "designer") {
      setVisitorState(v);
      setGreeted(true);
    }
    if (read("mochi:hidden") === "1") setHiddenState(true);
  }, []);

  const say = useCallback((text: string, ms = 6500) => {
    setBubble(text);
    clearTimeout(bubbleTimer.current);
    if (ms > 0) bubbleTimer.current = setTimeout(() => setBubble(null), ms);
  }, []);

  const setVisitor = useCallback(
    (v: Visitor) => {
      setVisitorState(v);
      setGreeted(true);
      write("mochi:visitor", v);
      const intro: Record<Visitor, string> = {
        recruiter: "Recruiter mode on ✦ Start with Chalkline — her own idea, from first plan to live app.",
        developer: "Developer mode ✦ I'll point you at architecture and trade-offs. The case studies are the good stuff.",
        designer: "Designer mode ✦ Watch the type and motion details — I'll show you the interaction decisions.",
      };
      setBaseMood("happy");
      say(intro[v], 7000);
    },
    [say],
  );

  const setHidden = useCallback((h: boolean) => {
    setHiddenState(h);
    write("mochi:hidden", h ? "1" : "0");
  }, []);

  // idle → sit → sleep, wake on any input
  useEffect(() => {
    let sleepTimer: ReturnType<typeof setTimeout>;
    let calmTimer: ReturnType<typeof setTimeout>;
    let asleep = false;
    const wake = () => {
      if (asleep) {
        asleep = false;
        setPose("sit");
        setBaseMood("happy");
      }
      clearTimeout(sleepTimer);
      clearTimeout(calmTimer);
      calmTimer = setTimeout(() => setBaseMood((m) => (m === "happy" ? "idle" : m)), 4000);
      sleepTimer = setTimeout(() => {
        asleep = true;
        setPose("sleep");
      }, 30_000);
    };
    const events = ["pointermove", "scroll", "keydown", "touchstart", "wheel"] as const;
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    wake();
    return () => {
      events.forEach((e) => window.removeEventListener(e, wake));
      clearTimeout(sleepTimer);
      clearTimeout(calmTimer);
    };
  }, []);

  // natural blinking every 3–6s
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        loop();
      }, 3000 + Math.random() * 3000);
    };
    loop();
    return () => clearTimeout(t);
  }, []);

  // section tips — once per section per visit, only after the visitor has been greeted
  useEffect(() => {
    const tip = TIPS[section];
    if (!tip || !greeted || chatOpen || seenTips.current.has(section)) return;
    seenTips.current.add(section);
    say(tip[visitor ?? "default"]);
  }, [section, visitor, greeted, chatOpen, say]);

  const celebrate = useCallback(() => {
    setParty(true);
    setBaseMood("happy");
    say("You read the whole case study! 🎉 Want the 60-second version for your team? Ask me.", 7000);
    setTimeout(() => setParty(false), 7000);
  }, [say]);

  const ask = useCallback(
    async (q: string) => {
      const question = q.trim();
      if (!question || streaming) return;
      const next: ChatMessage[] = [...messages, { role: "user", content: question }];
      setMessages([...next, { role: "assistant", content: "" }]);
      setStreaming(true);
      setBaseMood("think");
      try {
        const res = await fetch("/api/mochi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next, visitor }),
        });
        if (!res.body) throw new Error("no body");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let text = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          text += decoder.decode(value, { stream: true });
          setMessages([...next, { role: "assistant", content: text }]);
        }
        setBaseMood("happy");
      } catch {
        setMessages([...next, { role: "assistant", content: "Oops — my connection blinked. Try again, or email Urja directly." }]);
        setBaseMood("wow");
      } finally {
        setStreaming(false);
      }
    },
    [messages, streaming, visitor],
  );

  const sectionMood = MOOD[section];
  const mood: MochiMood = blink && baseMood !== "think" ? "blink" : baseMood === "idle" && sectionMood ? sectionMood : baseMood;
  const accessory: MochiAccessory = party ? "party" : ACCESSORY[section];

  const value = useMemo<State>(
    () => ({
      visitor, setVisitor, hidden, setHidden, section, setSection, mood, pose, accessory,
      bubble, dismissBubble: () => setBubble(null), say, celebrate,
      chatOpen, setChatOpen, messages, ask, streaming, heroVisible, setHeroVisible, greeted,
    }),
    [visitor, setVisitor, hidden, setHidden, section, mood, pose, accessory, bubble, say, celebrate, chatOpen, messages, ask, streaming, heroVisible, greeted],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Marks a page region; Mochi changes accessory and tip when it's the main thing on screen. */
export function MochiSection({ id, anchor, children, className, as: Tag = "section", ...rest }: { id: Section; anchor?: string; children: React.ReactNode; className?: string; as?: "section" | "div" | "article" | "footer"; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  const { setSection, setHeroVisible } = useMochi();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (id === "hero") setHeroVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSection(id);
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (id === "hero") setHeroVisible(false);
    };
  }, [id, setSection, setHeroVisible]);
  return (
    <Tag ref={ref as never} id={anchor} className={`scroll-mt-6 ${className ?? ""}`} {...rest}>
      {children}
    </Tag>
  );
}

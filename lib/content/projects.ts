import type { Accent } from "./profile";

export type MockKey = "chalk" | "coach" | "peace" | "zunoy" | "folio";
export type Metric = { value: string; label: string; sample?: boolean };

export type CaseStudy = {
  summary: string;
  tldr: { recruiter: string[]; developer: string[]; designer: string[] };
  overview: string;
  problem: { quote: string; who: string; stats: Metric[] };
  users: { name: string; goal: string; pain: string }[];
  architecture: { title: string; lines: string[]; hot?: boolean }[];
  architectureNote: string;
  database: { table: string; cols: string[] }[];
  decisions: { decision: string; why: string; tradeoff: string }[];
  results: Metric[];
  lessons: { title: string; body: string }[];
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  kicker: string;
  color: Accent;
  mock: MockKey;
  description: string;
  role: string;
  stack: string[];
  year: string;
  status: string;
  timeline: string;
  team: string;
  metrics: Metric[];
  links: { live?: string; github?: string };
  mochi?: { accessory: "helmet" | "laptop"; note: string };
  caseStudy: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "chalkline",
    index: "01",
    name: "Chalkline",
    kicker: "EdTech · Live · 2026",
    color: "neon",
    mock: "chalk",
    description:
      "A free, real-time whiteboard for tutors and self-learners. Teach live on a shared board, replay every lesson stroke by stroke, then turn it into flashcards and study them with spaced repetition.",
    role: "Solo — design to deploy",
    stack: ["Next.js", "Yjs", "Node.js", "Supabase", "Playwright"],
    year: "2026",
    status: "Live on Vercel",
    timeline: "Nov 2026 — Now",
    team: "Solo build",
    metrics: [
      { value: "4×", label: "Stroke-by-stroke replay" },
      { value: "SM-2", label: "Spaced-repetition decks" },
    ],
    links: { live: "https://chalkline-three.vercel.app/", github: "https://github.com/urjamodi24/chalkline" },
    caseStudy: {
      summary: "Teach on a shared whiteboard. Replay every stroke later.",
      tldr: {
        recruiter: [
          "Solo, deployed product: real-time collaboration, auth, database and tests.",
          "Live whiteboard, lesson replay, flashcards, quizzes and study streaks in one app.",
          "Shipped with CI, unit tests and multi-browser Playwright end-to-end tests.",
        ],
        developer: [
          "Each room is one Yjs doc synced through a Node.js WebSocket server (y-websocket).",
          "Board state is an append-only, Zod-validated event log — the live board is replay at the end of time.",
          "Private boards are enforced twice: Postgres row-level security and token checks on the sync server.",
        ],
        designer: [
          "No sign-up to start: open a board, pick a name, share the link.",
          "Named live cursors and in-progress strokes make presence obvious.",
          "Keyboard-driven mind maps and ready templates (mind map, flowchart, pros and cons).",
        ],
      },
      overview:
        "Chalkline is a free learning app for any subject. A tutor and student (or a study group) draw on the same infinite board in real time. Because every change is recorded as a timestamped event, the whole lesson can be replayed later — and then turned into flashcard decks, quizzes and games for revision.",
      problem: {
        quote: "Missed a step? Rewind the board.",
        who: "Chalkline's lesson-replay promise",
        stats: [
          { value: "1", label: "link to join a live board — guests just pick a name" },
          { value: "1×/2×/4×", label: "replay speeds with a scrubber" },
          { value: "4", label: "grades per card: Again, Hard, Good, Easy" },
        ],
      },
      users: [
        { name: "The Tutor", goal: "Teach a lesson live, remotely.", pain: "Screenshots lose the order of how an idea was built." },
        { name: "The Student", goal: "Revise what was taught.", pain: "Notes miss the steps; can't rewind a whiteboard." },
        { name: "The Self-learner", goal: "Study on their own board.", pain: "Needs flashcards and a streak to stay consistent." },
      ],
      architecture: [
        { title: "Web · Next.js", lines: ["App Router · React", "Pressure-aware pen", "Infinite canvas"] },
        { title: "Sync server", lines: ["Node.js · ws", "y-websocket rooms", "Token check for private rooms"], hot: true },
        { title: "Shared logic", lines: ["Event log + Zod", "boardAt(events, t)", "SM-2 scheduler"] },
        { title: "Supabase", lines: ["Email-link auth", "Postgres + RLS", "room_states snapshots"] },
        { title: "Quality", lines: ["Playwright multi-browser e2e", "Node test runner", "GitHub Actions CI"] },
      ],
      architectureNote: "Live view and replay share one function: boardAt(events, t). The live board is just replay with no time limit.",
      database: [],
      decisions: [
        { decision: "Append-only event log", why: "Replay comes for free; nothing is edited in place", tradeoff: "State has to be rebuilt from events" },
        { decision: "Yjs CRDTs for sync", why: "Conflict-free concurrent drawing", tradeoff: "A separate WebSocket server to run" },
        { decision: "Privacy enforced twice", why: "RLS in Postgres plus token checks on the sync server", tradeoff: "Two places to keep in step" },
        { decision: "Supabase is optional", why: "Runs fully as guests with rooms saved to disk", tradeoff: "Two storage paths to test" },
      ],
      results: [
        { value: "Live", label: "Deployed on Vercel" },
        { value: "4×", label: "Max replay speed" },
        { value: "SM-2", label: "Spaced-repetition scheduling" },
        { value: "2–3", label: "Browsers per e2e live session" },
      ],
      lessons: [
        { title: "Pick the data model for the feature you want later.", body: "Storing events instead of a snapshot is what made replay, undo-your-own-changes and auditing simple." },
        { title: "Test collaboration with real browsers.", body: "Multi-browser Playwright sessions caught sync and access-rule bugs that unit tests could not." },
      ],
    },
  },
  {
    slug: "ai-conversation-coach",
    index: "02",
    name: "AI Conversation Coach",
    kicker: "AI product · 2026",
    color: "cyan",
    mock: "coach",
    description:
      "A real-time speaking coach. It listens while you rehearse interviews or hard conversations, then streams feedback on clarity, pace and filler words — while you're still talking.",
    role: "Design + frontend lead",
    stack: ["Next.js", "TypeScript", "Web Audio", "LLM API", "Postgres"],
    year: "2026",
    status: "Live beta",
    timeline: "8 weeks",
    team: "Solo build",
    metrics: [
      { value: "<300ms", label: "Feedback latency", sample: true },
      { value: "−41%", label: "Filler words · 5 sessions", sample: true },
    ],
    links: {},
    mochi: { accessory: "helmet", note: "AI project → I wear the helmet" },
    caseStudy: {
      summary: "A real-time speaking coach that listens, analyses and helps you say it better.",
      tldr: {
        recruiter: ["Designed and built it solo, end to end.", "Hardest part: live feedback under 300ms.", "Shows product sense + AI + performance in one build."],
        developer: ["Streaming STT → edge route → LLM with typed JSON output.", "Canvas waveform at 60fps with zero React re-renders.", "Reports are Server Components; charts are lazy islands."],
        designer: ["Three screens, one loop: set up → speak → reflect.", "Every tip shows its evidence so users can disagree.", "Feedback appears in the margin, never over your words."],
      },
      overview:
        "Most people rehearse important conversations in their head. Coach lets you rehearse them out loud — with an AI that listens in real time and gives feedback you can act on before the moment matters.",
      problem: {
        quote: "I know what I want to say. It just doesn't come out that way.",
        who: "Interview participant, 24, software engineer",
        stats: [
          { value: "7 / 10", label: "rehearse interviews only in their head", sample: true },
          { value: "1×", label: "feedback per mock interview — days later", sample: true },
          { value: "0", label: "tools that coach delivery while you speak", sample: true },
        ],
      },
      users: [
        { name: "The Interviewee", goal: "Preparing for FAANG loops.", pain: "Needs structure (STAR) and pace." },
        { name: "The Fluency Builder", goal: "Non-native English speaker.", pain: "Needs confidence, not grammar drills." },
        { name: "The New Manager", goal: "First hard-feedback conversations.", pain: "Needs tone and empathy cues." },
      ],
      architecture: [
        { title: "Browser · Next.js", lines: ["MediaRecorder / Web Audio", "Canvas waveform 60fps", "Framer Motion UI"] },
        { title: "Edge route", lines: ["/api/session · WebSocket", "Auth + rate limit", "Upstash Redis"], hot: true },
        { title: "Speech-to-text", lines: ["Streaming STT", "Partial transcripts", "Word timestamps"] },
        { title: "Coach LLM", lines: ["Typed JSON feedback", "Tips · scores · STAR", "Prompt evals in CI"] },
        { title: "Postgres", lines: ["Neon · Drizzle ORM", "Sessions · feedback"] },
        { title: "Report · RSC", lines: ["Server Component", "Zero client JS", "Chart island (lazy)"] },
      ],
      architectureNote: "Hot path: speech → tip on screen in under 300ms (p95, sample target).",
      database: [
        { table: "users", cols: ["id uuid PK", "name text", "email citext", "created_at timestamptz"] },
        { table: "sessions", cols: ["id uuid PK", "user_id → users", "scenario enum", "duration_s int"] },
        { table: "utterances", cols: ["id uuid PK", "session_id → sessions", "t_start_ms int", "fillers int · wpm int"] },
        { table: "feedback", cols: ["id uuid PK", "session_id → sessions", "clarity smallint", "tips jsonb[]"] },
      ],
      decisions: [
        { decision: "Streaming STT over batch", why: "Feedback under 300ms feels live", tradeoff: "Harder socket + reconnect state" },
        { decision: "Server Components for reports", why: "Zero JS for read-only pages", tradeoff: "Charts become client islands" },
        { decision: "LLM output as typed JSON", why: "Renderable, testable feedback", tradeoff: "Stricter prompt contracts + evals" },
        { decision: "Canvas waveform, not React state", why: "60fps with zero re-renders", tradeoff: "Manual ARIA live-region labels" },
      ],
      results: [
        { value: "<300ms", label: "p95 speech → tip", sample: true },
        { value: "98", label: "Lighthouse performance", sample: true },
        { value: "4.7/5", label: "Beta tester rating", sample: true },
        { value: "−41%", label: "Filler words · 5 sessions", sample: true },
      ],
      lessons: [
        { title: "Latency is the UX.", body: "A great tip that arrives after you've moved on is noise. I cut scope to hit 300ms." },
        { title: "Design for the model being wrong.", body: "Every tip shows its evidence — the exact words — so users can disagree." },
        { title: "Evals are tests.", body: "Prompt changes ship behind an eval suite, just like code ships behind CI." },
      ],
    },
  },
  {
    slug: "financial-peace-india",
    index: "03",
    name: "Financial Peace India",
    kicker: "Fintech · 2026",
    color: "aqua",
    mock: "peace",
    description:
      "Calm personal finance for Indian households: envelope budgets in ₹, a debt-snowball planner and SIP goals — designed to make money feel manageable, not stressful.",
    role: "Product + full-stack",
    stack: ["Next.js", "TypeScript", "Postgres", "Charts"],
    year: "2026",
    status: "In development",
    timeline: "Ongoing",
    team: "Solo build",
    metrics: [
      { value: "3 min", label: "To first budget", sample: true },
      { value: "100", label: "Lighthouse a11y", sample: true },
    ],
    links: {},
    caseStudy: {
      summary: "Budgeting that speaks rupees, lakhs and SIPs — and lowers your heart rate.",
      tldr: {
        recruiter: ["Product thinking for an Indian audience, end to end.", "Owns UX research, data model and UI.", "Accessibility treated as a feature (100 a11y target)."],
        developer: ["Envelope + snowball maths as pure, tested functions.", "Postgres with integer paise — no floating-point money.", "Charts rendered server-side where possible."],
        designer: ["Calm palette and copy: no red alarms for overspending.", "Indian number formatting (₹12,48,300) everywhere.", "One primary action per screen."],
      },
      overview:
        "Most budgeting apps are built for US paycheques and credit scores. Financial Peace India is built for how Indian households actually manage money — monthly envelopes, family obligations, SIPs and loans — with a tone that reduces anxiety instead of adding to it.",
      problem: {
        quote: "Every app makes me feel guilty. I just want to know if we're okay this month.",
        who: "Research participant, 31, Bengaluru",
        stats: [
          { value: "₹", label: "first-class: lakhs/crores formatting, UPI-era spending", sample: false },
          { value: "5", label: "loans tracked on average per household", sample: true },
          { value: "1", label: "screen to answer 'are we okay?'", sample: false },
        ],
      },
      users: [
        { name: "The Young Earner", goal: "First salary, first SIP.", pain: "Doesn't know where money goes." },
        { name: "The Family Planner", goal: "Runs the household budget.", pain: "Juggles rent, school, EMIs." },
        { name: "The Debt Clearer", goal: "Wants to be loan-free.", pain: "No clear order to pay debts." },
      ],
      architecture: [
        { title: "Next.js app", lines: ["Server Components", "Form actions", "Optimistic UI"] },
        { title: "Domain logic", lines: ["Envelopes · snowball", "Pure TS, unit-tested", "Integer paise"], hot: true },
        { title: "Postgres", lines: ["Households · envelopes", "Transactions · goals"] },
        { title: "Charts", lines: ["SSR SVG charts", "Lazy interactive island"] },
      ],
      architectureNote: "Money is stored as integer paise; every calculation is a pure, tested function.",
      database: [
        { table: "households", cols: ["id uuid PK", "name text", "currency 'INR'"] },
        { table: "envelopes", cols: ["id uuid PK", "household_id → households", "planned_paise bigint"] },
        { table: "transactions", cols: ["id uuid PK", "envelope_id → envelopes", "amount_paise bigint", "at date"] },
        { table: "debts", cols: ["id uuid PK", "household_id → households", "balance_paise bigint", "rate_bps int"] },
      ],
      decisions: [
        { decision: "Integer paise, never floats", why: "Exact money maths", tradeoff: "Formatting layer everywhere" },
        { decision: "Snowball over avalanche by default", why: "Quick wins keep people going", tradeoff: "Slightly more interest paid" },
        { decision: "Server Actions for forms", why: "Works without JS, fast", tradeoff: "Careful optimistic states" },
      ],
      results: [
        { value: "3 min", label: "To first budget", sample: true },
        { value: "100", label: "Lighthouse accessibility", sample: true },
        { value: "0", label: "Red warning screens", sample: false },
      ],
      lessons: [
        { title: "Tone is a feature.", body: "Changing 'Overspent!' to 'Let's rebalance' changed how testers felt about the whole app." },
        { title: "Localise the maths, not just the text.", body: "Lakhs, EMIs and SIPs shape the data model, not just the copy." },
      ],
    },
  },
  {
    slug: "zunoy-bug-tracker",
    index: "04",
    name: "Zunoy Bug Tracker",
    kicker: "B2B SaaS · Perisync",
    color: "violet",
    mock: "zunoy",
    description:
      "A production bug tracker in Perisync's Zunoy suite. I joined in its early stages and built core workflows: bug CRUD across table, Kanban and card views, bidirectional pagination, filtering, custom fields, activity timelines and a project dashboard.",
    role: "Software developer",
    stack: ["React", "Next.js", "TypeScript", "Redux Toolkit", "REST"],
    year: "2025 — Now",
    status: "In production",
    timeline: "Ongoing",
    team: "Perisync product team",
    metrics: [
      { value: "3", label: "Views: table · Kanban · cards" },
      { value: "2-way", label: "Pagination with gap loading" },
    ],
    links: {},
    caseStudy: {
      summary: "Core workflows of a production bug tracker, built from the early stages.",
      tldr: {
        recruiter: ["Real production work at Perisync, from the early stages of the product.", "Built bug CRUD, three list views, pagination, filtering and a dashboard.", "Worked inside a shared UI kit and existing REST APIs."],
        developer: ["Bidirectional pagination with a load-gap action for jumps in long lists.", "Sorting, filtering, breadcrumbs and browser-history navigation kept in sync.", "Tier-based validation and custom / resolution fields on top of REST APIs."],
        designer: ["One data model, three views: table, Kanban and cards.", "Status-flow visualisation and activity timelines explain a bug's history.", "Consistent components from the shared UI kit across every screen."],
      },
      overview:
        "Zunoy Bug Tracker is part of Perisync's Zunoy product suite. I contributed from its early development stages, building the workflows people use to log, organise and follow bugs — and the supporting features around them: tags, documents and folders, custom fields, recent activity and a project dashboard.",
      problem: {
        quote: "Teams need to find, sort and follow bugs quickly — whichever view they prefer to work in.",
        who: "Product requirement",
        stats: [
          { value: "3", label: "list views over the same bug data", sample: false },
          { value: "2-way", label: "pagination, with a load-gap action", sample: false },
          { value: "1", label: "dashboard for bug and project information", sample: false },
        ],
      },
      users: [
        { name: "The Engineer", goal: "Find and fix the next bug.", pain: "Long lists, losing context while navigating." },
        { name: "The QA Lead", goal: "Log and triage bugs fast.", pain: "Needs custom fields, tags and filters." },
        { name: "The Manager", goal: "See project health.", pain: "Needs a dashboard, not exports." },
      ],
      architecture: [
        { title: "Bug views", lines: ["Table · Kanban · cards", "Shared UI kit", "Popovers + document views"], hot: true },
        { title: "List engine", lines: ["Bidirectional pagination", "Load-gap action", "Sort + filter"] },
        { title: "Navigation", lines: ["Breadcrumbs", "Browser-history state"] },
        { title: "REST API", lines: ["Bug CRUD", "Custom + resolution fields", "Tier-based validation"] },
      ],
      architectureNote: "Pagination loads in both directions, and a load-gap action fills skipped ranges instead of reloading the list.",
      database: [],
      decisions: [
        { decision: "Bidirectional pagination", why: "Users can jump into the middle of a long list", tradeoff: "Has to track and fill gaps" },
        { decision: "Shared UI kit for every view", why: "Consistent UI across the Zunoy suite", tradeoff: "Changes go through shared components" },
        { decision: "List state in browser history", why: "Back and forward behave as users expect", tradeoff: "More URL and state syncing" },
      ],
      results: [
        { value: "3", label: "Views over one data model" },
        { value: "2-way", label: "Pagination with gap loading" },
        { value: "1", label: "Bug + project dashboard" },
      ],
      lessons: [
        { title: "Production teaches restraint.", body: "The best change is often the smallest one that removes a daily annoyance." },
        { title: "Early-stage work shapes the product.", body: "Decisions made in the first CRUD flows set the patterns every later feature follows." },
      ],
    },
  },
  {
    slug: "folio-ai-resume-cms",
    index: "05",
    name: "Folio — AI Résumé CMS",
    kicker: "AI · Developer tools",
    color: "pink",
    mock: "folio",
    description:
      "Write your career once, publish everywhere. A portfolio CMS with an AI editor that rewrites bullets for impact and checks them against a job description before you apply.",
    role: "Solo — design to deploy",
    stack: ["Next.js", "Claude API", "MDX", "Postgres"],
    year: "2026",
    status: "Prototype",
    timeline: "4 weeks",
    team: "Solo build",
    metrics: [
      { value: "×3", label: "Faster tailoring", sample: true },
      { value: "92%", label: "Avg. ATS match", sample: true },
    ],
    links: {},
    caseStudy: {
      summary: "One source of truth for your career — with an AI editor that respects your voice.",
      tldr: {
        recruiter: ["AI product with a clear user and job-to-be-done.", "Solo from research to deploy.", "Shows LLM integration done responsibly."],
        developer: ["Structured output: suggestions are typed diffs.", "Content stored as MDX, rendered to résumé + site.", "Every AI edit is reversible."],
        designer: ["Suggestions appear inline, accept with ⏎.", "Shows why a rewrite matches the job description.", "Paper preview updates live beside the editor."],
      },
      overview:
        "Keeping a résumé, a portfolio and LinkedIn in sync is tedious, and tailoring for each application is worse. Folio stores your career once and generates each output — with an AI editor that suggests stronger, honest bullets.",
      problem: {
        quote: "I rewrite the same bullet points for every application.",
        who: "Research participant, final-year student",
        stats: [
          { value: "3+", label: "places your career lives", sample: false },
          { value: "×3", label: "faster tailoring in tests", sample: true },
          { value: "0", label: "invented facts allowed", sample: false },
        ],
      },
      users: [
        { name: "The Applicant", goal: "Tailor for each role.", pain: "Repetitive rewriting." },
        { name: "The Career Switcher", goal: "Reframe past work.", pain: "Doesn't know what matters." },
        { name: "The Developer", goal: "Keep portfolio current.", pain: "Site and résumé drift apart." },
      ],
      architecture: [
        { title: "Editor", lines: ["MDX content", "Inline suggestions", "Undo history"] },
        { title: "AI route", lines: ["Claude API", "Typed suggestion diffs", "JD matching"], hot: true },
        { title: "Renderers", lines: ["Résumé PDF", "Portfolio pages"] },
        { title: "Postgres", lines: ["Profiles · versions", "Applications"] },
      ],
      architectureNote: "The model may only rephrase facts already in your profile — it is never allowed to add new ones.",
      database: [
        { table: "profiles", cols: ["id uuid PK", "mdx text", "updated_at timestamptz"] },
        { table: "versions", cols: ["id uuid PK", "profile_id → profiles", "label text"] },
        { table: "applications", cols: ["id uuid PK", "version_id → versions", "jd text", "match int"] },
      ],
      decisions: [
        { decision: "Suggestions as typed diffs", why: "Reviewable and reversible", tradeoff: "More complex UI" },
        { decision: "No new facts rule", why: "Honest résumés", tradeoff: "Less 'creative' output" },
        { decision: "MDX as source of truth", why: "Portable, versionable", tradeoff: "Custom editor work" },
      ],
      results: [
        { value: "×3", label: "Faster tailoring", sample: true },
        { value: "92%", label: "Avg. ATS match", sample: true },
      ],
      lessons: [
        { title: "Trust beats cleverness.", body: "Users accepted more suggestions once each one explained itself." },
        { title: "Constrain the model.", body: "Clear rules ('never add facts') made outputs better, not worse." },
      ],
    },
  },
];

export const archive = [
  { year: "2025", name: "Anomaly Detection in Road Accidents", category: "Research · ENASE", color: "lavender" as Accent, built: "Python · YOLOv8 · OpenCV · PaddleOCR", link: "Paper", href: undefined as string | undefined }, // TODO: add the ENASE paper DOI / link
  { year: "2024", name: "Job Portal Application", category: "Full-stack", color: "aqua" as Accent, built: "Spring Boot · Angular · MySQL", link: "GitHub", href: undefined }, // TODO: add repo URL
  { year: "2024", name: "Sensitive Data Detection Tool", category: "Security", color: "magenta" as Accent, built: "Flask · SQLAlchemy · Docker", link: "GitHub", href: undefined }, // TODO: add repo URL
  { year: "2026", name: "This portfolio (and Mochi)", category: "Open source", color: "pink" as Accent, built: "Next.js · Framer Motion · GSAP", link: "Source", href: "https://github.com/urjamodi24/portfolio-26" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

import type { Accent } from "./profile";

export type MockKey = "chalk" | "coach" | "peace" | "zunoy" | "folio" | "jobhunt" | "evalgate";
export type Metric = { value: string; label: string; sample?: boolean };

/** A real product screenshot in /public/projects. */
export type Shot = { src: string; w: number; h: number; alt: string; caption?: string };

export type CaseStudy = {
  summary: string;
  tldr: { recruiter: string[]; developer: string[]; designer: string[] };
  /** A blank line (\n\n) starts a new paragraph. */
  overview: string;
  problem: { quote: string; who: string; stats: Metric[] };
  usersHeading?: string;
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
  /** Hidden projects are kept here but never shown or routed. See hidden-projects.txt. */
  hidden?: boolean;
  index: string;
  name: string;
  kicker: string;
  color: Accent;
  /** Drawn fallback, used only when `shots` is missing. */
  mock: MockKey;
  /** `wide` replaces `cover` at the top of the case study. */
  shots?: { cover: Shot; wide?: Shot; gallery: Shot[] };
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

const allProjects: Project[] = [
  {
    slug: "chalkline",
    index: "01",
    name: "Chalkline",
    kicker: "EdTech · Live · 2026",
    color: "pink",
    mock: "chalk",
    shots: {
      cover: { src: "/projects/chalkline-board.webp", w: 2000, h: 1250, alt: "Chalkline board with a photosynthesis diagram, two people online and a named live cursor" },
      gallery: [
        { src: "/projects/chalkline-replay.webp", w: 2000, h: 1250, alt: "Lesson replay partway through, with a scrubber and 1x, 2x and 4x speeds", caption: "Replay: the same lesson, rebuilt stroke by stroke." },
        { src: "/projects/chalkline-mind-map.webp", w: 2000, h: 1250, alt: "A World War I mind map with a panel for colour, opacity and layer order", caption: "Mind maps on the same board." },
        { src: "/projects/chalkline-study.webp", w: 2000, h: 1250, alt: "A flashcard for Nucleus with Again, Hard, Good and Easy buttons", caption: "Flashcards: each grade sets when the card comes back." },
        { src: "/projects/chalkline-quiz.webp", w: 2000, h: 1250, alt: "Quiz builder with a multiple choice question and a Run live button", caption: "Quizzes to run live or set as homework." },
      ],
    },
    description:
      "A free, real-time whiteboard for tutors and self-learners. Teach live on a shared board, replay every lesson stroke by stroke, and revise with flashcards, study games and quizzes.",
    role: "Idea, product and design direction, testing and launch",
    stack: ["Next.js", "Yjs", "Node.js", "Supabase", "Playwright"],
    year: "2026",
    status: "Live on Vercel",
    timeline: "Nov 2026 (planning) to now",
    team: "Solo project, built with AI-assisted development",
    metrics: [
      { value: "4×", label: "Stroke-by-stroke replay" },
      { value: "SM-2", label: "Spaced-repetition decks" },
    ],
    links: { live: "https://chalkline-three.vercel.app/", github: "https://github.com/urjamodi24/chalkline" },
    caseStudy: {
      summary: "Teach on a shared whiteboard. Replay every stroke later.",
      tldr: {
        recruiter: [
          "My own idea, taken from first plan to a deployed app: live whiteboard, accounts, database and tests.",
          "Live whiteboard, lesson replay, flashcards, quizzes and study streaks in one app.",
          "158 unit tests, plus Playwright tests that act as two or three users at once.",
        ],
        developer: [
          "Each room is one Yjs document, synced through a custom Node.js server that speaks the y-websocket protocol.",
          "The board is a list of timestamped events, checked with Zod. The live board is replay with no end time.",
          "Private boards are checked twice: row level security in Postgres and token checks on the sync server.",
        ],
        designer: [
          "No sign-up to start: open a board, pick a name, share the link.",
          "Named live cursors and strokes that appear while they are being drawn show who is here.",
          "Mind maps you can build from the keyboard, and five board templates: mind map, flowchart, pros and cons, brainstorm and lesson plan.",
        ],
      },
      overview:
        "Chalkline is a free learning app for any subject. A tutor and student (or a study group) draw on the same infinite board in real time. Every change is saved as a timestamped event, so the whole lesson can be replayed later. The same app also has flashcards, study games and quizzes for revision.\n\nI love learning from people, and a whiteboard is an easy way to do that. That is where the idea came from.",
      problem: {
        quote: "Missed a step? Rewind the board.",
        who: "Chalkline's lesson-replay promise",
        stats: [
          { value: "1", label: "link to join a live board — guests just pick a name" },
          { value: "1×/2×/4×", label: "replay speeds with a scrubber" },
          { value: "4", label: "grades per card: Again, Hard, Good, Easy" },
        ],
      },
      usersHeading: "The three people I designed for.",
      users: [
        { name: "The Tutor", goal: "Teach a lesson live, remotely.", pain: "Screenshots lose the order of how an idea was built." },
        { name: "The Student", goal: "Revise what was taught.", pain: "Notes miss the steps, and a normal whiteboard can't be rewound." },
        { name: "The Self-learner", goal: "Study on their own board.", pain: "It is hard to stay consistent without cards and a streak." },
      ],
      architecture: [
        { title: "Web · Next.js", lines: ["App Router · React", "Pressure-aware pen", "Infinite canvas"] },
        { title: "Sync server", lines: ["Node.js · ws", "y-websocket protocol, one Yjs document per room", "Token check for private rooms"], hot: true },
        { title: "Shared logic", lines: ["Event log + Zod", "boardAt(events, t)", "SM-2 scheduler"] },
        { title: "Supabase", lines: ["Email-link auth", "Postgres + RLS", "room_states snapshots"] },
        { title: "Quality", lines: ["Playwright multi-user e2e", "Node test runner", "GitHub Actions CI"] },
      ],
      architectureNote: "Live view and replay share one function: boardAt(events, t). The live board is just replay with no time limit.",
      database: [],
      decisions: [
        { decision: "Timestamped event log", why: "Replay uses the same events as the live board", tradeoff: "The board is rebuilt from events, and undo removes one" },
        { decision: "Yjs CRDTs for sync", why: "Conflict-free concurrent drawing", tradeoff: "A separate WebSocket server to run" },
        { decision: "Privacy enforced twice", why: "RLS in Postgres plus token checks on the sync server", tradeoff: "Two places to keep in step" },
        { decision: "Sync server on Render's free plan", why: "No hosting bill, so the app can stay free", tradeoff: "It sleeps when idle, and waking can take up to a minute" },
      ],
      results: [
        { value: "158", label: "Unit tests passing" },
        { value: "33", label: "Phone checks passing, on 360 and 390 px screens" },
        { value: "21", label: "Bugs found in a review and marked fixed" },
        { value: "7", label: "Study games from one flashcard deck" },
      ],
      lessons: [
        { title: "Pick the data model for the feature you want later.", body: "Storing every change as an event is what made replay simple. The live board and the replay use the same function." },
        { title: "Keep live state on the server.", body: "The live quiz first ran in the tutor's browser tab, so one refresh lost every answer. Moving it to the sync server fixed that." },
      ],
    },
  },
  {
    slug: "job-hunt-dashboard",
    index: "02",
    name: "Job Hunt Dashboard",
    kicker: "Full-stack · 2026",
    color: "cyan",
    mock: "jobhunt",
    shots: {
      cover: { src: "/projects/job-hunt-dashboard.webp", w: 2000, h: 1250, alt: "Job Hunt dashboard with daily habits, application counts, a trend chart and follow-ups due" },
      gallery: [
        { src: "/projects/job-hunt-application.webp", w: 2000, h: 1250, alt: "One application with its details, allowed next steps, interview rounds and history", caption: "One application, with its rounds and full history." },
        { src: "/projects/job-hunt-checklist.webp", w: 2000, h: 1250, alt: "Weekly checklist of job-search habits with streaks", caption: "Daily habits, with streaks." },
        { src: "/projects/job-hunt-extension.webp", w: 640, h: 960, alt: "Chrome extension showing a job it found, with a Save this job button", caption: "The Chrome extension reads the job from the page." },
        { src: "/projects/job-hunt-offline.webp", w: 640, h: 960, alt: "Chrome extension saying the job is saved on this computer and will be retried", caption: "Offline? The save is kept and retried." },
      ],
    },
    description:
      "Every job application in one place. Save a job from LinkedIn or Naukri in one click, even when the network drops, then follow it from applied to offer with reminders and a live dashboard.",
    role: "Solo — design to build",
    stack: ["FastAPI", "MySQL", "React", "TypeScript", "Chrome MV3", "Docker"],
    year: "2026",
    status: "Code on GitHub",
    timeline: "Ongoing",
    team: "Solo build",
    metrics: [
      { value: "0", label: "Duplicates in 660 chaos-test saves" },
      { value: "100+", label: "Automated tests in CI" },
    ],
    links: { github: "https://github.com/urjamodi24/Job-Hunt-Dashboard" },
    caseStudy: {
      summary: "Track every application, and never lose a save to bad Wi-Fi.",
      tldr: {
        recruiter: [
          "Solo full-stack build: API, database, web app and Chrome extension.",
          "100+ automated tests run in GitHub Actions on a real MySQL database.",
          "Claims are measured: query plans, a load test and a chaos test are in the repo.",
        ],
        developer: [
          "The extension uses an offline outbox plus idempotency keys, so retries never create duplicates.",
          "Short-lived JWTs with rotating refresh tokens; reusing an old one ends the whole login.",
          "The dashboard runs in exactly 4 SQL queries, enforced by a test that counts them.",
        ],
        designer: [
          "One click on a job page saves it, with no form to fill in.",
          "Jobs with no news for 7 days show up as follow-ups that can be snoozed.",
          "An empty dashboard shows a dash, not a zero, until there is real data.",
        ],
      },
      overview:
        "Job Hunt Dashboard keeps applications, interview rounds and follow-ups in one place. A Chrome extension saves jobs from LinkedIn and Naukri, a FastAPI and MySQL backend stores each one with its full status history, and a React dashboard shows what is moving and what needs a nudge.",
      problem: {
        quote: "Track every job application in one place, even when the network drops.",
        who: "The project's goal",
        stats: [
          { value: "1", label: "click to save a job from LinkedIn or Naukri" },
          { value: "7", label: "days without news before a follow-up is due" },
          { value: "30%", label: "of requests failed on purpose in the chaos test" },
        ],
      },
      users: [
        { name: "The Active Applicant", goal: "Keep track of many applications.", pain: "Loses track of what was sent where." },
        { name: "The Browser", goal: "Save jobs now, apply later.", pain: "Links get lost across job sites and tabs." },
        { name: "The Interviewee", goal: "Stay on top of each round.", pain: "Forgets when to follow up." },
      ],
      architecture: [
        { title: "Web app", lines: ["React · TypeScript", "Tailwind · Recharts", "Access token in memory"] },
        { title: "Chrome extension", lines: ["Manifest V3", "Offline outbox", "Retries with backoff"], hot: true },
        { title: "API · FastAPI", lines: ["Async SQLAlchemy", "JWT + refresh rotation", "Rate limits"] },
        { title: "MySQL 8", lines: ["Alembic migrations", "Composite indexes", "Status history"] },
        { title: "Quality", lines: ["pytest on real MySQL", "Extension tests in Node", "GitHub Actions + Docker"] },
      ],
      architectureNote: "Each save gets one UUID. The server stores the job and that key in a single transaction, so a retry returns the first result instead of adding a copy.",
      database: [
        { table: "applications", cols: ["id int PK", "user_id → users", "company · role", "platform enum", "status enum", "applied_at datetime"] },
        { table: "status_changes", cols: ["id int PK", "application_id → applications", "from_status enum", "to_status enum"] },
        { table: "interview_rounds", cols: ["id int PK", "application_id → applications", "round_no int", "kind varchar"] },
        { table: "idempotency_keys", cols: ["user_id · idem_key PK", "request_hash char(64)", "response_json text"] },
      ],
      decisions: [
        { decision: "Outbox + idempotency keys", why: "Retries are safe, even after a save has already committed", tradeoff: "An extra table and key clean-up" },
        { decision: "Refresh token in an httpOnly cookie", why: "Page scripts can't read it, and it rotates on every use", tradeoff: "More moving parts than a server session" },
        { decision: "Tests on real MySQL, not SQLite", why: "Enums, locks and constraints behave like production", tradeoff: "Slower test runs" },
        { decision: "Status changes through one endpoint", why: "Illegal moves are rejected and history stays complete", tradeoff: "Less freedom to edit a status by hand" },
      ],
      results: [
        { value: "0", label: "Lost or duplicate saves in the chaos test" },
        { value: "0.33ms", label: "Indexed scan step, down from 8.9ms on 10k rows" },
        { value: "4", label: "SQL queries per dashboard load" },
        { value: "100+", label: "Automated tests" },
      ],
      lessons: [
        { title: "Assume the request will be sent twice.", body: "Half the failures in the chaos test happened after the save had committed. Only an idempotency key makes that retry safe." },
        { title: "Publish the number that missed.", body: "Under a 50-user load test the dashboard's p95 was 1.06s against a 500ms goal. The write-up says why and what to fix next." },
      ],
    },
  },
  {
    slug: "evalgate",
    index: "03",
    name: "EvalGate",
    kicker: "AI · Developer tools · 2026",
    color: "pink",
    mock: "evalgate",
    shots: {
      cover: { src: "/projects/evalgate-blocked-crop.webp", w: 1037, h: 648, alt: "GitHub Actions run where unit tests pass and the LLM eval gate fails" },
      wide: { src: "/projects/evalgate-blocked.webp", w: 1898, h: 648, alt: "GitHub Actions run where unit tests pass and the LLM eval gate fails with 22 errors against a threshold of 0" },
      gallery: [
        { src: "/projects/evalgate-log.webp", w: 1898, h: 674, alt: "GitHub Actions log of the quality gate step with a table of metrics, scores and thresholds", caption: "The log for that run: 22 failed requests, so the gate stays shut." },
        { src: "/projects/evalgate-pass.webp", w: 1787, h: 636, alt: "Terminal showing the eval gate passing with faithfulness 1.000 and refusal correctness 0.960", caption: "A passing run: every gated score clears its threshold." },
        { src: "/projects/evalgate-fail.webp", w: 2000, h: 787, alt: "Terminal showing the eval gate failing because refusal correctness is 0.820 against 0.9", caption: "A quality failure: refusals scored 0.82 against a 0.90 bar." },
        { src: "/projects/evalgate-run.webp", w: 2000, h: 893, alt: "Terminal output of an eval run over 50 questions with scores by category and a list of failing cases", caption: "A full run: 50 questions, scored by category." },
      ],
    },
    description:
      "A quality gate for AI answers. A document Q&A API is scored on 50 fixed questions for every pull request, and the merge is blocked if answers stop being grounded or the bot stops saying “I don't know”.",
    role: "Solo — design to build",
    stack: ["FastAPI", "LangChain", "RAGAS", "ChromaDB", "Docker", "GitHub Actions"],
    year: "2026",
    status: "Code on GitHub",
    timeline: "Ongoing",
    team: "Solo build",
    metrics: [
      { value: "50", label: "Test questions on every PR" },
      { value: "17", label: "Questions it must refuse" },
    ],
    links: { github: "https://github.com/urjamodi24/evalgate" },
    caseStudy: {
      summary: "Tests for AI answers, wired into every pull request.",
      tldr: {
        recruiter: [
          "Treats an AI feature like any other production code: measure it, then gate releases on it.",
          "A bad change can't merge: the check fails when quality drops below the threshold.",
          "Runs at zero cost on free model tiers, local embeddings and GitHub Actions.",
        ],
        developer: [
          "RAG over PDFs: retrieve top-k chunks, refuse early if nothing is close enough, then call the LLM.",
          "RAGAS scores faithfulness and relevancy; refusal and correctness scorers are custom and deterministic.",
          "The suite runs over HTTP against the same Docker image that ships.",
        ],
        designer: [
          "The bot says it doesn't know instead of guessing.",
          "Every answer comes with its source: file, page and text.",
          "Failing questions are listed on the run page, not buried in a log.",
        ],
      },
      overview:
        "EvalGate is a small document Q&A API plus the system that keeps it honest. A fixed set of 50 questions is scored for faithfulness, relevancy, correctness and refusals. GitHub Actions runs the suite on every pull request and blocks the merge if quality falls below the bar.",
      problem: {
        quote: "A prompt tweak can quietly break an AI feature. Tests should catch it first.",
        who: "Why EvalGate exists",
        stats: [
          { value: "33", label: "questions the documents can answer" },
          { value: "17", label: "questions it should refuse" },
          { value: "3", label: "fictional company PDFs, so the model can't answer from memory" },
        ],
      },
      users: [
        { name: "The AI Engineer", goal: "Change prompts safely.", pain: "Can't tell if a tweak made answers worse." },
        { name: "The Reviewer", goal: "Approve with evidence.", pain: "A diff doesn't show answer quality." },
        { name: "The End User", goal: "Get answers they can trust.", pain: "Confident answers that aren't in the source." },
      ],
      architecture: [
        { title: "Q&A API · FastAPI", lines: ["Upload PDF · ask", "Sources with each answer", "Refusal rules"] },
        { title: "Retrieval", lines: ["LangChain splitter", "MiniLM embeddings", "ChromaDB"] },
        { title: "Model switch", lines: ["Groq · Gemini · Ollama", "Offline fallback", "One env variable"] },
        { title: "Eval harness", lines: ["50 fixed questions", "RAGAS + custom scorers", "JSON reports"] },
        { title: "CI gate", lines: ["GitHub Actions", "Faithfulness ≥ 0.85", "Refusal ≥ 0.90"], hot: true },
        { title: "Deploy", lines: ["Docker image", "Render", "Only commits that passed"] },
      ],
      architectureNote: "The gate fails closed: a missing key, a metric that can't be computed or a failed request all block the merge.",
      database: [],
      decisions: [
        { decision: "Refuse before calling the LLM", why: "If no chunk is close enough, a prompt can't argue its way past", tradeoff: "A distance threshold to tune" },
        { decision: "Fictional test documents", why: "A right answer proves retrieval worked", tradeoff: "Documents and questions written by hand" },
        { decision: "Stricter bar for refusals", why: "A missed refusal is a hallucination someone may act on", tradeoff: "Good changes can be blocked too" },
        { decision: "Embedded ChromaDB", why: "No server, no account, no cost", tradeoff: "One writer, so no horizontal scaling" },
      ],
      results: [
        { value: "50", label: "Questions scored per run" },
        { value: "≥0.85", label: "Faithfulness needed to merge" },
        { value: "≥0.90", label: "Refusal accuracy needed to merge" },
        { value: "$0", label: "Running cost on free tiers" },
      ],
      lessons: [
        { title: "“Not applicable” is not zero.", body: "A refusal makes no claims, so it is left out of the faithfulness average. Scoring it as perfect would reward a bot that refuses everything." },
        { title: "Split the two kinds of refusal error.", body: "Refusing too often is unhelpful; not refusing is risky. They are different bugs, so they are reported separately." },
      ],
    },
  },
  {
    slug: "ai-conversation-coach",
    hidden: true,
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
    hidden: true,
    index: "03",
    name: "Financial Peace India",
    kicker: "Fintech · 2026",
    color: "pink",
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
    hidden: true,
    index: "04",
    name: "Zunoy Bug Tracker",
    kicker: "B2B SaaS · Perisync",
    color: "pink",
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
    hidden: true,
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

/** Projects shown on the site, numbered in order. Remove `hidden: true` above to bring one back. */
export const projects: Project[] = allProjects
  .filter((p) => !p.hidden)
  .map((p, i) => ({ ...p, index: String(i + 1).padStart(2, "0") }));

export const archive = [
  { year: "2025", name: "Anomaly Detection in Road Accidents", category: "Research · ENASE", color: "neutral" as Accent, built: "Python · YOLOv8 · OpenCV · PaddleOCR", link: "Paper", href: undefined as string | undefined }, // TODO: add the ENASE paper DOI / link
  { year: "2024", name: "Job Portal Application", category: "Full-stack", color: "neutral" as Accent, built: "Spring Boot · Angular · MySQL", link: "GitHub", href: undefined }, // TODO: add repo URL
  { year: "2024", name: "Sensitive Data Detection Tool", category: "Security", color: "neutral" as Accent, built: "Flask · SQLAlchemy · Docker", link: "GitHub", href: undefined }, // TODO: add repo URL
  { year: "2026", name: "This portfolio (and Mochi)", category: "Open source", color: "neutral" as Accent, built: "Next.js · Framer Motion · GSAP", link: "Source", href: "https://github.com/urjamodi24/portfolio-26" },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

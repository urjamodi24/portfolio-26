# Portfolio '26 — Action plan

Build the v2 design in [`design/`](design/) ("Midnight, with a pulse" + Mochi) as a production Next.js site.

**Stack (kept from the existing project):** Next.js 14 App Router · React 18 · TypeScript · Tailwind CSS · Framer Motion.
**Added:** GSAP + ScrollTrigger (scroll scrubbing), Lenis (smooth scroll), `@anthropic-ai/sdk` (Mochi's brain).
**Deliberately not added:** Three.js / R3F (canvas 2D is enough for the hero field and lab, saves ~150 KB), MDX tooling (content is typed TS data and React — same result, zero config).

---

## Phase 0 — Foundations ✅
- [x] Move the v1 code to `legacy-v1/` (kept for reference, excluded from the build)
- [x] Fonts via `next/font/google`: Syne, Bodoni Moda (italic), Martian Mono, Nanum Pen Script — self-hosted, zero layout shift
- [x] Design tokens as CSS variables (dark + light) mapped into Tailwind (`ink`, `pearl`, `pink`, `cyan`, …)
- [x] Theme: dark default, light "cream paper", no-flash inline script, toggle with View Transitions circle wipe
- [x] Global grain, focus ring (violet), reduced-motion handling

## Phase 1 — Content layer
- [x] `lib/content/` — profile, experience, projects (+ full case studies), skills, writing, lab
- [x] Every made-up number flagged as a placeholder (`sample: true`) and marked `*` in the UI

## Phase 2 — Primitives & motion
- [x] `Reveal`, `MaskText` (line rise), `Magnetic`, `TiltCard`, custom `Cursor`, `SmoothScroll` (Lenis ↔ GSAP ticker)
- [x] UI: `Button`, `Tag`, `SectionHeader`, `HandNote`, `RingBadge`, `Marquee`, `Toast`, `CopyEmail`
- [x] `LazyMotion` + `MotionConfig reducedMotion="user"` at the root

## Phase 3 — Mochi (signature)
- [x] `<MochiSvg>` — React port of the design character: moods (idle, happy, blink, love, curious, wow, think), poses (sit, fly, peek, sleep), accessories (glasses, badge, laptop, helmet, blueprint, card, party)
- [x] `MochiProvider` — state machine: enter → greet → idle → sit (4 s) → sleep (30 s) → wake on input; blinking; looks at the cursor
- [x] Section awareness — accessory swaps as each section enters the viewport (hero glasses → experience badge → projects laptop → skills helmet → case study blueprint → contact card)
- [x] Visitor-aware tours (recruiter / developer / designer) with suggested next steps
- [x] Chat panel + `/api/mochi` — streams from Claude (`claude-opus-5-5`, low effort, server-side refusal fallback), grounded only in site content; offline fallback answers from content when no API key is set
- [x] Respect: mute/hide (remembered), `M` key to open, Esc to close, reduced-motion = static, never covers content

## Phase 4 — Home page sections
- [x] Nav (top + floating pill on scroll), Hero (canvas dot field + cursor lens, mixed-type headline, portrait pill, ring badge)
- [x] About (scroll-scrubbed statement, chapters, philosophy), Experience (rail fills with scroll)
- [x] Work (4 launch blocks with product mocks + archive), Skills (bento), Lab (live canvas experiments + easter egg), Writing, Contact + footer

## Phase 5 — Routes
- [x] `/work/[slug]` — 4 case studies (overview, problem, users, architecture, DB, decisions, results, lessons) + Mochi TL;DR + end-of-case celebration
- [x] `/writing/[slug]` — article template with reading progress, TOC and Mochi "explain simply"
- [x] `sitemap.ts`, `robots.ts`, dynamic OG image, JSON-LD (Person), per-route metadata, custom 404 (Mochi easter egg)

## Phase 6 — Quality gates
- [x] `next build` clean (types + lint)
- [x] Visual check of every page (desktop, mobile, light/dark) via headless Chrome
- [x] Performance: static pages, client JS only in islands, lazy canvas, fonts self-hosted; Lighthouse audit still to run on the deployed site
- [x] Accessibility: AA contrast, keyboard paths, focus rings, aria-live for Mochi

## Phase 7 — Launch (needs Urja)
- [ ] Add `public/Urja-Modi-Resume.pdf` and `public/portrait.jpg`
- [ ] Replace placeholder metrics and real project links (Live / GitHub)
- [ ] Set `ANTHROPIC_API_KEY` in Vercel to switch Mochi from offline answers to Claude
- [ ] Deploy to Vercel, connect domain

# Urja Modi — Portfolio '26

"Midnight, with a pulse." An editorial portfolio for an AI-focused frontend engineer, guided by **Mochi**, an AI companion drawn as a cartoon of Urja.

- Design source: [`design/`](design/) (22 SVG sheets)
- Plan and progress: [`ACTION-PLAN.md`](ACTION-PLAN.md)
- Previous version: `legacy-v1/` (excluded from the build)

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Mochi's brain (optional)

Mochi works with no setup: it answers from the site content using built-in rules.
To switch on real AI answers, copy `.env.example` to `.env.local` and add an Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

`/api/mochi` streams from Claude (`claude-opus-5-5`, low effort, server-side refusal fallback). It is grounded only in `lib/content/*` and told never to invent facts. Requests are rate limited per IP.

## Edit content

All text lives in `lib/content/`:

| File | What |
|---|---|
| `profile.ts` | Name, intro, links, story chapters, philosophy |
| `experience.ts` | Timeline cards |
| `projects.ts` | Featured projects and full case studies (figures with `sample: true` show a `*`) |
| `skills.ts` | Short skill list, in three groups |
| `writing.ts` | Articles (typed blocks; `explain` adds a Mochi tooltip) |

Mochi's tips per section live in `components/mochi/mochi-provider.tsx`.

## Before launch

1. Keep `public/Urja-Modi-Resume-Dec2026.pdf` in step with `public/urja-modi-resume-dec2026.html`.
2. Add a portrait at `public/portrait.jpg` and swap the placeholder SVGs in `components/sections/hero.tsx` and `about.tsx` (comments mark the spots).
3. Replace every sample metric (`sample: true`) with real numbers, or remove it.
4. Add real `links.live` / `links.github` per project.
5. Set `profile.siteUrl` to your domain and deploy (Vercel recommended).

## Structure

```
app/                 routes: /, /work/[slug], /writing/[slug], /api/mochi, sitemap, robots, OG image
components/
  mochi/             Mochi character (SVG), state machine provider, companion, chat
  motion/            Lenis + GSAP smooth scroll, cursor, Reveal / MaskLines / Magnetic / Tilt / ScrubWords
  sections/          Nav, Hero (+ canvas field), About, Experience, Work, Skills, Lab, Writing, Contact
  lab/               Live experiments (canvas, springs, token stream)
  case/              Case study + article client pieces (TOC, TL;DR, celebration, explain tooltip)
  ui/                Buttons, tags, headers, theme toggle, copy-email
lib/content/         all copy and data
lib/mochi/           knowledge base, persona prompt, offline answers
```

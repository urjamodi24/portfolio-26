# Portfolio and resume review

Reviewed from a tech lead's and a recruiter's point of view, on 4 Nov 2026. The site ran locally at `http://localhost:3000`, and E2E tests ran in Edge at five screen widths: 360, 390, 768, 1024 and 1440px.

**Short version:** the site is well built (clean routes, working theme toggle, accessible focus states, no runtime errors). Four things will hurt you with reviewers, in this order:

1. The Résumé button returns a 404.
2. The layout overflows on phones.
3. Three of the four featured projects show made-up metrics and have no repo or live link.
4. The fonts and the mascot make the site feel more playful than professional.

---

## Must fix before you share it

### 1. The Résumé button is broken (404)

- [ ] Both the hero "Résumé ↗" button and "Download full résumé" point to `/Urja-Modi-Resume.pdf` (`lib/content/profile.ts` line 12).
- [ ] `public/` only has `urja-modi-resume.html`. Export it to PDF (Ctrl+P → Save as PDF) and save it as `public/Urja-Modi-Resume.pdf`.

### 2. Phone layouts overflow, and content gets cut off

Measured at a 375px-wide screen:

| Page | Content width | Screen width |
|---|---|---|
| Home (Skills and Lab cards) | 438px | 375px |
| Every case study (`/work/*`) | 640px | 375px |
| Every blog post (`/writing/*`) | 572px | 375px |

Because `body` uses `overflow-x: clip`, people can't scroll sideways; the right edge of those cards and code blocks is simply hidden.

**Cause:** grid items with code blocks inside and no `min-width: 0`, so the grid columns stretch to fit the code.

**Fix (tested: brings all three pages back to exactly 375px):**

```css
/* app/globals.css */
.grid > * { min-width: 0; }
```

- [ ] Add the rule above, or `min-w-0` on the affected grid children.
- [ ] Tablet (768px) has a smaller version of the same problem in the Archive table and the Mochi bubble.
- [ ] 1024px and 1440px are clean.

### 3. The projects will hurt your credibility

- [ ] **Not real yet:** AI Conversation Coach, Financial Peace India and Folio are not on the resume. They have no live or GitHub link (`links: {}`), and their numbers are flagged `sample: true` in the data ("<300ms p95", "4.7/5 beta rating", "92% ATS match", quotes from "research participants").
- [ ] **What happens in an interview:** the first question will be "walk me through the repo". If it doesn't exist, the whole portfolio loses trust.
- [ ] **What to do:** either ship them and add the links, or move them to a "Concepts" section with no metrics.
- [ ] **Lead with Zunoy Forms instead.** It's your strongest real work and it isn't on the site at all.
- [ ] **Dead links:** the Archive rows show "Paper →", "GitHub →" and "Source →" but none of them are actual links.
- [ ] The Lab link "All experiments are open source → GitHub" goes to your profile page, not to a repo.

### 4. The portfolio and resume disagree

Pick one story:

- [ ] **Job title:** the site says "AI-focused frontend engineer", the resume says "Software Engineer | SDE-1", and your actual title is "Junior Software Developer".
- [ ] **Your Zunoy work:** the site says infinite scroll, dark mode and ApexCharts dashboards. The resume says bidirectional pagination, Kanban, Zunoy Uptime, Zunoy Forms and The Water Firm. Dark mode isn't on the resume at all.
- [ ] **Skills on the site but not on the resume:** Claude/OpenAI, Vercel AI SDK, RAG, Three.js, Storybook, Playwright, Neon/Upstash, Linear. Interviewers will ask about these.
- [ ] **The Mochi chatbot** repeats the older site version of your work (`lib/mochi/knowledge.ts`), so it needs updating too.

---

## Fonts and the "informal" feeling

### Why the text looks wide

- `tailwind.config.ts` line 38 sets **Syne** as the *body* font (`font-sans`). Syne is a wide, quirky display font made for big headlines, not paragraphs.
- The mono font, **Martian Mono**, is also very wide.
- **Too many fonts:** four families, including a handwriting font (Nanum Pen Script) and Bodoni italic. That mix is the main reason the site reads as playful.
- **Text is too small:** about 125 text elements are 10px or smaller, some down to 8px (mostly the `.label` class).

### Suggested font swap

| Role | Now | Suggested |
|---|---|---|
| Body text | Syne | Inter, Geist or IBM Plex Sans |
| Headlines | Syne + Bodoni italic | Syne for the huge hero words only, or one serif such as Instrument Serif |
| Mono | Martian Mono | JetBrains Mono or Geist Mono |
| Handwriting | Nanum Pen Script | Remove |

- [ ] Change the fonts in `app/layout.tsx` and `tailwind.config.ts`.
- [ ] Raise `.label` from 10px to at least 12px, and keep all text at 12px or above.

### Other informal signals

- [ ] **The mascot:** a dog in a VR helmet sits in the middle of the hero, and on desktop its greeting popup covers part of the headline. Keep Mochi, which is a nice differentiator, but as an opt-in "Ask Mochi" button in the corner.
- [ ] **Copy:** tone down lines like "Scroll — Mochi will follow", "find the hidden dog" and "N°00 Index — Portfolio edition 2026".
- [ ] **Placeholder portrait:** the hero pill still shows a silhouette. Use a real photo or remove it.
- [ ] **"Open to roles '27" is unclear.** If you're looking now, say "Open to frontend / SDE-1 roles".

---

## Smaller UX and accessibility issues

- [ ] **Small tap targets:** chat close "×" is 19×19px, desktop nav links are about 17px tall, and "Back to top" is 17px. Aim for at least 24px, ideally 44px.
- [ ] **Mobile menu button:** it doesn't set `aria-expanded`, so screen readers can't tell whether it's open.
- [ ] **Console warning on every page:** framer-motion `useScroll` reports that its container needs a non-static position.
- [ ] **Social preview:** `/opengraph-image` dropped the connection when requested. Check it, because it's the card shown when the link is shared on LinkedIn.

---

## E2E results that passed

- **Routes:** all 7 sub-pages (4 case studies, 3 posts) return 200.
- **Error page:** the 404 page works for unknown routes.
- **Anchors:** every `#section` link has a matching section.
- **SEO files:** `sitemap.xml` and `robots.txt` are served.
- **Mobile menu:** it opens, and the Work link scrolls to the right section.
- **Desktop navigation:** nav links scroll correctly, and clicking a case study then going Back works.
- **Theme toggle:** switches dark ↔ light and persists after a reload.
- **Mochi chat:** opens, answers a question, and closes with Escape.
- **Accessibility:** visible focus outlines, a single `h1`, no images missing alt text.
- **Reduced motion:** no errors.

---

## Resume (`public/urja-modi-resume.html`)

### Fix now

- [ ] **Placeholder links:** LinkedIn, GitHub and Portfolio still use `YOUR-USERNAME` (lines 92–94). The real ones are in `profile.ts`:
  - `https://www.linkedin.com/in/urjamodi`
  - `https://github.com/urjamodi24`
  - `https://urja-portfolio.netlify.app`
- [ ] **Dates:** "Aug 2025 – Nov 2026" reads as though you left this month. Use "Aug 2025 – Present" if you're still there.

### Improve

- [ ] **Bullets read like a feature list, not impact.** A tech lead looks for scale, what you owned, the hard part, and the outcome. For example:
  - Before: *"Implemented bidirectional pagination with a load-gap action, plus sorting, filtering, breadcrumbs…"*
  - After: *"Built bidirectional pagination with gap-loading for bug lists of [N]+ items, keeping scroll position stable while [X]."*
  - Use real numbers only: users, forms created, items, load time, defects fixed.
- [ ] **Too much Zunoy detail:** about 10 bullets across 4 sub-products. Cut to the 5–6 strongest. Zunoy Forms (no-code builder, conditional logic, versioning, partial responses) is the headline, so put it first.
- [ ] **Summary:** it's generic ("Interested in building reliable, maintainable software…"). Make it two sharp, specific lines, or drop it.
- [ ] **Weak skills:** Kubernetes, Helm and "AWS Services" will be asked about. Keep them only if you can talk about real use, and name the specific services (EC2, S3, Lambda…).
- [ ] **Projects:** add GitHub links to Job Portal and Sensitive Data Detection Tool.
- [ ] **Research paper:** add the year and a DOI or link for the ENASE paper. It's your best differentiator.
- [ ] **Filler wording:** cut phrases like "collaborated with cross-functional teams" and "contributed from the early development stages".
- [ ] **Certifications:** HackerRank Intermediate and Jira Fundamentals add little for an SDE role. Consider dropping them.
- [ ] **Layout:** fine. It's single-column, clean, and parses well in applicant tracking systems.

---

## Suggested order of work

1. Add the resume PDF and fix the placeholder links and dates (about 10 minutes).
2. Add the `min-width: 0` overflow fix (about 2 minutes).
3. Swap the fonts and raise the minimum text size.
4. Decide how to handle the concept projects: ship them, or relabel them as concepts.
5. Rewrite the Zunoy section and add a Zunoy Forms case study.
6. Align the job title, skills and the Mochi chatbot's knowledge with the resume.
7. Move Mochi to the corner, tone down the copy, and add a real photo.

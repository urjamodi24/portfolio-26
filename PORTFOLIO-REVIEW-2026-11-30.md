# Portfolio review: 30 Nov 2026

Reviewed as a recruiter and as a tech lead would. The production build (`npm run build` + `next start`) was tested end to end in Edge with Playwright, and Lighthouse was run on the mobile setting.

---

## Honest answer: will this get you a job?

**Not as it stands, but it's close.** The engineering is good: the site builds cleanly, has no console errors, works at every screen width, and scores 100 on SEO and best practices. Three problems would cost you the interview:

1. **The link on your résumé and LinkedIn opens your old site.** `https://urja-portfolio.netlify.app` serves the old Angular portfolio (page title "AngularPortfolio"). Nobody is seeing this new site.
2. **Three of the four featured projects look made up.** AI Conversation Coach, Financial Peace India and Folio have no repo or live link, show "Live beta" or "Prototype", use invented numbers (`<300ms`, `4.7/5 beta rating`, `92% ATS match`) and quote "research participants". The page also says *"\* Sample metrics — placeholders until real numbers are in"*. A tech lead's first question is "show me the repo". If none exists, they stop trusting the real Zunoy work too.
3. **The embedded résumé still has `YOUR-USERNAME` links** and the date "Aug 2025 – Nov 2026", which suggests you left this month.

Fix those three and the site becomes a real advantage for an SDE-1 or frontend role in Bengaluru. Your real story is strong: production SaaS at Perisync, a full-stack internship at a company acquired by boAt, and a published ENASE paper.

---

## 1. Broken or not working

| # | Issue | Where | Fix |
|---|---|---|---|
| 1 | Live site is the old Angular portfolio | Netlify | Deploy this Next.js app to `urja-portfolio.netlify.app`, or to Vercel and update `profile.siteUrl` |
| 2 | Résumé links are `YOUR-USERNAME` / `YOUR-PORTFOLIO` | `public/urja-modi-resume.html:92-94` | `linkedin.com/in/urjamodi`, `github.com/urjamodi24`, your live URL |
| 3 | Résumé date "Aug 2025 – Nov 2026" | `public/urja-modi-resume.html:116` | "Aug 2025 – Present" |
| 4 | No real PDF; "Download PDF" opens a print dialog, which is unreliable on phones | `resume-embed.tsx:75` | Add `public/Urja-Modi-Resume.pdf` and make the button a `download` link |
| 5 | Archive "Paper →", "GitHub →", "Source →" look like links but are plain text (4 of 4) | `projects.ts:330-335`, `work.tsx:117` | Add real URLs and render them as `<a>` |
| 6 | Lab says "All experiments are open source → GitHub" but links to your profile, not a repo | `lab.tsx:77` | Link the repo, or remove the claim |
| 7 | `/opengraph-image` (LinkedIn preview card) drops the connection locally | `app/opengraph-image.tsx` | Known Next 14 + Windows issue. Check it after deploying with LinkedIn Post Inspector |
| 8 | Mochi's rate limit is in memory, so it resets on every serverless cold start on Netlify or Vercel | `app/api/mochi/route.ts:16` | Use Upstash or Netlify Blobs, or keep Mochi offline-only |
| 9 | Mochi uses `claude-opus-5-5`, the most expensive model, for a portfolio FAQ | `route.ts:84` | Use `claude-haiku-5-5`: faster replies and much lower cost |

## 2. Incorrect or missing data

| What the site says | Problem |
|---|---|
| "Products, launched." (Work heading) | Only 1 of the 4 featured products is launched |
| AI Coach status "Live beta", team "Solo build", 8 weeks | No link. A "live beta" without a URL is a red flag |
| Quotes from an "Interview participant, 24" and a "Research participant, 31, Bengaluru" | Present invented user research as real |
| Metrics marked `sample: true` (`<300ms`, `−41%`, `98 Lighthouse`, `4.7/5`, `3 min`, `×3`, `92%`) | Placeholder numbers shown to visitors |
| Skills: Claude/OpenAI, Vercel AI SDK, RAG, Three.js, Neon/Upstash, Kubernetes, Helm, Storybook, Playwright, Linear | Most aren't on your résumé. Expect to be asked about every one |
| Blog posts (Streaming LLM, AI loading states, infinite scroll) dated Aug–Oct 2026 | Keep them only if you wrote them and can discuss them for 10 minutes. They read as AI-generated |
| "Replies within 24h" | Fine if true |
| Hero tagline "I craft products that THINK" | Leans toward AI products. Your real work is SaaS and frontend |
| **Missing:** Zunoy Forms case study | Your strongest real work (no-code builder, conditional logic, versioning, partial responses, embeds) has no case study |
| **Missing:** GitHub links for Job Portal and the Sensitive Data tool, and a DOI or link for the ENASE paper | These are the most verifiable proof you have |
| **Missing:** any real numbers from Perisync | Add them: forms built, monitors, bugs handled, load-time improvements |

## 3. What isn't needed (cut it or move it down the page)

- **Two of the three concept projects.** Keep at most one, and label it "Concept, in progress" with no metrics.
- **The Lab section: 5 canvas/animation demos, 2,748px tall.** Recruiters don't open these, and it's the heaviest part of the page. Keep 1–2, or move it to `/lab`.
- **The "Engineering philosophy" cards** ("AI should feel like craft") add length and no evidence.
- **The custom cursor, the full-page grain overlay, and Lenis smooth scrolling.** They cost speed and add nothing for a hiring manager.
- **Page length:** the home page is **23,820px, about 28 phone screens**. Aim for about 12–15.
- On the résumé: the HackerRank and Jira certificates, plus Kubernetes, Helm and "AWS Services" unless you can talk about real use.

---

## 4. Speed (you asked for faster loading)

### Measured (production build)

| Metric | Phone (Lighthouse) | Desktop (measured) | Target |
|---|---|---|---|
| Performance score | **56 / 100** | – | 90+ |
| First Contentful Paint | 2.4 s | 0.3 s | < 1.8 s |
| **Largest Contentful Paint** | **4.2 s** (6.1 s on slow 4G) | 2.4 s | < 2.5 s |
| **Total Blocking Time** | **1,380 ms** | 42 ms | < 200 ms |
| Layout shift | 0 | 0 | < 0.1 ✅ |
| Main-thread work | Style/Layout **4.6 s**, Script 2.9 s | – | – |
| Data transferred | 486 KB (JS 166 KB, fonts 215 KB) | – | – |
| DOM size | 1,581 elements | – | < 800 |

Case-study and blog pages are fast (LCP about 0.8 s on a phone). **The problem is the home page.**

### Why the home page is slow, and the fixes (biggest gain first)

1. **The largest text starts invisible and waits for JavaScript.** The intro paragraph (the LCP element) fades in after an `0.8s` delay, and the headline starts at `y: 110%`. LCP can't happen until React loads *and* the animation runs.
   **Fix:** render the hero visible on the server and animate only a small transform, or remove the delays in `hero.tsx:61-79` and `MaskLines onLoad`. *Expected: LCP about 4.2 s → under 2 s.*
2. **Huge blurred blobs:** `blur-[120px]` to `blur-[150px]` on 600–1100px circles (`hero.tsx:16-18`, `lab.tsx:38`, `contact.tsx:17`). Blur filters this large are very expensive to paint on phones, and they're the main cause of the 4.6 s of style and layout work.
   **Fix:** replace each with a `radial-gradient(...)` background. It looks the same at almost no cost.
3. **The full-screen `.grain` overlay with `mix-blend-mode: overlay`** (`globals.css:199`) forces the whole page to re-composite on every scroll frame.
   **Fix:** remove it, or drop the blend mode and keep a static, low-opacity PNG.
4. **ScrubWords** (`primitives.tsx:120`) creates one animated `<span>` with its own scroll listener for *every word* of the About statement. That adds DOM nodes and per-scroll work, and the words start at 16% opacity, which fails the contrast check.
   **Fix:** use plain text, or one CSS `animation-timeline: view()`.
5. **Too much runs on the client:** the hero, the Lab, every `Reveal`/`Tilt`/`MaskLines`, the cursor `requestAnimationFrame` loop, the hero canvas, and Mochi.
   **Fix:** make `Hero` a server component with a small client island, remove `Cursor` on touch devices (or entirely), and load the Lab only when it scrolls into view (`IntersectionObserver` → `dynamic()`).
6. **The résumé iframe loads on first paint.** **Fix:** add `loading="lazy"` to the `<iframe>` in `resume-embed.tsx:87`.
7. **Fonts: 215 KB.** **Fix:** drop Inter Tight and use Inter at weight 800 for display; load JetBrains Mono with `preload: false` and only the weights you use. *Saves about 80–120 KB.*
8. **Cut page length** (section 3). Fewer sections means less DOM, JS and paint.

Doing 1–3 alone should move the mobile score from 56 to about 80+. Doing all eight should reach 90+.

---

## 5. Accessibility (Lighthouse 93)

- 96 text elements are smaller than 12px (mostly `.label`). Raise them to at least 12px.
- `aria-label` on plain `<span>`s (skill level dots, `skills.tsx:11`, and the tools marquee `skills.tsx:80`) isn't allowed. Use `role="img"` with the label, or visually hidden text.
- ScrubWords text at 16% opacity fails contrast (see 4.4).

---

## 6. E2E test results

**119 checks: 108 passed, 11 failed** (one failure was a false alarm and is counted as a pass below).

| Area | Result |
|---|---|
| Routes: 8 pages, sitemap, robots, icon, résumé HTML, 2× 404 | ✅ 14/15 (OG image ❌, see 1.7) |
| No horizontal overflow at 360 / 390 / 768 / 1024 / 1440px × 8 pages | ✅ 40/40 |
| No console errors or warnings, no failed requests (390 + 1440px × 8 pages) | ✅ 32/32 |
| Nav links (About, Experience, Work, Lab, Writing, Contact) scroll to the right section | ✅ 6/6 |
| Hero "Résumé" goes to the embedded résumé; "Show full résumé" expands it | ✅ |
| Theme switch persists after a reload | ✅ |
| Mochi chat (UI + API, bad input returns 400) | ✅ (answered in offline mode, about 2 s) |
| Case study opens, and browser Back returns home | ✅ |
| Mobile menu: `aria-expanded`, Work link scrolls | ✅ |
| One `h1`, all images have alt text, GitHub profile reachable | ✅ |
| Résumé: placeholder links, "Nov 2026", no PDF | ❌ ❌ ❌ |
| Archive links, project links, sample metrics, Lab GitHub link | ❌ ❌ ❌ ❌ |
| Text ≥ 12px; page length < 15 phone screens | ❌ ❌ |
| Skip link is 32×16 | ⚠️ Only visible on keyboard focus, so it's fine |

The test scripts (`e2e.mjs`, `perf.mjs`) can be added to the repo as a `tests/` folder. Committed Playwright tests are a good interview talking point.

---

## 7. Suggested order of work

1. **Today (30 min):** fix the résumé links and date, add the PDF, and **deploy this site** to your live URL.
2. **Today (1 hr):** speed fixes 1–3 and 6 (hero visible on load, gradients instead of blur, remove grain, lazy-load the iframe).
3. **This week:** replace the concept projects with a **Zunoy Forms case study**. Keep at most one concept, labelled honestly. Remove every `sample: true` metric.
4. **This week:** add the real GitHub, DOI and demo links; align skills with the résumé; cut the Lab to 1–2 demos.
5. **Then:** font cleanup, ≥12px text, the aria fixes, Haiku for Mochi, and a shared rate limiter.

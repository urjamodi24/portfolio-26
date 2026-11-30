# UI test report: themes, accents and responsiveness

Tested 4 Nov 2026 on the local dev server (`localhost:3000`) with Playwright in Edge.

## What was tested

| Area | Coverage |
|---|---|
| Themes × accents | All 18 combinations (Dark, Light, Formal × Theme default, Pink, Blue, Teal, Violet, Amber), switched through the real theme menu |
| Screen widths | 360, 390, 768, 1024, 1440px |
| Pages | Home (every section), 4 case studies, 3 blog posts, 404 page |
| Visual pass | Screenshots of 9 sections × 3 themes × 2 widths (54 shots) |
| Colour contrast | Text and accent colour pairs checked against accessibility minimums (WCAG AA) in every combination |
| Behaviour | Menu open/close (Escape, outside click), theme persistence after reload, résumé embed expand/collapse, mobile menu, Mochi chat, keyboard focus, reduced motion |

**Final result:** no console errors, no horizontal overflow at any width, every colour pair passes, and all internal links return 200.

---

## Bugs found and fixed

| # | Bug | Where | Fix |
|---|---|---|---|
| 1 | Hero background ended in a hard visible edge, leaving a band above the next section | Hero | The background now fades out over the bottom third |
| 2 | Large empty gaps between sections (about 320px) | All sections | Section padding cut from 160px to 96px; gaps are now about 190px on desktop and 128px on mobile |
| 3 | Big empty area after "Download full résumé" | Experience | Replaced by the embedded résumé |
| 4 | Placeholder silhouette in the hero pill | Hero | Replaced with an animated `</>` code mark in the accent colour |
| 5 | Placeholder portrait card | About | Replaced with an "At a glance" card: role, target roles, education, research, core stack, résumé link |
| 6 | Accent words used a condensed italic serif that read as informal | Site-wide | Switched to a light weight of Inter Tight; Formal no longer needs its own upright override |
| 7 | Résumé button and links went to a missing PDF (404) | Hero, Contact, Mochi | All now go to the embedded résumé (`/#resume`) |
| 8 | Résumé embed didn't size itself and was cut off at 1200px when the iframe loaded before React was ready | Résumé embed | Handles an already-loaded iframe, sizes to the content (1708px on desktop), no inner scrollbar |
| 9 | Bottoms of letters (g, y, p) clipped in big headings, e.g. "something together." | Heading animation | The reveal mask now leaves room for descenders, sized to the heading's own font |
| 10 | Small grey labels below contrast minimum: 3.5:1 in Dark, 4.2:1 in Light | Labels everywhere | `--subtle` adjusted to 5.2:1 in Dark and Light |
| 11 | Cyan (3.3:1) and teal (2.9:1) text unreadable on the Light background | Light theme | Darker cyan and teal for Light, now 4.9:1 and 4.7:1 |
| 12 | Amber accent unreadable in Light: big words and button text 2.8:1 | Light + Amber | Darker amber variant, now 4.4:1 (big text) and 6.1:1 (small text) |
| 13 | Formal magenta just under the minimum (4.45:1) | Formal | Lightened, now 5.3:1 |
| 14 | Floating Mochi covered "Back to top" and the clock at the end of the page | Footer | Extra space at the bottom of the footer |
| 15 | Six accent dots wrapped onto two rows in the theme menu | Theme menu | Dots resized to fit one row |
| 16 | No Experience tab, so "About" stayed highlighted while reading Experience | Nav | Experience tab added; tab order now matches the page |

---

## Still open (not fixed)

| # | Issue | Severity | Notes |
|---|---|---|---|
| A | The embedded résumé shows **`YOUR-USERNAME` links** and **"Aug 2025 – Nov 2026"** | **High** | This is your resume content, which you asked me not to touch. Visitors can now see it on the home page, so update it before you share the site. |
| B | "Download PDF" opens the browser's print dialog | Low | The visitor has to choose "Save as PDF". When your PDF is ready, drop it in `public/` and I can switch the button to a direct download. |
| C | Link-preview image (`/opengraph-image`) fails locally | Low | A bug in Next 14.2 on Windows; it works on Linux hosts such as Netlify. Check it once deployed with LinkedIn Post Inspector. |
| D | On phones, the floating Mochi button briefly covers content in the bottom-right corner while scrolling | Low | Expected for any floating button. A smaller button or hiding it while scrolling down would reduce it. |
| E | Mochi's drawing uses fixed pink colours, so it doesn't follow the Formal theme or accent colour | Low | Cosmetic. It could take the accent colour. |
| F | Three concept projects still show placeholder metrics marked with an asterisk | Medium | From the first review. Replace with real numbers or remove them once the projects are final. |
| G | Archive rows show "Paper →", "GitHub →" and "Source →" but they aren't links | Medium | Add the real URLs in `lib/content/projects.ts` → `archive`. |
| H | The skip link is 32×16px | Very low | It's only visible when focused with the keyboard, so this is fine. |

---

## Suggestions to make the site stronger

### Content (biggest impact for SDE, full-stack and frontend roles)
1. **Add a Zunoy Forms case study.** It's your strongest real work (no-code builder, conditional logic, versioning, partial responses, embeds) and currently only appears in the Experience card.
2. **Use real numbers wherever you have them**: forms created, monitors, bugs handled, load time, how many people use it. One true number beats three adjectives.
3. **Link everything that exists**: the GitHub repos for Job Portal and the Sensitive Data tool, the ENASE paper (DOI), and any live demos.
4. **Reconsider the headline.** "I craft products that THINK" is memorable but leans toward AI. For full-stack roles, something like *"I build products that **work**."* or *"Full-stack products, **shipped**."* says what you do faster.
5. **Mark the concept projects honestly.** Add a small "Concept" or "In progress" tag on AI Coach, Financial Peace and Folio until they ship, so a tech lead never asks for a repo that isn't there.

### Design and UX
6. **Consider making Formal the default theme** while job hunting. Recruiters rarely switch themes, so the default is what they see.
7. **Add a "Back to top" button** that appears after scrolling. The page is long now that the résumé is embedded.
8. **Add a short "Hiring?" strip** under the hero with email, résumé and LinkedIn in one row, so a recruiter can act in five seconds.
9. **Shorten the Lab section on phones.** Five canvas demos are heavy on mobile; show two with a "See all" link.
10. **Add a real favicon and Apple touch icon** in your accent colour, if you don't have them yet.

### Technical
11. **Run a Lighthouse check on the deployed site** (performance, accessibility, SEO) and fix anything below 90. It's a good talking point in interviews.
12. **Add a few Playwright tests to the repo** (nav, theme switch, résumé embed, no overflow at 375px). They show testing skill, and the scripts used for this report are a good starting point.
13. **Upgrade Next.js 14.2 → 15.** This fixes the local link-preview image bug and keeps the stack current, which interviewers notice.
14. **Add analytics** (Vercel Analytics, Plausible or Umami) to see whether recruiters reach the résumé and which projects they open.
15. **Rate-limit Mochi's API route** before going live, so the Claude API key can't be abused.

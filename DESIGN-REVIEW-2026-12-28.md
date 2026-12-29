# Portfolio design review: 28 Dec 2026

Visual design, theme and styling only, from the point of view of a senior UI/UX engineer.

**How it was reviewed:** a clean production build of the current working tree, in Chrome. The full home page was viewed at 1440px (dark and light) and 390px (dark). The Formal theme was checked on the first two screens, and the Chalkline case study on its first four. Animations, hover states and other widths were not reviewed.

## Verdict: 7/10

The hero is strong and memorable, and the site clearly has a system behind it. But every section shouts at the same volume, there are too many accent colours, and your best work appears too late. It needs editing, not a redesign.

| Area | Score | Why |
|---|---|---|
| First impression (hero) | 8.5 | Bold, confident, clear calls to action |
| Typography | 7.5 | Great light/heavy contrast, but overused, and small text is too small |
| Colour and theme | 6 | Good base palette, too many accents |
| Layout and spacing | 6.5 | Clean grid, large dead areas, too many similar cards |
| Hierarchy and story | 5.5 | Projects start about 6.5 screens down |
| Project presentation | 7 | Polished frames, but illustrations instead of real screens |
| Mobile | 6 | Tidy, but very long, and the résumé preview is cut off |
| Case study page | 8 | The calmest, best-structured page on the site |

## What works (keep it)

1. **The hero.** The light "I craft" against the heavy "PRODUCTS" is distinctive, and role, location and actions are all visible without scrolling.
2. **The warm dark palette.** Off-black with cream text feels more considered than pure black and white.
3. **Light mode is properly designed.** The cream paper look is not just inverted colours.
4. **Consistent parts.** Section headers, pills, cards and buttons clearly belong together.
5. **The project rows.** Alternating sides, one colour per project, and facts that are easy to scan.
6. **The case study layout.** Sticky contents, short sections and good line lengths.

## What I don't like

### High impact

1. **Your work is buried.** On desktop, Work starts at 5,798px, about 6.5 screens down. On mobile it starts at 9,197px, about 11 screens down. About, philosophy cards, Experience and a full résumé all come first.
2. **Too many accent colours.** Pink, neon, magenta, violet, lavender, royal, cyan and aqua all appear on the home page. When everything is highlighted, pink stops meaning "important". It also pushes the look towards a generic neon developer theme.
3. **The same headline trick everywhere.** Heavy caps plus a light pink word is used in the hero, Experience, Résumé, Work, Skills, Lab and Contact. It is striking once and a formula by the fourth time.
4. **Project images are illustrations, not real screens.** They are well drawn, but a hiring manager wants to see the actual product. All three also share the same dark window style, so the projects blur together.
5. **The résumé is embedded in the middle of the page.** A white Word-style document breaks the design and repeats Experience directly above it. **On mobile it is cut off on the right with no way to scroll sideways.**
6. **The page is too long on mobile.** 21,478px, about 25 screens. Skills alone takes about 4.5 screens.

### Medium impact

7. **Small labels are hard to read.** More than 80 mono, uppercase 12px labels in grey. They pass contrast, but useful facts are set in the least readable style.
8. **Too many text sizes.** 38 different font sizes on the desktop home page, including 14, 14.5, 15 and 15.5px side by side.
9. **Skill dots say very little.** About 40 skills with self-rated dots. They are subjective, take a lot of space, and low scores (Kubernetes, Helm, Three.js) advertise weak spots.
10. **Large empty areas.** Big gaps between sections look unfinished rather than spacious, for example after the philosophy cards and before Experience. The right half of the Experience heading is also empty.
11. **Card overload.** 20 rounded, bordered, dark cards of nearly the same style, so nothing stands out.
12. **Older roles look disabled.** Kaha and PES are at 80% opacity. That is real experience, so don't fade it.
13. **Three themes plus five accents is too much choice.** It triples the design checking and weakens your identity.

### Bugs and polish

14. **Light mode pink is too faint for small text.** 3.6:1 contrast on cream; small text needs 4.5:1. A darker `--pink-text` (5.64:1) exists in `globals.css` but **no component uses it**. Pink buttons with cream text have the same 3.6:1 problem.
15. **The spinning hero badge overlaps itself.** The text is longer than the circle, so it reads "ROLESOPEN". It also repeats the "Open to SDE roles" pill in the nav.
16. **A decorative glow makes the page 128px too wide.** It is the `-right-32` glow in `lab.tsx`. In phone emulation the layout became 518px wide instead of 390px, which can misplace fixed elements such as the nav.
17. **Wrong section number.** The tools strip in Skills says N°06, the same number as Contact.
18. **Leftover Mochi content.** The footer describes an AI guide that is switched off, in text that is almost invisible (1.71:1).
19. **"GitHub · soon" and "Paper · soon"** appear on three of the four archive rows and look unfinished.
20. **The floating nav covers content** and is see-through enough for headings to show behind it.

## How to improve it

### Do first (small changes)

| # | Change | Where |
|---|---|---|
| 1 | Use `text-pink-text` for small pink text, and a darker pink behind button text in light mode | `globals.css`, components using `text-pink` |
| 2 | Replace the embedded résumé with one row: "View" and "Download PDF" | `resume-embed.tsx` |
| 3 | Contain the Lab glow by wrapping it in a full-size `absolute inset-0 overflow-hidden` layer | `lab.tsx` |
| 4 | Remove the ring badge, or say the phrase once around the circle | `hero.tsx` |
| 5 | Remove the Mochi footer line, fix N°06, and hide "soon" until links exist | `contact.tsx`, `skills.tsx`, `work.tsx` |
| 6 | Remove the 80% opacity on older roles | `experience.tsx` |
| 7 | Make the floating nav background nearly solid (95%) | `nav.tsx` |

### Do next (biggest visual gain)

1. **Reorder the page:** Hero → Work → Experience → About → Skills → Contact. Work should start on the second screen.
2. **Cut the colours to pink plus one support colour (cyan).** Keep a separate colour per project only inside that project's own row. Everything else goes neutral.
3. **Save the two-weight headline for the hero and Contact.** Give other sections a calmer heading of about 48–64px, on one line.
4. **Show real screenshots.** Use one strong image per project, or a short silent clip of Chalkline's replay. Keep the frame and vary the crop.
5. **Turn Skills into one compact block.** Three rows (Frontend, Backend, Tools) with about 15 skills in total and no dots.
6. **Trim About.** Keep the big statement and the profile card. Drop the philosophy cards, or keep only the best line.
7. **Move the Lab to its own page,** or keep the best one or two experiments.

### Then tidy the system

- **Type scale:** about 8 sizes, for example 13, 15, 17, 22, 32, 48, 72 and the hero size.
- **Labels:** 13px minimum. Use mono caps only for section numbers and dates.
- **Spacing:** one section gap, about 96px on desktop and 64px on mobile.
- **Cards:** use them only for things people can click or compare. Use plain rows and dividers elsewhere.
- **Themes:** dark and light only. Drop Formal and the accent picker.

**Target:** about 8 desktop screens and 12 mobile screens, with Work visible after one scroll.

## If you only do three things

1. Move Work directly under the hero.
2. Replace the illustrations with real product screenshots.
3. Cut the accents to pink plus one other colour.

# Portfolio '26: design v2, "Midnight, with a pulse"

An editorial, product-minded portfolio for an AI-focused frontend engineer. Mochi, a robot shiba AI guide, appears throughout.

Open any `.svg` in a browser. Fonts load from Google Fonts. The first version is kept in [`archive-v1/`](archive-v1/).

## Identity at a glance

| | |
|---|---|
| **Type** | **Syne** (wide ExtraBold caps for statements, UI) · **Bodoni Moda** italic (the editorial voice, numerals) · **Martian Mono** (labels, code) · **Nanum Pen Script** (Mochi's handwritten notes, max one per screen) |
| **Primary** | Matte black `#0E0D10` · Deep black `#070608` · Charcoal `#151318` · Hot pink `#FF2E88` · Deep rose `#C2185B` |
| **Secondary (each has a job)** | Electric cyan `#19E3FF` = Mochi / AI · Aqua `#5FF5D6` = live / success · Violet `#A57BFF` = focus · Electric purple, Magenta, Neon pink, Royal blue, Indigo for categories and expression |
| **Supporting** | Warm cream `#F6EFE6` (light mode) · Soft beige · Pearl `#F7F1EA` (text) · Lavender · Soft gray |
| **Signature** | Mochi: welcomes visitors, plans a tour by visitor type (recruiter / developer / designer), summarises case studies, explains concepts simply, and changes accessories per section |

## Sheets

| # | File | Contents |
|---|------|----------|
| 00 | `00-cover.svg` | Concept and index |
| 01 | `01-color-palette.svg` | Primary, secondary and supporting palettes, interactive roles, WCAG contrast, usage ratio |
| 02 | `02-typography.svg` | Four families and six signature typesetting techniques (lockup, outline echo, inline object, big numerals, ring + vertical folio, Mochi's margin notes), plus the type scale |
| 03 | `03-spacing-grid.svg` | Spacing, 12/8/4-column grids, intentional asymmetry, radii, elevation |
| 04 | `04-components.svg` | Buttons (Mochi sits on the CTA), nav, category tags, Mochi chat and bubbles, cards, toast, cursor states |
| 05 | `05-home-hero-dark.svg` | "I craft PRODUCTS that THINK." Mochi sits on the type and asks who's visiting |
| 06 | `06-about-story.svg` | Scroll-scrubbed mixed-type statement, duotone portrait with Mochi peeking, chapters, philosophy |
| 07 | `07-experience-timeline.svg` | Timeline rail; Mochi wears the developer badge |
| 08 | `08-projects-showcase.svg` | Four project launches in their own colors; Mochi wears the helmet (AI) and carries the laptop (Zunoy) |
| 09 | `09-case-study-ai-coach.svg` | Full case study, Mochi's TL;DR panel with an audience switch, blueprints at the architecture section, a celebration at the end |
| 10 | `10-skills-bento.svg` | Category-colored bento with honest skill levels |
| 11 | `11-playground-lab.svg` | Experiments, plus easter egg #1 |
| 12 | `12-blog-writing.svg` | Writing index and article template with Mochi's "explain simply" tooltip |
| 13 | `13-contact-footer.svg` | "LET'S BUILD something together." Mochi holds the invitation card |
| 14 | `14-light-mode.svg` | Cream-paper theme; Mochi puts on sunglasses |
| 15 | `15-mobile-screens.svg` | Five mobile screens; Mochi becomes a dock button |
| 16 | `16-wireframes.svg` | Lo-fi structure and content priority |
| 17 | `17-sitemap-ia.svg` | Routes and rendering strategy, including `/api/mochi` |
| 18 | `18-motion-specs.svg` | Easing and duration tokens, interaction specs, Mochi motion, reduced-motion rules |
| 19 | `19-architecture.svg` | Folder structure (including `components/mochi/`), RSC islands, Framer Motion + GSAP + Lenis plan, performance/SEO/a11y, data flow |
| 20 | `20-mochi-character.svg` | Character sheet: anatomy, identity, palette, 7 expressions, 7 accessories, 4 poses, voice |
| 21 | `21-mochi-behaviour.svg` | State machine, visitor-aware tours, delight interactions, how it's built, persona prompt |

## Before building

- Metrics marked `*` are **placeholders**. Replace them with real numbers.
- The portrait and product UIs are mockups. Swap in a real photo and screenshots.
- Mochi is drawn here as SVG. For production, rebuild the character in Rive (state machine) and keep the SVG as the fallback.

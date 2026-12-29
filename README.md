# Lowkeydevs

Editorial single-page website for **Lowkeydevs**, built with Astro, TypeScript, modern handwritten CSS, GSAP (+ ScrollTrigger), Lenis, and self-hosted Onest typography.

## Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run check
npm run build
npm run preview
```

## Where to Edit Content

All editable content lives in one central file:

- [`src/config/site.ts`](src/config/site.ts)
  - **Placeholder email address**: replace `SITE_CONFIG.contactEmail` (`hello@lowkeydevs.com`). Every `mailto:` button in navigation, hero, pricing, and footer reads from this single value.
  - **Social profile links**: set `url` for `instagram`, `x`, and `linkedin` in `SITE_CONFIG.socials`. Leave empty (`""`) until live; unset icons display cleanly without broken links.
  - **Portfolio items**: update `WORK_CONTENT.projects` (titles, descriptions, solid placeholder colors, optional `href`).
  - **Pricing packages**: edit `PRICING_CONTENT.plans` (prices, descriptions, feature bullets, email subjects).
  - **Testimonials**: replace the placeholder quotes in `TESTIMONIALS_CONTENT.items`.
  - **FAQ items**: update `FAQ_CONTENT.items`.

## Photographic Assets (`src/assets/`)

Images are optimized automatically to AVIF and WebP by Astro Image during build:

| File | Purpose | Aspect |
| --- | --- | --- |
| `hero-desktop.jpg` | Desktop full-bleed hero | 16:9 |
| `hero-mobile.jpg` | Art-directed portrait mobile hero | 9:16 |
| `service-design.jpg` | Design & branding backdrop | 1:1 |
| `service-dev.jpg` | Web development backdrop | 1:1 |
| `service-software.jpg` | Custom software backdrop | 1:1 |
| `how-we-work.jpg` | How we work studio desk close-up | 16:9 |
| `pricing-featured.jpg` | Featured middle pricing card backdrop | 3:4 |
| `cta-landscape.jpg` | Final CTA and footer landscape | 16:9 |

`hero-mobile.jpg` and `service-dev.jpg` were composed via `sharp` from the generated session photographs so they match the exact evening film grading; if you later want freshly generated stand-alone frames, drop replacement files with the same names into `src/assets/` and rebuild.

### Optional Regeneration Prompts

- **Mobile Hero (`hero-mobile.jpg`, 9:16)**:
  "Vertical portrait 35mm analogue film photograph (Kodak Vision3 500T) of an expansive minimalist dark studio viewed from behind a solitary anonymous developer centered at a slim dark desk in the lower third (66–82% down from top), floor-to-ceiling windows overlooking misty burgundy mountain silhouettes and a narrow warm amber horizon (#D58C65). Vintage matte-dark desk lamp on left, dark laptop on right, dark reflective floor below. Upper 55–58% completely calm dark charcoal-burgundy clouds for centered ivory headline typography. No text, no neon, no RGB."
- **Web Development Service Backdrop (`service-dev.jpg`, 1:1)**:
  "Square 35mm analogue film twilight photograph looking through a dark rocky canyon / mountain gorge opening toward a narrow warm glowing amber sunset horizon (#D58C65), deep charcoal (#0D0B0C) and muted dark burgundy (#351D25) rock walls, soft dusty-rose mist (#B78280), dark wet rocky floor catching faint warm reflections. Low-key, quiet, subtle film grain, zero text, zero people."

## Key Project Files

- `src/styles/tokens.css`: After Hours palette, fluid type scale, spacing, radii, easings.
- `src/styles/base.css`: Reset, typography primitives, film grain overlay, button system, reduced-motion overrides.
- `src/styles/components.css`: Section layout and responsive rules from 320px to 1920px+.
- `src/scripts/motion.ts`: Lenis smooth scroll, GSAP hero entrance, ScrollTrigger reveals, service micro-interactions, accessible mobile drawer, testimonial carousel, FAQ accordion.
- `src/pages/404.astro`: Custom 404 page.

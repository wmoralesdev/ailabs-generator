# ailabs design system — quick reference

Theme in this repo is aligned with **ailabs-web** (`src/styles.css`, `components.json`).

## Semantic tokens (light `:root`)

| Token | Typical use |
|-------|-------------|
| `--background` | Page background |
| `--foreground` | Body text |
| `--primary` | **#8B7BC7** — brand accent, CTAs |
| `--primary-foreground` | Text on primary |
| `--muted` / `--muted-foreground` | Subtle surfaces / secondary text |
| `--border` / `--input` | Borders, inputs |
| `--ring` | **#A78BFA** — focus rings |
| `--destructive` | Danger actions |
| `--radius` | **0.625rem** base corner radius |

Dark mode: `.dark` class on an ancestor (e.g. `<html class="dark">`) swaps the same variable names to dark values.

## Fonts (Google Fonts)

Load in root document `head` (see `src/routes/__root.tsx`):

- **Inter** — 300–600 weights (`font-sans`)
- **Space Grotesk** — 300–700 weights (`font-display`, headings)

```txt
https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap
```

## Utilities (global CSS)

| Class | Behavior |
|-------|----------|
| `.section-spacing` | `py-16 md:py-20` |
| `.glass` | Frosted panel |
| `.bg-grid-pattern` | Subtle grid background |
| `.animate-marquee` / `.animate-marquee-reverse` | Horizontal marquee |
| `.hero-top-fade` | Top gradient fade |
| `.bg-join-cta-gradient` | Purple radial (brand) |

## File index — ailabs-web (read-only reference)

| Area | Path |
|------|------|
| Global CSS | `ailabs-web/src/styles.css` |
| shadcn config | `ailabs-web/components.json` |
| `cn` | `ailabs-web/src/lib/utils.ts` |
| Button | `ailabs-web/src/components/ui/button.tsx` |
| Brand | `ailabs-web/src/components/brand-text.tsx` |
| Lockup SVG | `ailabs-web/src/components/ui/ailabs-lockup.tsx` |
| Section header | `ailabs-web/src/components/section-header.tsx` |
| Site header | `ailabs-web/src/components/site-header.tsx` |
| Site footer | `ailabs-web/src/components/site-footer.tsx` |
| Design system UI | `ailabs-web/src/components/design-system/design-system-page.tsx` |
| Design system route | `ailabs-web/src/routes/design-system.tsx` |

## File index — ailabs-generator (this repo)

| Area | Path |
|------|------|
| Global CSS | `src/styles.css` |
| shadcn config | `components.json` |
| `cn` | `src/lib/utils.ts` |
| Button | `src/components/ui/button.tsx` |
| Root shell + font links | `src/routes/__root.tsx` |
| Brand copy helper | `src/components/brand-text.tsx` |
| Home hero | `src/components/sections/hero-section.tsx` + `src/content/hero-content.ts` (pattern like ailabs-web; copy is for this app, not a verbatim import) |
| Animated grid + glitch | `src/components/ui/animated-grid.tsx` (`motion/react`), `src/components/ui/glitch-text.tsx` |
| Social link row | `src/components/social-links.tsx` |
| Logo + lockup | `src/components/ui/ailabs-logo.tsx`, `src/components/ui/ailabs-lockup.tsx` |
| Social icons | `src/components/ui/github-icon.tsx`, `x-icon.tsx`, `linkedin-icon.tsx`, `whatsapp-icon.tsx`, `instagram-icon.tsx`, `tiktok-icon.tsx` |
| GitHub SVG pair | `src/components/ui/svgs/github-dark.tsx`, `github-light.tsx` |
| LinkedIn mark | `src/components/ui/svgs/linkedin.tsx` |

## Brand static files (`public/`)

Copied from ailabs-web for this project. **Not** copied: event photos, community proof images, or testimonial headshots other than founders.

| Path | Purpose |
|------|---------|
| `ailabs.svg` | Standalone mark |
| `ailabs-lockup-horizontal.svg` | Horizontal wordmark asset (inline SVG in components is primary) |
| `favicon.ico`, `logo192.png`, `logo512.png`, `og.png` | Icons and social preview |
| `manifest.json` | PWA metadata (Ai /abs naming) |
| `images/walter-morales.webp` | Founder photo |
| `images/daniela-huezo.webp` | Founder photo |
| `partners/cursor-logo-dark.svg`, `cursor-logo-light.svg` | Partner co-mark |
| `partners/v0-logo-dark.svg`, `v0-logo-light.svg` | Partner co-mark |

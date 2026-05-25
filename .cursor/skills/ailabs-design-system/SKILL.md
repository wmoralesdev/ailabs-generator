---
name: ailabs-design-system
description: >-
  Build UI in ailabs-generator to match the Ai /abs design system from ailabs-web:
  shadcn base-lyra, Tailwind v4 semantic tokens, Inter + Space Grotesk, Hugeicons,
  base-lyra Button variants, layout utilities, motion, and brand rules. Use when
  adding components, styling pages, or matching ailabs.sv marketing UI.
---

# Ai /abs design system (ailabs-generator)

## Scope

This project’s **theme and shadcn config** are aligned with **ailabs-web**. Prefer **local files** first; use **ailabs-web** paths below as the canonical reference for full layouts (header, footer, design-system gallery).

| Local (this repo) | Purpose |
|-------------------|---------|
| [`components.json`](components.json) | shadcn: `base-lyra`, `hugeicons`, CSS variables |
| [`src/styles.css`](src/styles.css) | Tokens, `@theme`, utilities (`.section-spacing`, animations) |
| [`src/lib/utils.ts`](src/lib/utils.ts) | `cn()` |
| [`src/components/ui/button.tsx`](src/components/ui/button.tsx) | Base-lyra button variants |
| [`src/components/brand-text.tsx`](src/components/brand-text.tsx), [`src/components/ui/ailabs-lockup.tsx`](src/components/ui/ailabs-lockup.tsx) | Brand spelling and SVG lockup |
| [`src/components/sections/hero-section.tsx`](src/components/sections/hero-section.tsx) | Full landing hero (grid, glitch headline, CTAs, socials) |
| [`public/`](public/) | Wordmarks (`ailabs.svg`), founder photos (`images/walter-morales.webp`, `images/daniela-huezo.webp`), partner SVGs (`partners/`), favicon and PWA icons — see [`reference.md`](reference.md) |

## Stack alignment

- **Tailwind CSS v4** with `@import "tailwindcss"`, `tw-animate-css`, `shadcn/tailwind.css`, `@plugin "@tailwindcss/typography"`.
- **Dark mode:** `@custom-variant dark (&:is(.dark *));` — use `className="dark"` on `<html>` or a theme provider that toggles `.dark`.
- **shadcn style:** `base-lyra` (not base-luma). **Icons CLI:** `hugeicons`.
- **Primitives:** `@base-ui/react` for interactive primitives (e.g. `Button`); style with CVA + `cn`.
- **Do not** default to **Geist** for typography parity; **Inter** (body) + **Space Grotesk** (display / headings) via Google Fonts in the root route `head` links.

## 1. Tokens and color

- **Primary:** `#8B7BC7`; **ring / focus:** `#A78BFA`.
- Use **semantic CSS variables** (`bg-background`, `text-foreground`, `text-primary`, `border-border`, `text-muted-foreground`, etc.) from `:root` / `.dark` in `src/styles.css` — avoid raw hex in components except rare one-offs.
- **Radius:** `--radius: 0.625rem`; Tailwind maps `--radius-sm` … `--radius-4xl` from it.

## 2. Typography

- **Body / UI:** `font-sans` → Inter.
- **Headings `h1`–`h6`:** `font-family: var(--font-display)` (Space Grotesk). Prefer utility `font-display` where you need display face outside headings.
- **Section pattern:** eyebrow `text-xs font-semibold uppercase tracking-[0.16em] text-primary`; title `text-balance font-medium leading-tight` with responsive `text-3xl md:text-4xl` (or larger for hero); description `font-light text-muted-foreground` with `text-pretty` as needed.

## 3. shadcn / components.json

- Keep [`components.json`](components.json) in sync with web: `"style": "base-lyra"`, `"iconLibrary": "hugeicons"`, `"baseColor": "neutral"`, `"cssVariables": true`, aliases `@/components`, `@/lib/utils`, `@/components/ui`.
- Add new UI via `pnpm dlx shadcn@latest add …` so generated code matches the registry.

## 4. Buttons

- Import from `@/components/ui/button`. **Default variant + default size** are `variant="default"` and **`size="lg"`** (explicit defaults in CVA).
- **Variants:** `default`, `outline`, `outlinePrimary`, `secondary`, `ghost`, `destructive`, `destructiveOutline`, `link`, `signInBar`, `signInBarInverted`.
- **Sizes:** `xs`, `sm`, `default`, `lg`, `xl`, `2xl`, `3xl`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`, `icon-xl`.
- **Loading:** `loading` prop shows spinner, sets `aria-busy`, disables control.
- Buttons use **`rounded-md`**, not pill (`rounded-4xl`), for parity with ailabs-web.

## 5. Layout and spacing

- **Default vertical rhythm:** utility class **`.section-spacing`** → `py-16 md:py-20`.
- **Containers:** `container mx-auto` with **`px-4`** or **`px-6`** depending on density (marketing often `px-6`).
- **Home hero (this repo):** [`HeroSection`](src/components/sections/hero-section.tsx) — **same pattern** as ailabs-web (animated grid, top fade, pill, two-line headline with [`GlitchText`](src/components/ui/glitch-text.tsx), subhead, two actions, social row), but **copy is generator-specific** in [`hero-content.ts`](src/content/hero-content.ts), not a clone of the marketing site. For the live community hero wording, see [`ailabs-web` `hero-section.tsx`](file:///Users/wmoralesdev/Workspaces/Brand/ailabs-web/src/components/sections/hero-section.tsx).
- Hero / other CTA bands use **custom** vertical padding (e.g. `pb-16 pt-24 md:pb-24 md:pt-32` on the hero `<section>`).

## 6. Motion

- **CSS:** `--animate-marquee`, `--animate-hero-in`, `--animate-page-in`, `--animate-grid-drift`, glitch + marching-ants utilities live in `src/styles.css`.
- **`prefers-reduced-motion`:** smooth scroll and `.slides-stagger-children` are reduced; not all decorative animations are gated — prefer `motion` only when needed and test reduced-motion for new UI.
- **Optional JS:** `motion/react` on web is limited (e.g. animated grid); do not add heavy motion by default.

## 7. Brand

- Written name: **`Ai /abs`** (space, slash as “L”, lowercase **abs**). Use [`BrandText`](src/components/brand-text.tsx) or split spans: `Ai` → `text-primary`, ` /` → `text-muted-foreground`, `abs` → `text-foreground`, with `font-display font-bold`.
- Domain **`ailabs.sv`** may appear in copy; use `formatWithBrandText` for i18n strings.
- **Lockup and mark:** [`AilabsLockup`](src/components/ui/ailabs-lockup.tsx) (horizontal or `compact` with [`AilabsLogo`](src/components/ui/ailabs-logo.tsx)). Static SVGs also under `public/ailabs.svg` and `public/ailabs-lockup-horizontal.svg`.
- **Founder photos only** (no other people shots from the marketing site): `public/images/walter-morales.webp`, `public/images/daniela-huezo.webp`.
- **Partner co-marks** (Cursor, v0): `public/partners/*.svg`.

## 8. Chrome (header / footer)

- **Reference-only in web:** fixed header scroll pill, footer grid, newsletter — mirror Tailwind patterns from [`site-header.tsx`](file:///Users/wmoralesdev/Workspaces/Brand/ailabs-web/src/components/site-header.tsx) and [`site-footer.tsx`](file:///Users/wmoralesdev/Workspaces/Brand/ailabs-web/src/components/site-footer.tsx) when building similar chrome here.

## 9. Icons

- **UI icons:** `HugeiconsIcon` from `@hugeicons/react` + named icons from `@hugeicons/core-free-icons`.
- **Partner / product marks:** custom SVGs under ailabs-web `src/components/ui/svgs/` — copy only what you need; do not substitute Hugeicons for brand marks.

## 10. Design-system reference (ailabs-web)

- On **ailabs-web**, the internal gallery **`/design-system`** documents buttons, forms, cards, layout, feedback, chips — **`noIndex`**. Use [`design-system-page.tsx`](file:///Users/wmoralesdev/Workspaces/Brand/ailabs-web/src/components/design-system/design-system-page.tsx) as the behavioral spec when in doubt.

## Canonical paths (ailabs-web)

Use these for diffing or porting full components:

- Theme: `ailabs-web/src/styles.css`
- Config: `ailabs-web/components.json`
- Button: `ailabs-web/src/components/ui/button.tsx`
- Brand text: `ailabs-web/src/components/brand-text.tsx`
- Design system page: `ailabs-web/src/components/design-system/design-system-page.tsx`

See [`reference.md`](reference.md) for a compact token table and file index.

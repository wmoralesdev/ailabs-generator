# Agent notes — ailabs-generator

## What this project is

**ailabs-generator** is an internal **Ai /abs** tool to author, preview, and export **branded social graphics** (feed posts, stories, etc.) in a consistent, registry-driven way. It is **not** the public marketing site—that is **ailabs-web** (`ailabs.sv`); this app reuses the same **brand and design-system patterns** (Tailwind semantic tokens, typography, motion) where relevant.

**Core idea:** typed **content** (posts grouped in folders under `src/content/groups/`) is combined with a **format registry** (`src/lib/generator/formats.ts`) that defines **output dimensions and platforms** (Instagram, LinkedIn, X). **Template renderers** render each post type into those frames; the UI shows **multi-format previews** and **PNG export** of the same DOM nodes (via `html-to-image`). Export **scale** options (1×/2×/3×) map to **pixel ratios** from a **high baseline** so “1×” stays sharp; PNG is treated as **lossless**—no extra compression settings.

**Future direction:** the **generator layer** (`src/lib/generator/`, including `remotion-bridge`) stays **serializable and data-driven** so **Remotion** (or similar) can render the same compositions as video later without redesigning the content model.

**Content taxonomy is family-first:** the `ContentKind` discriminator maps to **layout archetypes** (`cover`, `carousel`, `invite`, `infographic`, `miniTutorial`, `commandCard`, `checklist`, `threadCover`), not to topics. Each family has a dedicated template and payload shape in `src/lib/generator/types.ts`. Platform output sizes (IG Story/Post/Carousel, LinkedIn Post/Carousel, X Post/Thread) are orthogonal — content is authored once and adapted to any format.

**Template layout:** all templates share a safe-area system via `src/lib/generator/template-layout.ts` that computes content insets and footer padding based on format aspect ratio (story / portrait / square / landscape). Templates use `contentInsetsStyle(format)` for consistent spacing that keeps text away from thumb zones on the devices where content is consumed. For **story** (9:16, e.g. `ig-story`), `TemplateChrome` adds extra **top** padding on the header and **bottom** padding on the footer (`chromeHeaderInsetStyle` / `chromeFooterInsetStyle`) so lockup and socials sit inside a safe zone when the asset is viewed in apps with top/bottom overlays; main body insets from `getContentInsets` are unchanged.

**Editorial chrome:** optional `chrome` on each payload (and per-slide overrides on `ContentSlide`) may only set **background**, **`frame`**, **top decoration**, **handle**, and **ornament**. There are no configurable header/footer “modes” — only two resolved layouts exist: **Full** and **Minimal** (`computeChromeDensity` in `src/lib/generator/content-slides.ts`). **Full** = single-frame previews (`slide === null`) or the first content slide in `getContentSlidesForPost`; **Minimal** = later slides. **`resolveEditorialChrome`** returns `chromeDensity`, `showCornerBranding` (`frame !== false`), and canvas fields. **`TemplateChrome`:** with corners on, **Full** = lockup + handle + bottom row (`SocialLinks` left, Powered by + `BrandText` + optional partner right); **Minimal** = lockup + handle + empty footer spacer (or partner-only strip if ever set). With **`frame: false`**, no lockup/handle/social row — footer is Powered by (+ partner) only. **`layoutVariant`** drives content layouts (quote, comparison, stat-bar, etc.). Small graphs use `graphItems` in `src/components/templates/graph-primitives.tsx`.

**Stack:** Vite, React, TanStack Router, Tailwind v4, shadcn-style UI aligned with the Ai /abs design system skill in this repo.

**Site (app shell) theme:** Sidebar uses an icon control that cycles **claro → oscuro → sistema** (stored preference `light` | `dark` | `system`, key `ailabs-generator-site-theme`). **Sistema** follows `prefers-color-scheme`. `<html>` gets `.dark` from [`SiteThemeProvider`](src/components/site-theme-provider.tsx) based on the resolved appearance. Independent of preview content and exports.

**Preview surface theme:** The Preview header offers **Claro / Oscuro / Noche** — **preview tiles, PNG export, and Remotion** (`.preview-surface-light` on the export root + `PreviewSurfaceTheme` in `TemplateChrome`; `GeneratorComposition` mirrors `PreviewFrame`). **Claro** uses semantic light tokens; **Oscuro** uses semantic dark gradients (`default` / `accent-surface`) or full zinc+primary for `dark-editorial`. **Noche** uses the same **zinc-950** family as spoiler-style canvases with a **subtler primary gradient** (not flat `bg-background`). `dark-editorial` + Claro must not hardcode zinc so spoiler/light reads correctly. See `docs/remotion-preview-parity-contract.md` and `docs/remotion-export-validation.md`.

## Content validation and carousel rules

- **`GeneratorPost` validation:** Posts are parsed with Zod (`src/lib/generator/schemas/generator-post-schema.ts`) when `contentGroups` are assembled in `src/content/index.ts`. Invalid data throws at load with a clear Zod error.
- **Carousel (`kind: "carousel"`):** `payload.slides` must have **at least 3** entries (content slides, in addition to the cover frame). Demo content must satisfy this.
- **Carousel output formats:** In the Preview format picker, carousel posts only allow **`carousel: true`** formats (`ig-carousel`, `linkedin-carousel`, `x-thread`). Single-frame formats (story/post) are hidden for that kind. Helpers: `allowedFormatIdsForPost`, `getDefaultFormatIdsForPost`, `pruneFormatSelectionToAllowed` in `src/lib/generator/formats.ts`.
- **Composable blocks:** Shared presentation pieces live under `src/components/blocks/` (`block-title`, `block-body`, `block-image`, `block-eyebrow`, `block-checklist-item`, `block-callout`, `block-thread-label`, etc.) and wrap editorial primitives so templates stay consistent. **One eyebrow treatment:** `EyebrowPill` / `BlockEyebrow` use a single normalized chip style (no per-template eyebrow variants); compose `EyebrowPill` inside `BlockThreadLabel` when a label pairs with extra chrome (e.g. icon + rule).

## Layout

This app is **desktop-only**. Do not add or refine responsive/mobile layouts unless the user explicitly asks.

- No drive-by breakpoint work (`sm:`/`md:`/`lg:`), mobile navigation, or small-screen polish by default.
- Existing responsive classes in the codebase are incidental; leave them unless changing related UI.

## Learned User Preferences

- When aligning UI with ailabs-web (hero and other marketing-style sections), match **concept and pattern** (structure, motion, brand feel)—not a pixel-perfect clone of the live site.
- When mirroring assets from ailabs-web, keep **brand** scope only: logos, lockups, icons, and designated founder imagery—not unrelated event photos or extra people shots.
- When extending templates, prefer **composable blocks** (e.g. title, image, body) reused across layouts over one-off template-only markup, so the same primitives stay consistent across content kinds.
- In the **post list sidebar**, show **`ContentKind` as a badge** and keep the display name **free of redundant kind prefixes** (the badge carries the type).

## People (content reference)

Canonical bios for organizers. Full roles below; **invite `subtitle`** is **one line only** (single role or short phrase—pick the most relevant, e.g. Founder vs Co-Founder). Images: `public/images/` (`walter-morales.webp`, `daniela.JPG`).

| Name | Full roles (reference) | Typical invite subtitle |
|------|------------------------|-------------------------|
| **Walter Morales** | Ai /abs Founder, Cursor Ambassador, SW Engineer | `Ai /abs Founder` |
| **Daniela Huezo** | Ai /abs Co-Founder, Cursor Ambassador, SW Engineer | `Ai /abs Co-Founder` |

## Learned Workspace Facts

- Cursor config and skills for this app are **project-local** under **`ailabs-generator/.cursor/`** (e.g. ailabs-design-system skill), not only global Cursor settings.
- Phased multi-agent handoffs may use **`/organize-work`**: plan todos use **phase prefixes** and mark what can run **in parallel**; **updating the plan file** for that structure is part of the intended workflow.

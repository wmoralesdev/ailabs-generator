---
name: Ai /abs Generator
description: Internal workbench for authoring, previewing, and exporting branded social graphics.
colors:
  primary: "#8B7BC7"
  primary-foreground: "#FFFFFF"
  ring: "#A78BFA"
  background: "#F6F5F1"
  foreground: "#4A4A4A"
  card: "#EDECE8"
  muted: "#E3E2DE"
  muted-foreground: "#8A8A8A"
  border: "#E3E2DE"
  destructive: "#DC4C4C"
  background-dark: "#373737"
  foreground-dark: "#F6F5F1"
typography:
  display:
    fontFamily: "'Space Grotesk', sans-serif"
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: "'Inter', sans-serif"
    fontWeight: 400
    fontSize: "0.875rem"
    lineHeight: 1.5
  label:
    fontFamily: "'Inter', sans-serif"
    fontWeight: 600
    fontSize: "0.75rem"
    letterSpacing: "0.16em"
    lineHeight: 1.4
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 10px"
  badge-default:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.md}"
    padding: "2px 6px"
---

# Design System: Ai /abs Generator

## Overview

**Creative North Star: "The Export Bench"**

A calm production workbench where typed content becomes inspectable specimens on the bench and export is the payoff. The workspace reads like Stripe or Notion: neutral surfaces, precise type, semantic color used sparingly for actions and state. Editorial drama, campaign typography, and brand motion live inside preview frames and exported assets, not in decorative app chrome.

This system explicitly rejects Canva-style template-builder aesthetics and generic SaaS slop (gradient heroes, hero metrics, glass cards, gradient text). The shell earns trust through familiarity and consistency; the exports earn attention through the Ai /abs editorial language.

**Key Characteristics:**

- Restrained app shell: tinted warm neutrals + violet accent on primary actions and focus only
- Inter for UI and prose; Space Grotesk for display headings in marketing-style sections
- Semantic tokens (`bg-background`, `text-primary`, `border-border`) over raw hex in components
- Flat-by-default surfaces; shadow appears on primary button hover and focused controls, not ambient card elevation
- Preview surface themes (Claro / Oscuro / Noche) are independent of site shell theme
- Desktop-only density; sidebar + canvas layout, no mobile-first breakpoint polish

## Colors

Warm paper neutrals with a single violet accent inherited from ailabs-web. The palette stays restrained in the app shell so preview tiles and exports can carry full editorial range without fighting the workspace.

### Primary

- **Soft Violet** (#8B7BC7 / brand anchor): Primary actions, focus rings, brand emphasis in headings (`text-primary`), chart accent. Used on ≤10% of any app-shell screen.
- **Bright Violet** (#A78BFA): Focus ring token (`--ring`). Never a fill color on large surfaces.

### Neutral

- **Warm Paper** (oklch(0.9688 0.007 106.52) / ~#F6F5F1): Default app background (`--background`). Slight warm tint, never pure white.
- **Ink Charcoal** (oklch(0.2972 0 0) / ~#4A4A4A): Primary text on light surfaces.
- **Stone Surface** (oklch(0.9288 0.011 106.61)): Cards, popovers, sidebar panels.
- **Stone Muted** (oklch(0.8923 0.011 106.62)): Borders, inputs, dividers.
- **Ash Label** (oklch(0.6401 0 0)): Secondary text, metadata, sidebar hints.
- **Deep Bench** (oklch(0.2178 0 0)): Dark mode background. Zinc-family darks for preview "Noche" surfaces use a subtler primary gradient, not flat black.

### Named Rules

**The One Voice Rule.** Violet accent appears on primary CTAs, active selection, and focus — not as decorative fills, side stripes, or gradient text.

**The Preview Independence Rule.** Site shell theme (claro / oscuro / sistema) and preview surface theme (Claro / Oscuro / Noche) are separate systems. Never hardcode zinc in `dark-editorial` light previews.

## Typography

**Display Font:** Space Grotesk (Google Fonts, `--font-display`)
**Body Font:** Inter (Google Fonts, `--font-sans`)

**Character:** Technical and readable. Inter carries dense UI labels, sidebar lists, and toolbar copy. Space Grotesk appears on hero headlines and export-facing display type inside templates — not on every button or form label in the workbench.

### Hierarchy

- **Display** (500, responsive 1.875–2.25rem+, line-height 1.1–1.2): Hero headlines, large template titles inside previews.
- **Title** (500–600, 1rem–1.25rem): Section headers in workspace, preview tile headings.
- **Body** (400, 0.875rem, line-height 1.5): Default UI copy, descriptions, template body blocks.
- **Label** (600, 0.75rem, uppercase, tracking 0.16em): Eyebrows, format badges, field labels (`PreviewFieldLabel`).

### Named Rules

**The UI Sans Rule.** Buttons, badges, sidebar items, and form controls use Inter. Space Grotesk is for display moments, not chrome density.

**The Brand Text Rule.** Written name is **Ai /abs** — use `BrandText` or the canonical span pattern (Ai → primary, / → muted, abs → foreground).

## Elevation

Flat-by-default tonal layering. Depth comes from background steps (background → card → muted → border), not stacked card shadows. Primary buttons alone carry a soft violet-tinted shadow on default and a stronger shadow on hover. Focus uses ring tokens, not elevation jumps.

### Shadow Vocabulary

- **Primary rest** (`shadow-md shadow-primary/25`): Default primary button only.
- **Primary hover** (`shadow-lg shadow-primary/40` + slight brightness): Affordance feedback, 150–250ms transition.

### Named Rules

**The Flat-By-Default Rule.** Surfaces at rest have no shadow. If a panel needs separation, use border + background step first.

## Components

### Buttons

- **Shape:** Gently rounded (8px / `rounded-md`), not pill.
- **Primary:** Soft Violet fill, white text, subtle violet shadow; hover brightens slightly with stronger shadow.
- **Outline / Ghost:** Neutral backgrounds; hover uses `bg-muted`. `outlinePrimary` for low-emphasis brand actions.
- **Focus:** `ring-1 ring-ring/50`, visible border shift. Loading state disables control and shows spinner with `aria-busy`.
- **Default size:** `lg` (h-9) unless density requires `sm`/`default`.

### Badges

- **Style:** Uppercase micro-label (10px), muted fill or primary-tinted secondary for content-kind tags in sidebar.
- **Shape:** `rounded-md`, 1px border. One normalized eyebrow chip style in templates (`EyebrowPill` / `BlockEyebrow`).

### Cards / Containers

- **Corner Style:** 10px base radius token (`--radius-lg` from 0.625rem root).
- **Background:** `bg-card` on `bg-background`; sidebar uses `--sidebar` tokens.
- **Border:** 1px `border-border`; no colored side stripes.
- **Internal Padding:** 16–24px for workspace panels; template safe areas computed per format aspect ratio.

### Inputs / Fields

- **Style:** Border `border-input`, background matches surface; dark mode uses `bg-input/30` pattern from shadcn base-lyra.
- **Focus:** Ring on `--ring` (#A78BFA), not glow blur.

### Navigation

- **Sidebar:** Post list with search, content-kind badges, collapsible width. Icon theme cycle (claro → oscuro → sistema) in shell header.
- **Preview toolbar:** Format picker, surface theme (Claro / Oscuro / Noche), export scale, PNG/video actions.
- **States:** Selected post and active format use primary tint or border, not gradient fills.

### Preview Frame (signature)

- **Role:** Specimen on the bench — exact pixel dimensions from format registry, independent surface theme wrapper.
- **Chrome:** `TemplateChrome` resolves Full vs Minimal editorial density; story formats add safe-area insets for device overlays.

## Do's and Don'ts

### Do:

- **Do** use semantic CSS variables from `src/styles.css` in app-shell components.
- **Do** keep the workspace Stripe/Notion-calm; let templates carry editorial and campaign energy.
- **Do** enforce readable contrast in export templates for community-facing feeds and stories.
- **Do** reuse composable blocks (`BlockTitle`, `BlockBody`, `EyebrowPill`) across template families.
- **Do** match ailabs-web concept and tokens when adding shell UI — not pixel clones of marketing pages.

### Don't:

- **Don't** adopt Canva / template-builder aesthetic — drag-drop toy UI, clipart energy, generic template marketplaces.
- **Don't** use generic SaaS slop: purple gradient heroes, hero metrics, identical icon-card grids, glassmorphism-as-default, gradient text.
- **Don't** use `border-left` or `border-right` greater than 1px as colored accent stripes on cards, callouts, or list items.
- **Don't** put Space Grotesk on dense UI labels, table data, or every button.
- **Don't** hardcode zinc backgrounds in spoiler/light preview combinations.
- **Don't** add responsive/mobile breakpoint polish to the workspace unless explicitly requested.

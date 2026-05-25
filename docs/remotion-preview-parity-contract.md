# Remotion preview parity contract

This document defines what the Remotion pipeline must reproduce so MP4 frames match the PNG preview in the generator app.

## Global styles

- **Source of truth:** [`src/styles.css`](../src/styles.css) — Tailwind v4, `shadcn/tailwind.css`, `tw-animate-css`, semantic tokens (`:root`, `.dark`, `.preview-surface-light`), `@theme inline` (fonts, radii, animations), and utilities (e.g. `.bg-grid-pattern`, `.bg-noise`, `.glitch`).
- **Remotion must load the same stylesheet** through its webpack entry (not only the Vite app shell).

## Fonts

- **App shell:** [`src/routes/__root.tsx`](../src/routes/__root.tsx) loads Google Fonts for Inter (300–600) and Space Grotesk (300–700).
- **Remotion:** Use `@remotion/google-fonts` with `delayRender` / `continueRender` so fonts are ready before frames render. Weights should cover the same range as the app links.

## Theme and dimensions

- **Preview surface:** [`PreviewSurfaceTheme`](../src/components/generator/preview-surface-theme.tsx) — `light` | `dark` | `night`. Templates read this via `usePreviewSurfaceTheme()` (e.g. [`template-chrome.tsx`](../src/components/templates/template-chrome.tsx)).
- **Preview frame shell:** [`preview-frame.tsx`](../src/components/generator/preview-frame.tsx) wraps content in `PreviewSurfaceThemeProvider` and applies **`preview-surface-light`** when the toolbar selects Claro, or **`dark`** on the export root when Oscuro/Noche so preview tokens do not depend on the site shell theme.
- **Site HTML theme** (sidebar/main only): [`SiteThemeProvider`](../src/components/site-theme-provider.tsx) toggles `.dark` on `<html>`; it does **not** drive preview colors.
- **Remotion root:** An ancestor with class `dark` is still required so `.dark { ... }` token rules apply for dark surfaces; the export root matches `PreviewFrame`: `preview-surface-light` when `surfaceTheme === "light"`, else `dark` on the same node as `bg-background text-foreground antialiased`.
- **Format size:** Composition `width` / `height` must match the selected `OutputFormat` (same as PNG export roots).

## Serializable payload

- **Bridge:** [`remotion-bridge.ts`](../src/lib/generator/remotion-bridge.ts) must include `surfaceTheme` alongside `post`, `formatId`, `width`, and `height` so Studio URL props and CLI renders stay in sync with the preview toolbar.

## Template motion (GSAP parity)

- **Single source:** Content choreography is defined as **paused GSAP timelines on plain objects** under [`src/lib/generator/gsap-choreography/`](../src/lib/generator/gsap-choreography/) (cover, invite, sequential). [`TemplateRenderer`](../src/components/templates/template-renderer.tsx) samples at `frame` via `useCurrentFrame()` in Remotion and via the preview motion loop in the app. **Do not** rely on live `useLayoutEffect` GSAP on DOM nodes for export; Remotion must stay deterministic per frame.
- **Cycle length:** [`computeChoreographyCycleSeconds`](../src/lib/generator/gsap-choreography/choreography-duration.ts) / [`computeChoreographyCycleFrames`](../src/lib/generator/gsap-choreography/choreography-duration.ts) match one full GSAP iteration (timeline duration + repeat delay). When a post has multiple slides with different block counts, the **maximum** cycle length is used so preview and Studio stay aligned.
- **Composition duration:** [`root.tsx`](../src/remotion/root.tsx) `calculateMetadata` sets `durationInFrames` from `computeChoreographyCycleFrames(props.post)` so MP4 length matches one full choreography loop.
- **Grid / chrome ambient:** [`TemplateChrome`](../src/components/templates/template-chrome.tsx) accepts `motionLoopFrames` (defaults to legacy `EXPORT_LOOP_FRAMES` from [`remotion-export-loop.ts`](../src/lib/generator/remotion-export-loop.ts)). When motion is on, pass the same value as `computeChoreographyCycleFrames(post)` so grid drift and top-bar opacity stay in phase with content.

## Implementation checklist

| Item                         | App preview | Remotion |
|-----------------------------|-------------|----------|
| Global `styles.css`         | Root `<link>` | Imported in [`src/remotion/index.ts`](../src/remotion/index.ts) |
| Tailwind v4 in bundler      | `@tailwindcss/vite` | `enableTailwind` in [`remotion.config.ts`](../remotion.config.ts) |
| Google Fonts                | `<link>`    | [`load-preview-fonts.ts`](../src/remotion/load-preview-fonts.ts) via `@remotion/google-fonts` |
| Site `html` theme           | Optional `<html class="dark">` from [`SiteThemeProvider`](../src/components/site-theme-provider.tsx) | N/A (Remotion has no app shell) |
| Preview export root tokens  | [`preview-frame.tsx`](../src/components/generator/preview-frame.tsx): `preview-surface-light` or `dark` | [`generator-composition.tsx`](../src/remotion/compositions/generator-composition.tsx): same classes on the composition root `div` |
| `PreviewSurfaceThemeProvider` | `PreviewFrame` | Same provider in `GeneratorComposition` |
| `surfaceTheme` in export URL | N/A         | Passed from [`export-video.ts`](../src/lib/generator/export-video.ts) |
| Choreography + loop frames   | [`use-preview-motion-frame.ts`](../src/components/generator/use-preview-motion-frame.ts) + `TemplateRenderer` | Same `post` → same `computeChoreographyCycleFrames(post)` as [`root.tsx`](../src/remotion/root.tsx) |

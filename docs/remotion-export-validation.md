# Remotion export validation and constraints

## Manual parity check (P3)

After code changes, verify visually:

1. Run the app and Remotion Studio (`pnpm dev` or app + `pnpm remotion:studio`).
2. Pick a real post and format in the generator; set **Claro**, **Oscuro**, and **Noche** in the preview toolbar.
3. For each theme, export PNG from the preview and open **Export Video** so Studio loads the same post, format, and `surfaceTheme`.
4. In Studio, pause at frame 0 and compare to the PNG: lockup, grid, typography, CTA glow, partner mark (if any).

CLI default render (`pnpm remotion:render`) uses default composition props from [`src/remotion/root.tsx`](../src/remotion/root.tsx), not the live editor selection.

## SVG and advanced CSS (P3)

Templates rely on Chromium rendering:

- **SVG lockups** use CSS variables (`--primary`, `--foreground`); validate after global CSS loads.
- **Gradients and `oklch`** tokens come from [`src/styles.css`](../src/styles.css); parity depends on the same stylesheet in the Remotion bundle.
- **Noise, masks, blend modes** (`bg-noise`, `mask-image`, `mix-blend-overlay`) should match preview; if a headless render differs, compare a single frame PNG from Studio vs app PNG.

## Browser-only APIs (P3)

- **Preview-only hooks** (`use-preview-motion-frame`, `usePrefersReducedMotion`) are not used inside `TemplateRenderer` exports.
- **`AnimatedGrid`** ([`src/components/ui/animated-grid.tsx`](../src/components/ui/animated-grid.tsx)) uses `window.matchMedia`; it is **not** imported by generator templates. Avoid importing it into template code paths used by Remotion.

If new UI is added to templates, prefer frame-driven props over `window` / `document` for deterministic video.

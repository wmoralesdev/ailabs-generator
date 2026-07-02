# Product

## Register

product

## Users

**Primary:** Walter Morales and Daniela Huezo — Ai /abs founders who author, preview, and export social graphics from a desktop workspace.

**Context:** Internal tool used at a desk, often with multiple format previews open, switching between posts, formats, and export scales. The audience for the *output* is the broader Ai /abs community (LinkedIn, Instagram, X), but the app itself serves a two-person production workflow.

**Job to be done:** Turn typed content + format registry into on-brand, platform-correct assets (PNG today, video via Remotion later) without re-layouting by hand or breaking brand consistency.

## Product Purpose

ailabs-generator is an internal Ai /abs tool to author, preview, and export branded social graphics (feed posts, stories, carousels, threads) in a consistent, registry-driven way. Content is authored once as typed posts; format definitions and template renderers adapt each family to platform dimensions. Success means shipping community-facing assets fast while the workspace and exports both feel intentional and trustworthy.

This is not the public marketing site (ailabs.sv / ailabs-web). It reuses the same design-system patterns where the app shell needs them, but the product surface is a generator workbench, not a campaign landing page.

## Brand Personality

**Three words:** Technical, precise, confident.

**Voice:** Utility-first pro tool energy (Stripe / Notion adjacency). Brand warmth and editorial drama live in the *exported templates*, not in decorative chrome around the workspace. The shell should disappear into the task: pick a post, check formats, export.

**Emotional goal for the app:** Trust and flow — "this is our production system," not a toy template builder.

## Anti-references

- **Canva / template-builder aesthetic:** drag-drop toy UI, clipart energy, generic social-template marketplaces.
- **Generic SaaS slop:** purple gradient heroes, hero-metric dashboards, identical icon-card grids, glassmorphism-as-default, gradient text.
- **Pixel-cloned marketing site:** copying ailabs.sv layouts verbatim instead of matching concept and shared tokens.

## Design Principles

1. **Exports carry the brand; the shell carries the task.** Editorial typography, motion, and campaign feel belong in template previews and PNG/video output. The workspace stays calm, dense, and familiar.

2. **One source of truth, many formats.** Content families and the format registry drive layout; never fork brand rules per platform in ad hoc UI.

3. **Preview fidelity is the contract.** What you see in preview tiles, PNG export, and Remotion must match. Surface theme (Claro / Oscuro / Noche) is explicit and shared across paths.

4. **Composable over bespoke.** Reuse blocks and template primitives across content kinds so new families extend the system instead of inventing one-off markup.

5. **Practice what we preach.** The app shell uses the same semantic tokens, typography, and component vocabulary as ailabs-web where it applies — expert confidence, not a separate "internal tool" skin.

## Accessibility & Inclusion

- **Target:** WCAG 2.1 AA for the app shell (keyboard, focus, contrast) and readable contrast rules baked into export templates so community-facing assets remain legible on mobile feeds and stories.
- **Motion:** Respect `prefers-reduced-motion` for new UI; decorative motion in templates is intentional but should not block comprehension.
- **Scope note:** Desktop-only workspace; responsive polish is out of scope unless explicitly requested.

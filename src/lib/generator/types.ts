import type { PartnerId } from "./partners"

/**
 * Serializable content model for preview, PNG export, and future Remotion renders.
 *
 * Taxonomy is family-first: each `ContentKind` maps to a layout archetype
 * (cover, carousel, invite, …) rather than a topic.
 */

export type ContentKind =
  | "cover"
  | "carousel"
  | "invite"
  | "infographic"
  | "miniTutorial"
  | "commandCard"
  | "checklist"
  | "threadCover"
  | "spoiler"

export type TemplateId =
  | "cover-default"
  | "carousel-default"
  | "invite-default"
  | "infographic-default"
  | "mini-tutorial-default"
  | "command-card-default"
  | "checklist-default"
  | "thread-cover-default"
  | "spoiler-default"

/** Layout archetypes for art direction (see plan: Pattern Catalog). */
export type LayoutVariant =
  | "default"
  | "invitation"
  | "statement-cover"
  | "minimal-type"
  | "comparison"
  | "quote"
  | "callout-stack"
  | "stat-bar"
  | "failure-modes"
  | "diagram"
  | "editorial-checklist"
  | "ornamental-brand"
  | "sparse-brand"

export type ChromeBackground =
  | "default"
  | "minimal"
  | "grid"
  | "dark-editorial"
  | "accent-surface"

/** Resolved only: driven by slide position (`computeChromeDensity`). Only two chrome layouts exist: full vs minimal. */
export type ChromeDensity = "full" | "minimal"

export type ChromeTopDecoration = "line" | "badge" | "none"

/**
 * Authorable canvas options. **Header/footer variants are not configurable** — preview/export use only
 * **Full** vs **Minimal** (`computeChromeDensity` + `resolveEditorialChrome`).
 *
 * **`frame`:** When `false`, hide lockup/header partner strip and social row; footer shows partner mark only if set via template `partner` prop.
 */
export type EditorialChrome = {
  background?: ChromeBackground
  frame?: boolean
  topDecoration?: ChromeTopDecoration
  ornament?: boolean
}

/** Compact graph primitives for infographic / stat slides. */
export type GraphSplitBar = {
  kind: "splitBar"
  leftPct: number
  leftLabel: string
  rightLabel: string
  headline?: string
}

export type GraphNodeLink = {
  kind: "nodeLink"
  nodes: Array<{ id: string; label: string }>
  edges: Array<{ from: string; to: string }>
}

export type GraphItem = GraphSplitBar | GraphNodeLink

export type ComparisonPair = {
  left: string
  right: string
  leftCaption?: string
  rightCaption?: string
}

export type FailureModeItem = {
  label: string
  sublabel?: string
}

/** Reusable slide for carousel output formats */
export type ContentSlide = {
  id: string
  title: string
  body?: string
  imageUrl?: string
  layoutVariant?: LayoutVariant
  eyebrow?: string
  kicker?: string
  quote?: string
  quoteAttribution?: string
  comparisonItems?: Array<ComparisonPair>
  graphItems?: Array<GraphItem>
  callouts?: Array<string>
  failureItems?: Array<FailureModeItem>
  statBar?: { leftPct: number; leftLabel: string; rightLabel: string }
  chrome?: Partial<EditorialChrome>
}

/* ── Payloads ─────────────────────────────────────────────── */

export type CoverPayload = {
  headline: string
  subhead?: string
  cta?: string
  imageUrl?: string
  layoutVariant?: LayoutVariant
  eyebrow?: string
  chrome?: EditorialChrome
}

export type CarouselPayload = {
  headline: string
  intro?: string
  slides: Array<ContentSlide>
  cta?: string
  imageUrl?: string
  layoutVariant?: LayoutVariant
  chrome?: EditorialChrome
}

export type InviteMediaKind = "photo" | "logo"

/** Hosts, speakers, or organizers (max 3). Rendered between the hero title and the logistics card. */
export type InviteHost = {
  name: string
  imageUrl: string
  /** Role, title, or short descriptor (one line). */
  subtitle?: string
}

export type InvitePayload = {
  headline: string
  /** Eyebrow chip rendered above the hero title as the category tag. */
  eyebrow?: string
  date: string
  time?: string
  location: string
  audience?: string
  /** Short deck blurb; max length enforced in `generator-post-schema` (invite). */
  description?: string
  cta?: string
  /** When set (1–3), shown above the info card. Takes precedence over legacy `imageUrl`. */
  hosts?: Array<InviteHost>
  imageUrl?: string
  /**
   * Legacy single image when `hosts` is absent; shown above the info card (not inside it).
   * - `"photo"` (default): small circle, `object-cover`.
   * - `"logo"`: small rounded rect, `object-contain`.
   */
  mediaKind?: InviteMediaKind
  slides?: Array<ContentSlide>
  layoutVariant?: LayoutVariant
  /** Co-mark in **header** top-right (Ai Labs lockup stays left). Uses `public/partners/*-dark.svg`. */
  partner?: PartnerId | null
  chrome?: EditorialChrome
}

export type InfographicPayload = {
  headline: string
  body?: string
  items: Array<{ label: string; value: string }>
  slides?: Array<ContentSlide>
  layoutVariant?: LayoutVariant
  graphItems?: Array<GraphItem>
  chrome?: EditorialChrome
}

export type MiniTutorialPayload = {
  headline: string
  steps: Array<{ step: number; title: string; body?: string }>
  slides?: Array<ContentSlide>
  chrome?: EditorialChrome
}

export type CommandCardPayload = {
  command: string
  label?: string
  description: string
  tip?: string
  warning?: string
  chrome?: EditorialChrome
}

export type ChecklistPayload = {
  headline: string
  items: Array<{ text: string; checked: boolean }>
  layoutVariant?: LayoutVariant
  chrome?: EditorialChrome
}

export type ThreadCoverPayload = {
  headline: string
  subhead?: string
  threadLabel?: string
  cta?: string
  layoutVariant?: LayoutVariant
  chrome?: EditorialChrome
}

export type SpoilerPayload = {
  teaser: string
  spoilerText: string
  hint?: string
  revealDate?: string
  /** Co-mark in footer; defaults to Cursor. Set `null` to hide. */
  partner?: PartnerId | null
  layoutVariant?: LayoutVariant
  chrome?: EditorialChrome
}

/* ── Discriminated union ──────────────────────────────────── */

/** Shared post fields; `locationTag` overrides footer chrome inference (default: El Salvador). */
type GeneratorPostBase = {
  id: string
  templateId: TemplateId
  demo: boolean
  title: string
  locationTag?: string
}

export type GeneratorPost =
  | (GeneratorPostBase & { kind: "cover"; payload: CoverPayload })
  | (GeneratorPostBase & { kind: "carousel"; payload: CarouselPayload })
  | (GeneratorPostBase & { kind: "invite"; payload: InvitePayload })
  | (GeneratorPostBase & { kind: "infographic"; payload: InfographicPayload })
  | (GeneratorPostBase & { kind: "miniTutorial"; payload: MiniTutorialPayload })
  | (GeneratorPostBase & { kind: "commandCard"; payload: CommandCardPayload })
  | (GeneratorPostBase & { kind: "checklist"; payload: ChecklistPayload })
  | (GeneratorPostBase & { kind: "threadCover"; payload: ThreadCoverPayload })
  | (GeneratorPostBase & { kind: "spoiler"; payload: SpoilerPayload })

const VALID_KINDS: Array<ContentKind> = [
  "cover",
  "carousel",
  "invite",
  "infographic",
  "miniTutorial",
  "commandCard",
  "checklist",
  "threadCover",
  "spoiler",
]

export function isGeneratorPost(value: unknown): value is GeneratorPost {
  if (!value || typeof value !== "object") return false
  const o = value as Record<string, unknown>
  return (
    typeof o.id === "string" &&
    typeof o.title === "string" &&
    typeof o.kind === "string" &&
    VALID_KINDS.includes(o.kind as ContentKind) &&
    typeof o.templateId === "string" &&
    o.payload !== undefined &&
    typeof o.demo === "boolean"
  )
}

import type { GeneratorPost } from "@/lib/generator/types"
import { hasMultipleContentSlides } from "@/lib/generator/content-slides"

export type OutputFormatId =
  | "ig-story"
  | "ig-post"
  | "ig-carousel"
  | "linkedin-post"
  | "linkedin-carousel"
  | "x-post"
  | "x-thread"

/** Platform bucket for grouping previews and sidebar lists */
export type OutputPlatform = "instagram" | "linkedin" | "x"

export type OutputFormat = {
  id: OutputFormatId
  label: string
  platform: OutputPlatform
  /** Design canvas width in px */
  width: number
  /** Design canvas height in px */
  height: number
  /** Multi-frame: one PNG per logical slide when content provides slides */
  carousel: boolean
}

export const OUTPUT_FORMATS: Array<OutputFormat> = [
  { id: "ig-story", label: "Instagram Story", platform: "instagram", width: 1080, height: 1920, carousel: false },
  { id: "ig-post", label: "Instagram Post", platform: "instagram", width: 1080, height: 1080, carousel: false },
  { id: "ig-carousel", label: "Instagram Carousel", platform: "instagram", width: 1080, height: 1350, carousel: true },
  { id: "linkedin-post", label: "LinkedIn Post", platform: "linkedin", width: 1200, height: 1200, carousel: false },
  { id: "linkedin-carousel", label: "LinkedIn Carousel", platform: "linkedin", width: 1080, height: 1350, carousel: true },
  { id: "x-post", label: "X Post", platform: "x", width: 1200, height: 675, carousel: false },
  { id: "x-thread", label: "X Thread", platform: "x", width: 1200, height: 675, carousel: true },
]

/** Stable order for preview / sidebar grouping */
export const OUTPUT_PLATFORM_ORDER: Array<OutputPlatform> = ["instagram", "linkedin", "x"]

export const OUTPUT_PLATFORM_LABEL: Record<OutputPlatform, string> = {
  instagram: "Instagram",
  linkedin: "LinkedIn",
  x: "X",
}

export function groupFormatsByPlatform(
  formats: Array<OutputFormat>,
): Record<OutputPlatform, Array<OutputFormat>> {
  const result: Record<OutputPlatform, Array<OutputFormat>> = {
    instagram: [],
    linkedin: [],
    x: [],
  }
  for (const f of formats) {
    result[f.platform].push(f)
  }
  return result
}

const byId = new Map(OUTPUT_FORMATS.map((f) => [f.id, f]))

export function getOutputFormat(id: OutputFormatId): OutputFormat | undefined {
  return byId.get(id)
}

export function getDefaultFormatIds(): Array<OutputFormatId> {
  return ["ig-post", "linkedin-post", "x-post"]
}

/** Formats that support multi-frame / carousel export (`carousel: true`). */
export const CAROUSEL_OUTPUT_FORMAT_IDS: Array<OutputFormatId> = OUTPUT_FORMATS.filter(
  (f) => f.carousel,
).map((f) => f.id)

const SINGLE_FRAME_OUTPUT_FORMAT_IDS: Array<OutputFormatId> = OUTPUT_FORMATS.filter(
  (f) => !f.carousel,
).map((f) => f.id)

/** Which output formats are valid for a given post. Carousel *kind* with multiple slides only allows carousel formats; with one or no slides, carousel formats are disabled (same as other kinds). */
export function allowedFormatIdsForPost(post: GeneratorPost): Array<OutputFormatId> {
  const multiSlide = hasMultipleContentSlides(post)

  if (post.kind === "carousel") {
    if (multiSlide) return [...CAROUSEL_OUTPUT_FORMAT_IDS]
    return [...SINGLE_FRAME_OUTPUT_FORMAT_IDS]
  }

  if (!multiSlide) return [...SINGLE_FRAME_OUTPUT_FORMAT_IDS]
  return OUTPUT_FORMATS.map((f) => f.id)
}

export function getDefaultFormatIdsForPost(post: GeneratorPost): Array<OutputFormatId> {
  if (post.kind === "carousel" && hasMultipleContentSlides(post)) {
    return [...CAROUSEL_OUTPUT_FORMAT_IDS]
  }
  return getDefaultFormatIds()
}

/** Keep only ids that are allowed; if none remain, use all allowed defaults for that post kind. */
export function pruneFormatSelectionToAllowed(
  selected: ReadonlySet<OutputFormatId>,
  post: GeneratorPost,
): Set<OutputFormatId> {
  const allowed = new Set(allowedFormatIdsForPost(post))
  const next = new Set([...selected].filter((id) => allowed.has(id)))
  if (next.size === 0) {
    return new Set(getDefaultFormatIdsForPost(post))
  }
  return next
}

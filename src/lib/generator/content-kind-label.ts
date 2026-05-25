import type { ContentKind } from "@/lib/generator/types"

/** Short labels for sidebar / UI (Spanish, aligned with generator copy). */
export const CONTENT_KIND_LABEL: Record<ContentKind, string> = {
  cover: "Cover",
  carousel: "Carousel",
  invite: "Invite",
  infographic: "Infografía",
  miniTutorial: "Tutorial",
  commandCard: "Command",
  checklist: "Checklist",
  threadCover: "Thread",
  spoiler: "Spoiler",
}

export function contentKindLabel(kind: ContentKind): string {
  return CONTENT_KIND_LABEL[kind]
}

/** Search tokens: kind key + display label (lowercase for matching). */
export function contentKindSearchTokens(kind: ContentKind): Array<string> {
  const label = CONTENT_KIND_LABEL[kind]
  return [kind, label, label.toLowerCase()]
}

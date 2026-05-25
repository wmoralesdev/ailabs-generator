import type { GeneratorPost } from "@/lib/generator/types"

const DEFAULT_LOCATION_TAG = "El Salvador"

/**
 * Region label for chrome (footer, bottom-left). Explicit `post.locationTag` wins;
 * otherwise inferred from id/title (e.g. Guatemala); default El Salvador.
 */
export function resolveLocationTag(post: GeneratorPost): string {
  const explicit = post.locationTag?.trim()
  if (explicit) return explicit

  const haystack = `${post.id} ${post.title}`.toLowerCase()
  if (haystack.includes("guatemala")) return "Guatemala"

  return DEFAULT_LOCATION_TAG
}

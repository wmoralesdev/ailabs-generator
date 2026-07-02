/**
 * Legacy content registry — posts are loaded lazily via `src/lib/design/design-catalog.manifest.ts`.
 * This module remains for backward-compatible re-exports used by tests and Remotion bridge.
 */
import { apr2026Group } from "./groups/apr-2026"
import { demoGroup } from "./groups/demo"
import type { ContentGroup } from "./types"
import type { GeneratorPost } from "@/lib/generator/types"
import { parseGeneratorPost } from "@/lib/generator/schemas/generator-post-schema"

export type { ContentGroup } from "./types"
export { filterContentGroups, matchesPostQuery } from "./search"

/** @deprecated Use design catalog manifest; eager load for Remotion/tests only. */
export { demoGroup } from "./groups/demo"
/** @deprecated Use design catalog manifest. */
export { apr2026Group } from "./groups/apr-2026"

function mapGroupPosts(group: ContentGroup): ContentGroup {
  return {
    ...group,
    posts: group.posts.map((p) => parseGeneratorPost(p) as GeneratorPost),
  }
}

/** @deprecated Legacy sidebar grouping; catalog uses a single Legacy section. */
export const contentGroups: Array<ContentGroup> = [
  mapGroupPosts(demoGroup),
  mapGroupPosts(apr2026Group),
]

/** @deprecated Prefer design catalog manifest metadata. */
export const allPosts: Array<GeneratorPost> = contentGroups.flatMap((g) => g.posts)

/** @deprecated Prefer design catalog. */
export function getPostById(id: string): GeneratorPost | undefined {
  return allPosts.find((p) => p.id === id)
}

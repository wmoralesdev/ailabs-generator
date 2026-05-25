import type { ContentGroup } from "./types"
import type { GeneratorPost } from "@/lib/generator/types"
import { contentKindSearchTokens } from "@/lib/generator/content-kind-label"

export function matchesPostQuery(post: GeneratorPost, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (q.length === 0) return true
  if (post.id.toLowerCase().includes(q)) return true
  if (post.title.toLowerCase().includes(q)) return true
  if (post.kind.toLowerCase().includes(q)) return true
  for (const token of contentKindSearchTokens(post.kind)) {
    if (token.toLowerCase().includes(q)) return true
  }
  return false
}

/** When query is empty, returns `groups` unchanged. Otherwise keeps only groups that have matching posts. */
export function filterContentGroups(
  groups: Array<ContentGroup>,
  query: string,
): Array<ContentGroup> {
  const q = query.trim()
  if (q.length === 0) return groups
  return groups
    .map((g) => ({
      ...g,
      posts: g.posts.filter((p) => matchesPostQuery(p, q)),
    }))
    .filter((g) => g.posts.length > 0)
}

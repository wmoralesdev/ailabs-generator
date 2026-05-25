import { apr2026Group } from "./groups/apr-2026"
import { demoGroup } from "./groups/demo"
import type { GeneratorPost } from "@/lib/generator/types"

import type { ContentGroup } from "./types"
import { parseGeneratorPost } from "@/lib/generator/schemas/generator-post-schema"

export type { ContentGroup } from "./types"
export { filterContentGroups, matchesPostQuery } from "./search"

function mapGroupPosts(group: ContentGroup): ContentGroup {
  return {
    ...group,
    posts: group.posts.map((p) => parseGeneratorPost(p) as GeneratorPost),
  }
}

/** Ordered registry — add folders under `src/content/groups/<id>/` and import here */
export const contentGroups: Array<ContentGroup> = [mapGroupPosts(demoGroup), mapGroupPosts(apr2026Group)]

export const allPosts: Array<GeneratorPost> = contentGroups.flatMap((g) => g.posts)

export function getPostById(id: string): GeneratorPost | undefined {
  return allPosts.find((p) => p.id === id)
}

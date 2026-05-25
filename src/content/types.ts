import type { GeneratorPost } from "@/lib/generator/types"

/** One folder under `src/content/groups/<id>/` — sidebar section + posts inside */
export type ContentGroup = {
  id: string
  label: string
  posts: Array<GeneratorPost>
}

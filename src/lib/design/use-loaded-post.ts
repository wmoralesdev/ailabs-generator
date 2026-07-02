import { useEffect, useState } from "react"

import type { CatalogEntryMeta, LoadedPost } from "@/lib/design/types"
import { getCatalogEntry, loadCatalogPost } from "@/lib/design/load-post"

export type LoadedPostState =
  | { status: "idle" }
  | { status: "loading"; meta: CatalogEntryMeta }
  | { status: "ready"; meta: CatalogEntryMeta; loaded: LoadedPost }
  | { status: "error"; meta: CatalogEntryMeta; error: Error }

export function useLoadedPost(postId: string | undefined): LoadedPostState {
  const [state, setState] = useState<LoadedPostState>({ status: "idle" })

  useEffect(() => {
    if (!postId) {
      setState({ status: "idle" })
      return
    }

    const meta = getCatalogEntry(postId)
    if (!meta) {
      setState({
        status: "error",
        meta: { id: postId, title: postId, groupId: "", badge: "", source: "legacy" },
        error: new Error(`Unknown catalog post: ${postId}`),
      })
      return
    }

    let cancelled = false
    setState({ status: "loading", meta })

    void loadCatalogPost(postId)
      .then((loaded) => {
        if (!cancelled) setState({ status: "ready", meta, loaded })
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            status: "error",
            meta,
            error: error instanceof Error ? error : new Error(String(error)),
          })
        }
      })

    return () => {
      cancelled = true
    }
  }, [postId])

  return state
}

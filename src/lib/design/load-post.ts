import type { LoadedPost } from "@/lib/design/types"
import { designCatalogGroups, findCatalogEntryById } from "@/lib/design/design-catalog.manifest"

const loadCache = new Map<string, Promise<LoadedPost>>()

export function loadCatalogPost(id: string): Promise<LoadedPost> {
  const cached = loadCache.get(id)
  if (cached) return cached

  const entry = findCatalogEntryById(id)
  if (!entry) {
    return Promise.reject(new Error(`Unknown catalog post: ${id}`))
  }

  const promise = entry.load()
  loadCache.set(id, promise)
  return promise
}

export function getCatalogEntry(id: string) {
  return findCatalogEntryById(id)
}

export function getDefaultCatalogPostId(): string {
  const community = designCatalogGroups.find((g) => g.id === "community")
  const weekIn = community?.entries[0]
  if (weekIn) return weekIn.id
  return designCatalogGroups[0]?.entries[0]?.id ?? ""
}

export { designCatalogGroups }

import type { CatalogEntryMeta, LoadedPost } from "@/lib/design/types"
import type {OutputFormatId} from "@/lib/generator/formats";
import {
  CAROUSEL_OUTPUT_FORMAT_IDS,
  
  allowedFormatIdsForPost,
  getDefaultFormatIds,
  getDefaultFormatIdsForPost
} from "@/lib/generator/formats"

const SINGLE_FRAME_OUTPUT_FORMAT_IDS: Array<OutputFormatId> = [
  "ig-story",
  "ig-post",
  "linkedin-post",
  "x-post",
]

function singleFrameFormatIds(): Array<OutputFormatId> {
  return [...SINGLE_FRAME_OUTPUT_FORMAT_IDS]
}

function formatIdsFromMeta(meta: CatalogEntryMeta): Array<OutputFormatId> {
  if (meta.allowedFormatIds) return [...meta.allowedFormatIds]
  if (meta.source === "tsx") {
    if (meta.outputMode === "carousel") return [...CAROUSEL_OUTPUT_FORMAT_IDS]
    return singleFrameFormatIds()
  }
  if (meta.legacyKind === "carousel" && meta.legacyMultiSlide) {
    return [...CAROUSEL_OUTPUT_FORMAT_IDS]
  }
  return singleFrameFormatIds()
}

export function allowedFormatIdsForCatalogEntry(
  meta: CatalogEntryMeta,
  loaded: LoadedPost | null,
): Array<OutputFormatId> {
  if (loaded?.source === "legacy") {
    return allowedFormatIdsForPost(loaded.post)
  }
  if (loaded?.source === "tsx") {
    if (loaded.design.allowedFormatIds) return [...loaded.design.allowedFormatIds]
    if (loaded.design.outputMode === "carousel" && loaded.design.frames.length > 1) {
      return [...CAROUSEL_OUTPUT_FORMAT_IDS]
    }
    return singleFrameFormatIds()
  }
  return formatIdsFromMeta(meta)
}

export function getDefaultFormatIdsForCatalogEntry(
  meta: CatalogEntryMeta,
  loaded: LoadedPost | null,
): Array<OutputFormatId> {
  if (loaded?.source === "legacy") {
    return getDefaultFormatIdsForPost(loaded.post)
  }
  if (loaded?.source === "tsx") {
    if (loaded.design.defaultFormatIds) return [...loaded.design.defaultFormatIds]
    if (loaded.design.outputMode === "carousel" && loaded.design.frames.length > 1) {
      return [...CAROUSEL_OUTPUT_FORMAT_IDS]
    }
    return getDefaultFormatIds()
  }
  if (meta.defaultFormatIds) return [...meta.defaultFormatIds]
  if (meta.source === "tsx" && meta.outputMode === "carousel") {
    return [...CAROUSEL_OUTPUT_FORMAT_IDS]
  }
  return getDefaultFormatIds()
}

export function pruneFormatSelectionForCatalogEntry(
  selected: ReadonlySet<OutputFormatId>,
  meta: CatalogEntryMeta,
  loaded: LoadedPost | null,
): Set<OutputFormatId> {
  const allowed = new Set(allowedFormatIdsForCatalogEntry(meta, loaded))
  const next = new Set([...selected].filter((id) => allowed.has(id)))
  if (next.size === 0) {
    return new Set(getDefaultFormatIdsForCatalogEntry(meta, loaded))
  }
  return next
}

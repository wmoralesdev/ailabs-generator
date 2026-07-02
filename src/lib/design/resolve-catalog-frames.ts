import type { OutputFormat } from "@/lib/generator/formats"
import type { CatalogEntryMeta, LoadedPost, ResolvedCatalogFrame } from "@/lib/design/types"
import { resolvePreviewFrames } from "@/lib/generator/resolve-frames"
import { computeChoreographyCycleFrames } from "@/lib/generator/gsap-choreography/choreography-duration"
import { EXPORT_LOOP_FRAMES } from "@/lib/generator/remotion-export-loop"

export function resolveCatalogPreviewFrames(
  meta: CatalogEntryMeta,
  loaded: LoadedPost,
  format: OutputFormat,
): Array<ResolvedCatalogFrame> {
  if (loaded.source === "tsx") {
    const { design } = loaded
    if (format.carousel && design.outputMode === "carousel" && design.frames.length > 1) {
      return design.frames.map((frame, index) => ({
        key: `${meta.id}-${format.id}-${frame.key}`,
        label: frame.label,
        legacySlide: null,
        tsxFrameIndex: index,
      }))
    }
    const first = design.frames[0]
    return [
      {
        key: `${meta.id}-${format.id}-single`,
        label: first.label,
        legacySlide: null,
        tsxFrameIndex: 0,
      },
    ]
  }

  const legacyFrames = resolvePreviewFrames(loaded.post, format)
  return legacyFrames.map((frame) => ({
    key: frame.key,
    label: frame.slide?.title ?? loaded.post.title,
    legacySlide: frame.slide,
    tsxFrameIndex: null,
  }))
}

export function computeCatalogMotionLoopFrames(loaded: LoadedPost): number {
  if (loaded.source === "legacy") {
    return computeChoreographyCycleFrames(loaded.post)
  }
  return EXPORT_LOOP_FRAMES
}

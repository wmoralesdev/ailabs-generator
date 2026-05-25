import { getContentSlidesForPost } from "./content-slides"
import type { OutputFormat } from "./formats"
import type { ContentSlide, GeneratorPost } from "./types"

export type ResolvedPreviewFrame = {
  key: string
  /** When null, render from main payload only */
  slide: ContentSlide | null
}

/**
 * Carousel formats: for `kind: "carousel"`, first frame is the cover (`slide: null`), then each content slide.
 * Other multi-slide kinds use one preview per content slide only. If no slides, one fallback frame.
 */
export function resolvePreviewFrames(post: GeneratorPost, format: OutputFormat): Array<ResolvedPreviewFrame> {
  if (format.carousel) {
    const slides = getContentSlidesForPost(post)
    if (slides.length > 0) {
      if (post.kind === "carousel") {
        return [
          { key: `${post.id}-${format.id}-cover`, slide: null },
          ...slides.map((slide) => ({
            key: `${post.id}-${format.id}-${slide.id}`,
            slide,
          })),
        ]
      }
      return slides.map((slide) => ({
        key: `${post.id}-${format.id}-${slide.id}`,
        slide,
      }))
    }
    return [{ key: `${post.id}-${format.id}-fallback`, slide: null }]
  }
  return [{ key: `${post.id}-${format.id}-single`, slide: null }]
}

import type { ChromeDensity, ContentSlide, GeneratorPost } from "./types"

/**
 * Full chrome (lockup + header partner when set, socials in footer) vs minimal (same header; density still tracked for future use).
 * - `slide === null` → full (single-frame previews).
 * - First content slide in `getContentSlidesForPost` → full; later slides → minimal.
 */
export function computeChromeDensity(
  post: GeneratorPost,
  slide: ContentSlide | null,
): ChromeDensity {
  if (slide === null) return "full"
  const slides = getContentSlidesForPost(post)
  if (slides.length === 0) return "full"
  if (slide.id === slides[0]?.id) return "full"
  return "minimal"
}

/** Slides used for carousel/thread output formats and frame resolution. */
export function getContentSlidesForPost(post: GeneratorPost): Array<ContentSlide> {
  switch (post.kind) {
    case "cover":
    case "commandCard":
    case "checklist":
    case "threadCover":
    case "spoiler":
      return []
    case "carousel":
      return post.payload.slides
    case "invite":
    case "infographic":
      return post.payload.slides ?? []
    case "miniTutorial":
      if (post.payload.slides && post.payload.slides.length > 0) return post.payload.slides
      return post.payload.steps.map((s) => ({
        id: `step-${s.step}`,
        title: s.title,
        body: s.body,
      }))
  }
}

/** Carousel/thread formats need more than one slide; otherwise only single-frame formats apply. */
export function hasMultipleContentSlides(post: GeneratorPost): boolean {
  return getContentSlidesForPost(post).length > 1
}

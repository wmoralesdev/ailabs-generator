import { Suspense, lazy } from "react"

import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import type { OutputFormat } from "@/lib/generator/formats"
import { computeChoreographyCycleFrames } from "@/lib/generator/gsap-choreography/choreography-duration"

const LazyCoverTemplate = lazy(() =>
  import("./cover-template").then((m) => ({ default: m.CoverTemplate })),
)
const LazyCarouselTemplate = lazy(() =>
  import("./carousel-template").then((m) => ({ default: m.CarouselTemplate })),
)
const LazyInviteTemplate = lazy(() =>
  import("./invite-template").then((m) => ({ default: m.InviteTemplate })),
)
const LazyInfographicTemplate = lazy(() =>
  import("./infographic-template").then((m) => ({ default: m.InfographicTemplate })),
)
const LazyMiniTutorialTemplate = lazy(() =>
  import("./mini-tutorial-template").then((m) => ({ default: m.MiniTutorialTemplate })),
)
const LazyCommandCardTemplate = lazy(() =>
  import("./command-card-template").then((m) => ({ default: m.CommandCardTemplate })),
)
const LazyChecklistTemplate = lazy(() =>
  import("./checklist-template").then((m) => ({ default: m.ChecklistTemplate })),
)
const LazyThreadCoverTemplate = lazy(() =>
  import("./thread-cover-template").then((m) => ({ default: m.ThreadCoverTemplate })),
)
const LazySpoilerTemplate = lazy(() =>
  import("./spoiler-template").then((m) => ({ default: m.SpoilerTemplate })),
)

function LegacyKindTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: GeneratorPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  switch (post.kind) {
    case "cover":
      return (
        <LazyCoverTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "carousel":
      return (
        <LazyCarouselTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "invite":
      return (
        <LazyInviteTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "infographic":
      return (
        <LazyInfographicTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "miniTutorial":
      return (
        <LazyMiniTutorialTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "commandCard":
      return (
        <LazyCommandCardTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "checklist":
      return (
        <LazyChecklistTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "threadCover":
      return (
        <LazyThreadCoverTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "spoiler":
      return (
        <LazySpoilerTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
  }
}

export function LazyTemplateRenderer({
  post,
  format,
  slide,
  frame,
  motionLoopFrames: motionLoopFramesProp,
}: {
  post: GeneratorPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames?: number
}) {
  const motionLoopFrames = motionLoopFramesProp ?? computeChoreographyCycleFrames(post)

  return (
    <Suspense fallback={null}>
      <LegacyKindTemplate
        post={post}
        format={format}
        slide={slide}
        frame={frame}
        motionLoopFrames={motionLoopFrames}
      />
    </Suspense>
  )
}

/** @deprecated Prefer LazyTemplateRenderer for code-split kind templates. */
export { TemplateRenderer } from "./template-renderer"

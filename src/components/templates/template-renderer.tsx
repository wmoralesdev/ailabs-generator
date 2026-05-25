import { CarouselTemplate } from "./carousel-template"
import { ChecklistTemplate } from "./checklist-template"
import { CommandCardTemplate } from "./command-card-template"
import { CoverTemplate } from "./cover-template"
import { InfographicTemplate } from "./infographic-template"
import { InviteTemplate } from "./invite-template"
import { MiniTutorialTemplate } from "./mini-tutorial-template"
import { SpoilerTemplate } from "./spoiler-template"
import { ThreadCoverTemplate } from "./thread-cover-template"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import type { OutputFormat } from "@/lib/generator/formats"
import { computeChoreographyCycleFrames } from "@/lib/generator/gsap-choreography/choreography-duration"

export function TemplateRenderer({
  post,
  format,
  slide,
  frame,
  motionLoopFrames: motionLoopFramesProp,
}: {
  post: GeneratorPost
  format: OutputFormat
  slide: ContentSlide | null
  /** Remotion / preview motion frame. Omit for static PNG. */
  frame?: number
  /** Override loop length (grid sync). Defaults to one full GSAP choreography cycle. */
  motionLoopFrames?: number
}) {
  const motionLoopFrames = motionLoopFramesProp ?? computeChoreographyCycleFrames(post)

  switch (post.kind) {
    case "cover":
      return (
        <CoverTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "carousel":
      return (
        <CarouselTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "invite":
      return (
        <InviteTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "infographic":
      return (
        <InfographicTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "miniTutorial":
      return (
        <MiniTutorialTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "commandCard":
      return (
        <CommandCardTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "checklist":
      return (
        <ChecklistTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "threadCover":
      return (
        <ThreadCoverTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
    case "spoiler":
      return (
        <SpoilerTemplate
          post={post}
          format={format}
          slide={slide}
          frame={frame}
          motionLoopFrames={motionLoopFrames}
        />
      )
  }
}

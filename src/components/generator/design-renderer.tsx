import type { LoadedPost, ResolvedCatalogFrame } from "@/lib/design/types"
import type { OutputFormat } from "@/lib/generator/formats"
import { LazyTemplateRenderer } from "@/components/templates/lazy-template-renderer"

export function DesignRenderer({
  loaded,
  format,
  frame,
  motionFrame,
  motionLoopFrames,
}: {
  loaded: LoadedPost
  format: OutputFormat
  frame: ResolvedCatalogFrame
  motionFrame?: number
  motionLoopFrames: number
}) {
  if (loaded.source === "tsx") {
    const frameIndex = frame.tsxFrameIndex ?? 0
    const FrameComponent = loaded.design.frames[frameIndex].Component
    return <FrameComponent frame={motionFrame} motionLoopFrames={motionLoopFrames} />
  }

  return (
    <LazyTemplateRenderer
      post={loaded.post}
      format={format}
      slide={frame.legacySlide}
      frame={motionFrame}
      motionLoopFrames={motionLoopFrames}
    />
  )
}

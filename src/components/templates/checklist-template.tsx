import { useMemo } from "react"

import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getChecklistSequentialElementCount } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockChecklistItem } from "@/components/blocks/block-checklist-item"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type ChecklistPost = Extract<GeneratorPost, { kind: "checklist" }>

export function ChecklistTemplate({
  post,
  format,
  frame,
  motionLoopFrames,
}: {
  post: ChecklistPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const elementCount = useMemo(() => getChecklistSequentialElementCount(), [])
  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: "main",
    variant: "checklist",
  })

  const cat = getFormatCategory(format)
  const { headline, items } = post.payload
  const layout = post.payload.layoutVariant ?? "default"
  const chrome = resolveEditorialChrome(post, null)

  const editorial = layout === "editorial-checklist"

  return (
    <TemplateChrome
      post={post}
      format={format}
      motionFrame={frame}
      motionLoopFrames={motionLoopFrames}
      resolvedChrome={chrome}
      disableContentFloat={frame !== undefined}
    >
      <div
        className={cn(
          "relative z-10 flex min-h-0 flex-1 flex-col",
          editorial ? "justify-center" : "justify-end",
        )}
        style={contentInsetsStyle(format)}
      >
        <div ref={g.refs.ref0} style={g.styles?.[0]}>
          <BlockEyebrow className={cn(editorial && "mx-auto")}>Checklist</BlockEyebrow>
        </div>
        <div ref={g.refs.ref1} style={g.styles?.[1]}>
          <BlockTitle cat={cat} preset="checklist" className={cn(editorial && "text-center")}>
            {headline}
          </BlockTitle>
        </div>

        <div
          ref={g.refs.ref2}
          style={g.styles?.[2]}
          className={cn("mt-10 flex flex-col font-mono", cat === "landscape" ? "gap-4" : "gap-5")}
        >
          {items.map((item) => (
            <BlockChecklistItem key={item.text} checked={item.checked} text={item.text} cat={cat} />
          ))}
        </div>
      </div>
    </TemplateChrome>
  )
}

import { useMemo } from "react"

import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getThreadCoverSequentialElementCount } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockCta } from "@/components/blocks/block-cta"
import { BlockThreadLabel } from "@/components/blocks/block-thread-label"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type ThreadCoverPost = Extract<GeneratorPost, { kind: "threadCover" }>

export function ThreadCoverTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: ThreadCoverPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const elementCount = useMemo(() => getThreadCoverSequentialElementCount(post), [post])
  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: slide?.id ?? "main",
    variant: "thread-cover",
  })

  const cat = getFormatCategory(format)
  const { headline, subhead, threadLabel, cta, layoutVariant } = post.payload
  const chrome = resolveEditorialChrome(post, null)
  const centered = layoutVariant === "sparse-brand" || layoutVariant === "minimal-type"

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
          centered ? "justify-center" : "justify-end",
        )}
        style={contentInsetsStyle(format)}
      >
        <div ref={g.refs.ref0} style={g.styles?.[0]}>
          <BlockThreadLabel label={threadLabel ?? "Hilo"} centered={centered} />
        </div>

        <div ref={g.refs.ref1} style={g.styles?.[1]}>
          <BlockTitle cat={cat} preset="thread" className={cn(centered && "text-center")}>
            {headline}
          </BlockTitle>
        </div>

        {subhead ? (
          <div ref={g.refs.ref2} style={g.styles?.[2]}>
            <BlockBody
              className={cn(
                "mt-6",
                centered && "mx-auto max-w-2xl text-center",
                !centered && "max-w-[85%]",
                cat === "landscape" ? "text-2xl" : "text-3xl",
              )}
            >
              {subhead}
            </BlockBody>
          </div>
        ) : null}

        {cta ? (
          <div
            ref={subhead ? g.refs.ref3 : g.refs.ref2}
            style={g.styles?.[subhead ? 3 : 2]}
            className={cn("mt-10", centered && "flex justify-center")}
          >
            <BlockCta>{cta}</BlockCta>
          </div>
        ) : null}
      </div>
    </TemplateChrome>
  )
}

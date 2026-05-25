import { useMemo } from "react"

import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getSpoilerSequentialElementCount } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockCta } from "@/components/blocks/block-cta"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { ScrambleText } from "@/components/ui/scramble-text"
import { cn } from "@/lib/utils"

type SpoilerPost = Extract<GeneratorPost, { kind: "spoiler" }>

export function SpoilerTemplate({
  post,
  format,
  frame,
  motionLoopFrames,
}: {
  post: SpoilerPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const elementCount = useMemo(() => getSpoilerSequentialElementCount(post), [post])
  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: "main",
    variant: "spoiler",
  })

  const cat = getFormatCategory(format)
  const { teaser, spoilerText, hint, revealDate, layoutVariant } = post.payload

  const partner = post.payload.partner === undefined ? "cursor" : post.payload.partner

  const scrambleFrame =
    frame !== undefined ? Math.floor(frame) % motionLoopFrames : undefined

  const chrome = resolveEditorialChrome(post, null)
  const centered =
    layoutVariant === "sparse-brand" ||
    layoutVariant === "minimal-type" ||
    layoutVariant === "ornamental-brand"

  return (
    <TemplateChrome
      post={post}
      format={format}
      partner={partner}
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
          <BlockEyebrow className={cn(centered && "mx-auto")}>Classified</BlockEyebrow>
        </div>

        <div ref={g.refs.ref1} style={g.styles?.[1]}>
          <BlockTitle cat={cat} preset="spoiler" className={cn(centered && "text-center")}>
            {teaser}
          </BlockTitle>
        </div>

        <div
          ref={g.refs.ref2}
          style={g.styles?.[2]}
          className={cn("mt-8", centered && "mx-auto max-w-3xl text-center")}
        >
          <ScrambleText
            text={spoilerText}
            frame={scrambleFrame}
            intervalMs={180}
            className={cn(
              "block font-mono font-bold leading-[1.2] text-primary/80 tracking-tight",
              cat === "story" || cat === "portrait"
                ? "text-5xl"
                : cat === "square"
                  ? "text-4xl"
                  : "text-3xl",
            )}
          />
        </div>

        {hint ? (
          <div ref={g.refs.ref3} style={g.styles?.[3]}>
            <BlockBody
              className={cn(
                "mt-8",
                centered && "mx-auto max-w-2xl text-center",
                !centered && "max-w-[90%]",
                cat === "landscape" ? "text-2xl" : "text-3xl",
              )}
            >
              {hint}
            </BlockBody>
          </div>
        ) : null}

        {revealDate ? (
          <div
            ref={hint ? g.refs.ref4 : g.refs.ref3}
            style={g.styles?.[hint ? 4 : 3]}
            className={cn("mt-10", centered && "flex justify-center")}
          >
            <BlockCta>{revealDate}</BlockCta>
          </div>
        ) : null}
      </div>
    </TemplateChrome>
  )
}

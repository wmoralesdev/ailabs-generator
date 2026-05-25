import { useMemo } from "react"

import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getCommandCardSequentialElementCount } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockCallout } from "@/components/blocks/block-callout"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type CommandCardPost = Extract<GeneratorPost, { kind: "commandCard" }>

export function CommandCardTemplate({
  post,
  format,
  frame,
  motionLoopFrames,
}: {
  post: CommandCardPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const elementCount = useMemo(() => getCommandCardSequentialElementCount(post), [post])
  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: "main",
    variant: "command-card",
  })

  const cat = getFormatCategory(format)
  const { command, label, description, tip, warning } = post.payload
  const chrome = resolveEditorialChrome(post, null)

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
        className="relative z-10 flex min-h-0 flex-1 flex-col justify-end"
        style={contentInsetsStyle(format)}
      >
        <div ref={g.refs.ref0} style={g.styles?.[0]}>
          <BlockEyebrow>{label ?? "Command"}</BlockEyebrow>
        </div>

        <div
          ref={g.refs.ref1}
          style={g.styles?.[1]}
          className="relative rounded-none border-2 border-primary bg-background/90 shadow-[8px_8px_0px_rgba(139,123,199,0.3)]"
        >
          <div className="flex items-center gap-2 border-b-2 border-primary bg-primary/10 px-4 py-2">
            <div className="size-3 rounded-full bg-destructive/80" />
            <div className="size-3 rounded-full bg-amber-400/80" />
            <div className="size-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-xs font-bold text-primary/60">terminal</span>
          </div>
          <div className="px-6 py-8">
            <code
              className={cn(
                "font-mono font-bold tracking-tight text-foreground",
                cat === "landscape" ? "text-3xl" : cat === "square" ? "text-4xl" : "text-5xl",
              )}
            >
              <span className="mr-4 select-none text-primary">$</span>
              {command}
            </code>
          </div>
        </div>

        <div ref={g.refs.ref2} style={g.styles?.[2]}>
          <BlockBody
            className={cn(
              "mt-10 max-w-[90%]",
              cat === "landscape" ? "text-xl" : "text-2xl",
            )}
          >
            {description}
          </BlockBody>
        </div>

        {tip ? (
          <div ref={g.refs.ref3} style={g.styles?.[3]}>
            <BlockCallout tone="primary" className={cn("mt-8", cat === "landscape" ? "text-lg" : "text-xl")}>
              {tip}
            </BlockCallout>
          </div>
        ) : null}

        {warning ? (
          <div ref={tip ? g.refs.ref4 : g.refs.ref3} style={g.styles?.[tip ? 4 : 3]}>
            <BlockCallout tone="warning" className={cn("mt-4", cat === "landscape" ? "text-lg" : "text-xl")}>
              {warning}
            </BlockCallout>
          </div>
        ) : null}
      </div>
    </TemplateChrome>
  )
}

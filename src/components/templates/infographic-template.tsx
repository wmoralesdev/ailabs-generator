import { useMemo } from "react"

import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getInfographicSequentialElementCount } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockGraph } from "@/components/blocks/block-graph"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type InfographicPost = Extract<GeneratorPost, { kind: "infographic" }>

export function InfographicTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: InfographicPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const elementCount = useMemo(() => getInfographicSequentialElementCount(), [])
  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: slide?.id ?? "main",
    variant: "infographic",
  })

  const cat = getFormatCategory(format)
  const p = post.payload
  const title = slide?.title ?? p.headline
  const body = slide?.body ?? p.body
  const layout = slide?.layoutVariant ?? p.layoutVariant ?? "default"
  const chrome = resolveEditorialChrome(post, slide)

  const graphs = slide?.graphItems ?? p.graphItems ?? []
  const showGraphs = graphs.length > 0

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
          "flex min-h-0 flex-1 flex-col relative z-10",
          layout === "diagram" || showGraphs ? "justify-start pt-2" : "justify-end",
        )}
        style={contentInsetsStyle(format)}
      >
        <div ref={g.refs.ref0} style={g.styles?.[0]}>
          <BlockEyebrow>Ai /abs</BlockEyebrow>
        </div>
        <div ref={g.refs.ref1} style={g.styles?.[1]}>
          <BlockTitle cat={cat} preset="infographic">
            {title}
          </BlockTitle>
        </div>

        <div ref={g.refs.ref2} style={g.styles?.[2]} className="flex min-w-0 flex-col">
          {body ? (
            <BlockBody
              className={cn(
                "mt-6 max-w-[90%]",
                cat === "landscape" ? "text-xl" : "text-2xl",
              )}
            >
              {body}
            </BlockBody>
          ) : null}

          {showGraphs ? (
            <div className="mt-10 space-y-8">
              {graphs.map((item, i) => (
                <BlockGraph key={i} item={item} />
              ))}
            </div>
          ) : null}

          {!slide && p.items.length > 0 ? (
            <div
              className={cn(
                "grid gap-4",
                showGraphs ? "mt-10" : "mt-10",
                cat === "landscape" ? "grid-cols-3" : "grid-cols-2",
              )}
            >
              {p.items.map((item) => (
                <div
                  key={item.label}
                  className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-primary/20 bg-background/50 p-6 shadow-sm backdrop-blur-sm"
                >
                  <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-primary to-primary/30" />
                  <span
                    className={cn(
                      "font-display font-black tracking-tight text-foreground",
                      cat === "landscape" ? "text-4xl" : "text-5xl",
                    )}
                  >
                    {item.value}
                  </span>
                  <span
                    className={cn(
                      "mt-4 font-medium uppercase tracking-wider text-muted-foreground",
                      cat === "landscape" ? "text-xs" : "text-sm",
                    )}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </TemplateChrome>
  )
}

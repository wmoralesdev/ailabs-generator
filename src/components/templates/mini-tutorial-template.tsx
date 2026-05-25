import { useMemo } from "react"

import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getMiniTutorialSequentialElementCount } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type MiniTutorialPost = Extract<GeneratorPost, { kind: "miniTutorial" }>

export function MiniTutorialTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: MiniTutorialPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const elementCount = useMemo(() => getMiniTutorialSequentialElementCount(post, slide), [post, slide])
  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: slide?.id ?? "main",
    variant: slide ? "mini-tutorial-step" : "mini-tutorial-main",
  })

  const cat = getFormatCategory(format)
  const p = post.payload
  const chrome = resolveEditorialChrome(post, slide)

  if (slide) {
    const stepIndex = p.steps.findIndex(
      (s) => s.title === slide.title || `step-${s.step}` === slide.id,
    )
    const stepNum = stepIndex >= 0 ? p.steps[stepIndex].step : 1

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
            <BlockEyebrow>
              Step {String(stepNum).padStart(2, "0")} of {String(p.steps.length).padStart(2, "0")}
            </BlockEyebrow>
          </div>
          <div ref={g.refs.ref1} style={g.styles?.[1]}>
            <BlockTitle cat={cat} preset="tutorial">
              {slide.title}
            </BlockTitle>
          </div>
          {slide.body ? (
            <div ref={g.refs.ref2} style={g.styles?.[2]} className="mt-8 border-l-4 border-primary/40 pl-6">
              <BlockBody
                weight="medium"
                className={cn(
                  "font-mono text-pretty text-muted-foreground",
                  cat === "landscape" ? "text-xl" : "text-2xl",
                )}
              >
                {slide.body}
              </BlockBody>
            </div>
          ) : null}
        </div>
      </TemplateChrome>
    )
  }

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
          <BlockEyebrow>Tutorial</BlockEyebrow>
        </div>
        <div ref={g.refs.ref1} style={g.styles?.[1]}>
          <BlockTitle cat={cat} preset="tutorial">
            {p.headline}
          </BlockTitle>
        </div>

        <div
          ref={g.refs.ref2}
          style={g.styles?.[2]}
          className={cn("relative mt-10 flex flex-col", cat === "landscape" ? "gap-6" : "gap-8")}
        >
          <div className="absolute top-4 bottom-4 left-[1.1rem] w-0.5 bg-border/50" />
          {p.steps.map((step) => (
            <div key={step.step} className="relative flex gap-6">
              <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_15px_rgba(139,123,199,0.3)]">
                <span className="font-display text-sm font-bold text-primary">
                  {String(step.step).padStart(2, "0")}
                </span>
              </div>
              <div className="min-w-0 pt-1">
                <p
                  className={cn(
                    "font-bold tracking-tight text-foreground",
                    cat === "landscape" ? "text-xl" : "text-2xl",
                  )}
                >
                  {step.title}
                </p>
                {step.body ? (
                  <BlockBody
                    className={cn(
                      "mt-2 font-mono",
                      cat === "landscape" ? "text-sm" : "text-base",
                    )}
                  >
                    {step.body}
                  </BlockBody>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </TemplateChrome>
  )
}

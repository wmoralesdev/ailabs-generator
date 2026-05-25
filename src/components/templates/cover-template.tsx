import { useMemo } from "react"

import { EditorialCurve } from "./editorial-ornaments"
import { TemplateChrome } from "./template-chrome"
import { useCoverMotion } from "./use-cover-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getCoverPresence } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockCta } from "@/components/blocks/block-cta"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockImage } from "@/components/blocks/block-image"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getContentInsets, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type CoverPost = Extract<GeneratorPost, { kind: "cover" }>

export function CoverTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: CoverPost
  format: OutputFormat
  slide: ContentSlide | null
  /** Remotion / preview motion frame. Omit for static PNG. */
  frame?: number
  /** One full loop in frames (grid + choreography sync). */
  motionLoopFrames: number
}) {

  const presence = useMemo(() => getCoverPresence(post, slide), [post, slide])
  const { refs: gsap, styles } = useCoverMotion(frame, presence)

  const cat = getFormatCategory(format)
  const p = post.payload
  const { headline, subhead, cta, imageUrl, layoutVariant = "default", eyebrow } = p
  const title = slide?.title ?? headline
  const body = slide?.body ?? subhead
  const chrome = resolveEditorialChrome(post, slide)

  const isStatement =
    layoutVariant === "statement-cover" ||
    layoutVariant === "sparse-brand" ||
    layoutVariant === "ornamental-brand" ||
    layoutVariant === "minimal-type"

  const content = isStatement ? (
    <div className="relative w-full">
      <div className="flex w-full flex-col items-center text-center">
        {imageUrl ? (
          <div ref={gsap.image} style={styles?.image}>
            <BlockImage src={imageUrl} format={format} variant="heroPortraitCircle" />
          </div>
        ) : null}

        {layoutVariant === "ornamental-brand" ? (
          <div ref={gsap.ornament} className="mb-8 w-full max-w-md" style={styles?.ornament}>
            <EditorialCurve className="h-8 w-full text-primary/40" />
          </div>
        ) : null}

        {eyebrow ? (
          <div ref={gsap.eyebrow} style={styles?.eyebrow}>
            <BlockEyebrow>{eyebrow}</BlockEyebrow>
          </div>
        ) : null}

        <div ref={gsap.title} style={styles?.title}>
          <BlockTitle cat={cat} preset="cover-statement">
            {title}
          </BlockTitle>
        </div>
        {body ? (
          <div ref={gsap.body} style={styles?.body}>
            <BlockBody
              className={cn(
                "mt-6 mx-auto max-w-2xl",
                cat === "landscape" ? "text-xl" : "text-2xl",
              )}
            >
              {body}
            </BlockBody>
          </div>
        ) : null}
        {cta && !slide ? (
          <div ref={gsap.cta} className="mt-10" style={styles?.cta}>
            <BlockCta>{cta}</BlockCta>
          </div>
        ) : null}
      </div>
    </div>
  ) : (
    <div className="relative w-full">
      <div className="flex w-full flex-col">
        {imageUrl ? (
          <div ref={gsap.image} style={styles?.image}>
            <BlockImage src={imageUrl} format={format} variant="editorialFloat" />
          </div>
        ) : null}

        <div className={cn("flex flex-col", imageUrl ? "w-[85%] pt-32" : "w-full")}>
          {eyebrow || !slide ? (
            <div ref={gsap.eyebrow} style={styles?.eyebrow}>
              <BlockEyebrow>{eyebrow ?? "Ai /abs"}</BlockEyebrow>
            </div>
          ) : null}

          <div ref={gsap.title} style={styles?.title}>
            <BlockTitle cat={cat} preset="cover-editorial">
              {title}
            </BlockTitle>
          </div>
          {body ? (
            <div ref={gsap.body} style={styles?.body}>
              <BlockBody
                className={cn(
                  "mt-8 max-w-[85%]",
                  cat === "landscape" ? "text-xl" : "text-2xl",
                )}
              >
                {body}
              </BlockBody>
            </div>
          ) : null}
          {cta && !slide ? (
            <div ref={gsap.cta} className="mt-10" style={styles?.cta}>
              <BlockCta>{cta}</BlockCta>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )

  /** Statement layouts use justify-center; symmetric vertical padding so the cluster is centered between header and footer (contentInsetsStyle uses a smaller bottom gap, which offsets the flex box upward). */
  const inset = getContentInsets(format)
  const mainInsets = isStatement
    ? {
        paddingTop: inset.top,
        paddingRight: inset.right,
        paddingBottom: inset.top,
        paddingLeft: inset.left,
      }
    : contentInsetsStyle(format)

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
          "flex min-h-0 flex-1 flex-col",
          isStatement ? "justify-center" : "justify-end",
        )}
        style={mainInsets}
      >
        {content}
      </div>
    </TemplateChrome>
  )
}

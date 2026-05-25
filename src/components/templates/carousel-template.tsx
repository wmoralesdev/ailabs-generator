import { CarouselComparisonColumn } from "./carousel-comparison-column"
import { CarouselSlideHeading } from "./carousel-slide-heading"
import { SplitBarGraph } from "./graph-primitives"
import { TemplateChrome } from "./template-chrome"
import { useSequentialContentMotion } from "./use-sequential-content-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import {
  getCarouselCoverElementCount,
  getCarouselSlideElementCount,
} from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockBody } from "@/components/blocks/block-body"
import { BlockCta } from "@/components/blocks/block-cta"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockImage } from "@/components/blocks/block-image"
import { BlockGraph } from "@/components/blocks/block-graph"
import { BlockTitle } from "@/components/blocks/block-title"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { contentInsetsStyle, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type CarouselPost = Extract<GeneratorPost, { kind: "carousel" }>

export function CarouselTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: CarouselPost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const cat = getFormatCategory(format)
  const { headline, intro, cta, imageUrl } = post.payload
  const isCoverFrame = !slide
  const slideIndex = slide ? post.payload.slides.findIndex((s) => s.id === slide.id) + 1 : 0
  const totalSlides = post.payload.slides.length
  const chrome = resolveEditorialChrome(post, slide)

  const layout =
    slide?.layoutVariant ??
    (isCoverFrame ? post.payload.layoutVariant : undefined) ??
    "default"

  const centered =
    layout === "minimal-type" ||
    layout === "quote" ||
    layout === "sparse-brand" ||
    layout === "ornamental-brand" ||
    (isCoverFrame && (layout === "statement-cover" || layout === "default"))

  const carouselVariant = (() => {
    if (!slide) return "cover"
    if (layout === "quote" && slide.quote) return "quote"
    if (layout === "comparison" && slide.comparisonItems && slide.comparisonItems.length > 0) {
      return "comparison"
    }
    if (layout === "stat-bar" && slide.statBar) return "stat-bar"
    if (layout === "failure-modes" && slide.failureItems && slide.failureItems.length > 0) {
      return "failure-modes"
    }
    if (layout === "diagram" && slide.graphItems && slide.graphItems.length > 0) return "diagram"
    if (layout === "callout-stack" && slide.callouts && slide.callouts.length > 0) {
      return "callout-stack"
    }
    return "default"
  })()

  const elementCount =
    slide === null ? getCarouselCoverElementCount(post) : getCarouselSlideElementCount(post, slide)

  const g = useSequentialContentMotion(frame, elementCount, {
    postId: post.id,
    slideId: slide?.id ?? "main",
    variant: carouselVariant,
  })

  if (isCoverFrame) {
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
            centered ? "items-center justify-center text-center" : "justify-end",
          )}
          style={contentInsetsStyle(format)}
        >
          {imageUrl ? (
            <div ref={g.refs.ref0} style={g.styles?.[0]}>
              <BlockImage
                src={imageUrl}
                format={format}
                variant="carouselCover"
                className={cn(centered && "w-full max-w-2xl")}
              />
            </div>
          ) : null}
          <div ref={imageUrl ? g.refs.ref1 : g.refs.ref0} style={g.styles?.[imageUrl ? 1 : 0]}>
            <BlockEyebrow className={cn(centered && "mx-auto")}>Ai /abs</BlockEyebrow>
          </div>
          <div ref={imageUrl ? g.refs.ref2 : g.refs.ref1} style={g.styles?.[imageUrl ? 2 : 1]}>
            <BlockTitle cat={cat} preset="carousel-cover">
              {headline}
            </BlockTitle>
          </div>
          {intro ? (
            <div ref={imageUrl ? g.refs.ref3 : g.refs.ref2} style={g.styles?.[imageUrl ? 3 : 2]}>
              <BlockBody
                className={cn(
                  "mt-6",
                  centered && "mx-auto max-w-2xl",
                  !centered && "max-w-[85%]",
                  cat === "landscape" ? "text-2xl" : "text-3xl",
                )}
              >
                {intro}
              </BlockBody>
            </div>
          ) : null}
          {cta ? (
            <div
              ref={
                !imageUrl && !intro
                  ? g.refs.ref2
                  : !imageUrl && intro
                    ? g.refs.ref3
                    : imageUrl && !intro
                      ? g.refs.ref3
                      : g.refs.ref4
              }
              style={
                g.styles?.[
                  !imageUrl && !intro ? 2 : !imageUrl && intro ? 3 : imageUrl && !intro ? 3 : 4
                ]
              }
              className={cn("mt-10", centered && "flex justify-center")}
            >
              <BlockCta>{cta}</BlockCta>
            </div>
          ) : null}
        </div>
      </TemplateChrome>
    )
  }

  if (layout === "quote" && slide.quote) {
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
          className="relative z-10 flex min-h-0 flex-1 flex-col justify-center"
          style={contentInsetsStyle(format)}
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-display font-black text-[300px] text-primary/5">
            "
          </div>
          <div ref={g.refs.ref0} style={g.styles?.[0]} className="relative mx-auto max-w-2xl text-center">
            <blockquote className="font-display text-4xl font-bold leading-[0.9] tracking-tight text-balance text-foreground md:text-5xl">
              {slide.quote}
            </blockquote>
          </div>
          {slide.quoteAttribution ? (
            <div ref={g.refs.ref1} style={g.styles?.[1]} className="mt-8 text-center">
              <p className="font-display text-xl font-medium tracking-wide text-primary uppercase">
                — {slide.quoteAttribution}
              </p>
            </div>
          ) : null}
        </div>
      </TemplateChrome>
    )
  }

  if (layout === "comparison" && slide.comparisonItems && slide.comparisonItems.length > 0) {
    const row = slide.comparisonItems[0]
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
            {slide.eyebrow ? (
              <div className="mb-6">
                <BlockEyebrow className="mb-0">{slide.eyebrow}</BlockEyebrow>
              </div>
            ) : null}
            <CarouselSlideHeading slideIndex={slideIndex} title={slide.title} cat={cat} />
            {slide.kicker ? (
              <p className="mt-3 max-w-[95%] text-pretty text-lg leading-relaxed text-muted-foreground">
                {slide.kicker}
              </p>
            ) : null}
          </div>
          <div ref={g.refs.ref1} style={g.styles?.[1]} className="mt-8 grid grid-cols-2 gap-6">
            <CarouselComparisonColumn side="left" caption={row.leftCaption ?? "Evitar"}>
              {row.left}
            </CarouselComparisonColumn>
            <CarouselComparisonColumn side="right" caption={row.rightCaption ?? "Mejor"}>
              {row.right}
            </CarouselComparisonColumn>
          </div>
          {slide.body ? (
            <div ref={g.refs.ref2} style={g.styles?.[2]}>
              <BlockBody className="mt-8 max-w-[90%] text-xl leading-relaxed">{slide.body}</BlockBody>
            </div>
          ) : null}
        </div>
      </TemplateChrome>
    )
  }

  if (layout === "stat-bar" && slide.statBar) {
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
            {slide.eyebrow ? (
              <div className="mb-6">
                <BlockEyebrow className="mb-0">{slide.eyebrow}</BlockEyebrow>
              </div>
            ) : null}
            <CarouselSlideHeading slideIndex={slideIndex} title={slide.title} cat={cat} />
            {slide.kicker ? (
              <p className="mt-3 max-w-[95%] text-pretty text-lg leading-relaxed text-muted-foreground">
                {slide.kicker}
              </p>
            ) : null}
          </div>
          <div ref={g.refs.ref1} style={g.styles?.[1]} className="mt-10">
            <SplitBarGraph
              leftPct={slide.statBar.leftPct}
              leftLabel={slide.statBar.leftLabel}
              rightLabel={slide.statBar.rightLabel}
            />
          </div>
          {slide.body ? (
            <div ref={g.refs.ref2} style={g.styles?.[2]}>
              <BlockBody className="mt-8 max-w-[90%] text-2xl">{slide.body}</BlockBody>
            </div>
          ) : null}
        </div>
      </TemplateChrome>
    )
  }

  if (layout === "failure-modes" && slide.failureItems && slide.failureItems.length > 0) {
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
            <CarouselSlideHeading
              slideIndex={slideIndex}
              title={slide.title}
              cat={cat}
              titleClassName="mb-8"
            />
          </div>
          <div ref={g.refs.ref1} style={g.styles?.[1]}>
            <ul className="flex flex-col gap-4">
              {slide.failureItems.map((item, i) => (
                <li
                  key={`${item.label}-${i}`}
                  className="flex items-start gap-5 rounded-lg border border-destructive/20 bg-destructive/5 p-4"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-destructive/20 font-display font-bold text-destructive">
                    !
                  </div>
                  <div className="min-w-0 flex-1 pt-1">
                    <p className="text-lg font-semibold text-foreground">{item.label}</p>
                    {item.sublabel ? (
                      <p className="mt-1 text-muted-foreground">{item.sublabel}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TemplateChrome>
    )
  }

  if (layout === "diagram" && slide.graphItems && slide.graphItems.length > 0) {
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
            <CarouselSlideHeading slideIndex={slideIndex} title={slide.title} cat={cat} />
          </div>
          <div ref={g.refs.ref1} style={g.styles?.[1]} className="mt-8 space-y-6">
            {slide.graphItems.map((graphItem, i) => (
              <BlockGraph key={i} item={graphItem} />
            ))}
          </div>
          {slide.body ? (
            <div ref={g.refs.ref2} style={g.styles?.[2]}>
              <BlockBody className="mt-8 text-2xl">{slide.body}</BlockBody>
            </div>
          ) : null}
        </div>
      </TemplateChrome>
    )
  }

  if (layout === "callout-stack" && slide.callouts && slide.callouts.length > 0) {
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
            <CarouselSlideHeading slideIndex={slideIndex} title={slide.title} cat={cat} />
          </div>
          <div ref={g.refs.ref1} style={g.styles?.[1]} className="mt-8 flex flex-col gap-4">
            {slide.callouts.map((c, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-xl border border-primary/20 bg-background/90 p-5 shadow-lg backdrop-blur-md",
                  i === 1 && "ml-6",
                  i === 2 && "ml-12",
                )}
              >
                <p className="text-lg font-medium leading-relaxed text-foreground">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </TemplateChrome>
    )
  }

  const bodyCentered = layout === "minimal-type" || layout === "sparse-brand" || layout === "ornamental-brand"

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
          bodyCentered ? "justify-center" : "justify-end",
        )}
        style={contentInsetsStyle(format)}
      >
        {slide.imageUrl ? (
          <div ref={g.refs.ref0} style={g.styles?.[0]}>
            <BlockImage src={slide.imageUrl} format={format} variant="carouselSlide" />
          </div>
        ) : null}
        <div
          ref={slide.imageUrl ? g.refs.ref1 : g.refs.ref0}
          style={g.styles?.[slide.imageUrl ? 1 : 0]}
          className={cn("mb-4 flex items-baseline gap-3", bodyCentered && "justify-center")}
        >
          <span
            className={cn(
              "font-display font-black text-primary",
              cat === "landscape" ? "text-6xl" : "text-8xl",
            )}
          >
            {String(slideIndex).padStart(2, "0")}
          </span>
          <span className="text-xl font-bold text-primary/40">
            / {String(totalSlides).padStart(2, "0")}
          </span>
        </div>
        <div ref={slide.imageUrl ? g.refs.ref2 : g.refs.ref1} style={g.styles?.[slide.imageUrl ? 2 : 1]}>
          <h2
            className={cn(
              "font-display font-black leading-[0.9] tracking-tight text-balance text-foreground",
              bodyCentered && "text-center",
              cat === "landscape" ? "text-5xl" : "text-6xl",
            )}
          >
            {slide.title}
          </h2>
        </div>
        {slide.body ? (
          <div ref={slide.imageUrl ? g.refs.ref3 : g.refs.ref2} style={g.styles?.[slide.imageUrl ? 3 : 2]}>
            <BlockBody
              className={cn(
                "mt-6",
                bodyCentered && "mx-auto max-w-2xl text-center",
                !bodyCentered && "max-w-[90%]",
                cat === "landscape" ? "text-2xl" : "text-3xl",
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

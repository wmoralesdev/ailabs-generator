import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"

import type { CoverPresence } from "./cover-choreography"
import type { InvitePresence } from "./invite-choreography"

type CoverPost = Extract<GeneratorPost, { kind: "cover" }>
type InvitePost = Extract<GeneratorPost, { kind: "invite" }>
type CarouselPost = Extract<GeneratorPost, { kind: "carousel" }>
type MiniTutorialPost = Extract<GeneratorPost, { kind: "miniTutorial" }>
type CommandCardPost = Extract<GeneratorPost, { kind: "commandCard" }>
type ThreadCoverPost = Extract<GeneratorPost, { kind: "threadCover" }>
type SpoilerPost = Extract<GeneratorPost, { kind: "spoiler" }>

export function getCoverPresence(post: CoverPost, slide: ContentSlide | null): CoverPresence {
  const p = post.payload
  const { subhead, cta, imageUrl, layoutVariant = "default", eyebrow } = p
  const body = slide?.body ?? subhead
  const isStatement =
    layoutVariant === "statement-cover" ||
    layoutVariant === "sparse-brand" ||
    layoutVariant === "ornamental-brand" ||
    layoutVariant === "minimal-type"

  return {
    image: Boolean(imageUrl),
    ornament: layoutVariant === "ornamental-brand",
    eyebrow: isStatement ? Boolean(eyebrow) : Boolean(eyebrow || !slide),
    title: true,
    body: Boolean(body),
    cta: Boolean(cta && !slide),
  }
}

export function getInvitePresence(post: InvitePost, slide: ContentSlide | null): InvitePresence {
  const p = post.payload
  const body = slide?.body ?? p.description
  const hosts = !slide && p.hosts && p.hosts.length > 0 ? p.hosts : null
  const mediaSrc = slide ? slide.imageUrl : p.imageUrl
  const showLegacyMediaRow = Boolean(!slide && !hosts && mediaSrc)

  return {
    eyebrow: true,
    title: true,
    middle: Boolean(!slide && (hosts || showLegacyMediaRow)),
    infoCard: !slide,
    body: Boolean(body),
    accentLine: true,
  }
}

/** Carousel cover frame (slide === null): matches `carousel-template` cover branch. */
export function getCarouselCoverElementCount(post: CarouselPost): number {
  const { intro, cta, imageUrl } = post.payload
  let n = 0
  if (imageUrl) n++
  n += 2
  if (intro) n++
  if (cta) n++
  return n
}

function carouselSlideLayout(post: CarouselPost, slide: ContentSlide): string {
  return slide.layoutVariant ?? post.payload.layoutVariant ?? "default"
}

/** Content slide in a carousel: matches `carousel-template` slide branches. */
export function getCarouselSlideElementCount(post: CarouselPost, slide: ContentSlide): number {
  const layout = carouselSlideLayout(post, slide)

  if (layout === "quote" && slide.quote) {
    return 1 + (slide.quoteAttribution ? 1 : 0)
  }

  if (layout === "comparison" && slide.comparisonItems && slide.comparisonItems.length > 0) {
    return 2 + (slide.body ? 1 : 0)
  }

  if (layout === "stat-bar" && slide.statBar) {
    return 2 + (slide.body ? 1 : 0)
  }

  if (layout === "failure-modes" && slide.failureItems && slide.failureItems.length > 0) {
    return 2
  }

  if (layout === "diagram" && slide.graphItems && slide.graphItems.length > 0) {
    return 2 + (slide.body ? 1 : 0)
  }

  if (layout === "callout-stack" && slide.callouts && slide.callouts.length > 0) {
    return 2
  }

  let n = 0
  if (slide.imageUrl) n++
  n += 2
  if (slide.body) n++
  return n
}

export function getInfographicSequentialElementCount(): number {
  return 3
}

export function getMiniTutorialSequentialElementCount(_post: MiniTutorialPost, slide: ContentSlide | null): number {
  void _post
  if (slide) {
    return 2 + (slide.body ? 1 : 0)
  }
  return 3
}

export function getChecklistSequentialElementCount(): number {
  return 3
}

export function getCommandCardSequentialElementCount(post: CommandCardPost): number {
  const { tip, warning } = post.payload
  return 3 + (tip ? 1 : 0) + (warning ? 1 : 0)
}

export function getThreadCoverSequentialElementCount(post: ThreadCoverPost): number {
  const { subhead, cta } = post.payload
  return 2 + (subhead ? 1 : 0) + (cta ? 1 : 0)
}

export function getSpoilerSequentialElementCount(post: SpoilerPost): number {
  const { hint, revealDate } = post.payload
  return 3 + (hint ? 1 : 0) + (revealDate ? 1 : 0)
}

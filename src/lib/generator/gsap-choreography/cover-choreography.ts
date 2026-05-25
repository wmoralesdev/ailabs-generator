import gsap from "gsap"
import { GSAP_REPEAT_DELAY_SECONDS } from "./gsap-repeat-delay"
import type { CSSProperties } from "react"


export type CoverPlainTarget = {
  y: number
  autoAlpha: number
  scale: number
  scaleX: number
}

export function createCoverPlainTarget(): CoverPlainTarget {
  return { y: 0, autoAlpha: 1, scale: 1, scaleX: 1 }
}

export type CoverPresence = {
  image: boolean
  ornament: boolean
  eyebrow: boolean
  title: boolean
  body: boolean
  cta: boolean
}

export function buildCoverTimeline(targets: {
  image?: CoverPlainTarget
  ornament?: CoverPlainTarget
  eyebrow?: CoverPlainTarget
  title?: CoverPlainTarget
  body?: CoverPlainTarget
  cta?: CoverPlainTarget
}): gsap.core.Timeline {
  const { image, ornament, eyebrow, title, body, cta } = targets

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "power2.out" },
  })

  if (image) {
    tl.fromTo(
      image,
      { y: 16, autoAlpha: 0, scale: 1.04 },
      { y: 0, autoAlpha: 1, scale: 1, duration: 0.9 },
      0,
    )
  }

  if (ornament) {
    tl.fromTo(
      ornament,
      { autoAlpha: 0, scaleX: 0.7 },
      { autoAlpha: 1, scaleX: 1, duration: 0.6 },
      0.15,
    )
  }

  const eyebrowStart = image ? 0.2 : 0
  if (eyebrow) {
    tl.fromTo(
      eyebrow,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.5 },
      eyebrowStart,
    )
  }

  if (title) {
    tl.fromTo(
      title,
      { y: 20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.8 },
      "-=0.35",
    )
  }

  if (body) {
    tl.fromTo(
      body,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.6 },
      "-=0.5",
    )
  }

  if (cta) {
    tl.fromTo(
      cta,
      { scale: 0.95, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(1.4)" },
      "-=0.3",
    )
  }

  const holdStart = tl.duration() + 0.15
  const exitStart = holdStart + 3.5

  if (title) {
    tl.to(title, { y: 4, duration: 0.8, ease: "sine.inOut" }, holdStart)
    tl.to(title, { y: 0, duration: 0.8, ease: "sine.inOut" }, holdStart + 0.8)
    tl.to(title, { y: -2, duration: 0.6, ease: "sine.inOut" }, holdStart + 1.7)
    tl.to(title, { y: 0, duration: 0.6, ease: "sine.inOut" }, holdStart + 2.3)
  }

  if (body) {
    tl.to(body, { y: 2.5, duration: 0.75, ease: "sine.inOut" }, holdStart + 0.3)
    tl.to(body, { y: 0, duration: 0.75, ease: "sine.inOut" }, holdStart + 1.05)
    tl.to(body, { y: -1.5, duration: 0.6, ease: "sine.inOut" }, holdStart + 1.9)
    tl.to(body, { y: 0, duration: 0.6, ease: "sine.inOut" }, holdStart + 2.5)
  }

  if (title) {
    tl.to(title, { autoAlpha: 0, y: -20, duration: 0.5 }, exitStart + 0.1)
  }

  if (image) {
    tl.to(
      image,
      { y: -3, scale: 1.01, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.15,
    )
    tl.to(
      image,
      { y: 0, scale: 1, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.9,
    )
    tl.to(
      image,
      { y: 2, scale: 1.005, duration: 0.6, ease: "sine.inOut" },
      holdStart + 1.95,
    )
    tl.to(
      image,
      { y: 0, scale: 1, duration: 0.6, ease: "sine.inOut" },
      holdStart + 2.55,
    )
    tl.to(image, { autoAlpha: 0, y: -16, scale: 1.04, duration: 0.6 }, exitStart)
  }

  if (cta) {
    tl.to(cta, { scale: 1.02, duration: 0.75, ease: "sine.inOut" }, holdStart + 0.45)
    tl.to(cta, { scale: 1, duration: 0.75, ease: "sine.inOut" }, holdStart + 1.2)
    tl.to(cta, { autoAlpha: 0, scale: 0.95, duration: 0.4 }, exitStart)
  }

  if (body) {
    tl.to(body, { autoAlpha: 0, y: -16, duration: 0.4 }, exitStart + 0.05)
  }

  if (eyebrow) {
    tl.to(eyebrow, { autoAlpha: 0, y: -12, duration: 0.3 }, exitStart + 0.18)
  }

  if (ornament) {
    tl.to(ornament, { autoAlpha: 0, scaleX: 0.7, duration: 0.3 }, exitStart + 0.2)
  }

  return tl
}

export function coverCycleSeconds(presence: CoverPresence): number {
  const t: Parameters<typeof buildCoverTimeline>[0] = {}
  if (presence.image) t.image = createCoverPlainTarget()
  if (presence.ornament) t.ornament = createCoverPlainTarget()
  if (presence.eyebrow) t.eyebrow = createCoverPlainTarget()
  if (presence.title) t.title = createCoverPlainTarget()
  if (presence.body) t.body = createCoverPlainTarget()
  if (presence.cta) t.cta = createCoverPlainTarget()
  const tl = buildCoverTimeline(t)
  return tl.duration() + GSAP_REPEAT_DELAY_SECONDS
}

export function sampleCoverAtTime(
  presence: CoverPresence,
  timeSeconds: number,
): Record<keyof CoverPresence, CoverPlainTarget | undefined> {
  const t: Parameters<typeof buildCoverTimeline>[0] = {}
  if (presence.image) t.image = createCoverPlainTarget()
  if (presence.ornament) t.ornament = createCoverPlainTarget()
  if (presence.eyebrow) t.eyebrow = createCoverPlainTarget()
  if (presence.title) t.title = createCoverPlainTarget()
  if (presence.body) t.body = createCoverPlainTarget()
  if (presence.cta) t.cta = createCoverPlainTarget()

  const tl = buildCoverTimeline(t)
  const cycle = tl.duration() + GSAP_REPEAT_DELAY_SECONDS
  const tt = ((timeSeconds % cycle) + cycle) % cycle
  const tw = Math.min(tt, tl.duration())
  tl.time(tw)

  return {
    image: presence.image ? t.image : undefined,
    ornament: presence.ornament ? t.ornament : undefined,
    eyebrow: presence.eyebrow ? t.eyebrow : undefined,
    title: presence.title ? t.title : undefined,
    body: presence.body ? t.body : undefined,
    cta: presence.cta ? t.cta : undefined,
  }
}

export function coverPlainToStyle(target: CoverPlainTarget): CSSProperties {
  return {
    opacity: target.autoAlpha,
    visibility: target.autoAlpha < 0.001 ? ("hidden" as const) : ("visible" as const),
    transform: `translate3d(0, ${target.y}px, 0) scale(${target.scale}) scaleX(${target.scaleX})`,
    willChange: "transform, opacity",
  }
}

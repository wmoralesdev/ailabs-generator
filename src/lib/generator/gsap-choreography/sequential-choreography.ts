import gsap from "gsap"
import { GSAP_REPEAT_DELAY_SECONDS } from "./gsap-repeat-delay"
import type { CSSProperties } from "react"


/** Plain object targets for deterministic Remotion / shared timeline sampling. */
export type SequentialPlainTarget = {
  y: number
  autoAlpha: number
  scale: number
}

export function createSequentialPlainTargets(n: number): Array<SequentialPlainTarget> {
  return Array.from({ length: n }, () => ({
    y: 0,
    autoAlpha: 1,
    scale: 1,
  }))
}

/**
 * Same tween graph as `use-sequential-content-gsap` (no repeat, no matchMedia).
 * `targets` length must match the number of visible content blocks (1–8).
 */
export function buildSequentialTimeline(targets: Array<SequentialPlainTarget>): gsap.core.Timeline {
  const els = targets
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "power2.out" },
  })

  if (els.length === 0) return tl

  if (els.length === 1) {
    tl.fromTo(
      els[0],
      { y: 16, autoAlpha: 0, scale: 1.04 },
      { y: 0, autoAlpha: 1, scale: 1, duration: 0.9 },
      0,
    )
  } else {
    tl.fromTo(
      els[0],
      { y: 16, autoAlpha: 0, scale: 1.04 },
      { y: 0, autoAlpha: 1, scale: 1, duration: 0.9 },
      0,
    )
    for (let i = 1; i < els.length - 1; i++) {
      tl.fromTo(
        els[i],
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6 },
        "-=0.5",
      )
    }
    const lastEl = els[els.length - 1]
    tl.fromTo(
      lastEl,
      { scale: 0.95, autoAlpha: 0 },
      { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(1.4)" },
      "-=0.3",
    )
  }

  const holdStart = tl.duration() + 0.15
  const exitStart = holdStart + 3.5

  for (let i = 0; i < els.length; i++) {
    const el = els[i]
    const phase = i * 0.1
    tl.to(el, { y: 4, duration: 0.8, ease: "sine.inOut" }, holdStart + phase)
    tl.to(el, { y: 0, duration: 0.8, ease: "sine.inOut" }, holdStart + 0.8 + phase)
    tl.to(el, { y: -2, duration: 0.6, ease: "sine.inOut" }, holdStart + 1.7 + phase * 0.4)
    tl.to(el, { y: 0, duration: 0.6, ease: "sine.inOut" }, holdStart + 2.3 + phase * 0.4)
  }

  if (els[0]) {
    tl.to(
      els[0],
      { y: -3, scale: 1.01, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.15,
    )
    tl.to(
      els[0],
      { y: 0, scale: 1, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.9,
    )
    tl.to(
      els[0],
      { y: 2, scale: 1.005, duration: 0.6, ease: "sine.inOut" },
      holdStart + 1.95,
    )
    tl.to(
      els[0],
      { y: 0, scale: 1, duration: 0.6, ease: "sine.inOut" },
      holdStart + 2.55,
    )
  }

  if (els.length > 1) {
    const lastEl = els[els.length - 1]
    tl.to(lastEl, { scale: 1.02, duration: 0.75, ease: "sine.inOut" }, holdStart + 0.45)
    tl.to(lastEl, { scale: 1, duration: 0.75, ease: "sine.inOut" }, holdStart + 1.2)
  }

  for (let i = els.length - 1; i >= 0; i--) {
    const el = els[i]
    const stagger = (els.length - 1 - i) * 0.07
    if (els.length === 1) {
      tl.to(el, { autoAlpha: 0, y: -16, scale: 1.04, duration: 0.6 }, exitStart + 0.1)
    } else if (i === els.length - 1) {
      tl.to(el, { autoAlpha: 0, scale: 0.95, duration: 0.4 }, exitStart + 0.02 + stagger)
    } else if (i === 0) {
      tl.to(el, { autoAlpha: 0, y: -16, scale: 1.04, duration: 0.6 }, exitStart + 0.1 + stagger)
    } else {
      tl.to(el, { autoAlpha: 0, y: -16, duration: 0.4 }, exitStart + 0.05 + stagger)
    }
  }

  return tl
}

export function sequentialCycleSeconds(elementCount: number): number {
  if (elementCount <= 0) return GSAP_REPEAT_DELAY_SECONDS
  const tl = buildSequentialTimeline(createSequentialPlainTargets(elementCount))
  return tl.duration() + GSAP_REPEAT_DELAY_SECONDS
}

export function sampleSequentialAtTime(
  elementCount: number,
  timeSeconds: number,
): Array<SequentialPlainTarget> {
  const targets = createSequentialPlainTargets(elementCount)
  const tl = buildSequentialTimeline(targets)
  const cycle = tl.duration() + GSAP_REPEAT_DELAY_SECONDS
  const tt = ((timeSeconds % cycle) + cycle) % cycle
  const tw = Math.min(tt, tl.duration())
  tl.time(tw)
  return targets
}

export function sequentialPlainToStyle(t: SequentialPlainTarget): CSSProperties {
  return {
    opacity: t.autoAlpha,
    visibility: t.autoAlpha < 0.001 ? ("hidden" as const) : ("visible" as const),
    transform: `translate3d(0, ${t.y}px, 0) scale(${t.scale})`,
    willChange: "transform, opacity",
  }
}

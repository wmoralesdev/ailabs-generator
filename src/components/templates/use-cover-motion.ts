import { useMemo, useRef } from "react"

import type { CoverPresence } from "@/lib/generator/gsap-choreography/cover-choreography"
import type { CSSProperties, RefObject } from "react"
import {
  coverCycleSeconds,
  coverPlainToStyle,
  sampleCoverAtTime,
} from "@/lib/generator/gsap-choreography/cover-choreography"
import { REMOTION_FPS } from "@/lib/generator/remotion-export-loop"

export interface CoverMotionRefs {
  image: RefObject<HTMLDivElement | null>
  ornament: RefObject<HTMLDivElement | null>
  eyebrow: RefObject<HTMLDivElement | null>
  title: RefObject<HTMLDivElement | null>
  body: RefObject<HTMLDivElement | null>
  cta: RefObject<HTMLDivElement | null>
}

export type CoverSlotStyles = {
  image?: CSSProperties
  ornament?: CSSProperties
  eyebrow?: CSSProperties
  title?: CSSProperties
  body?: CSSProperties
  cta?: CSSProperties
}

/**
 * Frame-sampled GSAP choreography (preview + Remotion). When `frame` is
 * undefined, no motion styles are applied.
 */
export function useCoverMotion(
  frame: number | undefined,
  presence: CoverPresence,
): { refs: CoverMotionRefs; styles: CoverSlotStyles | null } {
  const image = useRef<HTMLDivElement>(null)
  const ornament = useRef<HTMLDivElement>(null)
  const eyebrow = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const cta = useRef<HTMLDivElement>(null)

  const styles = useMemo((): CoverSlotStyles | null => {
    if (frame === undefined) return null
    const cycleSeconds = coverCycleSeconds(presence)
    const timeSeconds = ((frame / REMOTION_FPS) % cycleSeconds + cycleSeconds) % cycleSeconds
    const sampled = sampleCoverAtTime(presence, timeSeconds)
    return {
      image: sampled.image ? coverPlainToStyle(sampled.image) : undefined,
      ornament: sampled.ornament ? coverPlainToStyle(sampled.ornament) : undefined,
      eyebrow: sampled.eyebrow ? coverPlainToStyle(sampled.eyebrow) : undefined,
      title: sampled.title ? coverPlainToStyle(sampled.title) : undefined,
      body: sampled.body ? coverPlainToStyle(sampled.body) : undefined,
      cta: sampled.cta ? coverPlainToStyle(sampled.cta) : undefined,
    }
  }, [frame, presence])

  return {
    refs: { image, ornament, eyebrow, title, body, cta },
    styles,
  }
}

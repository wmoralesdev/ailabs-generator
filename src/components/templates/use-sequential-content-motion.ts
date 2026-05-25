import { useMemo, useRef } from "react"
import type { CSSProperties, RefObject } from "react"

import {
  sampleSequentialAtTime,
  sequentialCycleSeconds,
  sequentialPlainToStyle,
} from "@/lib/generator/gsap-choreography/sequential-choreography"
import { REMOTION_FPS } from "@/lib/generator/remotion-export-loop"

export type SequentialContentMotionRefs = {
  ref0: RefObject<HTMLDivElement | null>
  ref1: RefObject<HTMLDivElement | null>
  ref2: RefObject<HTMLDivElement | null>
  ref3: RefObject<HTMLDivElement | null>
  ref4: RefObject<HTMLDivElement | null>
  ref5: RefObject<HTMLDivElement | null>
  ref6: RefObject<HTMLDivElement | null>
  ref7: RefObject<HTMLDivElement | null>
}

/**
 * @param elementCount Number of visible sequential blocks (1–8), must match the template DOM.
 */
export function useSequentialContentMotion(
  frame: number | undefined,
  elementCount: number,
  _deps: {
    postId: string
    slideId?: string
    variant?: string
  },
): { refs: SequentialContentMotionRefs; styles: Array<CSSProperties | undefined> | null } {
  void _deps
  const ref0 = useRef<HTMLDivElement>(null)
  const ref1 = useRef<HTMLDivElement>(null)
  const ref2 = useRef<HTMLDivElement>(null)
  const ref3 = useRef<HTMLDivElement>(null)
  const ref4 = useRef<HTMLDivElement>(null)
  const ref5 = useRef<HTMLDivElement>(null)
  const ref6 = useRef<HTMLDivElement>(null)
  const ref7 = useRef<HTMLDivElement>(null)

  const styles = useMemo((): Array<CSSProperties | undefined> | null => {
    if (frame === undefined || elementCount <= 0) return null
    const cycleSeconds = sequentialCycleSeconds(elementCount)
    const timeSeconds = ((frame / REMOTION_FPS) % cycleSeconds + cycleSeconds) % cycleSeconds
    const targets = sampleSequentialAtTime(elementCount, timeSeconds)
    return targets.map((t) => sequentialPlainToStyle(t))
  }, [frame, elementCount])

  return {
    refs: { ref0, ref1, ref2, ref3, ref4, ref5, ref6, ref7 },
    styles,
  }
}

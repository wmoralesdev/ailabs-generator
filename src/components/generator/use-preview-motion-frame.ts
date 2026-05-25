import { useEffect, useRef, useState } from "react"

import { REMOTION_FPS } from "@/lib/generator/remotion-export-loop"

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return reduced
}

/**
 * When enabled, returns a **continuous** loop phase 0 … loopFrames (exclusive)
 * driven by `requestAnimationFrame` so sine/grid motion is smooth in the browser.
 * Remotion still uses integer frames; math in `remotion-export-loop` accepts floats.
 * Spoiler scramble should use `Math.floor(frame) % loopFrames`.
 */
export function usePreviewMotionFrame(enabled: boolean, loopFrames: number): number | undefined {
  const [frame, setFrame] = useState(0)
  const rafRef = useRef<number>(0)

  const loopMs = (loopFrames / REMOTION_FPS) * 1000

  useEffect(() => {
    if (!enabled || loopFrames <= 0) {
      setFrame(0)
      return
    }
    const start = performance.now()
    const tick = (now: number) => {
      const elapsed = (now - start) % loopMs
      setFrame((elapsed / loopMs) * loopFrames)
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [enabled, loopFrames, loopMs])

  return enabled ? frame : undefined
}

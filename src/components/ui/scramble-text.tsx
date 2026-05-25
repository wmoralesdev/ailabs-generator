import { useCallback, useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const GLYPH_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*!?<>{}[]"

function scrambleString(source: string, seed: number): string {
  const chars: Array<string> = []
  for (let i = 0; i < source.length; i++) {
    if (source[i] === " ") {
      chars.push(" ")
    } else {
      const idx = ((seed * 31 + i * 17) ^ (seed >> 3)) % GLYPH_POOL.length
      chars.push(GLYPH_POOL[Math.abs(idx) % GLYPH_POOL.length])
    }
  }
  return chars.join("")
}

export type ScrambleTextProps = {
  text: string
  className?: string
  /** Remotion frame number — when provided, uses deterministic scramble instead of rAF */
  frame?: number
  /** Interval in ms between scramble updates (rAF mode). Lower = faster cycling. Default 150. */
  intervalMs?: number
}

export function ScrambleText({ text, className, frame, intervalMs = 150 }: ScrambleTextProps) {
  const [seed, setSeed] = useState(0)
  const rafRef = useRef<number>(0)
  const lastUpdate = useRef(0)

  const tick = useCallback(
    (time: number) => {
      if (time - lastUpdate.current >= intervalMs) {
        setSeed((s) => s + 1)
        lastUpdate.current = time
      }
      rafRef.current = requestAnimationFrame(tick)
    },
    [intervalMs],
  )

  useEffect(() => {
    if (frame !== undefined) return
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tick, frame])

  const activeSeed = frame !== undefined ? frame : seed
  const scrambled = scrambleString(text, activeSeed)

  return (
    <span className={cn("glitch select-none", className)} data-text={scrambled} aria-hidden>
      {scrambled}
    </span>
  )
}

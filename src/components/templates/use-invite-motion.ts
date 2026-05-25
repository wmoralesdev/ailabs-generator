import { useMemo, useRef } from "react"
import type { CSSProperties, RefObject } from "react"

import type { InvitePresence } from "@/lib/generator/gsap-choreography/invite-choreography"
import {
  inviteCycleSeconds,
  invitePlainToStyle,
  sampleInviteAtTime,
} from "@/lib/generator/gsap-choreography/invite-choreography"
import { REMOTION_FPS } from "@/lib/generator/remotion-export-loop"

export interface InviteMotionRefs {
  eyebrow: RefObject<HTMLDivElement | null>
  title: RefObject<HTMLDivElement | null>
  middle: RefObject<HTMLDivElement | null>
  infoCard: RefObject<HTMLDivElement | null>
  body: RefObject<HTMLDivElement | null>
  accentLine: RefObject<HTMLDivElement | null>
}

export type InviteSlotStyles = {
  eyebrow?: CSSProperties
  title?: CSSProperties
  middle?: CSSProperties
  infoCard?: CSSProperties
  body?: CSSProperties
  accentLine?: CSSProperties
}

export function useInviteMotion(
  frame: number | undefined,
  presence: InvitePresence,
): { refs: InviteMotionRefs; styles: InviteSlotStyles | null } {
  const eyebrow = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const middle = useRef<HTMLDivElement>(null)
  const infoCard = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const accentLine = useRef<HTMLDivElement>(null)

  const styles = useMemo((): InviteSlotStyles | null => {
    if (frame === undefined) return null
    const cycleSeconds = inviteCycleSeconds(presence)
    const timeSeconds = ((frame / REMOTION_FPS) % cycleSeconds + cycleSeconds) % cycleSeconds
    const sampled = sampleInviteAtTime(presence, timeSeconds)
    return {
      eyebrow: sampled.eyebrow ? invitePlainToStyle(sampled.eyebrow) : undefined,
      title: sampled.title ? invitePlainToStyle(sampled.title) : undefined,
      middle: sampled.middle ? invitePlainToStyle(sampled.middle) : undefined,
      infoCard: sampled.infoCard ? invitePlainToStyle(sampled.infoCard) : undefined,
      body: sampled.body ? invitePlainToStyle(sampled.body) : undefined,
      accentLine: sampled.accentLine ? invitePlainToStyle(sampled.accentLine) : undefined,
    }
  }, [frame, presence])

  return {
    refs: { eyebrow, title, middle, infoCard, body, accentLine },
    styles,
  }
}

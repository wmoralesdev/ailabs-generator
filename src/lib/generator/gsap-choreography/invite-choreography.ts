import gsap from "gsap"
import { GSAP_REPEAT_DELAY_SECONDS } from "./gsap-repeat-delay"
import type { CSSProperties } from "react"


export type InvitePlainTarget = {
  y: number
  autoAlpha: number
  scale: number
  scaleX: number
}

export function createInvitePlainTarget(): InvitePlainTarget {
  return { y: 0, autoAlpha: 1, scale: 1, scaleX: 1 }
}

export type InvitePresence = {
  eyebrow: boolean
  title: boolean
  middle: boolean
  infoCard: boolean
  body: boolean
  accentLine: boolean
}

export function buildInviteTimeline(targets: {
  eyebrow?: InvitePlainTarget
  title?: InvitePlainTarget
  middle?: InvitePlainTarget
  infoCard?: InvitePlainTarget
  body?: InvitePlainTarget
  accentLine?: InvitePlainTarget
}): gsap.core.Timeline {
  const { eyebrow, title, middle, infoCard, body, accentLine } = targets

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "power2.out" },
  })

  if (eyebrow) {
    tl.fromTo(
      eyebrow,
      { y: 12, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.5 },
      0,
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

  if (middle) {
    tl.fromTo(
      middle,
      { y: 16, autoAlpha: 0, scale: 1.04 },
      { y: 0, autoAlpha: 1, scale: 1, duration: 0.9 },
      ">0.05",
    )
  }

  if (infoCard) {
    tl.fromTo(
      infoCard,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.6 },
      "-=0.5",
    )
  }

  if (body) {
    tl.fromTo(
      body,
      { y: 16, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.6 },
      "-=0.45",
    )
  }

  if (accentLine) {
    tl.fromTo(
      accentLine,
      { autoAlpha: 0, scaleX: 0.7 },
      { autoAlpha: 1, scaleX: 1, duration: 0.5, ease: "back.out(1.4)" },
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

  if (infoCard) {
    tl.to(
      infoCard,
      { y: 2, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.35,
    )
    tl.to(
      infoCard,
      { y: 0, duration: 0.75, ease: "sine.inOut" },
      holdStart + 1.1,
    )
    tl.to(
      infoCard,
      { scale: 1.01, duration: 0.6, ease: "sine.inOut" },
      holdStart + 2,
    )
    tl.to(
      infoCard,
      { scale: 1, duration: 0.6, ease: "sine.inOut" },
      holdStart + 2.6,
    )
  }

  if (middle) {
    tl.to(
      middle,
      { y: -3, scale: 1.01, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.15,
    )
    tl.to(
      middle,
      { y: 0, scale: 1, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.9,
    )
    tl.to(
      middle,
      { y: 2, scale: 1.005, duration: 0.6, ease: "sine.inOut" },
      holdStart + 1.95,
    )
    tl.to(
      middle,
      { y: 0, scale: 1, duration: 0.6, ease: "sine.inOut" },
      holdStart + 2.55,
    )
  }

  if (accentLine) {
    tl.to(
      accentLine,
      { scaleX: 1.04, duration: 0.75, ease: "sine.inOut" },
      holdStart + 0.45,
    )
    tl.to(
      accentLine,
      { scaleX: 1, duration: 0.75, ease: "sine.inOut" },
      holdStart + 1.2,
    )
  }

  if (title) {
    tl.to(title, { autoAlpha: 0, y: -20, duration: 0.5 }, exitStart + 0.1)
  }

  if (middle) {
    tl.to(
      middle,
      { autoAlpha: 0, y: -16, scale: 1.04, duration: 0.6 },
      exitStart,
    )
  }

  if (infoCard) {
    tl.to(
      infoCard,
      { autoAlpha: 0, y: -12, duration: 0.45 },
      exitStart + 0.05,
    )
  }

  if (body) {
    tl.to(body, { autoAlpha: 0, y: -16, duration: 0.4 }, exitStart + 0.08)
  }

  if (accentLine) {
    tl.to(accentLine, { autoAlpha: 0, scaleX: 0.7, duration: 0.3 }, exitStart + 0.12)
  }

  if (eyebrow) {
    tl.to(eyebrow, { autoAlpha: 0, y: -12, duration: 0.3 }, exitStart + 0.18)
  }

  return tl
}

export function inviteCycleSeconds(presence: InvitePresence): number {
  const t: Parameters<typeof buildInviteTimeline>[0] = {}
  if (presence.eyebrow) t.eyebrow = createInvitePlainTarget()
  if (presence.title) t.title = createInvitePlainTarget()
  if (presence.middle) t.middle = createInvitePlainTarget()
  if (presence.infoCard) t.infoCard = createInvitePlainTarget()
  if (presence.body) t.body = createInvitePlainTarget()
  if (presence.accentLine) t.accentLine = createInvitePlainTarget()
  const tl = buildInviteTimeline(t)
  return tl.duration() + GSAP_REPEAT_DELAY_SECONDS
}

export function sampleInviteAtTime(
  presence: InvitePresence,
  timeSeconds: number,
): Record<keyof InvitePresence, InvitePlainTarget | undefined> {
  const t: Parameters<typeof buildInviteTimeline>[0] = {}
  if (presence.eyebrow) t.eyebrow = createInvitePlainTarget()
  if (presence.title) t.title = createInvitePlainTarget()
  if (presence.middle) t.middle = createInvitePlainTarget()
  if (presence.infoCard) t.infoCard = createInvitePlainTarget()
  if (presence.body) t.body = createInvitePlainTarget()
  if (presence.accentLine) t.accentLine = createInvitePlainTarget()

  const tl = buildInviteTimeline(t)
  const cycle = tl.duration() + GSAP_REPEAT_DELAY_SECONDS
  const tt = ((timeSeconds % cycle) + cycle) % cycle
  const tw = Math.min(tt, tl.duration())
  tl.time(tw)

  return {
    eyebrow: presence.eyebrow ? t.eyebrow : undefined,
    title: presence.title ? t.title : undefined,
    middle: presence.middle ? t.middle : undefined,
    infoCard: presence.infoCard ? t.infoCard : undefined,
    body: presence.body ? t.body : undefined,
    accentLine: presence.accentLine ? t.accentLine : undefined,
  }
}

export function invitePlainToStyle(target: InvitePlainTarget): CSSProperties {
  return {
    opacity: target.autoAlpha,
    visibility: target.autoAlpha < 0.001 ? ("hidden" as const) : ("visible" as const),
    transform: `translate3d(0, ${target.y}px, 0) scale(${target.scale}) scaleX(${target.scaleX})`,
    willChange: "transform, opacity",
  }
}

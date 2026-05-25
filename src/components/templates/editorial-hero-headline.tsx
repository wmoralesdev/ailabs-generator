import type { ReactNode } from "react"

import type { FormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

/**
 * Shared display styling. Line-height is **not** in BASE: cover presets use huge `rem`
 * sizes, so the same `leading-normal` as infographic reads as oversized vertical gaps.
 */
const BASE =
  "font-display font-black tracking-tighter text-balance bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent"

export type EditorialHeroPreset =
  | "cover-statement"
  | "cover-editorial"
  | "carousel-cover"
  | "invite"
  | "invite-hero"
  | "infographic"
  | "checklist"
  | "spoiler"
  | "tutorial"
  | "thread"

/** Tight stack for large display (cover / carousel hero); normal for smaller-scale heroes. */
const LEADING: Record<EditorialHeroPreset, string> = {
  "cover-statement": "leading-none",
  "cover-editorial": "leading-none",
  "carousel-cover": "leading-none",
  invite: "leading-normal",
  "invite-hero": "leading-tight",
  infographic: "leading-normal",
  checklist: "leading-normal",
  spoiler: "leading-normal",
  tutorial: "leading-tight",
  thread: "leading-normal",
}

const SIZES: Record<
  EditorialHeroPreset,
  Record<FormatCategory, string>
> = {
  "cover-statement": {
    story: "text-[6.5rem]",
    portrait: "text-[6.5rem]",
    square: "text-[5.5rem]",
    landscape: "text-6xl",
  },
  "cover-editorial": {
    story: "text-[7.5rem]",
    portrait: "text-[7.5rem]",
    square: "text-[6rem]",
    landscape: "text-[5rem]",
  },
  "carousel-cover": {
    story: "text-[6.5rem]",
    portrait: "text-[6.5rem]",
    square: "text-[5.5rem]",
    landscape: "text-[4.5rem]",
  },
  invite: {
    story: "text-5xl",
    portrait: "text-5xl",
    square: "text-5xl",
    landscape: "text-4xl",
  },
  "invite-hero": {
    story: "text-[5.5rem]",
    portrait: "text-[5.5rem]",
    square: "text-[4.5rem]",
    landscape: "text-[3.5rem]",
  },
  infographic: {
    story: "text-6xl",
    portrait: "text-6xl",
    square: "text-5xl",
    landscape: "text-5xl",
  },
  checklist: {
    story: "text-6xl",
    portrait: "text-6xl",
    square: "text-5xl",
    landscape: "text-4xl",
  },
  spoiler: {
    story: "text-7xl",
    portrait: "text-7xl",
    square: "text-6xl",
    landscape: "text-5xl",
  },
  tutorial: {
    story: "text-[5.5rem]",
    portrait: "text-[5.5rem]",
    square: "text-[4.5rem]",
    landscape: "text-5xl",
  },
  thread: {
    story: "text-7xl",
    portrait: "text-7xl",
    square: "text-6xl",
    landscape: "text-5xl",
  },
}

export function editorialHeroHeadlineClass(
  cat: FormatCategory,
  preset: EditorialHeroPreset,
): string {
  // `leading-*` must come **after** `text-*`: tailwind-merge treats font-size and
  // line-height as conflicting; a later `text-*` would otherwise drop `leading-*`.
  return cn(BASE, SIZES[preset][cat], LEADING[preset])
}

export function EditorialHeroHeadline({
  children,
  cat,
  preset,
  className,
}: {
  children: ReactNode
  cat: FormatCategory
  preset: EditorialHeroPreset
  className?: string
}) {
  return (
    <h1 className={cn(editorialHeroHeadlineClass(cat, preset), className)}>
      {children}
    </h1>
  )
}

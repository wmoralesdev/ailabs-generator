import type { CSSProperties } from "react"
import type { OutputFormat } from "./formats"

export type FormatCategory = "story" | "portrait" | "square" | "landscape"

export function getFormatCategory(format: OutputFormat): FormatCategory {
  const ratio = format.height / format.width
  if (ratio > 1.5) return "story"
  if (ratio > 1.1) return "portrait"
  if (ratio >= 0.7) return "square"
  return "landscape"
}

export type ContentInsets = { top: number; right: number; bottom: number; left: number }

/**
 * Applied to base inset values so content + chrome padding stay in sync across templates.
 * (0.75 = 25% tighter than the original 64/72 edge and 28/32 bottom gap.)
 */
const TEMPLATE_INSET_SCALE = 0.75

/** Extra top padding on `TemplateChrome` header for 9:16 (e.g. IG Story) to clear in-app overlays. */
const STORY_CHROME_TOP_EXTRA_PX = 80

/** Extra bottom padding on `TemplateChrome` footer for 9:16 (e.g. reply bar / home indicator). */
const STORY_CHROME_BOTTOM_EXTRA_PX = 96

function scaleInset(px: number): number {
  return Math.round(px * TEMPLATE_INSET_SCALE)
}

/** Safe-area inset from the frame edge (L/R/T); footer uses the same for symmetric padding. */
export function getFrameEdgeInsetPx(format: OutputFormat): number {
  const base = getFormatCategory(format) === "landscape" ? 64 : 72
  return scaleInset(base)
}

/** Space between the last content line and the footer divider (smaller than edge so we don’t stack edge + footer). */
function getContentGapAboveFooterPx(format: OutputFormat): number {
  const base = getFormatCategory(format) === "landscape" ? 28 : 32
  return scaleInset(base)
}

export function getContentInsets(format: OutputFormat): ContentInsets {
  const edge = getFrameEdgeInsetPx(format)
  const gap = getContentGapAboveFooterPx(format)
  return { top: edge, right: edge, bottom: gap, left: edge }
}

export function contentInsetsStyle(format: OutputFormat): CSSProperties {
  const i = getContentInsets(format)
  return { paddingTop: i.top, paddingRight: i.right, paddingBottom: i.bottom, paddingLeft: i.left }
}

/** Editorial chrome header: extra top inset on story formats only. */
export function chromeHeaderInsetStyle(format: OutputFormat): CSSProperties {
  const edge = getFrameEdgeInsetPx(format)
  const top =
    getFormatCategory(format) === "story"
      ? edge + STORY_CHROME_TOP_EXTRA_PX
      : edge
  return {
    paddingTop: top,
    paddingBottom: edge,
    paddingLeft: edge,
    paddingRight: edge,
  }
}

/** Editorial chrome footer: extra bottom inset on story formats only. */
export function chromeFooterInsetStyle(format: OutputFormat): CSSProperties {
  const edge = getFrameEdgeInsetPx(format)
  const bottom =
    getFormatCategory(format) === "story"
      ? edge + STORY_CHROME_BOTTOM_EXTRA_PX
      : edge
  return {
    paddingTop: edge,
    paddingBottom: bottom,
    paddingLeft: edge,
    paddingRight: edge,
  }
}

/** @deprecated Prefer `chromeFooterInsetStyle`; kept for callers that mirrored symmetric chrome. */
export function footerInsetsStyle(format: OutputFormat): CSSProperties {
  return chromeFooterInsetStyle(format)
}

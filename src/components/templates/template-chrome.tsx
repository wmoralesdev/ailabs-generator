import type { OutputFormat } from "@/lib/generator/formats"
import type { PartnerId } from "@/lib/generator/partners"
import type { ResolvedEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import type { GeneratorPost } from "@/lib/generator/types"
import { resolveLocationTag } from "@/lib/generator/resolve-location-tag"
import { AILABS_SOCIALS } from "@/lib/generator/brand-socials"
import { PARTNER_LABEL, partnerLogoDarkSrc } from "@/lib/generator/partners"
import {
  EXPORT_LOOP_FRAMES,
  contentFloatY,
  gridOffsets,
  topBarOpacity,
} from "@/lib/generator/remotion-export-loop"
import {
  chromeFooterInsetStyle,
  chromeHeaderInsetStyle,
} from "@/lib/generator/template-layout"
import { BlockImage } from "@/components/blocks/block-image"
import { SocialLinks } from "@/components/social-links"
import { AilabsLockup } from "@/components/ui/ailabs-lockup"
import { EditorialCurve } from "@/components/templates/editorial-ornaments"
import { usePreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"
import { cn } from "@/lib/utils"

/**
 * Grid visible top-left, fades toward bottom-right along the diagonal.
 * Stops are spread across the full 0–100% line so the fade is not bunched near ~50% of the diagonal
 * (which sits at the canvas center and reads like a centered / “half width” band).
 * Longer initial black run so the TL quadrant reads “full” before the fade.
 */
const GRID_ZONE_MASK_IMAGE =
  "linear-gradient(to bottom right, black 0%, black 18%, rgba(0,0,0,0.82) 30%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0.22) 66%, rgba(0,0,0,0.06) 84%, transparent 100%)"

/** Shared mask layout so the gradient maps to the full frame (TL→BR), not a cropped band. */
const GRID_MASK_LAYOUT = {
  WebkitMaskImage: GRID_ZONE_MASK_IMAGE,
  maskImage: GRID_ZONE_MASK_IMAGE,
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "0 0",
  maskPosition: "0 0",
} as const

export function TemplateChrome({
  post,
  children,
  format,
  className,
  partner,
  motionFrame,
  motionLoopFrames,
  resolvedChrome,
  disableContentFloat,
}: {
  post: GeneratorPost
  children: React.ReactNode
  format: OutputFormat
  className?: string
  /**
   * Optional partner mark: **header top-right** when corner branding is on; if `frame: false`,
   * the same asset renders **footer**-right (header hidden). Uses `*-dark.svg` assets.
   */
  partner?: PartnerId | null
  /** Remotion frame — enables minimal looping ambient motion; omit for static preview/PNG. */
  motionFrame?: number
  /** Must match `computeChoreographyCycleFrames(post)` when motion is on so grid/top bar stay in sync. */
  motionLoopFrames?: number
  resolvedChrome: ResolvedEditorialChrome
  /** When true, skip the single-block content float so GSAP per-element motion can take over. */
  disableContentFloat?: boolean
}) {
  const loopFrames = motionLoopFrames ?? EXPORT_LOOP_FRAMES

  const gridStyle =
    motionFrame !== undefined
      ? (() => {
          const { offsetX, offsetY } = gridOffsets(motionFrame, loopFrames)
          return {
            ...GRID_MASK_LAYOUT,
            backgroundPosition: `${offsetX}px ${offsetY}px` as const,
          } as const
        })()
      : GRID_MASK_LAYOUT

  const motionOn = motionFrame !== undefined
  const floatOn = motionOn && !disableContentFloat
  const y = floatOn ? contentFloatY(motionFrame, loopFrames) : 0
  const mainStyle = floatOn
    ? {
        transform: `translate3d(0, ${y}px, 0)`,
        backfaceVisibility: "hidden" as const,
      }
    : undefined

  const topBarStyle = motionOn ? { opacity: topBarOpacity(motionFrame, loopFrames) } : undefined

  const { background, topDecoration, ornament, showCornerBranding } =
    resolvedChrome

  const previewSurfaceTheme = usePreviewSurfaceTheme()

  const showGrid =
    background === "default" ||
    background === "grid" ||
    background === "dark-editorial" ||
    background === "accent-surface"

  const minimalCanvasClass =
    previewSurfaceTheme === "night" ? "bg-zinc-950 text-zinc-50" : "bg-background"

  /**
   * Solid base fills the frame (TL fully covered); primary tint is a separate overlay so export
   * and viewers composite the same opaque base + gradient stack.
   */
  const { solidRootClass, gradientOverlayClass } = (() => {
    if (background === "minimal") {
      return { solidRootClass: minimalCanvasClass, gradientOverlayClass: null as string | null }
    }
    if (background === "dark-editorial") {
      if (previewSurfaceTheme === "light") {
        return {
          solidRootClass: "bg-background text-foreground",
          gradientOverlayClass:
            "bg-gradient-to-br from-transparent via-transparent to-primary/20",
        }
      }
      if (previewSurfaceTheme === "night") {
        return {
          solidRootClass: "bg-zinc-950 text-zinc-50",
          gradientOverlayClass:
            "bg-gradient-to-br from-transparent via-zinc-900/35 to-primary/15",
        }
      }
      return {
        solidRootClass: "bg-zinc-950 text-zinc-50",
        gradientOverlayClass:
          "bg-gradient-to-br from-transparent via-zinc-900/45 to-primary/25",
      }
    }
    if (background === "accent-surface") {
      if (previewSurfaceTheme === "light") {
        return {
          solidRootClass: "bg-background",
          gradientOverlayClass:
            "bg-gradient-to-br from-transparent via-primary/12 to-primary/35",
        }
      }
      if (previewSurfaceTheme === "night") {
        return {
          solidRootClass: "bg-zinc-950 text-zinc-50",
          gradientOverlayClass:
            "bg-gradient-to-br from-transparent to-primary/20",
        }
      }
      return {
        solidRootClass: "bg-background",
        gradientOverlayClass:
          "bg-gradient-to-br from-transparent via-primary/10 to-primary/35",
      }
    }
    if (background === "grid") {
      if (previewSurfaceTheme === "night") {
        return {
          solidRootClass: "bg-zinc-950 text-zinc-50",
          gradientOverlayClass:
            "bg-gradient-to-br from-transparent to-primary/15",
        }
      }
      return { solidRootClass: "bg-background", gradientOverlayClass: null }
    }
    if (previewSurfaceTheme === "night") {
      return {
        solidRootClass: "bg-zinc-950 text-zinc-50",
        gradientOverlayClass:
          "bg-gradient-to-br from-transparent via-zinc-900/35 to-primary/20",
      }
    }
    return {
      solidRootClass: "bg-background",
      gradientOverlayClass:
        "bg-gradient-to-br from-transparent via-transparent to-primary/20",
    }
  })()

  const zincishCanvas =
    background === "dark-editorial" || previewSurfaceTheme === "night"

  const gridOpacityClass = zincishCanvas ? "opacity-25" : "opacity-40"

  const headerInset = chromeHeaderInsetStyle(format)
  const footerInset = chromeFooterInsetStyle(format)
  const locationLabel = resolveLocationTag(post)

  /** When `frame: false`, header is hidden; partner mark stays in the footer. */
  const footerPartnerOnly =
    partner && !showCornerBranding ? (
      <div className="flex min-w-0 flex-wrap items-end justify-end gap-x-4 gap-y-2">
        <BlockImage
          src={partnerLogoDarkSrc(partner)}
          alt={PARTNER_LABEL[partner]}
          format={format}
          variant="chromePartnerLogo"
          className="object-right"
        />
      </div>
    ) : null

  return (
    <div className={cn("relative flex h-full w-full flex-col", solidRootClass, className)}>
      {gradientOverlayClass ? (
        <div
          className={cn("pointer-events-none absolute inset-0 z-[1]", gradientOverlayClass)}
          aria-hidden
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-noise opacity-[0.03] mix-blend-overlay" aria-hidden />

      {topDecoration === "line" ? (
        <div
          className={cn(
            "absolute inset-x-0 top-0 z-20 h-[3px] bg-gradient-to-r from-primary/80 via-primary/40 to-transparent",
            motionOn && "[will-change:opacity]",
          )}
          style={topBarStyle}
        />
      ) : null}

      {showGrid ? (
        <div
          className={cn(
            "pointer-events-none absolute inset-0 z-[3] bg-grid-pattern",
            gridOpacityClass,
            motionOn && "[will-change:background-position]",
          )}
          aria-hidden
          style={gridStyle}
        />
      ) : null}

      {ornament && showCornerBranding ? (
        <div className="pointer-events-none absolute inset-x-8 top-14 z-[4] opacity-60">
          <EditorialCurve className="h-8 w-full" />
        </div>
      ) : null}

      {showCornerBranding ? (
        <header
          className="relative z-10 flex shrink-0 items-center justify-between gap-4"
          style={headerInset}
        >
          <AilabsLockup markClassName="h-9" />
          {partner ? (
            <BlockImage
              src={partnerLogoDarkSrc(partner)}
              alt={PARTNER_LABEL[partner]}
              format={format}
              variant="chromePartnerLogo"
              className="object-right"
            />
          ) : null}
        </header>
      ) : null}

      <div
        className={cn(
          "relative z-10 flex min-h-0 flex-1 flex-col",
          floatOn && "[will-change:transform]",
        )}
        style={mainStyle}
      >
        {children}
      </div>

      <footer className="relative z-10 shrink-0" style={footerInset}>
        {showCornerBranding ? (
          <div className="flex min-w-0 flex-row items-end justify-between gap-4">
            <span
              className="max-w-[min(45%,12rem)] min-w-0 shrink truncate font-mono text-[14px] uppercase tracking-[0.14em] text-muted-foreground"
              title={locationLabel}
            >
              {locationLabel}
            </span>
            <div className="shrink-0">
              <SocialLinks
                socials={AILABS_SOCIALS}
                variant="minimal"
                compact
                compactSize="comfortable"
              />
            </div>
          </div>
        ) : (
          <div className="flex min-w-0 flex-row flex-wrap items-end justify-between gap-x-4 gap-y-2">
            <span
              className="min-w-0 max-w-[70%] font-mono text-[14px] uppercase tracking-[0.14em] text-muted-foreground"
              title={locationLabel}
            >
              {locationLabel}
            </span>
            {footerPartnerOnly}
          </div>
        )}
      </footer>
    </div>
  )
}

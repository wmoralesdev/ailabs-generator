import { useLayoutEffect, useMemo, useRef, useState } from "react"
import {
  ArrowRight01Icon,
  Calendar03Icon,
  Location01Icon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { TemplateChrome } from "./template-chrome"
import { useInviteMotion } from "./use-invite-motion"
import type { OutputFormat } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"
import { getInvitePresence } from "@/lib/generator/gsap-choreography/choreography-presence"
import { BlockTitle } from "@/components/blocks/block-title"
import { BlockEyebrow } from "@/components/blocks/block-eyebrow"
import { BlockImage } from "@/components/blocks/block-image"
import { BlockInviteHosts } from "@/components/blocks/block-invite-hosts"
import { BlockBody } from "@/components/blocks/block-body"
import { resolveEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"
import { getContentInsets, getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

type InvitePost = Extract<GeneratorPost, { kind: "invite" }>

function InviteAccentLine({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto mt-4 h-px w-full max-w-[min(100%,14rem)] bg-linear-to-r from-transparent via-primary/35 to-transparent",
        className,
      )}
      aria-hidden
    />
  )
}

/**
 * Invite template — single hierarchy:
 *   1. Category tag (eyebrow)
 *   2. Hero title (same scale as Cover editorial headline)
 *   3. Optional people row (1–3 hosts with pic, name, optional subtitle; or legacy single `imageUrl`)
 *   4. Info card: logistics only (date, location, audience, CTA)
 *   5. Description text
 *
 * Story (9:16): centered column with fixed `gap-y` between sections. Host row keeps a max
 * width; the info card is width-clamped to its rows (typically location); description width
 * matches the card (ResizeObserver locks the stack). Other formats unchanged.
 */
export function InviteTemplate({
  post,
  format,
  slide,
  frame,
  motionLoopFrames,
}: {
  post: InvitePost
  format: OutputFormat
  slide: ContentSlide | null
  frame?: number
  motionLoopFrames: number
}) {
  const presence = useMemo(() => getInvitePresence(post, slide), [post, slide])
  const { refs: gsap, styles } = useInviteMotion(frame, presence)

  const cat = getFormatCategory(format)
  const p = post.payload
  const chrome = resolveEditorialChrome(post, slide)

  const title = slide?.title ?? p.headline
  const body = slide?.body ?? p.description
  const eyebrow = slide?.eyebrow ?? p.eyebrow
  const dateLine = [p.date, p.time].filter(Boolean).join(" · ")

  const mediaSrc = slide ? slide.imageUrl : p.imageUrl
  const mediaKind = p.mediaKind ?? "photo"
  const hosts = !slide && p.hosts && p.hosts.length > 0 ? p.hosts : null
  const showLegacyMediaRow = Boolean(!slide && !hosts && mediaSrc)

  const isLandscape = cat === "landscape"
  const isStory = cat === "story"
  const clusterMeasureClass =
    cat === "landscape"
      ? "max-w-[35rem]"
      : cat === "square"
        ? "max-w-[29rem]"
        : cat === "story"
          ? "w-full max-w-[min(100%,52rem)]"
          : "max-w-[27rem]"

  const cardTextClass = isStory ? "text-xl" : isLandscape ? "text-sm" : "text-base"
  const descTextClass = isStory ? "text-xl" : isLandscape ? "text-sm" : "text-base"
  const iconClass = isStory ? "mt-0.5 size-7 shrink-0 text-primary" : "mt-0.5 size-5 shrink-0 text-primary"
  const ctaIconClass = isStory ? "size-7 shrink-0" : "size-5 shrink-0"

  const inset = getContentInsets(format)
  const mainInsets = {
    paddingTop: inset.top,
    paddingRight: inset.right,
    paddingBottom: inset.bottom,
    paddingLeft: inset.left,
  }

  const storyCardRef = useRef<HTMLDivElement>(null)
  /** Story: lock stack width to the info card so description wraps to the same width (not wider). */
  const [storyStackWidthPx, setStoryStackWidthPx] = useState<number | null>(null)

  const setInfoCardRef = (el: HTMLDivElement | null) => {
    gsap.infoCard.current = el
    if (isStory) {
      storyCardRef.current = !slide ? el : null
    }
  }

  useLayoutEffect(() => {
    if (!isStory || slide) {
      setStoryStackWidthPx(null)
      return
    }
    const el = storyCardRef.current
    if (!el || typeof ResizeObserver === "undefined") return

    const sync = () => {
      setStoryStackWidthPx(el.offsetWidth)
    }
    sync()
    const ro = new ResizeObserver(sync)
    ro.observe(el)
    return () => {
      ro.disconnect()
    }
  }, [isStory, slide, dateLine, p.location, p.audience, p.cta, body])

  const topGroup = (
    <div className="flex w-full min-w-0 flex-col items-center">
      <div ref={gsap.eyebrow} style={styles?.eyebrow}>
        <BlockEyebrow className={isStory ? "mb-4" : undefined} size={isStory ? "lg" : undefined}>
          {eyebrow ?? "EVENTO"}
        </BlockEyebrow>
      </div>
      <div
        ref={gsap.title}
        style={styles?.title}
        className={cn(isStory ? "mt-3" : "mt-4", "w-full min-w-0 shrink overflow-visible")}
      >
        <BlockTitle
          cat={cat}
          preset="cover-editorial"
          className="break-words text-center pb-3 leading-[1.06]"
        >
          {title}
        </BlockTitle>
      </div>
    </div>
  )

  const middleGroup =
    !slide && (hosts || (showLegacyMediaRow && mediaSrc)) ? (
      <div ref={gsap.middle} style={styles?.middle} className={cn("mx-auto w-full", clusterMeasureClass)}>
        {hosts ? (
          <BlockInviteHosts
            hosts={hosts}
            format={format}
            isLandscape={isLandscape}
            isStory={isStory}
            className={isStory ? undefined : "mt-10"}
          />
        ) : null}
        {showLegacyMediaRow && mediaSrc ? (
          <div className={cn("flex justify-center", !isStory && "mt-10")}>
            <BlockImage
              src={mediaSrc}
              format={format}
              variant={mediaKind === "logo" ? "inviteInfoLogo" : "inviteInfoCircle"}
            />
          </div>
        ) : null}
      </div>
    ) : null

  const infoCard = (
    <div
      ref={setInfoCardRef}
      style={styles?.infoCard}
      className={cn(
        "flex shrink-0 flex-col rounded-3xl border border-primary/15 bg-card/85 text-left shadow-sm",
        isStory
          ? storyStackWidthPx != null
            ? "w-full min-w-0 gap-5 px-6 py-6"
            : "w-max max-w-full gap-5 px-6 py-6"
          : "w-full gap-3.5 px-5 py-[1.125rem]",
        !isStory && "mt-10",
        cardTextClass,
      )}
    >
      <span className="inline-flex items-start gap-3 font-medium text-foreground">
        <HugeiconsIcon icon={Calendar03Icon} className={iconClass} />
        <span className="min-w-0 font-mono tracking-tight">{dateLine}</span>
      </span>

      <span className="inline-flex items-start gap-3 font-medium text-foreground">
        <HugeiconsIcon icon={Location01Icon} className={iconClass} />
        <span className="min-w-0 font-mono tracking-tight">{p.location}</span>
      </span>

      {p.audience ? (
        <span className="inline-flex items-start gap-3 text-muted-foreground">
          <HugeiconsIcon icon={UserGroupIcon} className={iconClass} />
          <span className="min-w-0 tracking-tight">{p.audience}</span>
        </span>
      ) : null}

      {p.cta ? (
        <span className="inline-flex items-center gap-3 font-semibold text-primary">
          <HugeiconsIcon icon={ArrowRight01Icon} className={ctaIconClass} />
          <span className="min-w-0 tracking-tight">{p.cta}</span>
        </span>
      ) : null}
    </div>
  )

  const bottomGroup = !slide ? (
    isStory ? (
      <div className="mx-auto flex w-full min-w-0 flex-col items-center">
        <div
          className={cn(
            "mx-auto flex min-w-0 flex-col items-center max-w-full",
            storyStackWidthPx == null && "w-max",
          )}
          style={storyStackWidthPx != null ? { width: storyStackWidthPx } : undefined}
        >
          {infoCard}
          {body ? (
            <div ref={gsap.body} style={styles?.body}>
              <BlockBody
                italic
                className={cn("mt-10 w-full min-w-0 break-words text-center", descTextClass)}
              >
                {body}
              </BlockBody>
            </div>
          ) : null}
          <div ref={gsap.accentLine} style={styles?.accentLine}>
            <InviteAccentLine />
          </div>
        </div>
      </div>
    ) : (
      <div className={cn("mx-auto w-full", clusterMeasureClass)}>
        {infoCard}
        {body ? (
          <div ref={gsap.body} style={styles?.body}>
            <BlockBody
              italic
              className={cn("mt-4 w-full text-center", descTextClass)}
            >
              {body}
            </BlockBody>
          </div>
        ) : null}
        <div ref={gsap.accentLine} style={styles?.accentLine}>
          <InviteAccentLine />
        </div>
      </div>
    )
  ) : (
    <div className={cn("mx-auto w-full", clusterMeasureClass)}>
      {body ? (
        <div ref={gsap.body} style={styles?.body}>
          <BlockBody
            className={cn(
              "mt-6 w-full text-center",
              isLandscape ? "text-base" : "text-xl",
            )}
          >
            {body}
          </BlockBody>
        </div>
      ) : null}
      <div ref={gsap.accentLine} style={styles?.accentLine}>
        <InviteAccentLine />
      </div>
    </div>
  )

  return (
    <TemplateChrome
      post={post}
      format={format}
      partner={p.partner}
      motionFrame={frame}
      motionLoopFrames={motionLoopFrames}
      resolvedChrome={chrome}
      disableContentFloat={frame !== undefined}
    >
      <div
        className={cn(
          "relative flex min-h-0 min-w-0 flex-1 flex-col items-center overflow-x-hidden overflow-y-auto text-center",
          isStory ? "justify-center gap-y-12" : "justify-center",
        )}
        style={mainInsets}
      >
        {topGroup}
        {middleGroup}
        {bottomGroup}
      </div>
    </TemplateChrome>
  )
}

import { useEffect, useRef, useState } from "react"

import { ExportPngButton } from "./export-png-button"
import { PreviewLightbox } from "./preview-lightbox"
import { PreviewFrame } from "./preview-frame"
import { PreviewTileHeading } from "./preview-tile-heading"
import { PreviewToolbar } from "./preview-toolbar"
import { usePrefersReducedMotion, usePreviewMotionFrame } from "./use-preview-motion-frame"
import type { PreviewLightboxPayload } from "./preview-lightbox"
import type { PreviewSurfaceTheme } from "./preview-surface-theme"
import type { GeneratorPost } from "@/lib/generator/types"
import type { ResolvedPreviewFrame } from "@/lib/generator/resolve-frames"
import type { OutputFormat, OutputFormatId } from "@/lib/generator/formats"
import type { ExportScale } from "@/lib/generator/export-scale"
import { TemplateRenderer } from "@/components/templates/template-renderer"
import {
  OUTPUT_FORMATS,
  OUTPUT_PLATFORM_LABEL,
  OUTPUT_PLATFORM_ORDER,
  allowedFormatIdsForPost,
  getOutputFormat,
  groupFormatsByPlatform,
} from "@/lib/generator/formats"
import { exportNodeToPng } from "@/lib/generator/export-png"
import {
  applyScaleToFilename,
  pixelRatioForExportScale,
  sortedSelectedScales,
  toggleExportScale,
} from "@/lib/generator/export-scale"
import { resolvePreviewFrames } from "@/lib/generator/resolve-frames"
import { computeChoreographyCycleFrames } from "@/lib/generator/gsap-choreography/choreography-duration"
import { exportVideo } from "@/lib/generator/export-video"

function toggleFormat(
  selected: ReadonlySet<OutputFormatId>,
  id: OutputFormatId,
): Set<OutputFormatId> {
  const next = new Set(selected)
  if (next.has(id)) {
    if (next.size <= 1) return next
    next.delete(id)
  } else {
    next.add(id)
  }
  return next
}

function PreviewTile({
  post,
  format,
  frame,
  exportScales,
  motionFrame,
  motionLoopFrames,
  surfaceTheme,
  onOpenLightbox,
}: {
  post: GeneratorPost
  format: OutputFormat
  frame: ResolvedPreviewFrame
  exportScales: ReadonlySet<ExportScale>
  motionFrame?: number
  motionLoopFrames: number
  surfaceTheme: PreviewSurfaceTheme
  onOpenLightbox: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const filename = `${post.id}-${format.id}-${frame.key}.png`
  const lightboxLabel = `Ampliar vista: ${format.label} · ${frame.slide ? frame.slide.title : post.title}`

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PreviewTileHeading
          primary={format.label}
          secondary={frame.slide ? frame.slide.title : post.title}
        />
        <ExportPngButton
          targetRef={ref}
          filename={filename}
          width={format.width}
          height={format.height}
          scales={exportScales}
        />
      </div>
      <div
        role="button"
        tabIndex={0}
        className="w-fit cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={onOpenLightbox}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onOpenLightbox()
          }
        }}
        aria-label={lightboxLabel}
      >
        <PreviewFrame ref={ref} format={format} exportFilename={filename} surfaceTheme={surfaceTheme}>
          <TemplateRenderer
            post={post}
            format={format}
            slide={frame.slide}
            frame={motionFrame}
            motionLoopFrames={motionLoopFrames}
          />
        </PreviewFrame>
      </div>
    </div>
  )
}

function CarouselSlide({
  post,
  format,
  frame,
  motionFrame,
  motionLoopFrames,
  surfaceTheme,
  onOpenLightbox,
}: {
  post: GeneratorPost
  format: OutputFormat
  frame: ResolvedPreviewFrame
  motionFrame?: number
  motionLoopFrames: number
  surfaceTheme: PreviewSurfaceTheme
  onOpenLightbox: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const filename = `${post.id}-${format.id}-${frame.key}.png`
  const lightboxLabel = `Ampliar vista: ${format.label} · ${frame.slide ? frame.slide.title : post.title}`

  return (
    <div className="shrink-0">
      <div
        role="button"
        tabIndex={0}
        className="w-fit cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
        onClick={onOpenLightbox}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onOpenLightbox()
          }
        }}
        aria-label={lightboxLabel}
      >
        <PreviewFrame ref={ref} format={format} exportFilename={filename} surfaceTheme={surfaceTheme}>
          <TemplateRenderer
            post={post}
            format={format}
            slide={frame.slide}
            frame={motionFrame}
            motionLoopFrames={motionLoopFrames}
          />
        </PreviewFrame>
      </div>
    </div>
  )
}

function CarouselStrip({
  post,
  format,
  frames,
  motionFrame,
  motionLoopFrames,
  surfaceTheme,
  onOpenLightbox,
}: {
  post: GeneratorPost
  format: OutputFormat
  frames: Array<ResolvedPreviewFrame>
  motionFrame?: number
  motionLoopFrames: number
  surfaceTheme: PreviewSurfaceTheme
  onOpenLightbox: (frame: ResolvedPreviewFrame) => void
}) {
  return (
    <div className="col-span-full flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PreviewTileHeading
          primary={format.label}
          secondary={post.title}
          badge={`${frames.length} slides`}
        />
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {frames.map((frame) => (
          <CarouselSlide
            key={frame.key}
            post={post}
            format={format}
            frame={frame}
            motionFrame={motionFrame}
            motionLoopFrames={motionLoopFrames}
            surfaceTheme={surfaceTheme}
            onOpenLightbox={() => onOpenLightbox(frame)}
          />
        ))}
      </div>
    </div>
  )
}

export function PreviewCanvas({
  post,
  selectedFormatIds,
  onChangeFormatIds,
  onResetFilters,
  filtersResetDisabled,
}: {
  post: GeneratorPost
  selectedFormatIds: ReadonlySet<OutputFormatId>
  onChangeFormatIds: (next: Set<OutputFormatId>) => void
  onResetFilters: () => void
  filtersResetDisabled: boolean
}) {
  const bulkRootRef = useRef<HTMLDivElement>(null)
  const [exportScales, setExportScales] = useState<Set<ExportScale>>(() => new Set([1]))
  const reducedMotion = usePrefersReducedMotion()
  const [previewMotion, setPreviewMotion] = useState(false)
  const [previewSurfaceTheme, setPreviewSurfaceTheme] = useState<PreviewSurfaceTheme>("dark")
  const [lightbox, setLightbox] = useState<PreviewLightboxPayload | null>(null)

  useEffect(() => {
    if (reducedMotion) setPreviewMotion(false)
  }, [reducedMotion])

  const motionLoopFrames = computeChoreographyCycleFrames(post)
  const motionFrame = usePreviewMotionFrame(previewMotion && !reducedMotion, motionLoopFrames)

  const allowedIds = allowedFormatIdsForPost(post)
  const allowedSet = new Set(allowedIds)
  const formats = OUTPUT_FORMATS.filter((f) => selectedFormatIds.has(f.id) && allowedSet.has(f.id))
  const firstAllowed = getOutputFormat(allowedIds[0])
  const activeFormats =
    formats.length > 0 ? formats : firstAllowed ? [firstAllowed] : [OUTPUT_FORMATS[0]]
  const byPlatform = groupFormatsByPlatform(activeFormats)

  const exportAll = async () => {
    const root = bulkRootRef.current
    if (!root) return
    const nodes = root.querySelectorAll<HTMLElement>("[data-export-root]")
    const ordered = sortedSelectedScales(exportScales)
    if (ordered.length === 0) return

    for (const node of nodes) {
      const filename = node.dataset.filename
      const w = node.dataset.width
      const h = node.dataset.height
      if (!filename || !w || !h) continue
      const width = Number(w)
      const height = Number(h)
      for (const scale of ordered) {
        await exportNodeToPng(node, {
          filename: applyScaleToFilename(filename, scale),
          width,
          height,
          pixelRatio: pixelRatioForExportScale(scale),
        })
        await new Promise((r) => setTimeout(r, 80))
      }
      await new Promise((r) => setTimeout(r, 40))
    }
  }

  const openLightbox = (payload: PreviewLightboxPayload) => setLightbox(payload)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5">
      {lightbox ? (
        <PreviewLightbox {...lightbox} onClose={() => setLightbox(null)} />
      ) : null}
      <PreviewToolbar
        postTitle={post.title}
        demo={post.demo}
        previewSurfaceTheme={previewSurfaceTheme}
        onSurfaceThemeChange={setPreviewSurfaceTheme}
        previewMotion={previewMotion}
        onPreviewMotionChange={setPreviewMotion}
        reducedMotion={reducedMotion}
        selectedFormatIds={selectedFormatIds}
        onToggleFormatId={(id) => onChangeFormatIds(toggleFormat(selectedFormatIds, id))}
        allowedSet={allowedSet}
        exportScales={exportScales}
        onToggleExportScale={(scale) =>
          setExportScales((prev) => toggleExportScale(prev, scale))
        }
        onExportAllPngs={() => void exportAll()}
        onExportVideo={() => exportVideo(post, activeFormats[0], previewSurfaceTheme)}
        onResetFilters={onResetFilters}
        filtersResetDisabled={filtersResetDisabled}
      />

      <div ref={bulkRootRef} className="flex flex-col gap-8 pb-8">
        {OUTPUT_PLATFORM_ORDER.map((platform) => {
          const platformFormats = byPlatform[platform]
          if (platformFormats.length === 0) return null

          return (
            <section key={platform} className="space-y-6">
              <div className="border-b border-border pb-2">
                <h3 className="font-display text-base font-medium text-foreground">
                  {OUTPUT_PLATFORM_LABEL[platform]}
                </h3>
              </div>
              <div className="grid gap-10 lg:grid-cols-2">
                {platformFormats.flatMap((format) => {
                  const frames = resolvePreviewFrames(post, format)
                  if (format.carousel && frames.length > 1) {
                    return [
                      <CarouselStrip
                        key={`${format.id}-strip`}
                        post={post}
                        format={format}
                        frames={frames}
                        motionFrame={motionFrame}
                        motionLoopFrames={motionLoopFrames}
                        surfaceTheme={previewSurfaceTheme}
                        onOpenLightbox={(frame) =>
                          openLightbox({
                            post,
                            format,
                            frame,
                            motionFrame,
                            surfaceTheme: previewSurfaceTheme,
                          })
                        }
                      />,
                    ]
                  }
                  return frames.map((frame) => (
                    <PreviewTile
                      key={frame.key}
                      post={post}
                      format={format}
                      frame={frame}
                      exportScales={exportScales}
                      motionFrame={motionFrame}
                      motionLoopFrames={motionLoopFrames}
                      surfaceTheme={previewSurfaceTheme}
                      onOpenLightbox={() =>
                        openLightbox({
                          post,
                          format,
                          frame,
                          motionFrame,
                          surfaceTheme: previewSurfaceTheme,
                        })
                      }
                    />
                  ))
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

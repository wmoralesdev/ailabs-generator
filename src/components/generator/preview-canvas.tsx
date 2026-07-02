import { Suspense, useEffect, useRef, useState } from "react"

import { DesignRenderer } from "./design-renderer"
import { ExportPngButton } from "./export-png-button"
import { PreviewLightbox } from "./preview-lightbox"
import { PreviewFrame } from "./preview-frame"
import { PreviewTileHeading } from "./preview-tile-heading"
import { PreviewTileSkeleton } from "./preview-tile-skeleton"
import { PreviewToolbar } from "./preview-toolbar"
import { usePrefersReducedMotion, usePreviewMotionFrame } from "./use-preview-motion-frame"
import type { PreviewLightboxPayload } from "./preview-lightbox"
import type { PreviewSurfaceTheme } from "./preview-surface-theme"
import type { CatalogEntryMeta, LoadedPost, ResolvedCatalogFrame } from "@/lib/design/types"
import type { LoadedPostState } from "@/lib/design/use-loaded-post"
import type { OutputFormat, OutputFormatId } from "@/lib/generator/formats"
import type { ExportScale } from "@/lib/generator/export-scale"
import { DesignProvider } from "@/lib/design/design-context"
import {
  allowedFormatIdsForCatalogEntry,
  getDefaultFormatIdsForCatalogEntry,
} from "@/lib/design/catalog-formats"
import {
  computeCatalogMotionLoopFrames,
  resolveCatalogPreviewFrames,
} from "@/lib/design/resolve-catalog-frames"
import {
  OUTPUT_FORMATS,
  OUTPUT_PLATFORM_LABEL,
  OUTPUT_PLATFORM_ORDER,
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

function PreviewTileContent({
  loaded,
  format,
  frame,
  motionFrame,
  motionLoopFrames,
}: {
  loaded: LoadedPost
  format: OutputFormat
  frame: ResolvedCatalogFrame
  motionFrame?: number
  motionLoopFrames: number
}) {
  return (
    <DesignProvider format={format}>
      <Suspense fallback={<PreviewTileSkeleton format={format} />}>
        <DesignRenderer
          loaded={loaded}
          format={format}
          frame={frame}
          motionFrame={motionFrame}
          motionLoopFrames={motionLoopFrames}
        />
      </Suspense>
    </DesignProvider>
  )
}

function PreviewTile({
  loaded,
  catalogMeta,
  format,
  frame,
  exportScales,
  motionFrame,
  motionLoopFrames,
  surfaceTheme,
  onOpenLightbox,
}: {
  loaded: LoadedPost
  catalogMeta: CatalogEntryMeta
  format: OutputFormat
  frame: ResolvedCatalogFrame
  exportScales: ReadonlySet<ExportScale>
  motionFrame?: number
  motionLoopFrames: number
  surfaceTheme: PreviewSurfaceTheme
  onOpenLightbox: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const filename = `${catalogMeta.id}-${format.id}-${frame.key}.png`
  const lightboxLabel = `Ampliar vista: ${format.label} · ${frame.label}`

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PreviewTileHeading primary={format.label} secondary={frame.label} />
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
          <PreviewTileContent
            loaded={loaded}
            format={format}
            frame={frame}
            motionFrame={motionFrame}
            motionLoopFrames={motionLoopFrames}
          />
        </PreviewFrame>
      </div>
    </div>
  )
}

function CarouselSlide({
  loaded,
  catalogMeta,
  format,
  frame,
  motionFrame,
  motionLoopFrames,
  surfaceTheme,
  onOpenLightbox,
}: {
  loaded: LoadedPost
  catalogMeta: CatalogEntryMeta
  format: OutputFormat
  frame: ResolvedCatalogFrame
  motionFrame?: number
  motionLoopFrames: number
  surfaceTheme: PreviewSurfaceTheme
  onOpenLightbox: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const filename = `${catalogMeta.id}-${format.id}-${frame.key}.png`
  const lightboxLabel = `Ampliar vista: ${format.label} · ${frame.label}`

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
          <PreviewTileContent
            loaded={loaded}
            format={format}
            frame={frame}
            motionFrame={motionFrame}
            motionLoopFrames={motionLoopFrames}
          />
        </PreviewFrame>
      </div>
    </div>
  )
}

function CarouselStrip({
  loaded,
  catalogMeta,
  format,
  frames,
  motionFrame,
  motionLoopFrames,
  surfaceTheme,
  onOpenLightbox,
}: {
  loaded: LoadedPost
  catalogMeta: CatalogEntryMeta
  format: OutputFormat
  frames: Array<ResolvedCatalogFrame>
  motionFrame?: number
  motionLoopFrames: number
  surfaceTheme: PreviewSurfaceTheme
  onOpenLightbox: (frame: ResolvedCatalogFrame) => void
}) {
  return (
    <div className="col-span-full flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <PreviewTileHeading
          primary={format.label}
          secondary={catalogMeta.title}
          badge={`${frames.length} slides`}
        />
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {frames.map((frame) => (
          <CarouselSlide
            key={frame.key}
            loaded={loaded}
            catalogMeta={catalogMeta}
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
  catalogMeta,
  loadedState,
  selectedFormatIds,
  onChangeFormatIds,
  onResetFilters,
  filtersResetDisabled,
}: {
  catalogMeta: CatalogEntryMeta
  loadedState: LoadedPostState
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

  const loaded = loadedState.status === "ready" ? loadedState.loaded : null
  const motionLoopFrames = loaded ? computeCatalogMotionLoopFrames(loaded) : 120
  const motionFrame = usePreviewMotionFrame(previewMotion && !reducedMotion, motionLoopFrames)

  const allowedIds = allowedFormatIdsForCatalogEntry(catalogMeta, loaded)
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

  if (loadedState.status === "loading" || loadedState.status === "idle") {
    const placeholderFormat = getOutputFormat(
      getDefaultFormatIdsForCatalogEntry(catalogMeta, null)[0],
    ) ?? OUTPUT_FORMATS[0]
    return (
      <div className="flex min-h-0 flex-1 flex-col gap-5">
        <PreviewToolbar
          postTitle={catalogMeta.title}
          demo={catalogMeta.demo}
          previewSurfaceTheme={previewSurfaceTheme}
          onSurfaceThemeChange={setPreviewSurfaceTheme}
          previewMotion={false}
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
          onExportVideo={undefined}
          onResetFilters={onResetFilters}
          filtersResetDisabled={filtersResetDisabled}
        />
        <PreviewTileSkeleton format={placeholderFormat} surfaceTheme={previewSurfaceTheme} />
      </div>
    )
  }

  if (loadedState.status === "error" || !loaded) {
    return (
      <div className="flex min-h-[40vh] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border p-8 text-center">
        <p className="font-medium text-foreground">No se pudo cargar el diseño</p>
        <p className="max-w-sm text-muted-foreground text-sm">
          {loadedState.status === "error" ? loadedState.error.message : "Error desconocido"}
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-5">
      {lightbox ? (
        <PreviewLightbox {...lightbox} onClose={() => setLightbox(null)} />
      ) : null}
      <PreviewToolbar
        postTitle={catalogMeta.title}
        demo={catalogMeta.demo}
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
        onExportVideo={
          loaded.source === "legacy"
            ? () => exportVideo(loaded.post, activeFormats[0], previewSurfaceTheme)
            : undefined
        }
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
                  const frames = resolveCatalogPreviewFrames(catalogMeta, loaded, format)
                  if (format.carousel && frames.length > 1) {
                    return [
                      <CarouselStrip
                        key={`${format.id}-strip`}
                        loaded={loaded}
                        catalogMeta={catalogMeta}
                        format={format}
                        frames={frames}
                        motionFrame={motionFrame}
                        motionLoopFrames={motionLoopFrames}
                        surfaceTheme={previewSurfaceTheme}
                        onOpenLightbox={(frame) =>
                          openLightbox({
                            catalogMeta,
                            loaded,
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
                      loaded={loaded}
                      catalogMeta={catalogMeta}
                      format={format}
                      frame={frame}
                      exportScales={exportScales}
                      motionFrame={motionFrame}
                      motionLoopFrames={motionLoopFrames}
                      surfaceTheme={previewSurfaceTheme}
                      onOpenLightbox={() =>
                        openLightbox({
                          catalogMeta,
                          loaded,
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

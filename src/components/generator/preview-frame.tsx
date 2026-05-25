import { forwardRef } from "react"

import type { OutputFormat } from "@/lib/generator/formats"
import type { PreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"
import { PreviewSurfaceThemeProvider } from "@/components/generator/preview-surface-theme"
import { cn } from "@/lib/utils"

const DEFAULT_MAX_PREVIEW_WIDTH = 520

export type PreviewFrameProps = {
  format: OutputFormat
  children: React.ReactNode
  className?: string
  /** When set, the exportable root includes data attributes for bulk PNG export. */
  exportFilename?: string
  /** Preview / PNG only; does not change the app shell. Default dark. */
  surfaceTheme?: PreviewSurfaceTheme
  /** Max width (px) of the scaled preview; design canvas is scaled down to fit. Default 520. */
  maxPreviewWidth?: number
  /** When set with `maxPreviewWidth`, scale also respects height (fit inside a box). */
  maxPreviewHeight?: number
}

/**
 * Renders a design-size canvas; parent scales for viewport. `ref` targets the design-size root for PNG export.
 */
export const PreviewFrame = forwardRef<HTMLDivElement, PreviewFrameProps>(function PreviewFrameRoot(
  {
    format,
    children,
    className,
    exportFilename,
    surfaceTheme = "dark",
    maxPreviewWidth = DEFAULT_MAX_PREVIEW_WIDTH,
    maxPreviewHeight,
  },
  ref,
) {
  const scale =
    maxPreviewHeight !== undefined
      ? Math.min(1, maxPreviewWidth / format.width, maxPreviewHeight / format.height)
      : Math.min(1, maxPreviewWidth / format.width)

  return (
    <div
      className={cn("overflow-hidden rounded-lg border border-border bg-muted/20 shadow-lg", className)}
      style={{
        width: format.width * scale,
        height: format.height * scale,
      }}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
        <div
          ref={ref}
          className={cn(
            "bg-background text-foreground antialiased",
            surfaceTheme === "light"
              ? "preview-surface-light"
              : "dark",
          )}
          style={{
            width: format.width,
            height: format.height,
          }}
          data-export-root={exportFilename ? "true" : undefined}
          data-filename={exportFilename ?? undefined}
          data-width={exportFilename ? String(format.width) : undefined}
          data-height={exportFilename ? String(format.height) : undefined}
        >
          <PreviewSurfaceThemeProvider value={surfaceTheme}>
            {children}
          </PreviewSurfaceThemeProvider>
        </div>
      </div>
    </div>
  )
})

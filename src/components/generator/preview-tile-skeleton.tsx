import { PreviewFrame } from "./preview-frame"
import type { OutputFormat } from "@/lib/generator/formats"
import type { PreviewSurfaceTheme } from "./preview-surface-theme"

export function PreviewTileSkeleton({
  format,
  surfaceTheme = "dark",
}: {
  format: OutputFormat
  surfaceTheme?: PreviewSurfaceTheme
}) {
  return (
    <PreviewFrame format={format} surfaceTheme={surfaceTheme}>
      <div className="flex h-full w-full animate-pulse flex-col gap-6 p-8">
        <div className="h-4 w-24 rounded-md bg-muted" />
        <div className="h-10 w-2/3 rounded-md bg-muted" />
        <div className="mt-4 space-y-4">
          <div className="h-3 w-20 rounded bg-muted/80" />
          <div className="h-4 w-full rounded bg-muted/70" />
          <div className="h-4 w-5/6 rounded bg-muted/70" />
        </div>
      </div>
    </PreviewFrame>
  )
}

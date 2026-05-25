import { useCurrentFrame } from "remotion"

import type { PreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"
import type { OutputFormatId } from "@/lib/generator/formats"
import type { GeneratorPost } from "@/lib/generator/types"
import { PreviewSurfaceThemeProvider } from "@/components/generator/preview-surface-theme"
import { TemplateRenderer } from "@/components/templates/template-renderer"
import { getOutputFormat } from "@/lib/generator/formats"
import { cn } from "@/lib/utils"

export type GeneratorCompositionProps = {
  post: GeneratorPost
  formatId: string
  width: number
  height: number
  surfaceTheme: PreviewSurfaceTheme
}

export function GeneratorComposition({
  post,
  formatId,
  width,
  height,
  surfaceTheme = "dark",
}: GeneratorCompositionProps) {
  const frame = useCurrentFrame()
  const format = getOutputFormat(formatId as OutputFormatId) ?? {
    id: formatId as OutputFormatId,
    label: formatId,
    platform: "instagram" as const,
    width,
    height,
    carousel: false,
  }

  return (
    <div
      className={cn(
        "bg-background text-foreground antialiased",
        surfaceTheme === "light" ? "preview-surface-light" : "dark",
      )}
      style={{ width, height }}
    >
      <PreviewSurfaceThemeProvider value={surfaceTheme}>
        <TemplateRenderer post={post} format={format} slide={null} frame={frame} />
      </PreviewSurfaceThemeProvider>
    </div>
  )
}

import { useEffect, useState } from "react"

import { Dialog } from "@base-ui/react/dialog"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { PreviewFrame } from "./preview-frame"
import type { PreviewSurfaceTheme } from "./preview-surface-theme"
import type { GeneratorPost } from "@/lib/generator/types"
import type { ResolvedPreviewFrame } from "@/lib/generator/resolve-frames"
import type { OutputFormat } from "@/lib/generator/formats"
import { TemplateRenderer } from "@/components/templates/template-renderer"
import { cn } from "@/lib/utils"

function useLightboxViewportBox() {
  const [box, setBox] = useState({ w: 1200, h: 800 })

  useEffect(() => {
    const update = () => {
      setBox({
        w: Math.max(320, window.innerWidth - 96),
        h: Math.max(320, window.innerHeight - 120),
      })
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return box
}

export type PreviewLightboxProps = {
  onClose: () => void
  post: GeneratorPost
  format: OutputFormat
  frame: ResolvedPreviewFrame
  motionFrame?: number
  surfaceTheme: PreviewSurfaceTheme
}

export type PreviewLightboxPayload = Omit<PreviewLightboxProps, "onClose">

export function PreviewLightbox({
  onClose,
  post,
  format,
  frame,
  motionFrame,
  surfaceTheme,
}: PreviewLightboxProps) {
  const { w: maxPreviewWidth, h: maxPreviewHeight } = useLightboxViewportBox()
  const title = `${format.label} · ${frame.slide?.title ?? post.title}`
  return (
    <Dialog.Root
      open
      onOpenChange={(next) => {
        if (!next) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
        />
        <Dialog.Viewport
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6 outline-none"
        >
          <Dialog.Popup
            className={cn(
              "relative flex max-w-[min(100%,calc(100vw-3rem))] flex-col items-stretch gap-3 border-none bg-transparent p-0 shadow-none outline-none",
              "transition-[opacity,transform] duration-200 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0",
            )}
          >
            <Dialog.Title className="sr-only">{title}</Dialog.Title>
            <div className="flex shrink-0 justify-end">
              <Dialog.Close
                type="button"
                className={cn(
                  "flex size-10 items-center justify-center rounded-full",
                  "border border-border bg-background/95 text-foreground shadow-md",
                  "outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring",
                )}
                aria-label="Cerrar vista ampliada"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={20} aria-hidden />
              </Dialog.Close>
            </div>
            <PreviewFrame
              format={format}
              surfaceTheme={surfaceTheme}
              maxPreviewWidth={maxPreviewWidth}
              maxPreviewHeight={maxPreviewHeight}
              className="self-center shadow-2xl"
            >
              <TemplateRenderer post={post} format={format} slide={frame.slide} frame={motionFrame} />
            </PreviewFrame>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

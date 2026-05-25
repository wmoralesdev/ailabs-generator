import { InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Tooltip } from "@base-ui/react/tooltip"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  REMOTION_COMPOSITION_ID,
  REMOTION_RENDER_COMMAND,
  REMOTION_STUDIO_COMMAND,
  REMOTION_STUDIO_PORT,
} from "@/lib/generator/export-video"

function ExportVideoTooltipBody() {
  return (
    <div className="max-w-xs space-y-2 text-left text-xs leading-snug">
      <p className="font-medium text-foreground">Exportar MP4 (Remotion)</p>
      <ol className="list-decimal space-y-1.5 pl-4 text-muted-foreground">
        <li>
          En otra terminal:{" "}
          <code className="rounded bg-muted px-1 py-0.5 font-mono text-[11px] text-foreground">
            {REMOTION_STUDIO_COMMAND}
          </code>{" "}
          (puerto {REMOTION_STUDIO_PORT}). Sin Studio, la pestaña no carga.
        </li>
        <li>
          <strong className="text-foreground">Export Video</strong> abre Studio con el post, formato y
          tema de superficie (Claro / Oscuro / Noche) actuales (
          <code className="font-mono text-[11px] text-foreground">{REMOTION_COMPOSITION_ID}</code>).
        </li>
        <li>En Studio: Render → MP4 (o atajo equivalente).</li>
      </ol>
      <p className="text-muted-foreground">CLI con props por defecto del repo (no el post actual):</p>
      <pre className="overflow-x-auto rounded border border-border bg-muted/60 px-2 py-1.5 font-mono text-[11px] text-foreground">
        {REMOTION_RENDER_COMMAND}
      </pre>
    </div>
  )
}

export function ExportVideoWithHint({
  onClick,
  className,
}: {
  onClick: () => void
  className?: string
}) {
  return (
    <div className={cn("inline-flex items-center gap-1", className)}>
      <Button type="button" variant="default" size="xs" onClick={onClick}>
        Export Video
      </Button>
      <Tooltip.Root>
        <Tooltip.Trigger
          delay={200}
          closeOnClick={false}
          render={(props) => (
            <button
              type="button"
              {...props}
              className={cn(
                "rounded p-1 text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                props.className,
              )}
              aria-label="Comandos para exportar video con Remotion"
            >
              <HugeiconsIcon icon={InformationCircleIcon} className="size-4 shrink-0" />
            </button>
          )}
        />
        <Tooltip.Portal>
          <Tooltip.Positioner side="top" sideOffset={8} className="z-[200]">
            <Tooltip.Popup
              className={cn(
                "border-border bg-popover text-popover-foreground max-w-[min(100vw-1rem,22rem)] rounded-md border px-3 py-2.5 shadow-lg",
                "origin-[var(--transform-origin)]",
              )}
            >
              <ExportVideoTooltipBody />
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </div>
  )
}

import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { ExportVideoWithHint } from "./export-video-hint"
import type { PreviewSurfaceTheme } from "./preview-surface-theme"
import type { OutputFormatId } from "@/lib/generator/formats"
import type { ExportScale } from "@/lib/generator/export-scale"
import {
  OUTPUT_FORMATS,
  OUTPUT_PLATFORM_LABEL,
  OUTPUT_PLATFORM_ORDER,
} from "@/lib/generator/formats"
import { EXPORT_SCALE_ORDER } from "@/lib/generator/export-scale"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function ToolbarDivider() {
  return <span className="mx-1 h-5 w-px shrink-0 bg-border" aria-hidden />
}

export function PreviewToolbar({
  postTitle,
  demo,
  previewSurfaceTheme,
  onSurfaceThemeChange,
  previewMotion,
  onPreviewMotionChange,
  reducedMotion,
  selectedFormatIds,
  onToggleFormatId,
  allowedSet,
  exportScales,
  onToggleExportScale,
  onExportAllPngs,
  onExportVideo,
  onResetFilters,
  filtersResetDisabled,
}: {
  postTitle: string
  demo?: boolean
  previewSurfaceTheme: PreviewSurfaceTheme
  onSurfaceThemeChange: (theme: PreviewSurfaceTheme) => void
  previewMotion: boolean
  onPreviewMotionChange: (value: boolean) => void
  reducedMotion: boolean
  selectedFormatIds: ReadonlySet<OutputFormatId>
  onToggleFormatId: (id: OutputFormatId) => void
  allowedSet: ReadonlySet<OutputFormatId>
  exportScales: ReadonlySet<ExportScale>
  onToggleExportScale: (scale: ExportScale) => void
  onExportAllPngs: () => void
  onExportVideo?: () => void
  onResetFilters: () => void
  filtersResetDisabled: boolean
}) {
  const platformGroups = OUTPUT_PLATFORM_ORDER.flatMap((platform) => {
    const group = OUTPUT_FORMATS.filter(
      (f) => f.platform === platform && allowedSet.has(f.id),
    )
    if (group.length === 0) return []
    return [{ platform, group }]
  })

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/95 pb-3 pt-2 backdrop-blur-sm">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Preview</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="font-display text-base font-medium leading-tight text-foreground">{postTitle}</h2>
              {demo ? (
                <span className="rounded border border-border px-1 py-px text-[9px] text-muted-foreground uppercase tracking-wide">
                  demo
                </span>
              ) : null}
            </div>
            <Button
              type="button"
              variant="outline"
              size="xs"
              disabled={filtersResetDisabled}
              onClick={onResetFilters}
              title="Limpiar búsqueda en la lista y volver a los formatos por defecto para este contenido"
            >
              Restablecer filtros
            </Button>
          </div>
        </div>

        <div className="flex min-w-0 flex-wrap items-center justify-end gap-x-4 gap-y-2">
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Superficie
            </span>
            <div
              className="flex gap-1"
              role="radiogroup"
              aria-label="Tema de superficie del preview y PNG"
            >
            {(
              [
                { id: "light" as const, label: "Claro" },
                { id: "dark" as const, label: "Oscuro" },
                { id: "night" as const, label: "Noche" },
              ] as const
            ).map(({ id, label }) => (
              <Button
                key={id}
                type="button"
                variant={previewSurfaceTheme === id ? "outlinePrimary" : "outline"}
                size="xs"
                className="min-w-13 px-2"
                aria-checked={previewSurfaceTheme === id}
                role="radio"
                onClick={() => onSurfaceThemeChange(id)}
                title={
                  id === "light"
                    ? "Tokens claros (mismo :root que el design system)"
                    : id === "dark"
                      ? "Por defecto: mismo look que el preview oscuro actual"
                      : "Spoiler: dark-editorial plano sin degradado primario"
                }
              >
                {label}
              </Button>
            ))}
            </div>
          </div>

          <ToolbarDivider />

          <label
            className="flex cursor-pointer select-none items-center gap-1.5 text-muted-foreground text-xs hover:text-foreground"
            title="Misma animación que el export Remotion (grid + float; spoiler con scramble). Desactivá para PNG estáticos o si preferís menos movimiento en el sistema."
          >
            <input
              type="checkbox"
              className="size-3.5 rounded border border-border bg-background accent-primary"
              checked={previewMotion}
              disabled={reducedMotion}
              onChange={(e) => onPreviewMotionChange(e.target.checked)}
            />
            Loop
          </label>

          <ToolbarDivider />

          <div className="flex items-center gap-2">
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Escala
            </span>
            <div className="flex gap-1" role="group" aria-label="Escala de export PNG">
            {EXPORT_SCALE_ORDER.map((scale) => {
              const on = exportScales.has(scale)
              return (
                <Button
                  key={scale}
                  type="button"
                  variant={on ? "outlinePrimary" : "outline"}
                  size="xs"
                  className="min-w-8 px-1.5"
                  aria-pressed={on}
                  onClick={() => onToggleExportScale(scale)}
                >
                  {scale}x
                </Button>
              )
            })}
            </div>
          </div>

          <ToolbarDivider />

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outlinePrimary"
              size="xs"
              title="Exportar todos los PNG (formatos y escalas seleccionados)"
              onClick={onExportAllPngs}
            >
              PNGs
            </Button>
            {onExportVideo ? <ExportVideoWithHint onClick={onExportVideo} /> : null}
          </div>
        </div>
      </div>

      <div
        className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-4"
        role="group"
        aria-label="Formatos de salida"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Formatos
        </span>
        {platformGroups.map(({ platform, group }, i) => (
          <div
            key={platform}
            className={cn(
              "flex flex-wrap items-center gap-1.5",
              i > 0 && "border-l border-border pl-4",
            )}
          >
            <span className="shrink-0 pr-0.5 text-[10px] text-muted-foreground">
              {OUTPUT_PLATFORM_LABEL[platform]}
            </span>
            {group.map((f) => {
              const on = selectedFormatIds.has(f.id)
              const shortLabel = f.label.replace(`${OUTPUT_PLATFORM_LABEL[f.platform]} `, "")
              return (
                <Button
                  key={f.id}
                  type="button"
                  variant={on ? "outlinePrimary" : "ghost"}
                  size="xs"
                  className="h-6 gap-0.5 px-1.5 text-[11px]"
                  onClick={() => onToggleFormatId(f.id)}
                >
                  {on ? (
                    <HugeiconsIcon
                      icon={CheckmarkCircle02Icon}
                      className="size-3 text-primary"
                    />
                  ) : null}
                  {shortLabel}
                </Button>
              )
            })}
          </div>
        ))}
      </div>
    </header>
  )
}

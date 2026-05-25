import { toPng } from "html-to-image"

export type ExportPngOptions = {
  filename: string
  /** Logical design size in CSS px (matches the capture node). */
  width: number
  height: number
  /**
   * html-to-image device pixel ratio. PNG output is lossless; no extra compression step.
   */
  pixelRatio?: number
}

/**
 * Captures a DOM node to PNG (lossless). Caller should pass `pixelRatio` from
 * `pixelRatioForExportScale` so 1× = sharp baseline, not a downsampled capture.
 */
export async function exportNodeToPng(
  node: HTMLElement,
  options: ExportPngOptions,
): Promise<void> {
  const pixelRatio = options.pixelRatio ?? 3
  await new Promise<void>((r) => {
    requestAnimationFrame(() => requestAnimationFrame(() => r()))
  })

  const dataUrl = await toPng(node, {
    width: options.width,
    height: options.height,
    pixelRatio,
    cacheBust: true,
    // Opaque base matches dark templates (zinc-950). Transparent (#00000000) left
    // “holes” in the raster that Preview composites differently than WhatsApp / AirDrop.
    backgroundColor: "#09090b",
  })

  const a = document.createElement("a")
  a.download = options.filename
  a.href = dataUrl
  a.rel = "noopener"
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

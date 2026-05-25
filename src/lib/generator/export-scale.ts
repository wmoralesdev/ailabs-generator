export type ExportScale = 1 | 2 | 3

export const EXPORT_SCALE_ORDER: Array<ExportScale> = [1, 2, 3]

/**
 * html-to-image `pixelRatio` for each UI tier.
 * **1×** uses the same multiplier we previously shipped as “3×” (sharp, no softening).
 * **2×** and **3×** scale up from that baseline (6× and 9× device pixels vs design CSS px).
 */
const BASE_PIXEL_RATIO = 3

export function pixelRatioForExportScale(scale: ExportScale): number {
  return scale * BASE_PIXEL_RATIO
}

export function applyScaleToFilename(filename: string, scale: ExportScale): string {
  if (scale === 1) return filename
  const dot = filename.lastIndexOf(".")
  if (dot === -1) return `${filename}@${scale}x`
  return `${filename.slice(0, dot)}@${scale}x${filename.slice(dot)}`
}

export function toggleExportScale(
  selected: ReadonlySet<ExportScale>,
  scale: ExportScale,
): Set<ExportScale> {
  const next = new Set(selected)
  if (next.has(scale)) {
    if (next.size <= 1) return next
    next.delete(scale)
  } else {
    next.add(scale)
  }
  return next
}

export function sortedSelectedScales(selected: ReadonlySet<ExportScale>): Array<ExportScale> {
  return EXPORT_SCALE_ORDER.filter((s) => selected.has(s))
}

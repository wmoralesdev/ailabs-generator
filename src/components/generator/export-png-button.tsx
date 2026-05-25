import { useState } from "react"

import type {ExportScale} from "@/lib/generator/export-scale";
import {
  
  applyScaleToFilename,
  pixelRatioForExportScale,
  sortedSelectedScales
} from "@/lib/generator/export-scale"
import { exportNodeToPng } from "@/lib/generator/export-png"
import { Button } from "@/components/ui/button"

export function ExportPngButton({
  targetRef,
  filename,
  width,
  height,
  scales,
}: {
  targetRef: React.RefObject<HTMLElement | null>
  filename: string
  width: number
  height: number
  scales: ReadonlySet<ExportScale>
}) {
  const [loading, setLoading] = useState(false)

  return (
    <Button
      type="button"
      size="sm"
      variant="outline"
      loading={loading}
      onClick={async () => {
        const node = targetRef.current
        if (!node) return
        const ordered = sortedSelectedScales(scales)
        if (ordered.length === 0) return
        setLoading(true)
        try {
          for (const scale of ordered) {
            await exportNodeToPng(node, {
              filename: applyScaleToFilename(filename, scale),
              width,
              height,
              pixelRatio: pixelRatioForExportScale(scale),
            })
            await new Promise((r) => setTimeout(r, 80))
          }
        } finally {
          setLoading(false)
        }
      }}
    >
      Export PNG
    </Button>
  )
}

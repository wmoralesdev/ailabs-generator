import type { ReactNode } from "react"

import { EyebrowPill } from "@/components/templates/eyebrow-pill"
import { cn } from "@/lib/utils"

/** Standalone label above titles — spacing is applied here, not on `EyebrowPill` (for composition in e.g. `BlockThreadLabel`). */
export function BlockEyebrow({
  children,
  className,
  size,
}: {
  children: ReactNode
  className?: string
  /** Forward to `EyebrowPill` for story-scale canvases. */
  size?: "default" | "lg"
}) {
  return (
    <div className={cn("mb-6 w-fit", className)}>
      <EyebrowPill size={size}>{children}</EyebrowPill>
    </div>
  )
}

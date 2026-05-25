import { ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { EyebrowPill } from "@/components/templates/eyebrow-pill"
import { cn } from "@/lib/utils"

export function BlockThreadLabel({
  label,
  centered,
  className,
}: {
  label: string
  centered?: boolean
  className?: string
}) {
  return (
    <div className={cn("mb-6 flex items-center gap-3", centered && "justify-center", className)}>
      <div className="inline-flex items-center gap-2">
        <EyebrowPill>{label}</EyebrowPill>
        <HugeiconsIcon icon={ArrowDown01Icon} className="size-4 animate-bounce text-primary" />
      </div>
      <div className="h-px w-12 bg-primary/30" />
    </div>
  )
}

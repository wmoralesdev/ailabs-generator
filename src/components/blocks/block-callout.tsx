import { Alert02Icon, InformationCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function BlockCallout({
  tone,
  children,
  className,
}: {
  tone: "primary" | "warning"
  children: ReactNode
  className?: string
}) {
  const isWarning = tone === "warning"
  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-none border-l-4 p-4",
        isWarning ? "border-amber-400 bg-amber-400/5" : "border-primary bg-primary/5",
        className,
      )}
    >
      <HugeiconsIcon
        icon={isWarning ? Alert02Icon : InformationCircleIcon}
        className={cn("mt-1 size-6 shrink-0", isWarning ? "text-amber-400" : "text-primary")}
      />
      <span className="font-medium text-foreground">{children}</span>
    </div>
  )
}

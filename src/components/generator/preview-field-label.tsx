import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function PreviewFieldLabel({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span className={cn("text-muted-foreground text-xs", className)}>{children}</span>
  )
}

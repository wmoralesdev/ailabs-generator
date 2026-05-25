import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function PrimaryCtaPill({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border-2 border-primary bg-primary px-8 py-3.5 font-display text-xl font-bold text-primary-foreground shadow-[0_0_20px_rgba(139,123,199,0.4)]",
        className,
      )}
    >
      {children}
    </span>
  )
}

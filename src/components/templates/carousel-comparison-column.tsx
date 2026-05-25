import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function CarouselComparisonColumn({
  side,
  caption,
  children,
}: {
  side: "left" | "right"
  caption: string
  children: ReactNode
}) {
  const isLeft = side === "left"
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border-2 p-6",
        isLeft
          ? "border-destructive/20 bg-destructive/5"
          : "border-primary/30 bg-primary/10 shadow-[0_0_30px_rgba(139,123,199,0.1)]",
      )}
    >
      <div
        className={cn(
          "absolute top-0 left-0 h-1 w-full",
          isLeft ? "bg-destructive/40" : "bg-primary",
        )}
      />
      <p
        className={cn(
          "mb-4 font-display font-bold text-sm uppercase tracking-widest",
          isLeft ? "text-destructive" : "text-primary",
        )}
      >
        {caption}
      </p>
      <p className="font-medium text-foreground text-lg leading-relaxed">{children}</p>
    </div>
  )
}

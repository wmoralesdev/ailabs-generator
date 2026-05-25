import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Single generator-wide eyebrow chip — no per-template variants. */
export function EyebrowPill({
  children,
  className,
  size = "default",
}: {
  children: ReactNode
  className?: string
  /** `lg` bumps padding and text for story-scale canvases. */
  size?: "default" | "lg"
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-primary/30 bg-primary/10",
        size === "lg" ? "px-5 py-2" : "px-4 py-1.5",
        className,
      )}
    >
      <span
        className={cn(
          "font-mono font-bold uppercase tracking-widest text-primary",
          size === "lg" ? "text-sm" : "text-xs",
        )}
      >
        {children}
      </span>
    </div>
  )
}

import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export function EditorialBodyText({
  children,
  className,
  weight = "light",
  italic = false,
}: {
  children: ReactNode
  className?: string
  weight?: "light" | "medium"
  italic?: boolean
}) {
  return (
    <p
      className={cn(
        "text-pretty text-muted-foreground",
        weight === "light" ? "font-light" : "font-medium",
        italic && "italic",
        className,
      )}
    >
      {children}
    </p>
  )
}

import type { ReactNode } from "react"

import { EditorialBodyText } from "@/components/templates/editorial-body-text"

/** Body copy block — wraps `EditorialBodyText` with consistent defaults. */
export function BlockBody({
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
    <EditorialBodyText className={className} weight={weight} italic={italic}>
      {children}
    </EditorialBodyText>
  )
}

import type { ReactNode } from "react"

export function PreviewTileHeading({
  primary,
  secondary,
  badge,
}: {
  primary: string
  secondary: string
  badge?: ReactNode
}) {
  return (
    <div className="min-w-0">
      <p className="truncate font-medium text-foreground text-sm">
        {primary}
        {badge != null ? (
          <span className="ml-2 text-muted-foreground text-xs">{badge}</span>
        ) : null}
      </p>
      <p className="truncate text-muted-foreground text-xs">{secondary}</p>
    </div>
  )
}

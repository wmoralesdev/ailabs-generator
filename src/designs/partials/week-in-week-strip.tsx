import type { WeekInContent } from "@/designs/types/week-in-content"
import { DEFAULT_WEEK_DAY_INITIALS } from "@/designs/types/week-in-content"
import { useDesignTokens } from "@/lib/design/design-context"
import { cn } from "@/lib/utils"

/**
 * 7-cell index of the week (Mon→Sun). Active dates pull foreground + a 1px primary tick,
 * inactive ones recede to muted. Fills the upper region with information density instead
 * of decorative whitespace.
 */
export function WeekInWeekStrip({ content }: { content: WeekInContent }) {
  const { category } = useDesignTokens()
  const isLandscape = category === "landscape"
  const isStory = category === "story"

  const initials = content.weekDayInitials ?? DEFAULT_WEEK_DAY_INITIALS
  const activeSet = new Set(content.dayGroups.map((g) => g.dayNumber))

  return (
    <div
      role="list"
      aria-label={`Días de la semana ${content.isoWeek}`}
      className={cn(
        "grid w-full grid-cols-7",
        isLandscape ? "gap-x-1.5" : isStory ? "gap-x-4" : "gap-x-2",
      )}
    >
      {initials.map((initial, idx) => {
        const dayNumber = content.weekStartDay + idx
        const isActive = activeSet.has(dayNumber)
        return (
          <div
            key={`${dayNumber}-${idx}`}
            role="listitem"
            aria-current={isActive ? "date" : undefined}
            className={cn(
              "flex flex-col items-center",
              isLandscape ? "gap-0.5 py-1.5" : "gap-1 py-2",
            )}
          >
            <span
              className={cn(
                "font-mono font-semibold uppercase tracking-[0.18em]",
                isActive ? "text-primary" : "text-foreground/30",
                isLandscape ? "text-[9px]" : isStory ? "text-xs" : "text-[10px]",
              )}
            >
              {initial}
            </span>
            <span
              className={cn(
                "font-display tabular-nums",
                isActive
                  ? "font-semibold text-foreground"
                  : "font-normal text-foreground/30",
                isLandscape ? "text-base" : isStory ? "text-3xl" : "text-xl",
              )}
            >
              {dayNumber}
            </span>
            <span
              aria-hidden
              className={cn(
                "w-full",
                isActive ? "h-0.5 bg-primary" : "h-0.5 bg-transparent",
              )}
            />
          </div>
        )
      })}
    </div>
  )
}

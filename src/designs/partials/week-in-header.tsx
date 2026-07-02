import type { WeekInContent } from "@/designs/types/week-in-content"
import { BlockTitle } from "@/components/blocks/block-title"
import { EyebrowPill } from "@/components/templates/eyebrow-pill"
import { useDesignTokens } from "@/lib/design/design-context"
import { cn } from "@/lib/utils"

/**
 * Top-anchored header for the week-in poster. Audience reads the date span — not ISO week.
 * Eyebrow carries temporal framing; `rangeLabel` is the dominant headline.
 */
export function WeekInHeader({ content }: { content: WeekInContent }) {
  const { category } = useDesignTokens()
  const isLandscape = category === "landscape"
  const isStory = category === "story"

  return (
    <header className={cn("flex flex-col", isLandscape ? "gap-2" : "gap-3")}>
      <div className="w-fit">
        <EyebrowPill size={isStory ? "lg" : "default"}>
          Esta semana · {content.year}
        </EyebrowPill>
      </div>
      <BlockTitle cat={category} preset="cover-statement">
        {content.rangeLabel}
      </BlockTitle>
    </header>
  )
}

import type { WeekInEvent } from "@/designs/types/week-in-content"
import { WEEK_IN_TYPE_LABELS } from "@/designs/types/week-in-content"
import { useDesignTokens } from "@/lib/design/design-context"
import { cn } from "@/lib/utils"

type WeekInEventRowProps = {
  event: WeekInEvent
  dayNumber: number
  dayAbbrev: string
  dayLabel: string
  /** First event of a day renders the date glyph; subsequent events share it. */
  showDateGlyph: boolean
}

type Emphasis = 1 | 2 | 3

type TierTokens = {
  py: string
  numeral: string
  abbrev: string
  time: string
  kicker: string
  title: string
  description: string
  venue: string
  contentGap: string
  metaGap: string
}

/** Portrait / square emphasis ladder — shared grid, tier drives type scale only. */
const PORTRAIT_TIER: Record<Emphasis, TierTokens> = {
  1: {
    py: "py-9",
    numeral: "text-[7rem] leading-[0.85]",
    abbrev: "text-base",
    time: "text-2xl",
    kicker: "text-sm",
    title: "text-3xl",
    description: "text-lg",
    venue: "text-base",
    contentGap: "gap-3",
    metaGap: "gap-3",
  },
  2: {
    py: "py-6",
    numeral: "text-[6rem] leading-[0.85]",
    abbrev: "text-sm",
    time: "text-xl",
    kicker: "text-xs",
    title: "text-2xl",
    description: "text-base",
    venue: "text-sm",
    contentGap: "gap-2",
    metaGap: "gap-2",
  },
  3: {
    py: "py-4",
    numeral: "text-[4.75rem] leading-[0.85]",
    abbrev: "text-[11px]",
    time: "text-lg",
    kicker: "text-[11px]",
    title: "text-xl",
    description: "text-sm",
    venue: "text-xs",
    contentGap: "gap-1.5",
    metaGap: "gap-2",
  },
}

/** Story gets one step up on numerals and titles while keeping the same 1/2/3 ordering. */
const STORY_TIER: Record<Emphasis, TierTokens> = {
  1: {
    ...PORTRAIT_TIER[1],
    numeral: "text-[7.5rem] leading-[0.85]",
    title: "text-4xl",
    description: "text-xl",
  },
  2: {
    ...PORTRAIT_TIER[2],
    numeral: "text-[6.5rem] leading-[0.85]",
    title: "text-3xl",
    description: "text-lg",
  },
  3: {
    ...PORTRAIT_TIER[3],
    numeral: "text-[5.25rem] leading-[0.85]",
    title: "text-2xl",
    description: "text-base",
  },
}

const LANDSCAPE_TIER: Record<Emphasis, { title: string; py: string }> = {
  1: { title: "text-lg", py: "py-3.5" },
  2: { title: "text-base", py: "py-3" },
  3: { title: "text-sm", py: "py-2.5" },
}

function resolveEmphasis(event: WeekInEvent): Emphasis {
  return event.emphasis ?? 2
}

function resolveTier(isStory: boolean, emphasis: Emphasis): TierTokens {
  return isStory ? STORY_TIER[emphasis] : PORTRAIT_TIER[emphasis]
}

/**
 * One wide horizontal "movement" in the week-in poster.
 *
 * `event.emphasis` (1 | 2 | 3) sets the typographic ladder: marquee → secondary → supporting.
 * All rows share one grid so the meta spine stays aligned regardless of tier.
 */
export function WeekInEventRow({
  event,
  dayNumber,
  dayAbbrev,
  dayLabel,
  showDateGlyph,
}: WeekInEventRowProps) {
  const { category } = useDesignTokens()
  const isLandscape = category === "landscape"
  const isStory = category === "story"
  const emphasis = resolveEmphasis(event)

  const typeLabel = WEEK_IN_TYPE_LABELS[event.type]
  const kicker = event.partner
    ? `${typeLabel.toUpperCase()} · con ${event.partner}`
    : typeLabel.toUpperCase()

  if (isLandscape) {
    const landscape = LANDSCAPE_TIER[emphasis]
    return (
      <article
        aria-label={`${dayLabel} ${dayNumber}: ${event.title}`}
        className={cn(
          "grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4 border-t border-foreground/15",
          landscape.py,
          "first:border-t-0 first:pt-0",
        )}
      >
        <DateGlyph
          dayNumber={dayNumber}
          dayAbbrev={dayAbbrev}
          visible={showDateGlyph}
          tier={PORTRAIT_TIER[emphasis]}
          landscape
        />
        <div className="flex flex-col gap-1">
          <p className="tabular-nums text-sm font-semibold text-foreground">{event.time}</p>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/80">
            {kicker}
          </p>
          <h3 className={cn("font-display font-medium text-foreground", landscape.title)}>
            {event.title}
          </h3>
          <p className="text-xs text-foreground/85">{event.description}</p>
          <p className="text-[11px] text-muted-foreground">{event.venue}</p>
        </div>
      </article>
    )
  }

  const tier = resolveTier(isStory, emphasis)

  return (
    <article
      aria-label={`${dayLabel} ${dayNumber}: ${event.title}`}
      className={cn(
        "grid grid-cols-[9rem_minmax(11rem,15rem)_1fr] items-start gap-x-7 border-t border-foreground/15",
        tier.py,
        "first:border-t-0 first:pt-0",
      )}
    >
      <DateGlyph
        dayNumber={dayNumber}
        dayAbbrev={dayAbbrev}
        visible={showDateGlyph}
        tier={tier}
      />

      <MetaColumn time={event.time} kicker={kicker} tier={tier} />

      <ContentColumn
        title={event.title}
        description={event.description}
        venue={event.venue}
        tier={tier}
      />
    </article>
  )
}

function MetaColumn({
  time,
  kicker,
  tier,
}: {
  time: string
  kicker: string
  tier: TierTokens
}) {
  return (
    <div className={cn("flex flex-col", tier.metaGap)}>
      <p className={cn("tabular-nums font-semibold text-foreground", tier.time)}>{time}</p>
      <p
        className={cn(
          "font-semibold uppercase tracking-[0.18em] text-foreground/80",
          tier.kicker,
        )}
      >
        {kicker}
      </p>
    </div>
  )
}

function ContentColumn({
  title,
  description,
  venue,
  tier,
}: {
  title: string
  description: string
  venue: string
  tier: TierTokens
}) {
  return (
    <div className={cn("flex flex-col", tier.contentGap)}>
      <h3 className={cn("font-display font-medium text-foreground", tier.title)}>{title}</h3>
      <p className={cn("text-pretty text-foreground/85", tier.description)}>{description}</p>
      <p className={cn("text-pretty text-muted-foreground", tier.venue)}>{venue}</p>
    </div>
  )
}

function DateGlyph({
  dayNumber,
  dayAbbrev,
  visible,
  tier,
  landscape = false,
}: {
  dayNumber: number
  dayAbbrev: string
  visible: boolean
  tier: TierTokens
  landscape?: boolean
}) {
  if (!visible) {
    return <div aria-hidden />
  }

  return (
    <div className="flex flex-col items-start">
      <span
        className={cn(
          "font-display font-semibold tracking-tight tabular-nums text-foreground",
          landscape ? "text-3xl" : tier.numeral,
        )}
      >
        {dayNumber}
      </span>
      <span
        className={cn(
          "mt-2 font-mono font-semibold uppercase tracking-[0.22em] text-primary",
          landscape ? "text-[9px]" : tier.abbrev,
        )}
      >
        {dayAbbrev}
      </span>
    </div>
  )
}

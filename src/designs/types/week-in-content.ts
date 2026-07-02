export type WeekInEventType = "conference" | "cowork" | "meetup"

export type WeekInEvent = {
  title: string
  /** Drives the type label kicker; one per event. */
  type: WeekInEventType
  /** Optional co-host / partner attribution (inline `con {partner}`). Codex + Codex Ambassador both resolve to `Codex`. */
  partner?: string
  /** One-line reason-to-attend (~max 60 chars). */
  description: string
  time: string
  venue: string
  /**
   * Visual hierarchy tier: `1` marquee (largest), `2` secondary, `3` supporting (smallest).
   * Defaults to `2` when omitted.
   */
  emphasis?: 1 | 2 | 3
}

export type WeekInDayGroup = {
  /** Full Spanish day name, e.g. `Martes`. */
  dayLabel: string
  /** Three-letter abbreviation, lowercase, e.g. `mar`. */
  dayAbbrev: string
  /** Date numeral, e.g. `26`. */
  dayNumber: number
  events: Array<WeekInEvent>
}

export type WeekInContent = {
  /** ISO week — internal / search only; not shown in the poster headline. */
  isoWeek: number
  /** Audience-facing date span, e.g. `25–31 mayo`. Rendered as the main title. */
  rangeLabel: string
  /** Calendar year for the eyebrow, e.g. `2026`. */
  year: number
  /** First day of the week strip (Monday-start). */
  weekStartDay: number
  /** Optional override; defaults to Spanish Mon→Sun initials. */
  weekDayInitials?: ReadonlyArray<string>
  dayGroups: Array<WeekInDayGroup>
}

export const DEFAULT_WEEK_DAY_INITIALS = ["L", "M", "M", "J", "V", "S", "D"] as const

export const WEEK_IN_TYPE_LABELS: Record<WeekInEventType, string> = {
  conference: "Conference",
  cowork: "Cowork",
  meetup: "Meetup",
}

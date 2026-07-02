import { Fragment } from "react"

import { WeekInEventRow } from "./week-in-event-row"
import type { WeekInDayGroup as WeekInDayGroupData } from "@/designs/types/week-in-content"

/**
 * Iterates events for a single day. The first event renders the date glyph; subsequent events
 * share the same day glyph by suppressing it (Col 1 empty) so multi-event days stack cleanly.
 * Rows are emitted as siblings via Fragment so the global `first:border-t-0` selector still
 * targets the first row in the whole grid.
 */
export function WeekInDayGroup({ group }: { group: WeekInDayGroupData }) {
  return (
    <Fragment>
      {group.events.map((event, i) => (
        <WeekInEventRow
          key={`${group.dayLabel}-${event.title}`}
          event={event}
          dayNumber={group.dayNumber}
          dayAbbrev={group.dayAbbrev}
          dayLabel={group.dayLabel}
          showDateGlyph={i === 0}
        />
      ))}
    </Fragment>
  )
}

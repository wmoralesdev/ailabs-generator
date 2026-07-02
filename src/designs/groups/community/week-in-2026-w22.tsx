import type { DesignFrameProps, DesignPostDefinition } from "@/lib/design/types"
import type { WeekInContent } from "@/designs/types/week-in-content"
import { PostShell } from "@/lib/design/post-shell"
import { WeekInDayGroup } from "@/designs/partials/week-in-day-group"
import { WeekInHeader } from "@/designs/partials/week-in-header"
import { WeekInWeekStrip } from "@/designs/partials/week-in-week-strip"
import { useDesignTokens } from "@/lib/design/design-context"
import { cn } from "@/lib/utils"

const weekInContent: WeekInContent = {
  isoWeek: 22,
  rangeLabel: "25–31 mayo",
  year: 2026,
  weekStartDay: 25,
  dayGroups: [
    {
      dayLabel: "Martes",
      dayAbbrev: "mar",
      dayNumber: 26,
      events: [
        {
          title: "De El Salvador a Silicon Valley",
          type: "conference",
          partner: "Startup Grind",
          description: "Panel de founders y VCs en el epicentro de la innovación.",
          time: "6:00–8:00 p.m.",
          venue: "Edificio Colabora, Escalón",
          emphasis: 2,
        },
      ],
    },
    {
      dayLabel: "Jueves",
      dayAbbrev: "jue",
      dayNumber: 28,
      events: [
        {
          title: "Codex Cowork",
          type: "cowork",
          partner: "Codex",
          description: "Trabajo enfocado, café y lightning demos al cierre.",
          time: "2:00–6:30 p.m.",
          venue: "La Biblioteca Café, Presidente Plaza",
          emphasis: 3,
        },
      ],
    },
    {
      dayLabel: "Sábado",
      dayAbbrev: "sáb",
      dayNumber: 30,
      events: [
        {
          title: "Codex Community Meetup",
          type: "meetup",
          partner: "Codex",
          description: "Hands-on con OpenClaw, agentes y demos de comunidad.",
          time: "2:00–6:00 p.m.",
          venue: "Nubiwork, Surf City",
          emphasis: 1,
        },
      ],
    },
  ],
}

function WeekIn2026W22Frame(_props: DesignFrameProps) {
  const { category } = useDesignTokens()
  const isLandscape = category === "landscape"
  const isStory = category === "story"

  return (
    <PostShell
      designId="week-in-2026-w22"
      designTitle="Esta semana · 25–31 mayo"
      chrome={{ background: "default", topDecoration: "line", frame: true }}
    >
      {isLandscape ? (
        <div className="flex h-full min-h-0 flex-1 gap-10">
          <div className="flex w-[42%] flex-col gap-5">
            <WeekInHeader content={weekInContent} />
            <WeekInWeekStrip content={weekInContent} />
          </div>
          <div className="flex flex-1 flex-col">
            {weekInContent.dayGroups.map((group) => (
              <WeekInDayGroup key={group.dayLabel} group={group} />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex h-full min-h-0 flex-1 flex-col">
          <WeekInHeader content={weekInContent} />
          <div className={cn(isStory ? "mt-10" : "mt-8")}>
            <WeekInWeekStrip content={weekInContent} />
          </div>
          <div
            className={cn(
              "flex flex-1 flex-col justify-center",
              isStory ? "mt-10 gap-y-8" : "mt-6 gap-y-6",
            )}
          >
            {weekInContent.dayGroups.map((group) => (
              <WeekInDayGroup key={group.dayLabel} group={group} />
            ))}
          </div>
        </div>
      )}
    </PostShell>
  )
}

export const weekIn2026W22: DesignPostDefinition = {
  id: "week-in-2026-w22",
  title: "Esta semana · 25–31 mayo",
  groupId: "community",
  badge: "week-in",
  source: "tsx",
  outputMode: "single",
  defaultFormatIds: ["ig-post", "linkedin-post", "x-post"],
  searchTokens: [
    "Semana 22",
    "SG Conference",
    "Startup Grind",
    "Codex",
    "Codex Cowork",
    "Codex Meetup",
    "OpenClaw",
    "week in",
  ],
  frames: [{ key: "main", label: "Esta semana", Component: WeekIn2026W22Frame }],
}

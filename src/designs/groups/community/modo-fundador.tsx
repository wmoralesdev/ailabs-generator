import { Clock01Icon, Location01Icon, Ticket01Icon, UserGroupIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { IconSvgElement } from "@hugeicons/react"
import type { CSSProperties } from "react"

import type { DesignFrameProps, DesignPostDefinition } from "@/lib/design/types"
import { AILABS_SOCIALS } from "@/lib/generator/brand-socials"
import { getFrameEdgeInsetPx } from "@/lib/generator/template-layout"
import { AilabsLockup } from "@/components/ui/ailabs-lockup"
import { SocialLinks } from "@/components/social-links"
import { useDesignTokens } from "@/lib/design/design-context"
import { cn } from "@/lib/utils"

/**
 * "Modo Fundador" — a live workshop where founders learn to run their company with Claude.
 *
 * Campaign poster: one committed violet field with a stepped-block silhouette, oversized
 * Space Grotesk display type on warm paper, and a mono commitment rail.
 */

const CLAUDE_SPARK = "/images/Claude_Symbol_6.svg"

// High-frequency fractal-noise tile. Small + repeated (via backgroundSize) so grain stays
// fine and dense — a film/glitter speckle rather than a blurry upscaled image.
const GRAIN_TILE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E"

const content = {
  eyebrow: "Taller en vivo · con Claude",
  title: ["Modo", "Fundador"] as const,
  deck: "Dirige tu empresa y tu equipo con Claude, conectado a lo que ya usas.",
  tags: ["Prompting", "Modos", "Co-work", "MCPs", "Skills"] as const,
  date: { day: "25", monthYear: "Jul 2026" },
  facts: [
    { icon: Clock01Icon, label: "Duración", value: "4 horas" },
    { icon: Ticket01Icon, label: "Inversión", value: "$50" },
    { icon: Location01Icon, label: "Formato", value: "Presencial" },
    { icon: UserGroupIcon, label: "Cupo", value: "Limitado" },
  ] as const,
}

type Cat = "story" | "portrait" | "square" | "landscape"

const HERO_SIZE: Record<Cat, string> = {
  story: "text-[7rem] leading-[0.82]",
  portrait: "text-[6.25rem] leading-[0.82]",
  square: "text-[5.75rem] leading-[0.82]",
  landscape: "text-[4.25rem] leading-[0.84]",
}

const DECK_SIZE: Record<Cat, string> = {
  story: "text-2xl",
  portrait: "text-2xl",
  square: "text-xl",
  landscape: "text-base",
}

const RAIL_PCT: Record<Cat, number> = {
  story: 33,
  portrait: 36,
  square: 37,
  landscape: 35,
}

/** Stepped violet field with the commitment facts. No Claude marks here by design. */
function DetailRail({ cat, widthPct }: { cat: Cat; widthPct: number }) {
  const isLandscape = cat === "landscape"
  const stepPx = isLandscape ? 40 : 56
  const edge = getFrameEdgeInsetPx(useDesignTokens().format)

  const railPad: CSSProperties = { padding: edge, paddingRight: Math.round(edge * 0.85) }

  return (
    <div className="absolute inset-y-0 right-0 z-1" style={{ width: `${widthPct}%` }} aria-hidden>
      {/* Lower block sits flush right; upper block steps further left over the paper. */}
      <div className="absolute inset-y-0 right-0 w-full bg-primary" />
      <div
        className="absolute top-0 right-0 bg-primary"
        style={{ height: "52%", width: `calc(100% + ${stepPx}px)` }}
      />

      <div
        className="absolute inset-0 z-10 flex flex-col justify-center gap-8 text-primary-foreground"
        style={railPad}
      >
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "font-display font-black leading-[0.8] tracking-tight tabular-nums",
              isLandscape ? "text-6xl" : "text-[6.5rem]",
            )}
          >
            {content.date.day}
          </span>
          <span className="font-mono text-base font-semibold uppercase tracking-[0.2em] text-primary-foreground/85">
            {content.date.monthYear}
          </span>
        </div>

        <div className="h-px w-full bg-primary-foreground/25" />

        <dl className="flex flex-col gap-5">
          {content.facts.map((fact) => (
            <Fact
              key={fact.label}
              icon={fact.icon}
              label={fact.label}
              value={fact.value}
              landscape={isLandscape}
            />
          ))}
        </dl>
      </div>
    </div>
  )
}

function Fact({
  icon,
  label,
  value,
  landscape,
}: {
  icon: IconSvgElement
  label: string
  value: string
  landscape: boolean
}) {
  return (
    <div className="flex items-center gap-3.5">
      <HugeiconsIcon
        icon={icon}
        className={cn("shrink-0 text-primary-foreground/70", landscape ? "size-5" : "size-6")}
        strokeWidth={1.8}
      />
      <div className="flex flex-col gap-0.5">
        <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-foreground/70">
          {label}
        </dt>
        <dd className={cn("font-display font-medium leading-none", landscape ? "text-xl" : "text-2xl")}>
          {value}
        </dd>
      </div>
    </div>
  )
}

function ModoFundadorFrame(_props: DesignFrameProps) {
  const { format, category, insets } = useDesignTokens()
  const cat = category as Cat
  const isStory = cat === "story"
  const isLandscape = cat === "landscape"
  const widthPct = RAIL_PCT[cat]
  const edge = getFrameEdgeInsetPx(format)
  const stepPx = isLandscape ? 40 : 56

  const contentStyle: CSSProperties = {
    paddingTop: isStory ? insets.top + 72 : insets.top,
    paddingBottom: isStory ? insets.bottom + 88 : edge,
    paddingLeft: insets.left,
    paddingRight: `calc(${widthPct}% + ${stepPx + edge}px)`,
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-background text-foreground">
      <DetailRail cat={cat} widthPct={widthPct} />

      <div className="relative z-10 flex h-full flex-col justify-between" style={contentStyle}>
        <div className="flex flex-col gap-4">
          <AilabsLockup markClassName={isLandscape ? "h-7" : "h-8"} />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            {content.eyebrow}
          </span>
        </div>

        <div className={cn("flex flex-col", isLandscape ? "gap-5" : "gap-7")}>
          <h1
            className={cn(
              "font-display font-black uppercase tracking-tight text-foreground",
              HERO_SIZE[cat],
            )}
          >
            <span className="flex items-start gap-3">
              {content.title[0]}
              <img
                src={CLAUDE_SPARK}
                alt=""
                aria-hidden
                className={cn("mt-1 shrink-0", isLandscape ? "size-11" : "size-16")}
              />
            </span>
            <span className="block">{content.title[1]}</span>
          </h1>

          <p
            className={cn(
              "max-w-[24ch] text-pretty font-light text-muted-foreground",
              DECK_SIZE[cat],
            )}
          >
            {content.deck}
          </p>

          <ul className="flex flex-wrap gap-2">
            {content.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-foreground/20 px-3 py-1 font-mono text-xs uppercase tracking-[0.14em] text-foreground/75"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            San Salvador
          </span>
          <SocialLinks socials={AILABS_SOCIALS} variant="minimal" compact compactSize="comfortable" />
        </div>
      </div>

      {/* Fine film grain: a small, high-frequency tile kept dense so it reads as glitter,
          not a stretched low-res image. soft-light keeps it subtle over both zones. */}
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-[0.12] mix-blend-soft-light"
        style={{ backgroundImage: `url("${GRAIN_TILE}")`, backgroundSize: "128px 128px" }}
        aria-hidden
      />
    </div>
  )
}

export const modoFundador: DesignPostDefinition = {
  id: "modo-fundador",
  title: "Modo Fundador",
  groupId: "community",
  badge: "workshop",
  source: "tsx",
  outputMode: "single",
  defaultFormatIds: ["ig-post", "linkedin-post", "x-post"],
  searchTokens: [
    "Modo Fundador",
    "Claude",
    "taller",
    "workshop",
    "fundadores",
    "Co-work",
    "MCP",
    "Skills",
    "prompting",
    "25 jul",
  ],
  frames: [{ key: "main", label: "Modo Fundador", Component: ModoFundadorFrame }],
}

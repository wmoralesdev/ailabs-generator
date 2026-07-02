import { useEffect, useState } from "react"

import {
  ArrowDown01Icon,
  ArrowRight01Icon,
  MonitorDotIcon,
  MoonIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  Search01Icon,
  Sun01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { CatalogGroup } from "@/lib/design/types"
import { useSiteTheme } from "@/components/site-theme-provider"
import { cn } from "@/lib/utils"
import { AilabsLockup } from "@/components/ui/ailabs-lockup"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

function collapsedSectionIdsForSelection(
  groups: Array<CatalogGroup>,
  selectedPostId: string,
): Set<string> {
  const expandedId = groups.find((g) => g.entries.some((e) => e.id === selectedPostId))?.id
  return new Set(groups.map((g) => g.id).filter((id) => id !== expandedId))
}

export function GeneratorSidebar({
  catalogGroups,
  contentSearch,
  onContentSearchChange,
  selectedPostId,
  onSelectPostId,
  collapsed,
  onToggleCollapsed,
}: {
  catalogGroups: Array<CatalogGroup>
  contentSearch: string
  onContentSearchChange: (value: string) => void
  selectedPostId: string
  onSelectPostId: (id: string) => void
  collapsed: boolean
  onToggleCollapsed: () => void
}) {
  const [collapsedSectionIds, setCollapsedSectionIds] = useState<Set<string>>(() =>
    collapsedSectionIdsForSelection(catalogGroups, selectedPostId),
  )

  useEffect(() => {
    setCollapsedSectionIds(collapsedSectionIdsForSelection(catalogGroups, selectedPostId))
  }, [catalogGroups, selectedPostId])

  const toggleSection = (id: string) => {
    setCollapsedSectionIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const isSectionExpanded = (id: string) => !collapsedSectionIds.has(id)

  const { siteTheme, cycleSiteTheme } = useSiteTheme()

  const themeIcon =
    siteTheme === "light"
      ? Sun01Icon
      : siteTheme === "dark"
        ? MoonIcon
        : MonitorDotIcon
  const themeLabelEs =
    siteTheme === "light"
      ? "claro"
      : siteTheme === "dark"
        ? "oscuro"
        : "sistema"

  return (
    <aside
      className={cn(
        "flex h-full min-h-0 shrink-0 flex-col border-sidebar-border border-r bg-sidebar transition-[width] duration-200 ease-out",
        collapsed ? "w-14" : "w-80",
      )}
    >
      <div className="flex shrink-0 items-center gap-2 border-sidebar-border border-b px-2 py-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 text-sidebar-foreground"
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={onToggleCollapsed}
        >
          <HugeiconsIcon
            icon={collapsed ? PanelLeftOpenIcon : PanelLeftCloseIcon}
            className="size-5"
          />
        </Button>
        {!collapsed ? (
          <AilabsLockup className="min-w-0 flex-1 truncate text-xl text-sidebar-foreground" />
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 text-sidebar-foreground"
          aria-label={`Tema de interfaz: ${themeLabelEs}. Clic para siguiente (claro, oscuro, sistema). No afecta el preview.`}
          title={`Interfaz: ${themeLabelEs} · no afecta Superficie del preview`}
          onClick={cycleSiteTheme}
        >
          <HugeiconsIcon icon={themeIcon} className="size-5" />
        </Button>
      </div>

      {collapsed ? null : (
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4">
          <div className="border-sidebar-border border-b px-2 pb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sidebar-primary">Generator</p>
            <p className="mt-1 font-display font-medium text-sidebar-foreground text-sm leading-snug">
              Diseños TSX → preview → PNG
            </p>
          </div>

          <p className="mb-2 mt-6 px-2 font-medium text-sidebar-foreground text-xs">Contenido</p>
          <div className="relative mb-4 px-1">
            <label htmlFor="content-search" className="sr-only">
              Buscar contenido
            </label>
            <HugeiconsIcon
              icon={Search01Icon}
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              id="content-search"
              type="search"
              value={contentSearch}
              onChange={(e) => onContentSearchChange(e.target.value)}
              placeholder="Buscar por título, id o tipo…"
              autoComplete="off"
              className="w-full rounded-md border border-border bg-background py-2 pr-2 pl-9 text-foreground text-sm outline-none ring-ring placeholder:text-muted-foreground focus-visible:ring-2"
            />
          </div>

          <div className="flex flex-col gap-1">
            {catalogGroups.length === 0 ? (
              <p className="rounded-md border border-dashed border-border px-2 py-3 text-center text-muted-foreground text-xs">
                Ningún contenido coincide con la búsqueda.
              </p>
            ) : null}
            {catalogGroups.map((group) => {
              const expanded = isSectionExpanded(group.id)
              return (
                <div key={group.id} className="rounded-md border border-sidebar-border/80 bg-sidebar-accent/20">
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 px-2 py-2 text-left font-medium text-sidebar-foreground text-xs hover:bg-sidebar-accent/40"
                    aria-expanded={expanded}
                    onClick={() => toggleSection(group.id)}
                  >
                    <HugeiconsIcon
                      icon={expanded ? ArrowDown01Icon : ArrowRight01Icon}
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate">{group.label}</span>
                    <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                      {group.entries.length}
                    </span>
                  </button>
                  {expanded ? (
                    <div className="border-sidebar-border border-t px-1 pb-2">
                      {group.entries.length === 0 ? (
                        <p className="px-2 py-2 text-muted-foreground text-xs">Sin contenido aún</p>
                      ) : (
                        <div className="flex flex-col gap-1 pt-1">
                          {group.entries.map((entry) => {
                            const active = entry.id === selectedPostId
                            return (
                              <Button
                                key={entry.id}
                                type="button"
                                variant={active ? "secondary" : "ghost"}
                                size="sm"
                                className={cn(
                                  "h-auto w-full justify-start gap-1.5 py-2 text-left",
                                  active && "bg-sidebar-accent text-sidebar-accent-foreground",
                                )}
                                onClick={() => onSelectPostId(entry.id)}
                              >
                                <span className="flex min-w-0 w-full flex-col gap-1 text-left">
                                  <span className="line-clamp-2 min-w-0 font-medium text-xs leading-snug">
                                    {entry.title}
                                  </span>
                                  <span className="flex flex-wrap items-center gap-1">
                                    <Badge
                                      variant="secondary"
                                      className="h-4 shrink-0 px-1 py-0 text-[9px] leading-none"
                                    >
                                      {entry.badge}
                                    </Badge>
                                    {entry.legacySubgroup ? (
                                      <Badge
                                        variant="outline"
                                        className="h-4 shrink-0 px-1 py-0 text-[9px] leading-none"
                                      >
                                        {entry.legacySubgroup}
                                      </Badge>
                                    ) : null}
                                    {entry.demo ? (
                                      <Badge
                                        variant="outline"
                                        className="h-4 shrink-0 px-1 py-0 text-[9px] leading-none"
                                      >
                                        demo
                                      </Badge>
                                    ) : null}
                                  </span>
                                </span>
                              </Button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </aside>
  )
}

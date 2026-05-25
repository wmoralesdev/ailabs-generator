import type { GraphItem } from "@/lib/generator/types"
import { cn } from "@/lib/utils"

export function SplitBarGraph({
  leftPct,
  leftLabel,
  rightLabel,
  className,
}: {
  leftPct: number
  leftLabel: string
  rightLabel: string
  className?: string
}) {
  const clamped = Math.min(100, Math.max(0, leftPct))
  return (
    <div className={cn("w-full max-w-xl", className)}>
      <div className="mb-2 flex justify-between text-muted-foreground text-xs uppercase tracking-wide">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div className="flex h-4 overflow-hidden rounded-full bg-muted">
        <div
          className="bg-primary transition-[width]"
          style={{ width: `${clamped}%` }}
        />
        <div className="min-w-0 flex-1 bg-destructive/35" />
      </div>
    </div>
  )
}

export function NodeLinkDiagram({
  nodes,
  edges,
  className,
}: {
  nodes: Array<{ id: string; label: string }>
  edges: Array<{ from: string; to: string }>
  className?: string
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 font-medium text-foreground text-sm">
        {nodes.map((n, i) => (
          <span key={n.id} className="inline-flex items-center gap-x-2">
            <span className="rounded-md border border-border/80 bg-background/80 px-3 py-1.5">{n.label}</span>
            {i < nodes.length - 1 ? (
              <span className="text-primary" aria-hidden>
                →
              </span>
            ) : null}
          </span>
        ))}
      </div>
      {edges.length > 0 ? (
        <p className="text-muted-foreground text-xs leading-relaxed">
          {edges.map((e) => (
            <span key={`${e.from}-${e.to}`} className="mr-3 inline-block">
              {e.from} → {e.to}
            </span>
          ))}
        </p>
      ) : null}
    </div>
  )
}

export function GraphItemRenderer({ item, className }: { item: GraphItem; className?: string }) {
  if (item.kind === "splitBar") {
    return (
      <div className={className}>
        {item.headline ? (
          <p className="mb-3 font-medium text-foreground text-sm">{item.headline}</p>
        ) : null}
        <SplitBarGraph
          leftPct={item.leftPct}
          leftLabel={item.leftLabel}
          rightLabel={item.rightLabel}
        />
      </div>
    )
  }
  return <NodeLinkDiagram nodes={item.nodes} edges={item.edges} className={className} />
}

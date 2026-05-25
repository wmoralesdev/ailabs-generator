import { cn } from "@/lib/utils"

/** Single-node site link for template chrome footers (avoids fragmented “Ai / abs” debug boxes). */
export function AilabsSitePill({ className }: { className?: string }) {
  return (
    <a
      href="https://ailabs.sv"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        // Solid fill only — backdrop-blur draws a rectangular layer in html-to-image PNG export.
        "inline-flex shrink-0 items-center overflow-hidden rounded-full border border-border/70 bg-card px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide text-card-foreground shadow-sm transition-colors hover:border-primary/50 hover:bg-accent hover:text-accent-foreground",
        className,
      )}
    >
      ailabs.sv
    </a>
  )
}

import type { FormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

export function BlockChecklistItem({
  checked,
  text,
  cat,
}: {
  checked: boolean
  text: string
  cat: FormatCategory
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-none border-2 p-4 transition-colors",
        checked ? "border-primary bg-primary/5" : "border-border/40 bg-transparent",
      )}
    >
      <div
        className={cn(
          "mt-0.5 flex size-6 shrink-0 items-center justify-center border-2",
          checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/40",
        )}
      >
        {checked ? (
          <svg viewBox="0 0 14 14" fill="none" className="size-4">
            <path
              d="M3 7.5L5.5 10L11 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
        ) : null}
      </div>
      <span
        className={cn(
          "leading-snug",
          checked ? "font-medium text-foreground" : "text-muted-foreground",
          cat === "landscape" ? "text-base" : "text-xl",
        )}
      >
        {text}
      </span>
    </div>
  )
}

import type { FormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

export function CarouselSlideHeading({
  slideIndex,
  title,
  cat,
  titleClassName,
}: {
  slideIndex: number
  title: string
  cat: FormatCategory
  titleClassName?: string
}) {
  return (
    <>
      <div className="mb-4 flex items-baseline gap-3">
        <span
          className={cn(
            "font-display font-black text-primary/20",
            cat === "landscape" ? "text-6xl" : "text-8xl",
          )}
        >
          {String(slideIndex).padStart(2, "0")}
        </span>
      </div>
      <h2
        className={cn(
          "font-display font-black tracking-tight text-balance text-foreground",
          cat === "landscape" ? "text-4xl" : "text-5xl",
          titleClassName,
        )}
      >
        {title}
      </h2>
    </>
  )
}

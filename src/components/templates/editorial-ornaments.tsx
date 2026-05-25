import { cn } from "@/lib/utils"

/** Subtle top curve for ornamental-brand / sparse frames. */
export function EditorialCurve({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none text-primary/25", className)}
      viewBox="0 0 400 48"
      fill="none"
    >
      <path
        d="M0 40 Q 100 8 200 24 T 400 36"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function LargeQuoteMarks({ className }: { className?: string }) {
  return (
    <span
      className={cn("pointer-events-none font-serif text-6xl leading-none text-primary/40", className)}
      aria-hidden
    >
      “
    </span>
  )
}

import {  cva } from "class-variance-authority"
import type {VariantProps} from "class-variance-authority";
import type { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-1.5 py-px font-medium text-[10px] uppercase tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-border bg-muted/80 text-muted-foreground",
        secondary:
          "border-primary/25 bg-primary/10 text-primary",
        outline: "border-border text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

export function Badge({
  className,
  variant,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

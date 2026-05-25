import type { ReactNode } from "react"

import type { FormatCategory } from "@/lib/generator/template-layout"
import type {EditorialHeroPreset} from "@/components/templates/editorial-hero-headline";
import {
  EditorialHeroHeadline
  
} from "@/components/templates/editorial-hero-headline"

export type { EditorialHeroPreset }

/** Semantic title block — delegates sizing to `EditorialHeroHeadline` presets × format category. */
export function BlockTitle({
  children,
  cat,
  preset,
  className,
}: {
  children: ReactNode
  cat: FormatCategory
  preset: EditorialHeroPreset
  className?: string
}) {
  return (
    <EditorialHeroHeadline cat={cat} preset={preset} className={className}>
      {children}
    </EditorialHeroHeadline>
  )
}

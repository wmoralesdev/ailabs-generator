import type { ReactNode } from "react"

import type { PartnerId } from "@/lib/generator/partners"
import type { EditorialChrome, GeneratorPost } from "@/lib/generator/types"
import { TemplateChrome } from "@/components/templates/template-chrome"
import { EXPORT_LOOP_FRAMES } from "@/lib/generator/remotion-export-loop"
import { contentInsetsStyle } from "@/lib/generator/template-layout"
import { resolveTsxChrome } from "@/lib/design/resolve-tsx-chrome"
import { useDesignTokens } from "@/lib/design/design-context"
import { cn } from "@/lib/utils"

function designPostStub(meta: {
  id: string
  title: string
  locationTag?: string
}): GeneratorPost {
  return {
    id: meta.id,
    title: meta.title,
    kind: "cover",
    templateId: "cover-default",
    demo: false,
    locationTag: meta.locationTag,
    payload: { headline: meta.title },
  }
}

export function PostShell({
  designId,
  designTitle,
  locationTag,
  chrome,
  partner,
  motionFrame,
  motionLoopFrames,
  className,
  children,
}: {
  designId: string
  designTitle: string
  locationTag?: string
  chrome?: Partial<EditorialChrome>
  partner?: PartnerId | null
  motionFrame?: number
  motionLoopFrames?: number
  className?: string
  children: ReactNode
}) {
  const { format } = useDesignTokens()
  const post = designPostStub({ id: designId, title: designTitle, locationTag })
  const resolvedChrome = resolveTsxChrome(chrome)

  return (
    <TemplateChrome
      post={post}
      format={format}
      partner={partner}
      motionFrame={motionFrame}
      motionLoopFrames={motionLoopFrames ?? EXPORT_LOOP_FRAMES}
      resolvedChrome={resolvedChrome}
    >
      <div
        className={cn("relative z-10 flex min-h-0 flex-1 flex-col", className)}
        style={contentInsetsStyle(format)}
      >
        {children}
      </div>
    </TemplateChrome>
  )
}

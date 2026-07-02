import type { ComponentType } from "react"

import type { OutputFormatId } from "@/lib/generator/formats"
import type { ContentSlide, GeneratorPost } from "@/lib/generator/types"

export type CatalogSource = "legacy" | "tsx"

export type CatalogEntryMeta = {
  id: string
  title: string
  groupId: string
  badge: string
  source: CatalogSource
  demo?: boolean
  legacySubgroup?: string
  /** Extra search tokens (event names, ISO week, etc.) */
  searchTokens?: Array<string>
  outputMode?: "single" | "carousel"
  defaultFormatIds?: Array<OutputFormatId>
  allowedFormatIds?: Array<OutputFormatId>
  /** Legacy-only hints for format rules before the post chunk loads */
  legacyKind?: GeneratorPost["kind"]
  legacyMultiSlide?: boolean
}

export type CatalogEntry = CatalogEntryMeta & {
  load: () => Promise<LoadedPost>
}

export type CatalogGroup = {
  id: string
  label: string
  entries: Array<CatalogEntry>
}

export type DesignFrameProps = {
  frame?: number
  motionLoopFrames?: number
}

export type DesignFrameDefinition = {
  key: string
  label: string
  Component: ComponentType<DesignFrameProps>
}

export type DesignPostDefinition = CatalogEntryMeta & {
  source: "tsx"
  outputMode: "single" | "carousel"
  frames: Array<DesignFrameDefinition>
}

export type LoadedPost =
  | { source: "legacy"; post: GeneratorPost }
  | { source: "tsx"; design: DesignPostDefinition }

export type ResolvedCatalogFrame = {
  key: string
  label: string
  legacySlide: ContentSlide | null
  tsxFrameIndex: number | null
}

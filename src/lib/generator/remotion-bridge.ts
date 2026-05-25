import type { PreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"

import type { GeneratorPost } from "./types"
import type { OutputFormat } from "./formats"

/**
 * Snapshot passed to the Remotion pipeline without coupling to the DOM.
 */
export type SerializableRenderPayload = {
  formatId: string
  postId: string
  kind: GeneratorPost["kind"]
  templateId: string
  post: GeneratorPost
  width: number
  height: number
  /** Matches PNG preview toolbar: Claro / Oscuro / Noche. */
  surfaceTheme: PreviewSurfaceTheme
}

export function toSerializableRenderPayload(
  post: GeneratorPost,
  format: OutputFormat,
  surfaceTheme: PreviewSurfaceTheme = "dark",
): SerializableRenderPayload {
  return {
    formatId: format.id,
    postId: post.id,
    kind: post.kind,
    templateId: post.templateId,
    post: structuredClone(post),
    width: format.width,
    height: format.height,
    surfaceTheme,
  }
}

import { toSerializableRenderPayload } from "./remotion-bridge"
import type { GeneratorPost } from "./types"
import type { OutputFormat } from "./formats"
import type { PreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"

/** Matches `remotion:studio` script and `window.open` URL. */
export const REMOTION_STUDIO_PORT = 3001

export const REMOTION_COMPOSITION_ID = "Generator"

/** Run in a separate terminal before “Export Video” (Studio must be up for the link to load). */
export const REMOTION_STUDIO_COMMAND = "pnpm remotion:studio"

/** Renders default `Generator` props from `root.tsx` to `out/generator.mp4`. */
export const REMOTION_RENDER_COMMAND = "pnpm remotion:render"

/**
 * Triggers a Remotion render for animated content families.
 *
 * In development: opens the Remotion Studio in a new tab.
 * In production: calls @remotion/renderer's renderMedia on the server
 * (not yet implemented — stubbed for now).
 */
export function exportVideo(
  post: GeneratorPost,
  format: OutputFormat,
  surfaceTheme: PreviewSurfaceTheme = "dark",
): void {
  const payload = toSerializableRenderPayload(post, format, surfaceTheme)

  const params = new URLSearchParams({
    compositionId: REMOTION_COMPOSITION_ID,
    props: JSON.stringify({
      post: payload.post,
      formatId: payload.formatId,
      width: payload.width,
      height: payload.height,
      surfaceTheme: payload.surfaceTheme,
    }),
  })

  const studioUrl = `http://localhost:${REMOTION_STUDIO_PORT}/?${params.toString()}`
  window.open(studioUrl, "_blank")
}

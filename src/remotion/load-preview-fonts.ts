/**
 * Side-effect module: loads the same Google Fonts as `src/routes/__root.tsx`.
 * `@remotion/google-fonts` calls `delayRender` / `continueRender` per font face.
 */
import { loadFont } from "@remotion/google-fonts/Inter"
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk"

loadFont("normal", {
  weights: ["300", "400", "500", "600"],
  subsets: ["latin", "latin-ext"],
})

loadSpaceGrotesk("normal", {
  weights: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
})

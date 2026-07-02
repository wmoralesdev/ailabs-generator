import type { EditorialChrome } from "@/lib/generator/types"
import type { ResolvedEditorialChrome } from "@/lib/generator/resolve-editorial-chrome"

const DEFAULTS: Omit<ResolvedEditorialChrome, "chromeDensity" | "showCornerBranding"> = {
  background: "default",
  topDecoration: "line",
  ornament: false,
}

/** TSX designs use Full chrome on single-frame exports unless overridden. */
export function resolveTsxChrome(chrome?: Partial<EditorialChrome>): ResolvedEditorialChrome {
  return {
    chromeDensity: "full",
    background: chrome?.background ?? DEFAULTS.background,
    topDecoration: chrome?.topDecoration ?? DEFAULTS.topDecoration,
    ornament: chrome?.ornament ?? DEFAULTS.ornament,
    showCornerBranding: chrome?.frame !== false,
  }
}

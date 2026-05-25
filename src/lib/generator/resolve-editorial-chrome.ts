import { computeChromeDensity } from "./content-slides"
import type {
  ChromeDensity,
  ContentSlide,
  EditorialChrome,
  GeneratorPost,
} from "./types"

export type ResolvedEditorialChrome = {
  chromeDensity: ChromeDensity
  background: NonNullable<EditorialChrome["background"]>
  topDecoration: NonNullable<EditorialChrome["topDecoration"]>
  ornament: boolean
  /** When false: no lockup/header partner strip; footer shows partner mark only if set. */
  showCornerBranding: boolean
}

const DEFAULTS: Omit<
  ResolvedEditorialChrome,
  "chromeDensity" | "showCornerBranding"
> = {
  background: "default",
  topDecoration: "line",
  ornament: false,
}

function getPayloadChrome(post: GeneratorPost): EditorialChrome | undefined {
  return post.payload.chrome
}

export function resolveEditorialChrome(
  post: GeneratorPost,
  slide: ContentSlide | null,
): ResolvedEditorialChrome {
  const base = getPayloadChrome(post) ?? {}
  const slideChrome = slide?.chrome ?? {}
  const merged: EditorialChrome = { ...base, ...slideChrome }
  const chromeDensity = computeChromeDensity(post, slide)
  const showCornerBranding = merged.frame !== false

  return {
    chromeDensity,
    background: merged.background ?? DEFAULTS.background,
    topDecoration: merged.topDecoration ?? DEFAULTS.topDecoration,
    ornament: merged.ornament ?? DEFAULTS.ornament,
    showCornerBranding,
  }
}

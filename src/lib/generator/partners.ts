/**
 * Partner co-marks in `public/partners/`.
 * Filenames use *-dark / *-light for the **canvas** they’re meant for (dark = dark UI / dark export).
 */

export type PartnerId = "cursor" | "v0"

export const PARTNER_LOGO_DARK: Record<PartnerId, string> = {
  cursor: "/partners/cursor-logo-dark.svg",
  v0: "/partners/v0-logo-dark.svg",
}

export const PARTNER_LABEL: Record<PartnerId, string> = {
  cursor: "Cursor",
  v0: "v0",
}

export function partnerLogoDarkSrc(id: PartnerId): string {
  return PARTNER_LOGO_DARK[id]
}

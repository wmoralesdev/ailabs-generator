import { createHmac, timingSafeEqual } from "node:crypto"

export const AUTH_COOKIE_NAME = "ailabs-generator-auth"
export const AUTH_API_PATH = "/api/generator-auth"

export function getSessionToken(password: string): string {
  return createHmac("sha256", password)
    .update("ailabs-generator-auth-v1")
    .digest("hex")
}

export function hasValidSessionCookie(
  cookieHeader: string | null,
  password: string,
): boolean {
  if (!cookieHeader) return false
  const expected = getSessionToken(password)
  for (const part of cookieHeader.split(";")) {
    const trimmed = part.trim()
    if (!trimmed.startsWith(`${AUTH_COOKIE_NAME}=`)) continue
    const value = trimmed.slice(AUTH_COOKIE_NAME.length + 1)
    try {
      return timingSafeEqual(
        Buffer.from(value, "utf8"),
        Buffer.from(expected, "utf8"),
      )
    } catch {
      return false
    }
  }
  return false
}

export function verifyPassword(input: string, expected: string): boolean {
  const a = Buffer.from(input, "utf8")
  const b = Buffer.from(expected, "utf8")
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

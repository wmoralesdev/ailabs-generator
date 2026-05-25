import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react"

export type SiteTheme = "light" | "dark" | "system"

const STORAGE_KEY = "ailabs-generator-site-theme"

type SiteThemeContextValue = {
  siteTheme: SiteTheme
  setSiteTheme: (theme: SiteTheme) => void
  /** Cycles: light → dark → system → light */
  cycleSiteTheme: () => void
}

const SiteThemeContext = createContext<SiteThemeContextValue | null>(null)

function subscribePrefersDark(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {}
  }
  const mq = window.matchMedia("(prefers-color-scheme: dark)")
  mq.addEventListener("change", callback)
  return () => mq.removeEventListener("change", callback)
}

function getPrefersDarkSnapshot(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  )
}

function getPrefersDarkServerSnapshot(): boolean {
  return false
}

function readStoredTheme(): SiteTheme | null {
  if (typeof window === "undefined") return null
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === "light" || v === "dark" || v === "system") return v
  } catch {
    /* ignore */
  }
  return null
}

function resolveDark(siteTheme: SiteTheme, systemIsDark: boolean): boolean {
  if (siteTheme === "dark") return true
  if (siteTheme === "light") return false
  return systemIsDark
}

export function SiteThemeProvider({ children }: { children: React.ReactNode }) {
  const [siteTheme, setSiteThemeState] = useState<SiteTheme>("dark")

  const systemIsDark = useSyncExternalStore(
    subscribePrefersDark,
    getPrefersDarkSnapshot,
    getPrefersDarkServerSnapshot,
  )

  useEffect(() => {
    const stored = readStoredTheme()
    if (stored) setSiteThemeState(stored)
  }, [])

  const resolvedDark = resolveDark(siteTheme, systemIsDark)

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedDark)
    document.documentElement.style.colorScheme = resolvedDark ? "dark" : "light"
  }, [resolvedDark])

  const setSiteTheme = useCallback((next: SiteTheme) => {
    setSiteThemeState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  const cycleSiteTheme = useCallback(() => {
    setSiteThemeState((prev) => {
      const next: SiteTheme =
        prev === "light" ? "dark" : prev === "dark" ? "system" : "light"
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ siteTheme, setSiteTheme, cycleSiteTheme }),
    [siteTheme, setSiteTheme, cycleSiteTheme],
  )

  return (
    <SiteThemeContext.Provider value={value}>{children}</SiteThemeContext.Provider>
  )
}

export function useSiteTheme(): SiteThemeContextValue {
  const ctx = useContext(SiteThemeContext)
  if (!ctx) {
    throw new Error("useSiteTheme must be used within SiteThemeProvider")
  }
  return ctx
}

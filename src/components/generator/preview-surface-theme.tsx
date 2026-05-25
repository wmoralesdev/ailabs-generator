import { createContext, useContext } from "react"
import type { ReactNode } from "react"

export type PreviewSurfaceTheme = "light" | "dark" | "night"

const PreviewSurfaceThemeContext = createContext<PreviewSurfaceTheme>("dark")

export function PreviewSurfaceThemeProvider({
  value,
  children,
}: {
  value: PreviewSurfaceTheme
  children: ReactNode
}) {
  return (
    <PreviewSurfaceThemeContext.Provider value={value}>
      {children}
    </PreviewSurfaceThemeContext.Provider>
  )
}

/** Preview / PNG export surface: light tokens, dark (default), or night (flat dark-editorial). Remotion mirrors this via `GeneratorComposition`. */
export function usePreviewSurfaceTheme(): PreviewSurfaceTheme {
  return useContext(PreviewSurfaceThemeContext)
}

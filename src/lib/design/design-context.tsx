import { createContext, useContext, useMemo } from "react"
import type { ReactNode } from "react"

import type { PreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"
import type { OutputFormat } from "@/lib/generator/formats"
import type {ContentInsets, FormatCategory} from "@/lib/generator/template-layout";
import { usePreviewSurfaceTheme } from "@/components/generator/preview-surface-theme"
import {
  
  
  getContentInsets,
  getFormatCategory
} from "@/lib/generator/template-layout"

type DesignContextValue = {
  format: OutputFormat
  category: FormatCategory
  insets: ContentInsets
  surfaceTheme: PreviewSurfaceTheme
}

const DesignContext = createContext<DesignContextValue | null>(null)

export function DesignProvider({
  format,
  children,
}: {
  format: OutputFormat
  children: ReactNode
}) {
  const surfaceTheme = usePreviewSurfaceTheme()
  const value = useMemo(
    () => ({
      format,
      category: getFormatCategory(format),
      insets: getContentInsets(format),
      surfaceTheme,
    }),
    [format, surfaceTheme],
  )

  return <DesignContext.Provider value={value}>{children}</DesignContext.Provider>
}

export function useDesignTokens(): DesignContextValue {
  const ctx = useContext(DesignContext)
  if (!ctx) {
    throw new Error("useDesignTokens must be used within DesignProvider")
  }
  return ctx
}

import type { ReactNode } from "react"

import { PrimaryCtaPill } from "@/components/templates/primary-cta-pill"

export function BlockCta({ children }: { children: ReactNode }) {
  return <PrimaryCtaPill>{children}</PrimaryCtaPill>
}

import type { ReactNode } from "react"

export function InviteMetaRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-5 font-medium text-foreground">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border-2 border-primary/30 bg-primary/10 text-primary shadow-sm">
        {icon}
      </div>
      {children}
    </div>
  )
}

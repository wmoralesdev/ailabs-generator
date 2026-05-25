import type { OutputFormat } from "@/lib/generator/formats"
import type { InviteHost } from "@/lib/generator/types"
import { BlockImage } from "@/components/blocks/block-image"
import { cn } from "@/lib/utils"

export function BlockInviteHosts({
  hosts,
  format,
  isLandscape,
  isStory = false,
  className,
}: {
  hosts: Array<InviteHost>
  format: OutputFormat
  isLandscape: boolean
  /** Scale up names, subtitles, and avatar override for story (9:16). */
  isStory?: boolean
  className?: string
}) {
  if (hosts.length === 0) return null

  const nameClass = isStory ? "text-xl" : isLandscape ? "text-sm" : "text-base"
  const subtitleClass = isStory ? "text-base" : isLandscape ? "text-[0.625rem]" : "text-xs"
  const n = hosts.length

  return (
    <div
      className={cn(
        "grid min-w-0 items-start gap-y-2",
        isStory ? "gap-x-6" : "gap-x-3",
        // Story: avoid full-width 2/3-col grids (reads like justify-between); shrink-wrap and center.
        isStory && n >= 2 ? "mx-auto w-max max-w-full" : "w-full",
        n === 1 && "grid-cols-1 justify-items-center",
        n === 2 && "grid-cols-2",
        n === 3 && "grid-cols-3",
        className,
      )}
    >
      {hosts.map((host) => (
        <div
          key={`${host.name}-${host.imageUrl}`}
          className={cn(
            "flex min-w-0 flex-col items-center",
            isStory ? "gap-2" : "gap-1",
            n === 1 && "max-w-[min(100%,14rem)]",
          )}
        >
          <BlockImage
            src={host.imageUrl}
            alt={host.name}
            format={format}
            variant="inviteHostAvatar"
            className={isStory ? "size-[min(12rem,42vw)]" : undefined}
          />
          <span
            className={cn(
              "w-full text-center font-mono font-medium leading-tight tracking-tight text-foreground",
              nameClass,
              "line-clamp-2 break-words",
            )}
          >
            {host.name}
          </span>
          {host.subtitle ? (
            <span
              className={cn(
                "w-full min-w-0 truncate text-center font-mono leading-tight tracking-tight text-muted-foreground",
                subtitleClass,
              )}
            >
              {host.subtitle}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  )
}

import type { OutputFormat } from "@/lib/generator/formats"
import { getFormatCategory } from "@/lib/generator/template-layout"
import { cn } from "@/lib/utils"

export type ImageVariant =
  | "hero"
  | "carouselCover"
  | "carouselSlide"
  | "heroPortraitCircle"
  | "editorialFloat"
  | "inviteInvitationPortrait"
  | "inviteInlineCircle"
  | "inviteInfoCircle"
  | "inviteHostAvatar"
  | "inviteInfoLogo"
  | "chromePartnerLogo"

export function BlockImage({
  src,
  alt = "",
  format,
  variant,
  className,
}: {
  src: string
  alt?: string
  format: OutputFormat
  variant: ImageVariant
  className?: string
}) {
  const cat = getFormatCategory(format)

  if (variant === "inviteInfoCircle") {
    return (
      <div
        className={cn(
          "relative size-[3.5rem] shrink-0 overflow-hidden rounded-full border-2 border-primary/20 shadow-md",
          className,
        )}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    )
  }

  if (variant === "inviteHostAvatar") {
    return (
      <div
        className={cn(
          "relative size-[7rem] shrink-0 overflow-hidden rounded-full border-2 border-primary/20 shadow-md",
          className,
        )}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    )
  }

  if (variant === "inviteInfoLogo") {
    return (
      <img
        src={src}
        alt={alt}
        className={cn(
          "h-[2.5rem] w-auto max-w-[7rem] shrink-0 object-contain opacity-90",
          className,
        )}
      />
    )
  }

  if (variant === "chromePartnerLogo") {
    return (
      <img
        src={src}
        alt={alt}
        className={cn(
          "h-7 w-auto max-w-[min(42%,170px)] shrink-0 object-contain opacity-95",
          className,
        )}
      />
    )
  }

  if (variant === "inviteInvitationPortrait") {
    return (
      <div className={cn("relative mb-10 flex justify-center", className)}>
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative z-10 h-72 w-56 shrink-0 overflow-hidden rounded-full border-[6px] border-primary/20 shadow-2xl">
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        </div>
      </div>
    )
  }

  if (variant === "inviteInlineCircle") {
    return (
      <div className={cn("relative mb-10 flex items-center gap-5", className)}>
        <div className="absolute inset-0 h-32 w-32 rounded-full bg-primary/20 blur-[60px]" />
        <div className="relative z-10 size-32 shrink-0 overflow-hidden rounded-full border-4 border-primary/20 shadow-2xl">
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        </div>
      </div>
    )
  }

  if (variant === "heroPortraitCircle") {
    return (
      <div className={cn("relative mb-10", className)}>
        <div className="absolute inset-0 animate-glow-soft rounded-full bg-primary/20 blur-3xl" />
        <div className="relative size-48 overflow-hidden rounded-full border-4 border-primary/30 shadow-2xl">
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        </div>
      </div>
    )
  }

  if (variant === "editorialFloat") {
    return (
      <div className={cn("absolute top-0 right-0 -mt-16 -mr-8 w-[55%] max-w-md opacity-95", className)}>
        <div className="absolute inset-0 animate-glow-soft rounded-3xl bg-primary/20 blur-3xl" />
        <div className="relative aspect-square rotate-3 overflow-hidden rounded-3xl border-4 border-primary/20 shadow-[16px_16px_0px_rgba(139,123,199,0.2)]">
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        </div>
      </div>
    )
  }

  if (variant === "carouselCover") {
    return (
      <div
        className={cn(
          "mb-8 overflow-hidden rounded-2xl border-2 border-primary/20 shadow-[0_0_40px_rgba(139,123,199,0.15)]",
          cat === "landscape" ? "h-[45%]" : "h-[40%]",
          className,
        )}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    )
  }

  if (variant === "carouselSlide") {
    return (
      <div
        className={cn(
          "mb-8 overflow-hidden rounded-2xl border-2 border-primary/20 shadow-lg",
          cat === "landscape" ? "h-[40%]" : "h-[35%]",
          className,
        )}
      >
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    )
  }

  return (
    <div className={cn("w-full overflow-hidden rounded-2xl border-2 border-primary/20", className)}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  )
}

import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRightIcon } from "@hugeicons/core-free-icons"
import { Link } from "@tanstack/react-router"
import { heroContent } from "@/content/hero-content"
import { SocialLinks } from "@/components/social-links"
import { AnimatedGrid } from "@/components/ui/animated-grid"
import { Button } from "@/components/ui/button"
import { GlitchText } from "@/components/ui/glitch-text"

export function HeroSection() {
  const t = heroContent

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-border pb-16 pt-24 md:pb-24 md:pt-32"
    >
      <AnimatedGrid />

      <div className="hero-top-fade pointer-events-none absolute inset-0 z-[2]" />

      <div className="container relative z-10 mx-auto max-w-3xl px-6 text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 shadow-sm motion-safe:animate-hero-in [animation-delay:80ms]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 motion-safe:animate-ping motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-xs font-medium tracking-wide text-foreground/80">
            {t.badgeLabel}
          </span>
        </div>

        <h1 className="mb-8 text-4xl font-medium leading-[0.95] tracking-tighter motion-safe:animate-hero-in [animation-delay:140ms] md:text-5xl lg:text-6xl">
          <span className="block text-foreground">{t.headlineLine1}</span>
          <GlitchText phrases={[...t.headlinePhrases]} className="block text-primary" />
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-pretty text-base font-light leading-relaxed text-foreground/60 motion-safe:animate-hero-in [animation-delay:220ms] md:text-lg">
          {t.subheadline}
        </p>

        <div className="flex flex-col items-center justify-center gap-4 motion-safe:animate-hero-in [animation-delay:300ms] sm:flex-row">
          <Button
            variant="default"
            size="2xl"
            className="h-12 w-full px-8 sm:w-auto"
            render={<Link to="/" hash="community" />}
          >
            {t.primaryCta}
            <HugeiconsIcon icon={ArrowRightIcon} size={18} data-icon="inline-end" />
          </Button>
          <Button
            variant="outline"
            size="2xl"
            className="h-12 w-full px-8 sm:w-auto"
            render={
              <a href={t.secondaryHref} target="_blank" rel="noopener noreferrer" />
            }
          >
            {t.secondaryCta}
          </Button>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 motion-safe:animate-hero-in [animation-delay:380ms]">
          <p className="text-xs font-medium tracking-wide text-foreground/50">
            {t.followLabel}
          </p>
          <SocialLinks socials={t.socials} variant="minimal" />
        </div>
      </div>
    </section>
  )
}

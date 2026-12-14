import { HeroContent } from './HeroContent'
import { SocietyMarquee } from './SocietyMarquee'
import { SocietyNetwork } from './SocietyNetwork'

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col bg-canvas pt-16"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pb-8 pt-12 md:pt-14 xl:pt-16">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-12 xl:gap-16">
          <div className="order-1 -translate-y-2 pt-2 md:pt-4 xl:pt-6">
            <HeroContent />
          </div>

          <div className="order-2 hidden self-start md:block md:pt-2">
            <SocietyNetwork className="block h-auto w-full" />
          </div>
        </div>

        <div className="mt-auto border-t border-border pt-6 md:mt-12 md:pt-7 xl:mt-12">
          <SocietyMarquee />
        </div>
      </div>
    </section>
  )
}

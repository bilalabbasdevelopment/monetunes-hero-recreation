import { motion } from 'framer-motion'
import { AUTH_LINKS } from '../../data/navigation'
import { Button } from '../ui/Button'
import { HeroSearch } from './HeroSearch'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 * i,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
}

export function HeroContent() {
  return (
    <div className="flex w-full flex-col justify-center">
      <motion.h1
        id="hero-heading"
        className="text-balance text-[48px] font-extrabold leading-[0.98] tracking-[-0.025em] text-fg md:text-[60px] xl:text-[72px] xl:leading-[72px] xl:tracking-[-1.8px]"
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        Find royalties you&rsquo;re{' '}
        <span className="text-brand">owed</span>
        <span className="text-fg">.</span>
      </motion.h1>

      <motion.p
        className="mt-6 max-w-[545px] text-[18px] leading-7 text-muted"
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        Monetunes scans 200+ collection societies to find black box royalties
        that belong to you. Keep 100% ownership.
      </motion.p>

      <motion.div
        className="mt-8"
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <HeroSearch />
      </motion.div>

      <motion.div
        className="mt-4 flex flex-wrap items-center gap-3"
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        <span className="text-[14px] text-white/70">
          Label, publisher or manager?
        </span>
        <Button
          href={AUTH_LINKS.bookDemo.href}
          variant="outline"
          className="h-9 px-3.5 text-[13px]"
        >
          {AUTH_LINKS.bookDemo.label}
        </Button>
      </motion.div>
    </div>
  )
}

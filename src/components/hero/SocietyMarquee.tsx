import { MARQUEE_SOCIETIES } from '../../data/societies'

export function SocietyMarquee() {
  // Quadruple the list so -25% translate loops cleanly with marquee-long.
  const logos = [
    ...MARQUEE_SOCIETIES,
    ...MARQUEE_SOCIETIES,
    ...MARQUEE_SOCIETIES,
    ...MARQUEE_SOCIETIES,
  ]

  return (
    <div className="w-full">
      <p className="mb-5 text-left text-[11px] font-medium uppercase tracking-[2.2px] text-muted">
        We reconcile across 200+ societies
      </p>

      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="society-marquee-track animate-marquee-long flex w-max items-center gap-14 py-1 md:gap-[4.5rem]">
          {logos.map((society, index) => (
            <div
              key={`${society.id}-${index}`}
              className="flex h-14 w-[80px] shrink-0 items-center justify-center opacity-70 grayscale md:h-20 md:w-20"
            >
              <img
                src={society.logo}
                alt={society.name}
                className="max-h-full max-w-full object-contain"
                loading="lazy"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

import { HOME_LINK } from '../../data/navigation'

type BrandLogoProps = {
  className?: string
  height?: number
}

export function BrandLogo({ className = '', height = 28 }: BrandLogoProps) {
  return (
    <a
      href={HOME_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center shrink-0 ${className}`}
      aria-label="Monetunes home"
    >
      <img
        src="/assets/monetunes-logo.png"
        alt="monetunes"
        height={height}
        style={{ height, width: 'auto' }}
        className="select-none"
        draggable={false}
      />
    </a>
  )
}

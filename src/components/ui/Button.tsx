import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'calculator'

type SharedProps = {
  variant?: ButtonVariant
  children: ReactNode
  className?: string
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonProps = ButtonAsButton | ButtonAsLink

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white hover:bg-brand-hover border border-transparent',
  outline:
    'bg-transparent text-fg border border-border-strong hover:bg-surface-hover hover:border-white/32',
  ghost:
    'bg-transparent text-dim hover:text-muted hover:bg-white/[0.06] border border-transparent',
  calculator:
    'bg-[rgba(213,26,54,0.06)] text-brand border border-[rgba(213,26,54,0.18)] hover:bg-[rgba(213,26,54,0.10)] font-semibold',
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', className = '', children } = props

  const classes = [
    'inline-flex items-center justify-center gap-1.5 rounded-[4px] font-semibold transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 disabled:opacity-50',
    variants[variant],
    className,
  ].join(' ')

  if ('href' in props && props.href) {
    const { href, variant: _v, className: _c, children: _ch, ...rest } = props
    const external = /^https?:\/\//i.test(href)
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }

  const { variant: _v, className: _c, children: _ch, type = 'button', ...rest } =
    props as ButtonAsButton

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}

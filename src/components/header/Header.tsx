import { useEffect, useState } from 'react'
import { AUTH_LINKS, CALCULATOR_LINK, NAV_LINKS } from '../../data/navigation'
import { BrandLogo } from '../ui/BrandLogo'
import { Button } from '../ui/Button'
import { MobileMenu } from './MobileMenu'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header className="fixed top-0 z-50 w-full bg-transparent">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
          <BrandLogo height={28} />

          <nav
            className="ml-2 hidden min-w-0 flex-1 items-center gap-0.5 whitespace-nowrap xl:flex"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[4px] px-3 py-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-fg"
              >
                {link.label}
                {link.hasMenu ? <ChevronDown className="size-3.5" /> : null}
              </a>
            ))}
            <Button
              href={CALCULATOR_LINK.href}
              variant="calculator"
              className="ml-1 h-9 px-3 text-[14px]"
            >
              {CALCULATOR_LINK.label}
            </Button>
          </nav>

          <div className="ml-auto hidden items-center gap-1.5 whitespace-nowrap xl:flex">
            <Button
              href={AUTH_LINKS.bookDemo.href}
              variant="primary"
              className="h-9 px-3.5 text-[13px]"
            >
              {AUTH_LINKS.bookDemo.label}
            </Button>
            <span className="mx-1.5 h-4 w-px bg-white/15" aria-hidden="true" />
            <Button
              href={AUTH_LINKS.signIn.href}
              variant="ghost"
              className="h-9 px-2.5 text-[13px] font-medium"
            >
              {AUTH_LINKS.signIn.label}
            </Button>
            <Button
              href={AUTH_LINKS.signUp.href}
              variant="ghost"
              className="h-9 px-2.5 text-[13px] font-medium"
            >
              {AUTH_LINKS.signUp.label}
            </Button>
          </div>

          <div className="ml-auto flex items-center gap-2 xl:hidden">
            <Button
              href={AUTH_LINKS.signUp.href}
              variant="outline"
              className="h-9 px-3 text-[13px]"
            >
              {AUTH_LINKS.signUp.label}
            </Button>
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="inline-flex size-9 items-center justify-center rounded-[4px] text-fg transition-colors hover:bg-white/5"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}

function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
      <path d="M1 1h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M1 7h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M1 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 3l10 10M13 3L3 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

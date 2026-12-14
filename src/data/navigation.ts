export type NavLink = {
  label: string
  href: string
  hasMenu?: boolean
}

const SITE = 'https://www.monetunes.com'
const APP = 'https://app.monetunes.com'

export const HOME_LINK = SITE

export const NAV_LINKS: NavLink[] = [
  { label: 'Pricing', href: `${SITE}/pricing` },
  { label: 'Partners', href: `${SITE}/partners` },
  { label: 'How it works', href: `${SITE}/how-it-works` },
  { label: 'Use Cases', href: `${SITE}/for/artists`, hasMenu: true },
  { label: 'Blog', href: `${SITE}/blog` },
]

export const CALCULATOR_LINK = {
  label: 'Free Royalty Calculator',
  href: `${SITE}/free-royalty-calculator`,
}

export const AUTH_LINKS = {
  signIn: { label: 'Sign in', href: `${APP}/login` },
  signUp: { label: 'Sign up', href: `${APP}/signup` },
  bookDemo: { label: 'Book a demo', href: 'https://cal.com/team/monetunes' },
}

/** Hero "Find my royalties" CTA — live signup flow */
export const FIND_ROYALTIES_LINK = `${APP}/signup`

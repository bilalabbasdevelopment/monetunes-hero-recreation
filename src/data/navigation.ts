export type NavLink = {
  label: string
  href: string
  hasMenu?: boolean
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'Partners', href: '#partners' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Use Cases', href: '#use-cases', hasMenu: true },
  { label: 'Blog', href: '#blog' },
]

export const CALCULATOR_LINK = {
  label: 'Free Royalty Calculator',
  href: '#calculator',
}

export const AUTH_LINKS = {
  signIn: { label: 'Sign in', href: '#sign-in' },
  signUp: { label: 'Sign up', href: '#sign-up' },
  bookDemo: { label: 'Book a demo', href: '#book-demo' },
}

export type SocietyNode = {
  id: string
  label: string
  logo?: string
  isCount?: boolean
  /** Grid slot: left or right column, row 0–2 */
  side: 'left' | 'right'
  row: 0 | 1 | 2
}

/** Hub-and-spoke nodes matching the Monetunes desktop hero (3+3 columns). */
export const NETWORK_NODES: SocietyNode[] = [
  {
    id: 'prs',
    label: 'PRS',
    logo: '/assets/societies/prs.png',
    side: 'left',
    row: 0,
  },
  {
    id: 'gema',
    label: 'GEMA',
    logo: '/assets/societies/gema.png',
    side: 'left',
    row: 1,
  },
  {
    id: 'sacem',
    label: 'SACEM',
    logo: '/assets/societies/sacem.png',
    side: 'left',
    row: 2,
  },
  {
    id: 'ascap',
    label: 'ASCAP',
    logo: '/assets/societies/ascap.png',
    side: 'right',
    row: 0,
  },
  {
    id: 'jasrac',
    label: 'JASRAC',
    logo: '/assets/societies/jasrac.png',
    side: 'right',
    row: 1,
  },
  {
    id: 'count',
    label: '200+',
    isCount: true,
    side: 'right',
    row: 2,
  },
]

export type MarqueeSociety = {
  id: string
  name: string
  logo: string
}

/** Greyscale marquee strip — logos served publicly by Monetunes / Contentful. */
export const MARQUEE_SOCIETIES: MarqueeSociety[] = [
  { id: 'aacimh', name: 'AACIMH', logo: '/assets/societies/aacimh.png' },
  { id: 'abramus', name: 'Abramus', logo: '/assets/societies/abramus.png' },
  { id: 'acam', name: 'ACAM', logo: '/assets/societies/acam.png' },
  { id: 'acdam', name: 'ACDAM', logo: '/assets/societies/acdam.png' },
  { id: 'acum', name: 'ACUM', logo: '/assets/societies/acum.png' },
  { id: 'addaf', name: 'ADDAF', logo: '/assets/societies/addaf.png' },
  { id: 'aei', name: 'AEI-Guatemala', logo: '/assets/societies/aei.png' },
  { id: 'agadu', name: 'AGADU', logo: '/assets/societies/agadu.png' },
  { id: 'akka-laa', name: 'AKKA-LAA', logo: '/assets/societies/akka-laa.png' },
  { id: 'akm', name: 'AKM', logo: '/assets/societies/akm.png' },
  { id: 'albautor', name: 'ALBAUTOR', logo: '/assets/societies/albautor.png' },
  { id: 'amar', name: 'AMAR', logo: '/assets/societies/amar.png' },
]

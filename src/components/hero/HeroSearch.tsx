import { useState } from 'react'
import type { FormEvent } from 'react'
import { FIND_ROYALTIES_LINK } from '../../data/navigation'
import { Button } from '../ui/Button'

export function HeroSearch() {
  const [query, setQuery] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const url = new URL(FIND_ROYALTIES_LINK)
    const trimmed = query.trim()
    if (trimmed) {
      url.searchParams.set('q', trimmed)
    }
    window.open(url.toString(), '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-[580px] flex-col gap-3 lg:flex-row lg:items-stretch"
      role="search"
      aria-label="Find royalties"
    >
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">Artist name or Spotify link</span>
        <span className="pointer-events-none absolute inset-y-0 left-0 flex w-11 items-center justify-center text-white/70">
          <SearchIcon />
        </span>
        <input
          type="search"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Artist name or Spotify link"
          className="h-12 w-full rounded-[4px] border border-border bg-surface pl-11 pr-3 text-[14px] text-fg placeholder:text-white/70 outline-none transition-colors duration-150 focus:border-brand"
          autoComplete="off"
        />
      </label>
      <Button
        type="submit"
        variant="primary"
        className="h-12 w-full shrink-0 px-7 text-[14px] lg:w-auto"
      >
        Find my royalties
      </Button>
    </form>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

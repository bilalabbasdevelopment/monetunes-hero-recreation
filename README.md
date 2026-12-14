# Monetunes Homepage Hero Recreation

A faithful recreation of the [Monetunes](https://monetunes.com) homepage hero section, built as a technical assessment for an Expert Front-End Developer / Web Designer role.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion

## Features

- Fixed header with desktop navigation and mobile menu
- Hero copy, search form, and CTAs matching the reference
- Hub-and-spoke society network diagram with flowing connector animations
- Infinite society-logo marquee
- Responsive layouts for mobile, tablet, and desktop

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://127.0.0.1:5179`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Typecheck and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint |

## Deploy

### Vercel

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repository in the Vercel dashboard. Build command: `npm run build`. Output directory: `dist`.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod
```

Or connect the repository in Netlify. Build command: `npm run build`. Publish directory: `dist`.

A `public/_redirects` file is included so SPA routes resolve correctly on Netlify.

## Assets note

Brand and collection-society logos are sourced from publicly served Monetunes / Contentful assets used on the live site, optimized locally for this recreation. Replace with licensed originals if redistributing outside an assessment context.

## SEO note (duplicate metadata in SPAs)

This assessment ships a single-page hero only. For a multi-route React + Vite SPA, use `react-helmet-async` (or a similar head manager) so each route sets its own `<title>` and meta description, and prefer SSR/prerender or a static host that injects route-specific tags for crawlers that do not execute JS.

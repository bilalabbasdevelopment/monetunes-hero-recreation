# Monetunes Homepage Hero Recreation

A faithful recreation of the [Monetunes](https://monetunes.com) homepage hero section, built as a technical assessment for an Expert Front-End Developer / Web Designer role.

**Live demo:** https://monetunes-hero-recreation.vercel.app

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

## Task 2: Fixing duplicate meta tags in a React + Vite SPA

Social scrapers and many crawlers only read the initial HTML, so the fix has to put the right tags into the HTML each route serves, not just update them after JavaScript runs. I'd create one route-metadata config (title, description, canonical, OG image per path) and add a build-time prerender step to the existing Vite build, which writes a separate `index.html` for each route with its own `<head>`. The same config would drive React 19's native `<title>`/`<meta>` tags (or `react-helmet-async`), so tags stay correct during client-side navigation. For dynamic pages like blog posts from the CMS, I'd either generate them at build time from the CMS API or use a small edge function on the host that injects the right meta into `index.html` for each request. None of this requires rebuilding the site.

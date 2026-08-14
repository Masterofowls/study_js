# JS Flip

Study JavaScript with flipping cards. Built with [Fumadocs](https://www.fumadocs.dev/) on Next.js, mobile-first, and installable as a PWA.

## Features

- Flip-card decks for ES6, operators, functions, arrows, classes, this, new, get/set, JSON, dates, DOM, document, element, window, debugging, native tests, Jest, and more
- Keyboard, tap, and swipe controls
- Local progress (known / still learning)
- Full-text search from the docs header
- Offline cache after the first visit, plus an install prompt

## Setup

Requirements: Node.js 22+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:9000](http://localhost:9000).

> [!NOTE]
> Progress is stored in `localStorage` on this device. Clearing site data resets it.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on port 9000 |
| `npm run build` | Production build |
| `npm run start` | Serve the production build on 9000 |
| `npm run lint` | ESLint |
| `npm run types:check` | Typecheck |
| `npm test` | Card-data unit tests |

## Study flow

1. Open a topic from the home page or `/docs`.
2. Answer the front of the card, then flip.
3. Mark known or still learning.
4. Use **Infinite flip** for a mix that never ends, or **Mixed practice** for one shuffled pass.

## Deploy

The app is a standard Next.js App Router site. On Netlify, `netlify.toml` already points `publish` at `.next`. Set `NEXT_PUBLIC_SITE_URL` to the public origin.

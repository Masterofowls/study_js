# Architecture

JS Flip is a Next.js App Router site themed with Fumadocs. Learners study JavaScript through interactive flip cards instead of long prose.

## Layers

- **Content:** MDX in `content/docs`, loaded by `fumadocs-mdx` and `fumadocs-core/source`.
- **Study data:** TypeScript decks in `src/data/cards`. The registry maps slugs to cards and sidebar routes.
- **UI:** Fumadocs layouts plus `CardDeck`, `InfiniteFlipper`, and `FlipCard` client islands.
- **Progress:** `localStorage` key `js-flip-progress-v1`.
- **PWA:** `public/manifest.webmanifest` and `public/sw.js` (network-first, cache fallback).

## Routes

| Path | Role |
| --- | --- |
| `/` | Topic hub and demo card |
| `/docs` | Fumadocs tree and decks |
| `/docs/infinite` | Infinite mix of every topic |
| `/docs/practice` | Finite shuffled mix |
| `/docs/frameworks/typescript` | TypeScript deck |
| `/docs/frameworks/react` | React deck |
| `/offline` | PWA fallback |
| `/api/search` | Orama search from source |

## Why cards live in TypeScript

Decks are validated in unit tests, reused on the home grid, and passed into MDX as `<CardDeck topic="objects" />`. MDX stays as short study notes, not a data store.

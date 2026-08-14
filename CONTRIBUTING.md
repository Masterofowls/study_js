# Contributing

## Pull requests

1. Keep files under 1000 lines. Add a new card module instead of growing a monolith.
2. Every new topic needs: cards in `src/data/cards`, a registry entry, and an MDX page.
3. Run `npm run lint`, `npm run types:check`, and `npm test` before opening a PR.
4. Use conventional commits: `feat:`, `fix:`, `docs:`, `chore:`.

## Card quality

- One idea per card.
- Front is a question. Back is the rule, then optional `code` and `pitfall`.
- No em-dashes in learner-facing copy.
- Cover beginner, intermediate, and advanced where the topic has depth.

## UI

Fumadocs owns docs chrome. Custom UI lives in `src/components`. Flip animation must honor `prefers-reduced-motion`.

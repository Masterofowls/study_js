# Decisions

## ADR 001: Fumadocs on Next.js

Fumadocs is the requested docs framework. Next.js App Router is the first-party template, with MDX, search, and OG images already wired.

## ADR 002: Cards as TypeScript modules

Card completeness can be tested. A registry powers both docs pages and the home topic grid without parsing MDX at runtime.

## ADR 003: Custom service worker

A small network-first worker avoids extra PWA toolchain surface on Next.js 16. Precache the shell; cache pages as they are visited.

## ADR 004: Local progress only

No backend. Known/learning state stays in the browser so the site can ship as a static-friendly PWA without accounts.

## ADR 005: Port 9000

Local dev binds to 9000 per workspace port policy. If occupied, Next.js will fail clearly rather than silently using 3000.

## ADR 006: Webpack on Windows

Native Next.js SWC bindings failed on this Windows host (`next-swc.win32-x64-msvc.node is not a valid Win32 application`). Dev and build use `--webpack` so the site still compiles via WASM-safe Webpack.

## ADR 007: Infinite mix vs mixed practice

`/docs/infinite` reshuffles the full pool when a pass ends so study never stops. `/docs/practice` stays a finite shuffle for one complete pass. TypeScript and React live in a `frameworks` group so the JS language tree stays focused.

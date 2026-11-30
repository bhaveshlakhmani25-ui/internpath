# InternPath

First-time college students enter their skills and see beginner-friendly internships with a fit label
(Good fit / Possible with learning / Not yet), the skills they're missing, and a next step.
`PLAN.md` holds the phased build plan. Do one phase per branch (`phase-N-...`).

## Stack

- **client/**: React 19, Vite 8, TypeScript 5.9 (strict), Tailwind v4 via `@tailwindcss/vite`. Exported from Figma Make.
- **server/**: planned (Phase 2+): Node + Express + TypeScript, SQLite in dev, Postgres in deploy, Zod validation.
- **shared/**: TypeScript types used by both client and server.
- Package manager: **pnpm 10.34.3**, pinned through `packageManager`. Run it as `corepack pnpm ...` and never use npm, which would add a second lockfile.

## Run (from `client/`)

- `corepack pnpm install`
- `corepack pnpm run dev`: the port defaults to 8443 (a Figma default, `strictPort`). Override it with `PORT=5173`.
- `corepack pnpm run build`: runs `tsc --noEmit`, then `vite build`.
- `corepack pnpm run lint` / `corepack pnpm run format`: ESLint and Prettier.

## Folder map

```
client/
  .figma/make/site.json   page title, meta and robots, read by vite.config.ts (keep it)
  index.html              shell with <!-- figma:* --> slots, filled by the figmaSiteConfiguration plugin
  src/App.tsx             every screen in one file; state-based navigation (Screen union), no router
  src/index.css           all styling: plain class names plus CSS variables, wrapped by Tailwind
  src/lib/api.ts          the single typed fetch wrapper; once the API exists, screens get data only through this
  src/lib/fixtures.ts     display mock data, used until the API exists
shared/types.ts           Internship and related types (the Phase 2 row shapes)
server/src/db/seed.ts     internship seed rows (the Phase 2 DB shape)
```

## Screens (all in App.tsx)

home, projects, search, detail, checklist, tracker, saved, notifications, profile, settings, admin
(admin uses a desktop layout; the rest use a 390px phone shell).

## Notes

- `fit`, `reason` and `checked` on cards are values the matcher will compute. They aren't DB columns.
- The UI's "↑ Stretch" label should become "Not yet" (the deck's wording) when the matcher lands.
- There are no tests yet. Vitest, Supertest and Playwright arrive with the server.

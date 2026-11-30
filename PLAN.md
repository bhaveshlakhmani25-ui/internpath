# InternPath: Build Plan (Frontend polish + Backend)

Goal: turn the Figma Make prototype into a working app. A first-time college student enters their skills and sees beginner-friendly internships, each with a "fit label" (Good fit / Possible with learning / Not yet), the missing skills, and a next step. This matches our deck: concept, storyboard, matcher PoC (12/12 tests), usability fixes, and the 9-week roadmap.

> Note: the copy pasted into Claude Code stopped partway through Phase 2. The later phases are still to be added.

## 1. Target architecture

| Layer | Choice | Why |
|---|---|---|
| Frontend | React + Vite + TypeScript + Tailwind (keep the Figma export) | Already generated; least rework |
| Data fetching | TanStack Query + a typed API client | Caching, loading and error states for free |
| Backend | Node + Express (or Fastify) in TypeScript, in `/server` | Same language as the frontend. FastAPI is fine if the team prefers Python, since the PoC matcher is already Python |
| Database | SQLite for dev, PostgreSQL for deploy; Prisma or Drizzle ORM | Easy start, simple migration later |
| Auth | Email + password (bcrypt + JWT in httpOnly cookie), optional Google sign-in later | Needed for saved internships and tracker |
| Validation | Zod on every request body | Safe input, shared types |
| Tests | Vitest (unit), Supertest (API), Playwright (one end-to-end flow) | Matches our "12 functional tests" evidence |
| Deploy | Frontend on Vercel/Netlify, API + DB on Render/Railway | Free tiers are enough for a demo |

Monorepo layout:

```
internpath/
  client/        # Figma export, cleaned up
  server/
    src/
      routes/ (auth, internships, matches, applications, profile)
      services/ (matcher, scoring)
      db/ (schema, seed)
      middleware/ (auth, validate, errors)
    tests/
  shared/        # Zod schemas + TS types used by both
  PLAN.md  CLAUDE.md  README.md
```

## 2. Phases

### Phase 1: Clean up the Figma export (0.5 day), done on branch `phase-1-cleanup`
- Remove unused components and dead mock data; fix TypeScript errors; set up ESLint + Prettier.
- Create `client/src/lib/api.ts` (one typed fetch wrapper) and `shared/` types.
- Move hard-coded internship data into `server/src/db/seed.ts`.
- Done when: `npm run build` passes and the app still looks the same.

### Phase 2: Database and seed data (1 day)
Tables:
- `users` (id, name, email, password_hash, year, branch, created_at)
- `skills` (id, name, category) and `user_skills` (user_id, skill_id, level 1–3)
- `internships` (id, title, company, location, mode remote/onsite/hybrid, duration_weeks, stipend, level beginner/intermediate/advanced, description, apply_url, last_verified_at, is_active)
- `internship_skills` (internship_id, skill_id, required boolean, weight)
- _(rest of the plan to be added)_

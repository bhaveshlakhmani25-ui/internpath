# InternPath

**Every student deserves to know "is this role for me?"**

InternPath helps first-time college students find beginner-friendly internships. You add your projects and InternPath reads the skills they show. Every role then tells you plainly whether it fits: **Good fit**, **Possible with learning** or **Not yet**. It also shows which essential skills you already have, what's missing, and your next step. After you apply, a tracker shows every application's progress on one shared timeline.

It's a design thinking project by Team 1, CSE, JAIN (Deemed-to-be University).

## The design

The interface uses a **College ID Card** visual world. Your skills form your student ID, and every internship carries its own card with a coloured fit band. On a role's page, your card and the role's card sit side by side and match skill by skill.

Screens: home, projects, search, internship detail, application checklist, application tracker, saved, notifications, profile, settings, and a placement-cell admin view.

It's built phone-first, and on a laptop the navigation moves into a navy side rail. It aims for WCAG 2.1 AA.

## Run it

```bash
cd client
corepack pnpm install
PORT=5173 corepack pnpm run dev
```

- `corepack pnpm run build`: type-check and build
- `corepack pnpm run lint`: ESLint
- `corepack pnpm run format`: Prettier

## Status

- **Phase 1 (done):** the Figma Make export cleaned up into `client/`, plus shared types and the seed data.
- **Frontend redesign (done):** the College ID Card world across all 11 screens.
- **Next:** a database, an API and the skill matcher (see [PLAN.md](PLAN.md)).

All companies, people, quotes and numbers in the app are **sample data**.

## Layout

```
client/   React 19 + Vite + TypeScript + Tailwind v4 frontend
server/   seed data (API coming in Phase 2+)
shared/   types shared by client and server
```

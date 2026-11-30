# Product

<!-- impeccable:product-schema 1 -->

## Platform

web (phone-first for students, and it must also work well on a laptop; the placement-cell admin view is desktop)

## Users

- **Primary: first-time internship seekers.** 1st and 2nd-year undergraduates (beachhead: JAIN B.Tech CSE). They have coursework and personal projects but little or no industry experience. They search portals, LinkedIn, college groups and friends' messages around a full timetable, often on their phones. Their job is to find a role that is genuinely open to beginners and to apply without guessing.
- **Secondary: the placement cell (the paying customer).** Placement staff curate, verify and maintain beginner-friendly listings and watch usage, through the admin view.

## Product Purpose

A guidance hub. It labels internships in plain language, matches the skills shown in a student's projects against a listing's essential and learnable skills, and tracks each application with clear next steps, so students apply with confidence instead of guessing. Success means a first- or second-year student identifies a suitable beginner role within 90 seconds, unaided (the SMART target is 85% of 30 testers).

## Positioning

Every listing answers "is this role for me?" before anything else: a fit label (**Good fit / Possible with learning / Not yet**), which essential skills the student already shows (from their own projects), which are missing, and the next step. Other portals list more roles. InternPath translates them for beginners.

## Operating Context

- The student journey from the storyboard: hear about a role → add projects → the matcher lists the skills they show → see the level label and fit, with essential and learnable skills split → follow the checklist and submit → see confirmation and a timeline → get feedback and a next step.
- Emotional low points to design against: confusion at "entry-level" roles that still ask for experience, self-doubt when skills are mixed together, pressure while preparing, uncertainty after applying.
- Trust signals: verified employer badge, "last checked" date, peer notes from students and alumni.

## Capabilities and Constraints

- Screens: home, projects (project to skills), search results, internship detail, application checklist, application tracker, saved, notifications, profile, settings, placement-cell admin.
- The fit labels are exactly "Good fit", "Possible with learning" and "Not yet". The prototype's "Stretch" is retired.
- Stack: React 19, Vite, TypeScript and Tailwind v4 in `client/`. The backend arrives in later phases (PLAN.md). Data is mock for now.

## Brand Commitments

- The name InternPath and the "IP" logo mark stay.
- Voice: plain, encouraging, honest. Use beginner-friendly language and no jargon. Don't promise outcomes.

## Evidence on Hand

- Design thinking deck (`~/Downloads/InternPath_Design_Thinking_2.pptx`): personas, empathy map, journey map, concept score 4.45/5, matcher PoC passes 12/12 tests in under 0.01 ms.
- No real employers, testimonials or usage numbers exist yet. Company names, peer quotes and admin stats in the UI are sample data and must not be presented as real.

## Product Principles

1. Fit first: every role says plainly whether it suits a beginner and why.
2. Projects count: a student's own work is the evidence, so show it back to them.
3. No silence: after every action the student sees what happens next.
4. Honest trust: only show verification and dates the system actually knows.

## Accessibility & Inclusion

WCAG 2.1 AA. Many students browse on low-end phones over mobile data, so keep pages light.

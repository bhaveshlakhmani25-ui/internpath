// Internship listings taken from the Figma prototype (cards, detail page, admin table), in the Phase 2 DB shape.
// The fit label, reason and "last checked" text on cards are computed by the matcher, so they aren't stored here.
import type { Internship, Skill } from '../../../shared/types'

export const skills: Skill[] = [
  { id: 1, name: 'HTML & CSS', category: 'web' },
  { id: 2, name: 'Git', category: 'tools' },
  { id: 3, name: 'JavaScript', category: 'web' },
  { id: 4, name: 'Python', category: 'programming' },
  { id: 5, name: 'Excel', category: 'data' },
  { id: 6, name: 'Data cleaning', category: 'data' },
  { id: 7, name: 'Statistics', category: 'data' },
  { id: 8, name: 'SQL', category: 'data' },
  { id: 9, name: 'Node.js', category: 'web' },
  { id: 10, name: 'Figma', category: 'design' },
  { id: 11, name: 'Communication', category: 'soft' },
  { id: 12, name: 'React', category: 'web' },
  { id: 13, name: 'Testing', category: 'web' },
]

export const internships: Internship[] = [
  {
    id: 1,
    title: 'Web Development Intern',
    company: 'Northstar Labs',
    location: 'Remote',
    mode: 'remote',
    durationWeeks: 12,
    stipend: 12000,
    level: 'beginner',
    description:
      'Help build and test simple pages for Northstar’s learning platform. You’ll work with a small product team and get weekly feedback.',
    applyUrl: 'https://example.com/northstar/web-intern',
    lastVerifiedAt: '2026-11-28',
    isActive: true,
    skills: [
      { skill: 'HTML & CSS', required: true, weight: 1 },
      { skill: 'Git', required: true, weight: 1 },
      { skill: 'JavaScript', required: true, weight: 1 },
      { skill: 'React', required: false, weight: 0.5 },
      { skill: 'Testing', required: false, weight: 0.5 },
    ],
  },
  {
    id: 2,
    title: 'Data Analysis Intern',
    company: 'Fieldnote Analytics',
    location: 'Bengaluru',
    mode: 'hybrid',
    durationWeeks: 12,
    stipend: 15000,
    level: 'beginner',
    description: 'Clean survey data and build weekly Excel and Python reports for the analytics team.',
    applyUrl: 'https://example.com/fieldnote/data-intern',
    lastVerifiedAt: '2026-11-28',
    isActive: true,
    skills: [
      { skill: 'Python', required: true, weight: 1 },
      { skill: 'Excel', required: true, weight: 1 },
      { skill: 'Statistics', required: true, weight: 1 },
      { skill: 'Data cleaning', required: false, weight: 0.5 },
    ],
  },
  {
    id: 3,
    title: 'Backend Development Intern',
    company: 'Orbit Systems',
    location: 'Remote',
    mode: 'remote',
    durationWeeks: 12,
    stipend: 10000,
    level: 'intermediate',
    description: 'Write and test small API endpoints for Orbit’s scheduling service.',
    applyUrl: 'https://example.com/orbit/backend-intern',
    lastVerifiedAt: '2026-11-26',
    isActive: true,
    skills: [
      { skill: 'Git', required: true, weight: 1 },
      { skill: 'Node.js', required: true, weight: 1 },
      { skill: 'SQL', required: true, weight: 1 },
    ],
  },
  {
    id: 4,
    title: 'Product Design Intern',
    company: 'Clearbox Studio',
    location: 'Remote',
    mode: 'remote',
    durationWeeks: 12,
    stipend: 8000,
    level: 'beginner',
    description: 'Turn research notes into wireframes and simple Figma prototypes.',
    applyUrl: 'https://example.com/clearbox/design-intern',
    lastVerifiedAt: null,
    isActive: true,
    skills: [
      { skill: 'Figma', required: true, weight: 1 },
      { skill: 'Communication', required: false, weight: 0.5 },
    ],
  },
  {
    id: 5,
    title: 'Operations Intern',
    company: 'Tandem Works',
    location: 'Pune',
    mode: 'onsite',
    durationWeeks: 12,
    stipend: 9000,
    level: 'beginner',
    description: 'Keep vendor and schedule sheets up to date and help run weekly operations reviews.',
    applyUrl: 'https://example.com/tandem/ops-intern',
    lastVerifiedAt: '2026-11-30',
    isActive: true,
    skills: [
      { skill: 'Excel', required: true, weight: 1 },
      { skill: 'Communication', required: true, weight: 1 },
    ],
  },
]

// Self-check: every listed skill exists in the skills table.
const known = new Set(skills.map((s) => s.name))
for (const i of internships)
  for (const s of i.skills)
    if (!known.has(s.skill)) throw new Error(`seed: unknown skill "${s.skill}" on internship ${i.id}`)
